import { createHash, randomUUID } from 'node:crypto'
import { readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import type { Plugin, Rolldown } from 'vite'

/** What src/main.server.tsx exports. */
interface ServerEntry {
  routePaths: string[]
  renderPage: (path: string) => Promise<{ redirect: string } | { html: string }>
}

type Files = Rolldown.RolldownOutput['output']

const NOT_FOUND = '/$'

/** Stands in public/_headers where the hashes of the inline scripts go. */
const SCRIPT_HASHES = '<inline-script-hashes>'

/**
 * Writes one HTML file per route during `vite build`: `/daftar` becomes `daftar.html`, and the not-found
 * route becomes `404.html`. The list comes from the router, so a new page needs no change here.
 *
 * The code is built twice: for the browser, and as a bundle that runs here once to render the pages.
 * Any error stops the build.
 */
export function prerender(): Plugin {
  return {
    name: 'lumio:prerender',
    apply: 'build',

    config: () => ({
      // Present, so that `vite build` calls `buildApp`.
      builder: {},
      // One stylesheet, which goes into the HTML. Split files would be downloaded again by the script.
      build: { cssCodeSplit: false },
      environments: {
        ssr: {
          // Everything in one bundle, so it runs from any folder.
          resolve: { noExternal: true },
          build: {
            outDir: join(tmpdir(), `lumio-prerender-${randomUUID()}`),
            emptyOutDir: true,
            copyPublicDir: false,
            minify: false,
            rolldownOptions: { input: 'src/main.server.tsx', output: { entryFileNames: 'main.server.js' } },
          },
        },
      },
    }),

    configResolved({ env }) {
      for (const name of ['VITE_SITE_URL', 'VITE_BACKOFFICE_URL']) checkOrigin(name, env[name])
    },

    async buildApp(builder) {
      const { client, ssr } = builder.environments
      if (!client || !ssr) throw new Error('Prerendering needs the client and ssr environments')
      const outDir = resolve(client.config.root, client.config.build.outDir)
      const serverDir = ssr.config.build.outDir
      const siteUrl: string = client.config.env.VITE_SITE_URL?.trim() ?? ''

      try {
        const files = ((await builder.build(client)) as Rolldown.RolldownOutput).output
        await builder.build(ssr)
        const server = (await import(pathToFileURL(join(serverDir, 'main.server.js')).href)) as ServerEntry
        const template = await readFile(join(outDir, 'index.html'), 'utf8')

        const pages: string[] = []
        const listed: string[] = []
        const redirects: string[] = []
        const scripts = new Set<string>()
        for (const route of server.routePaths) {
          const page = await server.renderPage(route === NOT_FOUND ? '/404' : route)
          const html = 'redirect' in page ? redirectHtml(page.redirect) : pageHtml(template, route, page.html, files)
          const file = fileName(route)
          await writeFile(join(outDir, file), html)
          if ('redirect' in page) redirects.push(`${route} ${page.redirect} 302\n`)
          pages.push('redirect' in page ? `${file} (to ${page.redirect})` : file)
          if (siteUrl && !html.includes('content="noindex"')) listed.push(new URL(route, siteUrl).href)
          for (const [, script = ''] of html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>(.*?)<\/script>/gs)) scripts.add(cspHash(script))
        }
        if (siteUrl) {
          const urls = listed.map((url) => `  <url><loc>${url}</loc></url>\n`).join('')
          const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}</urlset>\n`
          await writeFile(join(outDir, 'sitemap.xml'), sitemap)
          // Pages with `noindex` stay open to crawlers, because they have to read the tag.
          await writeFile(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', siteUrl).href}\n`)
        }
        // Cloudflare answers these addresses itself. The files of the pages stay for other hosts.
        if (redirects.length) await writeFile(join(outDir, '_redirects'), redirects.join(''))
        // The hashes change with the script in index.html and with the router, so no one keeps them by hand.
        const headers = await readFile(join(outDir, '_headers'), 'utf8')
        if (!headers.includes(SCRIPT_HASHES)) throw new Error(`public/_headers does not contain ${SCRIPT_HASHES}`)
        await writeFile(join(outDir, '_headers'), headers.replace(SCRIPT_HASHES, [...scripts].join(' ')))
        // Every page carries it.
        await rm(join(outDir, stylesheet(files).fileName))
        client.logger.info(`\nPrerendered: ${pages.join(', ')}`)
      } finally {
        await rm(serverDir, { recursive: true, force: true })
      }
    },
  }
}

