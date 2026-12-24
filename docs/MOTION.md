# Motion

Durations and easings are tokens in `src/styles/motion.css`. This page says which one goes where, and what moves in each section.

## 1. Press and hover recipe

For buttons, links and cards. CSS only.

| Part | Hover | Press | Tokens |
|---|---|---|---|
| Button | Background changes to its `hover` token. It does not move. | Background changes to its `pressed` token, and the button shrinks to 98%. | `--duration-fast`, `--ease-out` |
| Text link | Color or underline only. | Nothing extra. | `--duration-fast`, `--ease-out` |
| Card that is a link or a button | Rises 2px. | Returns to 0. | `--duration-base`, `--ease-out` |
| Card that only holds text | Nothing. A card that reacts looks clickable. | Nothing. | none |

```css
.button {
  transition:
    background-color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);
}

/* Touch screens keep `:hover` after a tap, so hover styles are only for a real pointer. */
@media (hover: hover) {
  .button:hover {
    background-color: var(--color-action-primary-hover);
  }
}

.button:active {
  background-color: var(--color-action-primary-pressed);
  transform: scale(0.98);
}

.cardLink {
  transition: transform var(--duration-base) var(--ease-out);
}

@media (hover: hover) {
  .cardLink:hover {
    transform: translateY(-2px);
  }
}

.cardLink:active {
  transform: none;
}
```

- `:active` comes after `:hover`.
- Color is the one exception to "transform, opacity and clip-path only". It repaints a small control, not the page.
- Do not transition `box-shadow`, `width`, `height` or `all`.
- The focus ring appears at once. Never transition it.
- Reduced motion needs no extra code: `motion.css` shortens every transition.
- Do not put a hover movement on the same element as `<Reveal>`. Put it on the child.

## 2. Rules

Motion tells the story of the shop: it opens, it gets busy, the numbers add up, it closes.

1. One signature moment per section. The heading rises line by line, and everything else is still or uses the plain reveal.
2. An entrance plays once. Scrolling back does not replay it.
3. One quiet movement at a time. `useAmbient` gives it to the one section in the middle of the screen, and pauses the others. It plays once and ends within five seconds. Longer or endless movement needs a stop button (WCAG 2.2.2). The hero moves for as long as any of it is on screen, also next to that section, and has no such button.
4. The last frame is the Figma frame. Every movement ends exactly there, and one that repeats passes it in every round.
5. Illustrations are never redrawn or recolored. A layer gets `transform`, `opacity` or `clip-path`, nothing else, except the order of the two customers in the hero.
6. Orange marks what matters, so motion does the same: the thing that moves is the point of the section.
7. In the hero only the headline enters. The text and the buttons never start hidden: the largest paint must not wait for an animation.
8. A moment starts when most of it is on screen, and shows its result within about a second. At reading speed a card is gone after two.
9. The footer has no reveal. A thin last block may never reach the trigger line.

### Tokens

| Token | Value | Use |
|---|---|---|
| `--duration-fast` | 120ms | Press and hover |
| `--duration-base` | 200ms | Menus, state changes, old page leaving |
| `--duration-slow` | 400ms | Small parts: check mark, PIN dot, badge |
| `--duration-reveal` | 600ms | Sections and artwork entering |
| `--ease-out` | | Everything that enters |
| `--ease-in-out` | | A part that travels from one place to another |
| `--ease-spring` | | Small parts only, never text |

A few signature moments are longer than 600ms. Their length is written in the module of that section, because no other place uses it.

## 3. What each section does

Layer names are those in `src/assets/illustrations/`. "Final" means the Figma frame. With reduced motion every section shows "final" from the start. "Share" is how much of the element must be on screen; the lowest 8% of the screen does not count, unless a trigger says otherwise.

### Headings

| | |
|---|---|
| What | The large heading of every section, and the headline of the hero. Each line rises from behind its own lower edge. |
| Trigger | The heading is scrolled into view. In the hero: the first paint, with CSS alone, so it waits for no script. |
| Timing | 800ms per line, 100ms apart, `--ease-out`. From the sixth line on, lines arrive together. |
| Text below it | The plain reveal, when it comes into view itself. In the final call to action it is still, like the button next to it. |
| A phone on its side | The headline of the hero is still. It has no room for its three lines there, so it wraps freely. |

### Hero

The only section that keeps moving. It has no stop button, by choice, so it does not meet WCAG 2.2.2. A visitor who asks the system for less motion gets the still artwork.

