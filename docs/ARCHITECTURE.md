# Architecture

The marketing site of Lumio. Vite, React, TypeScript, TanStack Router (file-based), CSS Modules. Bun is the package manager and runtime. The build writes every page to an HTML file, and a host for static files serves them: see [DEPLOYMENT.md](DEPLOYMENT.md).

## Sources of truth

| What | Where |
|---|---|
| Page design | Figma `Site Lumio`, page "Landing page": desktop 1440 (`8:156`), mobile 390 (`12:1742`), sticky CTA (`14:2854`). Every measure and text is in [DESIGN_SPEC.md](DESIGN_SPEC.md). |
| Tokens and components | Figma `Lumio Design System` |
| Illustrations | Figma `Lumio Ilustration`, frame "Site", plus spot, scene and hero art |

The design has one page. `/daftar`, `/masuk`, `/syarat-layanan`, `/kebijakan-privasi` and the not-found page have no Figma design. They exist because the design links to them, and they reuse design system parts only.

## Folders

```
src/
  routes/            File-based routes. Thin: head metadata, redirects, and which page to render.
  layouts/           SiteLayout: skip link, header, outlet, footer, mobile sticky CTA.
  pages/
    landing/
      LandingPage.tsx
      sections/<name>/   One folder per Figma section: <Name>.tsx, <Name>.module.css, local parts.
    status/          Pages without a Figma design (not open yet, being written, not found).
  components/
    ui/              Design system components. Names and variants match Figma.
    motion/          Reveal, CountUp and other motion primitives.
    illustration/    Illustration: renders the layered artwork.
  content/           All copy and data shown on the page, typed. No copy in components.
  hooks/             Shared hooks.
  lib/               Helpers without markup: config, page head, navigation effects, class names.
  styles/            Tokens, motion tokens, fonts, base styles.
  assets/            Artwork, animations and screenshots. `source/` holds the exports from Figma, a script writes the rest.
  main.tsx           Starts the page in the browser. main.server.tsx renders the pages during the build.
public/              Copied as it is: icons, link preview picture, licenses. The build completes `_headers`.
worker/              The answer of Cloudflare for a file that is not there.
scripts/             prerender (part of the build), build-illustrations and build-screens (run by hand).
tests/e2e/           Playwright tests.
```

Import direction: routes > layouts, pages > components > hooks, lib, styles. `components/ui` never imports from `pages`. Sections never import each other.

## Styling

- CSS Modules next to the component. No inline styles, except for CSS custom properties that carry data (for example `--bar-height`).
- Every color, radius, spacing step and text style is a token from `src/styles/tokens.css`. No raw hex values. A layout measure that Figma sets outside the spacing scale (for example a 456 px column) is a literal in the module.
- `tokens.css` holds only the tokens that something uses. Copy the next one from Figma when you need it.
- Product code uses semantic tokens (`--color-text-primary`). Primitive tokens (`--orange-200`) are for the marketing surfaces where Figma binds the primitive.
- Shared components wrap their CSS in `@layer ui`, with `@layer tokens, base, ui;` as the first line of the file. Sections and layouts use no layer, so their `className` always wins.
- Text at a fixed Figma width can wrap while the fallback font shows. Let short texts size themselves.
- Mobile first. Breakpoints: `48rem` (768, tablet) and `75rem` (1200, desktop). Use `@media (width >= 48rem)`. The header, menu, hero, footer and sticky call to action change together at `54rem`, where the full navigation fits. A section may add a width of its own when its content asks for it; the reason stands next to it.
- Figma gives 390 and 1440. Between them, layouts adapt fluidly. At 390 and 1440 they match Figma to the pixel.
- Content width is 1216, gutters are 16 on mobile and 112 at 1440. Above 1440 the content stays 1216 and full-bleed surfaces stretch.

## Text

`<Text as variant>` applies a text style. Site variants switch from the mobile to the desktop size at `75rem`.

`display` 46/50 to 80/84, `heading` 34/40 to 52/58, `subheading` 22/28 to 28/36, `figure` 52/56 to 72/76, `lead` 17/28 to 20/32, and the design system styles `title-l`, `title-m`, `title-s`, `body-l`, `body-m`, `label`, `caption`.

Three mobile texts use the desktop subheading (28/36) in Figma: the tablet code, and "Lumio" and "Rp 0" on the receipt. Set `font: var(--text-site-desktop-subheading)` there.

## UI components

Names match Figma. Each has only the variants and states that the site uses; add one from the design system when a page needs it. All live in `src/components/ui/` and are exported from their own file.

```ts
Button:       variant 'primary' | 'secondary' | 'ghost' | 'on-brand', size 'small' | 'large', fullWidth
ButtonLink:   the same props plus the props of TanStack Link (to, hash, ...)
NavLink:      a text link, with the props of TanStack Link
Brand:        logo and name; Logo: the mark alone
Container:    as; the content width and the gutters
Text:         as, variant
Icon:         name, size 16 | 24; decorative
Badge:        children; tone Success
StatusBanner: children; tone Warning
TextField:    label, value; a picture of a filled field, plain text for assistive technology
StaffTile:    initials, name, role; a picture, not a control
PinDots:      length, filled
```