/** Paths are added to these addresses, so anything but an origin would give links that lead nowhere. */
function checkOrigin(name: string, value = '') {
  const address = value.trim()
  if (address && !(/^https?:\/\/[\w.-]+(:\d+)?\/*$/i.test(address) && URL.canParse(address))) {
    throw new Error(`${name} must be an address without a path, such as https://example.com. It is "${value}".`)
  }
}

const cspHash = (script: string) => `'sha256-${createHash('sha256').update(script).digest('base64')}'`

function fileName(route: string) {
  if (route === NOT_FOUND) return '404.html'
  if (route.includes('$')) throw new Error(`${route}: a route with a parameter cannot be prerendered`)
  return route === '/' ? 'index.html' : `${route.slice(1)}.html`
}

/** Puts a rendered page in the HTML that Vite wrote. */
function pageHtml(template: string, route: string, rendered: string, files: Files) {
  // React writes the tags that belong in the head first, because `#root` is all it knows of the document.
  const [head = ''] = rendered.match(/^(?:<title[^>]*>[^<]*<\/title>|<(?:meta|link)[^>]*>)+/) ?? []
  if (!head.includes('<title')) throw new Error(`${route}: the page has no title`)
  const css = stylesheet(files)

  let html = template
  const replace = (from: string, to: string) => {
    if (!html.includes(from)) throw new Error(`index.html does not contain ${from}`)
    html = html.replace(from, () => to)
  }
  // On hosts with a 404 page, that file answers every unknown address, so it has no path of its own.
  if (route !== NOT_FOUND) replace('<html', `<html data-path="${route}"`)
  // The headline is in the first screen, and without this the browser finds its font late.
  replace(
    '<!--page-head-->',
    `<link rel="preload" href="/${only(files, '.woff2').fileName}" as="font" type="font/woff2" crossorigin />
    ${head.replace(/<(title|meta|link)/g, '<$1 data-page-head')}`,
  )
  // In the HTML, so the first paint does not wait for a second request. On slow mobile data this saves a third of a second.
  replace(`<link rel="stylesheet" crossorigin href="/${css.fileName}">`, `<style>${css.source}</style>`)
  const code = routeCode(route, files)
  if (code) replace('</head>', `  <link rel="modulepreload" crossorigin href="/${code}">\n  </head>`)
  replace('<!--page-body-->', rendered.slice(head.length))
  return html
}

function only(files: Files, extension: string) {
  const found = files.filter((file) => file.type === 'asset').filter((file) => file.fileName.endsWith(extension))
  const [file] = found
  if (!file || found.length > 1) throw new Error(`Expected one ${extension} file, found ${found.length}`)
  return file
}

function stylesheet(files: Files) {
  const { fileName, source } = only(files, '.css')
  const css = source.toString()
  if (css.includes('</style')) throw new Error(`${fileName} cannot be placed in HTML`)
  return { fileName, source: css }
}

/**
 * The script of a route that vite.config.ts splits off. The browser would only find it after the main script
 * has run. The other routes are part of the main script.
 */
function routeCode(route: string, files: Files) {
  const source = `/src/routes${route === '/' ? '/index' : route}.tsx`
  return files.find((file) => file.type === 'chunk' && !file.isEntry && file.facadeModuleId?.split('?')[0]?.endsWith(source))
    ?.fileName
}

/**
 * The page has moved to another site. Cloudflare answers with a real redirect, see `_redirects` above.
 * The link is for browsers that do not follow the refresh, and shows only when nothing has happened for a while.
 */
function redirectHtml(address: string) {
  const href = address.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
  return `<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <meta http-equiv="refresh" content="0; url=${href}" />
    <title>Lumio</title>
    <style>@keyframes late { from { visibility: hidden } } a { animation: late 0s 3s backwards }</style>
  </head>
  <body>
    <a href="${href}">${href}</a>
  </body>
</html>
`
}