| | |
|---|---|
| Story | Two sales of 18s, one for each customer, on repeat. It starts with the Figma artwork. |
| 0s to 4s | The cashier taps "Bayar". The screen shows the QR code, the customer holds up a phone, and the payment succeeds. |
| 4s to 8s | The customer takes the coffee, turns and walks out to the right. The cashier waves, and starts a new order. |
| 8s to 15s | The customer who waited steps to the counter and orders. The cashier taps five times. With each tap a circle marks the place, the product turns orange, and the order gets a line and a new total. The first customer comes back from the right and gets in line. |
| 15s to 18s | The cashier lifts the next coffee. |
| 18s to 36s | The same again, with the other customer. The last frame is the artwork, so nothing jumps. |
| Built with | `story.ts` holds all times. The three people are Lottie animations, `hero-cashier.json` (18s), `hero-customer.json` and `hero-next-customer.json` (36s) in `src/assets/animations/`, made from the Figma artwork in Lottie Creator. Both customers do the same, 18s apart. The screen, the tapping arm and the ways of the customers use the Web Animations API, and one of these animations is the clock of the people. |
| Start | When any of the scene is on screen, the page has loaded and the browser is idle. Only then the player, the animations and the pictures of the sale download. Until then, and when one of them fails, the still artwork is there. |
| Stop | When nothing of the scene is on screen. It goes back to the artwork, so the next time the story and the lamps start from the beginning. |
| Small screens | The artwork has no customers there. Each one walks in at the first turn, and again after a stop. A phone shows only an arm of whoever is at the counter. |
| Lamps | They sway once: 0°, 1.6°, -1°, 0.5°, 0°. 3s, 150ms apart. Their light goes on with a flicker, then breathes, with one short double dip every 9s. Not in Figma, so it exists only with motion on. |

A flicker can be harmful. Keep it to two dips in a second (WCAG 2.3.1 allows three flashes), on a small part of the screen, and never darker than half of the light.

### Problem

| | |
|---|---|
| Signature | The lamp goes on: `light` fades in. |
| Trigger | Half of the picture on screen, after 100ms. Once. |
| Tokens | `--duration-reveal`, `--ease-out`. One soft switch, no flicker. |
| Follow-up | Each check mark pops from 60%, `--duration-slow`, `--ease-spring`, when the seam of its card enters. 120ms apart from 48rem. The card does not move. |
| Ambient | `paper-1` to `paper-3` drift 6px and 2° and back, once, 4 to 5s, `--ease-in-out`. |

### Screens

| | |
|---|---|
| Entrance | Laptop, tablet and phone rise 24px onto the table, 100ms apart from 75rem. `--duration-reveal`, `--ease-out`. Share 50%. |
| Answer | From 75rem a caption brings its device to the front, 3% larger, `--duration-slow`. A pointer or keyboard focus previews it, a click keeps it. The caption presses to 98% like a button. |

### Feature cards

| | |
|---|---|
| Signature | Seven receipts print, Monday to Sunday, with `clip-path`. 60ms apart, `--duration-reveal`, `--ease-out`. Starts at a share of 25%. |
| Cash card | "Dihitung" counts for 600ms, then "Selisih" appears, and the warning 150ms later. From 75rem it starts 200ms late, because the receipts share its row. |
| Cup | `layers` fills from the bottom, 900ms, `--ease-in-out`, then the ice drops, 80ms apart. Share 30%. |
| PIN | The four filled dots appear one by one, 120ms apart. Share 60%. |
| Ambient | None. The section is dense already. |

### A day at the shop

| | |
|---|---|
| Signature | At 07.00 `shutter` goes up. At 21.30 it comes down and `lights` go on. |
| Trigger | Half of the artwork on screen. Panels that share a row start 200ms apart, in the order of the day; night starts 600ms after morning from 75rem. On a phone each panel starts when it is swiped in. |
| Tokens | Shutter 900ms, `--ease-in-out`. Lights `--duration-slow`, `--ease-out`. |
| Ambient | The clouds move 8px and back, once, 5s. |

### How it works

| | |
|---|---|
| Signature | From 48rem a line draws from step 1 to step 3 with the scroll. Its end stays at 60% of the screen height. |
| Trigger | `animation-timeline`, behind `@supports`. Other browsers draw it once, 1.2s. |
| End point | The code is uncovered from left to right after 150ms, then the "Kasir A terhubung" badge pops at 650ms. Share 60% of the whole screen, without the margin at the bottom, so the empty panel never waits in full view. |
| Rest | The example panels use the plain reveal. |

### Proof

