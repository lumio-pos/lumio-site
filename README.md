# lumio-site

The marketing site of Lumio, a point-of-sale app for coffee shops, eateries and stores in Indonesia. One landing page and a few small pages, in Indonesian, built from the Figma file `Site Lumio`. The build is a folder of static files.

## Start

You need [Bun](https://bun.com) 1.5 or later. Node.js is not needed.

```
bun install
bun run dev          # http://localhost:5173
```

| Command | What it does |
|---|---|
| `bun run build` | Checks the types and writes the site to `dist/` |
| `bun run preview` | Serves `dist/` |
| `bun run typecheck`, `bun run lint` | Checks the code |
| `bun run test:e2e` | Tests the build in `dist/` in a browser. The first time, run `bun --bun x playwright install chromium`. In another browser: `E2E_BROWSER=webkit bun run test:e2e` (or `firefox`). |
| `bun run build:illustrations`, `bun run build:screens` | Writes the artwork and the screenshots again after a new export from Figma |

## Settings

Copy `.env.example` to `.env`. Both values may stay empty.

| Variable | What it is |
|---|---|
| `VITE_BACKOFFICE_URL` | Address of the back office, where people register and sign in. Empty: `/daftar` and `/masuk` say that they are not open yet. |
| `VITE_SITE_URL` | Address of this site, for search engines and link previews |

They are read during the build, so a change needs a new build.

## Structure

```
src/routes/       One file per address
src/pages/        The pages. The landing page has one folder per section.
src/layouts/      Header, footer, mobile menu, sticky button
src/components/   Shared parts: ui, illustration, motion
src/content/      All texts
src/styles/       Tokens and base styles
```

## Common changes

**Change a text.** Every text is in `src/content/`, one file per section. The price is in `offer.ts`, and links and button labels are in `navigation.ts`. The text comes from Figma, so change it there too.

**Add a page.**

1. Add its text to `src/content/`.
2. Add `src/routes/<address>.tsx`. `syarat-layanan.tsx` is a short example.
3. Run `bun run dev` once. It adds the page to `src/routeTree.gen.ts`, which belongs in the commit.
4. Link to it from `src/content/navigation.ts`.

The build finds the page by itself and writes `<address>.html`.

**Add testimonials.** Only real quotes, names and photos that the owner has approved in writing. Put the photo (square, at least 96 px) in `src/assets/testimonials/`, import it in `src/content/testimonials.ts`, and add an entry to the list. The section appears as soon as the list has one entry. The layout is made for three.

## Documents

- [Architecture](docs/ARCHITECTURE.md): sources of truth, folders, rules for styles and code
- [Design spec](docs/DESIGN_SPEC.md): every measure and text from Figma
- [Motion](docs/MOTION.md): what moves, when, and why
- [Deployment](docs/DEPLOYMENT.md): hosting, caching, security headers

## Licenses of others

The font is Plus Jakarta Sans (SIL Open Font License 1.1) and the icons are Phosphor Icons (MIT). Their texts are in `public/licenses/`. The build adds those of the packages in the script.