## Illustrations

Each Figma illustration is split into its own named layers (`lamp-1`, `cashier`, `tapping-arm`, ...) by `scripts/build-illustrations.ts`. The artwork is never redrawn, recolored or restyled. Layers stack on the original canvas, so motion moves a layer and nothing else.

```tsx
<Illustration name="hero-desktop" layerClassName={{ 'lamp-1': styles.lamp }} />
```

Always decorative (`alt=""`, `aria-hidden`). The screenshot inside `DeviceTablet`, `DevicePhone` and `DeviceLaptop` can have an `alt`.

To update artwork, export the component from Figma as SVG, replace its file in `src/assets/illustrations/source/`, and run `bun run build:illustrations`. An export leaves out what lies wholly outside the canvas, and the hero shows that on a wide screen: keep the paths `Edge_1` to `Edge_11` in `hero-desktop.svg`, or take their outlines from Figma again. The final call to action uses single layers as files, because its receipt holds real text.

## Screenshots

The three product screens come from the components `Screenshot/Kasir sell`, `Screenshot/Owner home` and `Screenshot/Back-office home` in the Figma file `Site Lumio`. The PNG exports are in `src/assets/screens/source/`; `bun run build:screens` writes the AVIF and WebP files. The people, shops and numbers in them are examples.

The hero also shows one sale, step by step. Its screens are `Screenshot/Kasir sell, empty order`, `Kasir sell, 2 items` to `4 items`, `Kasir pay, QRIS` and `Kasir pay, received`. The first one shows the illustration `Spot/Empty cart`, the last one `Spot/Payment success`. The design system has no pattern for a payment by QRIS, so the last two are our own layout of its components. They must follow the app when it has these screens. The QR code is a drawing that no reader accepts.

`src/assets/animations/` holds the cashier and the two customers of the hero as Lottie files. Their source is the document `lumio-hero` in the Lottie Creator account of the owner. They are drawn over the still artwork, so when that artwork changes in Figma, the animations must be made again. They last as long as the story in `story.ts`, which moves everything else: a change of the times there needs the same change in Lottie Creator. `HeroScene.tsx` (cashier) and `story.ts` (customers) say which part of each animation covers its still layer.

`public/og-image.png` (1200x630) is a picture of the hero artwork with the logo and the headline. It is made by hand, so replace it when the headline changes. `favicon.svg`, `favicon.ico` (Google does not list SVG among the formats it shows) and `apple-touch-icon.png` come from `src/assets/logo/`.

## Motion

- CSS, plus the small primitives in `src/components/motion`. Two libraries download after the page is ready: `lottie-web` for the people in the hero, and `lenis` for a smooth mouse wheel. The plan per section and the reasons are in [MOTION.md](MOTION.md).
- Animate `transform`, `opacity` and `clip-path` only. One exception: the two customers in the hero change their `z-index` when they swap places.
- Durations and easings are tokens in `src/styles/motion.css`.
- With `prefers-reduced-motion: reduce`, every section renders its final state, which is the Figma state. Visual comparison runs in this mode.
- Content is never hidden when JavaScript is off or late. The hidden start state of a reveal applies only under `html[data-motion='on']`.
- Ambient movement plays once, ends within five seconds (WCAG 2.2.2), and never runs in two sections at the same time. The hero keeps moving without a stop button, by choice.

## Routing

- Internal navigation uses `NavLink` and `ButtonLink` only, both made from the router's `Link`. Section links use `hash`: `fitur`, `sehari-di-toko`, `cara-mulai`, `harga`. As in the Figma prototype, "Harga" goes to the final call to action.
- Registration and sign-in live in the web back office (`lumio-web`). Every such link goes to `/daftar` or `/masuk`, which redirect to `VITE_BACKOFFICE_URL` when it is set. This keeps the address in one place.

## Copy

Indonesian, exactly as in Figma. The writing rules are on the Get Started page of the design system: everyday words, "kamu", sentence case, `Rp 12.500`. Never invent customers, quotes, numbers or legal text. Testimonials render only when `content/testimonials.ts` has approved entries.

The price, the trial button and the note about signing up appear in several sections. They are written once, in `content/offer.ts` and `content/navigation.ts`.

## Code

- No `any`. No default exports, except where a tool requires one.
- Components render without touching `window` or `document`, so the page can be prerendered.
- Comments say why, not what.
- A component moves to `components/` when a second section uses it.

## Checks

The list is in [CLAUDE.md](../CLAUDE.md#checks), and CI runs it for each pull request.

The tests run in Chromium. The page was also compared with Figma in Firefox 162 and in Playwright's WebKit, with motion. Safari itself and real phones are not tested yet.