| | |
|---|---|
| Signature | `magnifier-arm` moves over the receipt: from -7° at the shoulder to 0°. 1s, `--ease-in-out`. Share 60%. Once. |
| Rows | Plain `<Reveal>` per row. The figures do not count. |

### Final call to action

| | |
|---|---|
| Signature | The receipt comes out of the printer with the scroll, the total last. The button never waits for it. |
| From 48rem, on screens at least 720px high | The paper moves up behind the slot, with `animation-timeline`. It is complete before the section reaches the top, so a jump to `/#harga` shows all of it. Other browsers print it once, 1.6s. |
| Below 48rem, or lower than 720px | The receipt and the printer do not fit on one screen, so an animation would end before the printer is visible. The printer is `position: sticky` at the bottom of the screen instead, and the scroll pulls the paper out of it. Nothing is animated, and it works in every browser. After a jump to `/#harga` the top of the receipt is out, and scrolling shows the rest. |
| Low and wide, such as a phone on its side | The same, but the whole printer would fill the screen. Only its top 80px show until the page reaches its place. |

### Button to the top

Fades in and rises 8px, `--duration-base`, `--ease-out`, once 128px of the footer is on screen, and leaves the same way. A click scrolls smoothly to the top. With reduced motion it jumps.

### Mouse wheel

