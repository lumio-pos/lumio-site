# Deployment

`bun run build` checks the types, builds the site into `dist/`, and renders every route to an HTML file. It stops with an error when a page fails to render. Cloudflare serves `dist/` at `https://lumiopos.com` from a Worker named `lumio-site`.

| File | Holds |
|---|---|
| `wrangler.jsonc` | the settings of the Worker |
| `worker/not-found.ts` | the answer for a file that is not there |
| `public/_headers` | the headers of every file |
| `.github/workflows/deploy.yml` | the deploy, and the variables below for the live site |

## Environment variables

Both are read at build time, so a change needs a new build. The build stops when a value is not a plain address like the examples: `https://` (or `http://`), a host, and no path.

| Variable | Example | When it is empty |
|---|---|---|
| `VITE_SITE_URL` | `https://example.com` | No canonical, `og:url` and `og:image` tags, because these need a full address. Link previews then have no picture. No `robots.txt`, `sitemap.xml` and structured data either. |
| `VITE_BACKOFFICE_URL` | `https://app.example.com` | `/daftar` and `/masuk` show a "not open yet" page. |

## Files

| Address | File |
|---|---|
| `/` | `index.html` |
| `/daftar`, `/masuk`, `/syarat-layanan`, `/kebijakan-privasi` | `daftar.html` and so on |
| Any other address | `404.html` |
| `/robots.txt`, `/sitemap.xml` | Only with `VITE_SITE_URL`. The sitemap has every page without `noindex`, which is now only `/`. |
| `/licenses/*` | License texts of the font, the icons and the packages in the script |

Cloudflare serves `/daftar` from `daftar.html` and redirects `/daftar.html` and `/daftar/` to it.

With `VITE_BACKOFFICE_URL` set, `/daftar` and `/masuk` redirect (302) to `/sign-up` and `/sign-in` on the back office. The build writes these rules to `dist/_redirects`. Cloudflare takes them only with an `https://` address. Elsewhere, `bun run preview` included, `daftar.html` and `masuk.html` send the visitor on.

## Search engines

The build writes everything that can be in the files: a full HTML page, title and description, canonical address, sitemap, and structured data with the name, the logo and the prices (`src/lib/structuredData.ts`). All of it needs `VITE_SITE_URL`. Still to do:

1. Add the domain to [Google Search Console](https://search.google.com/search-console) and to [Bing Webmaster Tools](https://www.bing.com/webmasters), and send in `/sitemap.xml`. Google can take days to weeks to list a new site.
2. Check the address with the [Rich Results Test](https://search.google.com/test/rich-results). It will say that a rating is missing. Leave it that way until the page shows real reviews: invented ones are against Google's rules.

## Hosting

- **Not found.** An unknown address gets `404.html` with status 404. A missing file under `/assets/` that a page asks for gets a short 404 from `worker/not-found.ts`, never an HTML page. After a new release an open tab can still ask for an old picture, and the site hides one that does not arrive. A tool that does not send `Sec-Fetch-Mode: navigate`, such as curl, gets the short 404 for every unknown address.
- **Caching.** `/assets/*` for a year, because the name changes with the content. The icons and the link preview picture for a day. The rest keeps the default of Cloudflare: the browser asks each time, and gets a 304 when nothing changed.
- **Content Security Policy.** The build puts the hashes of the inline scripts in the place of `<inline-script-hashes>` in `public/_headers`. `'unsafe-inline'` for styles is needed: the CSS is in the HTML, and the artwork gets its position from `style` attributes. `data:` for images is needed: small parts of the artwork are inside the HTML and the script.

To see the built site as Cloudflare serves it: `bunx wrangler dev`. This needs Node.js.

## Release

Publishing a GitHub Release that is not a pre-release starts `deploy.yml`. It builds the tagged commit, deploys it and checks that the live page is the one it built. The release is done when that run is green.

`bunx wrangler versions list` shows the last ten versions with their release as the message, and `bunx wrangler rollback <version id>` puts one of them back. Give the id: without one Wrangler takes the deployment before the current one, which is the same release when a deploy ran twice. Both need `bunx wrangler login` with an account that may edit the Worker.

## First-time setup

These steps are done once, in this order. Steps 1 to 4 were done on 24 December 2026, from `develop`. The owner still has to do steps 5 and 6, before the tag of the first release, because publishing the release starts the deploy.

1. **Worker.** In a checkout of `main`: `bun ci`, `VITE_SITE_URL=https://lumiopos.com bun run build`, `bunx wrangler login`, `bunx wrangler deploy`. This makes the Worker, because the token of step 5 cannot. It has no address yet.
2. **Zone settings.** Turn Web Analytics off (Web Analytics, Manage site, Disable) and Email Address Obfuscation off (Security, Settings). Both change the page on its way, and the check of the live page then fails. Cloudflare turns Web Analytics on by itself for a free zone, even while its setting reads off. Turn it off all the same, and give it a minute. Check that Always Use HTTPS is on, because the redirect of step 4 covers `https://` only.
3. **Address.** In the Worker `lumio-site`, add the custom domain `lumiopos.com`. Cloudflare makes the DNS record and the certificate.
4. **`www`.** Add the proxied DNS record `www`, type AAAA, content `100::`, which stands for no server. Then add a Redirect Rule from the template "Redirect from WWW to root" with status 301.
5. **Token.** Make an [account API token](https://developers.cloudflare.com/workers/authorization/workers/) with the role Editor on the Worker `lumio-site` only. It can deploy and roll back, and it cannot change addresses or other Workers.
6. **GitHub.** Add a tag ruleset for `v*` that lets only the repository admins create, change and delete such a tag. Then make the environment `production`, allow only the tags `v*` in it, and save the secrets `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` there.

Then tag and publish the release, and check in a browser that `/`, `/daftar`, an unknown address and `www.lumiopos.com` do what this page says, and that the console shows no error.
