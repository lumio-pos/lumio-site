# Deployment

`bun run build` checks the types, builds the site into `dist/`, and renders every route to an HTML file. It stops with an error when a page fails to render. Any host for static files can serve `dist/`. No server code runs.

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

The host must serve `/daftar` from `daftar.html`, without the extension in the address. Many hosts do this by default or call it "clean URLs".

With `VITE_BACKOFFICE_URL` set, `daftar.html` and `masuk.html` only send the visitor on to the back office. A redirect (302) from the host is faster: `/daftar` to `/sign-up` and `/masuk` to `/sign-in` on the back office.

## Search engines

The build writes everything that can be in the files: a full HTML page, title and description, canonical address, sitemap, and structured data with the name, the logo and the prices (`src/lib/structuredData.ts`). All of it needs `VITE_SITE_URL`. After the first release:

1. Add the domain to [Google Search Console](https://search.google.com/search-console) and to [Bing Webmaster Tools](https://www.bing.com/webmasters), and send in `/sitemap.xml`. Google can take days to weeks to list a new site.
2. Check the address with the [Rich Results Test](https://search.google.com/test/rich-results). It will say that a rating is missing. Leave it that way until the page shows real reviews: invented ones are against Google's rules.
3. Let one address answer, with or without `www`, and redirect the other one to it (301).

## Hosting

### Not found

Serve `404.html` with status 404. If the host can only answer unknown addresses with `index.html`, the site still shows the not-found page, but only after the script has loaded, and with status 200.

Files under `/assets/` that do not exist must get a real 404, never an HTML page. After a new release an open tab can still ask for an old picture, and the site hides one that does not arrive.

### Caching

| Files | `Cache-Control` |
|---|---|
| `/assets/*` | `public, max-age=31536000, immutable` (the name changes with the content) |
| HTML | `no-cache` (the browser asks each time, and gets a 304 when nothing changed) |
| `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `og-image.png` | `public, max-age=86400` |

Compress HTML, JavaScript and SVG with Brotli, or gzip. Use HTTP/2 or HTTP/3, because the artwork is many small files.

### Security headers

```
Strict-Transport-Security: max-age=31536000
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Content-Security-Policy: default-src 'self'; script-src 'self' <hashes>; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
```

- `<hashes>`: the build prints them in the line "Inline scripts, for a Content Security Policy". They change when the script in `index.html` or the router version changes, so take them from the build that you publish. With an old hash, motion stops, broken images show an icon, unknown addresses show the landing page until the script has loaded, and React reports an error and draws the page again.
- `'unsafe-inline'` for styles is needed: the CSS is in the HTML, and the artwork gets its position from `style` attributes.
- `data:` for images is needed: small parts of the artwork are inside the HTML and the script.