A wheel moves the page in steps. [Lenis](https://github.com/darkroomengineering/lenis) turns them into one glide (`src/lib/smoothWheel.ts`).

| | |
|---|---|
| Where | Only with a mouse or a trackpad, and not with reduced motion. It downloads after the page is ready, and never on a phone. |
| What ends a glide | A click, a key, the scrollbar, and a new page. |
| What stays with the browser | Keys, links to a section, sideways movement, the open menu, and every wheel movement while the page is zoomed in with two fingers. |

### Route changes

The old page fades out above the complete new page, `--duration-base`, `--ease-out`. Pixels that are the same on both pages do not change, so the header stays still. Section links on the same page scroll and do not fade. Styles: `src/components/motion/viewTransitions.css`.

### Traps

- A lazy image that `clip-path` hides completely counts as off screen, and the browser does not load it. Start at 99.5%, as the cup does.
- Write a scroll-driven animation on a pseudo-element or with a named timeline as longhands, or set `animation-timeline` after the shorthand, and check the built CSS. The minifier rewrites these.
- Watch a moment as a recording of a real scroll. Frames of a paused animation hide a wrong trigger and an image that is not loaded.

## 4. Rejected

| Idea | Why |
|---|---|
| Counting numbers on the seven receipts | A printed number does not change. Seven counters next to seven moving papers is noise. |
| Counting "Rp 199.000", "30 hari" and "7 hari" | The section asks for trust. A price should not run through wrong values. |
| PIN tiles that can be chosen | It looks like a sign-in and does nothing. A button must do what it promises. |
| A ripple or glow on the tablet | It would add artwork that Figma does not have. |
| A strong or steady flicker of the lamps | Unpleasant, and a risk for people sensitive to flashes. The hero has a mild one, see there. |
| Parallax and pinned sections | They take over the scroll and work badly on phones. A smooth wheel does not: the page still goes exactly as far as the wheel asks. |
| Text split into letters or words | Slower to read, and worse for screen readers. Lines are enough, and the text is one piece again after 1 to 1.3 seconds. |
| Lamps that swing all the time | They would draw the eye away from the coffee. |
| Hover effects on feature cards | They are not links. |
| Replaying entrances when scrolling back | The visitor is re-reading and should not wait again. |

## 5. Primitives

Import from `@/components/motion`. `observe` in `@/lib/observe` tells when an element is on screen. Hooks: `@/hooks/useReducedMotion`, `@/hooks/useMediaQuery`.

```tsx
<Reveal>…</Reveal>             // a div that rises 24px and fades in
<RevealGroup>…</RevealGroup>   // a ul whose items fade in 80ms apart, up to 8 steps
<RiseLines>{text}</RiseLines>    // inside a heading: its lines rise one after another
<Lines lines={lines} />        // the same for lines that are known beforehand, at the first paint
<CountUp value={1232000} format={formatRupiah} scene={scene} delay={0} duration={600} />

const { ref, scene } = useScene()        // 'idle' | 'waiting' | 'shown', plays once
const { ref, ambient } = useAmbient()    // 'on' | 'off', for the one quiet movement of a section
const reduced = useReducedMotion()
```

A custom entrance in a section:

```tsx
<ol ref={ref} className={styles.receipts} data-scene={scene}>
```

```css
:global(html[data-motion='on']) .receipts[data-scene='waiting'] .receipt {
  clip-path: inset(0 0 100% 0);
}

:global(html[data-motion='on']) .receipts[data-scene='shown'] .receipt {
  animation: print var(--duration-reveal) var(--ease-out) backwards;
}
```

How the start state stays safe:

- `idle` is what the first render shows, and it is the final state. That covers no JavaScript, late JavaScript, and prerendered HTML.
- After mount the observer measures once. Only a block below the screen becomes `waiting`. A block that is already visible stays `idle`, so it neither flashes nor delays the largest paint.
- The hidden style also needs `html[data-motion='on']`, which the script in the head of `index.html` sets when reduced motion is off.

`RiseLines` splits its text only for the length of the animation, so the HTML, search engines, copied text and a turned phone never meet the split. `Lines` stays split, so it is only for breaks that belong to the design. A section with a heading and a text below it uses `SectionIntro` from `@/components/ui`, which has both movements.

`CountUp` keeps the final text in the page for screen readers and for the width. The running number is drawn on top, aligned to the right, with tabular numerals, and is hidden from screen readers. It follows the `scene` of its parent, so several parts can start together.

### Why there are only two libraries

CSS does almost all of the plan: keyframes for the lamps, `animation-timeline` for the two scroll-linked moments, `position: sticky` for the receipt on phones, `--ease-spring` for the pops, and one small `requestAnimationFrame` loop in `CountUp`. So there is no `MotionProvider` and no `motion` package.

The first exception is the people in the hero. Eyes, arms and steam need shapes that bend and a timeline that someone can edit, and `lottie-web` plays that. The site uses its light build (SVG only, no expressions), and downloads it after the page is ready: about 65 KB compressed, with the three animations and the times of the story.

The second is the mouse wheel. CSS cannot smooth it, and `lenis` (7 KB compressed) knows the differences between browsers, wheels and trackpads. It is not used for anything else: links to a section use the smooth scroll of the browser, which also works on a phone.

## 6. References

The ideas in the third column are our own. They were prompted by the title, tags or description of these references, not by the animations, which **were not watched**. So the table does not say what a reference looks like.

| Reference | What was visible | Idea |
|---|---|---|
| [Print Reciept, Vysak A S for Myntra](https://dribbble.com/shots/5858619-Print-Reciept) | Title, and a description: after payment the user can ask for a printed receipt, and an animation gives feedback on the printing | Printing as the sign that something is finished: final call to action |
| "Interactive Add to Bag Receipt Unroll Animation", Waqar H. Syed, on [Interactive Receipt](https://dribbble.com/search/interactive-receipt) | Title only | Receipts that come out as paper: features |
| "Coca - POS Landing Page Animation", Sans Brothers, on [Pos Landing Page](https://dribbble.com/search/pos-landing-page) | Title and tags (animation, cashier, chart, restaurant) | None taken. Shows that the subject is common. |
| "KASA POS - Dashboard Interaction", Odama, on [Pos System](https://dribbble.com/tags/pos-system) | Title and tags (after effect, cashier, payment) | The tap on the tablet as the main action: hero |
| [Bento grid cards hover animations, Constantine Smirnoff](https://dribbble.com/shots/23760633-Bento-grid-cards-hover-animations) | Title | Considered and rejected: our cards are not links |
| [Micro animation on bento grid, Shojol Islam](https://dribbble.com/shots/23350394-Micro-animation-on-bento-grid) | Title and tags (micro-interaction, counter, Lottie) | One small movement per card, and one counter only |
| [Bento Animation, AI Sales CRM](https://www.behance.net/gallery/257357247/Bento-Animation-AI-Sales-CRM-SaaS-Landing-Page) | Title, and a description: five features in a bento grid, animated frame by frame | Each card explains its own feature |
| [Marketing Ops Assessment Landing Page, DARWIN.](https://dribbble.com/shots/27034161-Marketing-Ops-Actionable-Assessment-Landing-Page) | Description: reveal steps one at a time, one focus per state | The line that leads from step to step |
| [Mobile landing page scroll animations, Jeroen Rood](https://dribbble.com/shots/5436806-Mobile-landing-page-scroll-animations) | Description: scroll animation should be more subtle on small screens | Short distances, no parallax |
| [Coffee Break Animation, Kürşat Ünsal](https://www.behance.net/gallery/78806417/Coffee-Break-Animation) | Title, and the note that it is a looping character illustration | One calm character loop: hero |
| [Finexa Banking Platform](https://www.behance.net/gallery/232233127/Finexa-Banking-Platform-UIUX) | Tags and a description that mentions subtle motion | Confirms the calm direction |
