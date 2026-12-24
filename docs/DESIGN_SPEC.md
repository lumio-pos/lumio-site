# Design spec

Measured from Figma `Site Lumio` (`rxeRIw6wfwE05GZaNxiDE2`), page `0:1`, with read-only scripts. Values are Figma's own, not taken from screenshots, unless a line says "render".

## How to read this

- **D** = desktop frame 1440. **M** = mobile frame 390. Sizes in px. `W x H`.
- `x,y` is relative to the **parent named in the row**. "Section x,y" is relative to the section's top left.
- Padding is `top / right / bottom / left`.
- `⏎` = a line break typed by hand. No `⏎` = the text wraps by itself. "2 lines" = how it wraps in Figma at that width.
- `*` after a number = a literal in Figma, no variable bound. Everything without `*` in padding and gap is bound to `space/N`.
- Radius: `r24*` = 24 typed as a number. Figma binds radius variables only inside library components. The same value exists as a token (`--radius-24` and so on), except where noted.
- Colors are Figma variable names. CSS: `text/primary` = `--color-text-primary`, `orange/500` = `--orange-500`.
- **No raw hex exists on page `0:1`.** Every solid fill and stroke is bound to a variable, artwork included.
- No annotations and no hidden layers on the page.
- Checked again on 24 December 2026, after an update of the Figma file: logo in header, receipt and footer, shorter final section with new artwork, light footer, name in the PIN row. All other texts and sizes are the same. The site differs only in the mobile sign-up note, see A1 and A2 in section 12.
- Changed in Figma on 24 December 2026, at the request of the owner: the three fact cards on the counter of the mobile hero are gone and the counter shows its ornament. The hero is 251 shorter, so every mobile section below it moved up by 251. The version before it is saved in Figma as "Before: remove fact cards from mobile hero".

### Text styles

Plus Jakarta Sans. All page text uses a style, there are no local overrides.

| `<Text as>` | Figma style M | Figma style D | Weight | Letter spacing |
|---|---|---|---|---|
| `display` | Site/Mobile/Display 46/50 | Site/Desktop/Display 80/84 | 800 | -2.5% |
| `heading` | Site/Mobile/Heading 34/40 | Site/Desktop/Heading 52/58 | 800 | -2% |
| `subheading` | Site/Mobile/Subheading 22/28 | Site/Desktop/Subheading 28/36 | 700 | -1% |
| `figure` | Site/Mobile/Figure 52/56 | Site/Desktop/Figure 72/76 | 800 | -2.5% |
| `lead` | Site/Mobile/Lead 17/28 | Site/Desktop/Lead 20/32 | 400 | 0 |
| `title-l` / `title-m` / `title-s` | 22/28, 18/24, 14/20 | same | 600 | 0 |
| `body-l` / `body-m` | 16/24, 14/20 | same | 400 | 0 |
| `label` | 16/20 | same | 600 | 0 |
| `caption` | 12/16 | same | 600 | 0 |

### Scales in the design system

- Space: 0 2 4 8 12 16 20 24 32 40 48 64. Nothing above 64.
- Radius: 8 12 16 24 full(999). Control height: 40 48 56. Icon: 16 20 24.

### Page map

| Section | D y | D height | M y | M height | Surface |
|---|---|---|---|---|---|
| Hero | 0 | 940 | 0 | 1023 | `orange/50` |
| Problem and solution | 940 | 1084 | 1023 | 1624 | `bg/inverse`, then D `bg/app` |
| Features | 2024 | 2224 | 2647 | 3237.2 | `bg/app` |
| A day in the shop | 4248 | 864 | 5884.2 | 765.33 | `bg/surface` |
| How it works | 5112 | 971.41 | 6649.53 | 1479.12 | `bg/app` |
| Social proof | 6083.41 | 1212 | 8128.65 | 1720.31 | `bg/surface` |
| Final call to action | 7295.41 | 766 | 9848.96 | 1162 | `orange/500` |
| Footer | 8061.41 | 292 | 11010.96 | 616 | `orange/50` |
| Page | | 8353.41 | | 11626.96 | |

### Interactions wired in Figma

All are click, scroll to node, animated 400 ms, ease out.

| Trigger | Goes to |
|---|---|
| Header nav (D) and footer "Produk" links (D, M): Fitur | Features |
| same: Sehari di toko | A day in the shop |
| same: Cara mulai | How it works |
| same: Harga | Final call to action |
| Hero button "Lihat cara mulainya" (D, M) | How it works |

Nothing else has an interaction: not Masuk, any "Coba gratis" button, the mobile menu button, Daftar, Syarat layanan or Kebijakan privasi. There is no open state for the mobile menu. The only scroll container is the mobile timeline (horizontal). No layer is set to fixed.

### Logo

Component set `272:265` in the design system. A `neutral/900` tile with five `neutral/400` dots and one lit dot in `orange/500`, the same on light and dark surfaces. Sizes 48 and up have a bevel, 16 to 40 are flat: "Pick a Size instead of resizing, do not recolor."

| Where | D | M |
|---|---|---|
| Header | 40 | 32 |
| Receipt | 40 | 40 |
| Footer | 80 | 80 |

---

## 1. Hero and header

D `8:157`, M `12:1743`. Surface `orange/50`, clips.

### Header

| | D `8:509` | M `12:1744` |
|---|---|---|
| Box | 0,0 1440x80, over the illustration, no fill | 0,0 390x72, no fill |
| Padding | 0 / 112* / 0 / 112* | 12 / 16 / 12 / 16 |
| Alignment | space between, centered vertically | same |
| Left | Logo 112,20 40x40, gap 12, wordmark 82x36, gap 48, nav (gap 32) | Logo 16,20 32x32, gap 12, wordmark 65x28 |
| Right | Masuk, gap 8, Coba gratis. Group 1116,20 212x40 | Coba gratis 192,16 122x40, gap 12, menu button 326,12 48x48 |

| Text | Style | Color |
|---|---|---|
| Lumio (wordmark, real text) | `subheading` | `text/primary` |
| Fitur · Sehari di toko · Cara mulai · Harga (D only) | `label` | `text/primary` |
| Masuk (D only) | Button | `text/primary` |
| Coba gratis | Button | `text/on-primary` |

- Masuk: `Button` Ghost, Small, 82x40. Coba gratis: `Button` Primary, Small, 122x40.
- M menu button: 48x48 hit area, three bars 22x2.5, r1.2*, `text/primary`, at x13, y16 / 23 / 30.

### Text and actions

| | D `8:852` | M `12:1759` |
|---|---|---|
| Position | Section 112,128, 512x460 | Section 0,72, 390x498, padding 24/16/16/16 |
| Headline group to actions | gap 32 | gap 24 |
| Headline to lead | gap 24 | gap 16 |
| Headline box | 466x252 | 358x150 |
| Lead box | 512x96 (3 lines) | 358x112 (4 lines) |
| Buttons | Row, gap 12, at section y 532. 211x56 and 212x56 | Stacked, gap 12, both 358x56 |
| Note under buttons | none | gap 12, 358x20 |

| Text | Style | Color |
|---|---|---|
| Toko ramai,⏎hitungan⏎tetap beres. (D and M) | `display` | `text/primary` |
| Aplikasi kasir untuk kedai kopi, rumah makan, dan toko. Pesanan, pembayaran, stok, dan laporan tercatat di satu tempat, juga saat internet mati. | `lead` | `text/primary` |
| Coba gratis 30 hari | `title-m` in Button | `text/on-primary` |
| Lihat cara mulainya | `title-m` in Button | `text/primary` |
| Tanpa kartu kredit, cukup daftar lewat email. (**M only**) | `body-m` | `text/secondary` |

- Buttons: `Button` Primary Large, and `Button` Secondary Large (`bg/surface`, `border/control` 1 inside). On M they fill the width.

### Illustration

| | D | M |
|---|---|---|
| Component | `Illustration/Site/Hero desktop` 1440x940 at 0,0, scale 1 | `Illustration/Site/Hero mobile` 390x470 at 0,0 of a **390x364 clip frame** at section 0,570. Below it comes the counter front, see there |
| Order back to front | wall, backdrop, lamps, shelves, cashier, counter, floor, counter-top, tablet, Tablet screen, tapping-arm, customers | backdrop, lamps, shelves, cashier, counter, tablet, Tablet screen, tapping-arm |
| Tablet screen | 669,481 282x176.25, r9*, clips, holds `Screenshot/Kasir sell` | 21,209 174x108, r9*, holds the screenshot at 174x108.75 |

D positions, section space:

| Layer | x,y | W x H |
|---|---|---|
| backdrop (`orange/100`) | 620,168 | 1100x900, runs off the right and bottom |
| lamps | 748.6,0 | 672.8x268.9 |
| shelves | 700,296.6 | 750x131.15 |
| cashier | 1046.7,424.1 | 187.7x451.9 |
| counter: top `neutral/900` | 0,690 | 1440x26 (edge `neutral/800` 0,710 1440x6) |
| counter: front `orange/500` | 0,716 | 1440x168, ornament `orange/400` and `orange/600` 2.47,720.47 1435.06x139.06 |
| counter: foot `orange/600` | 0,864 | 1440x20 |
| floor `orange/200` | 0,884 | 1440x70, cut at 940 |
| counter-top (plant) | 35.53,618.5 | 44.95x71.5 |
| tablet | 660,472 | 300x218 |
| tapping-arm | 920.98,573.28 | 151.84x80.88 |
| customers | 1198.33,488.5 | 301.67x435.5, runs 60 past the right edge |

M positions, illustration space (add 570 for section y):

| Layer | x,y | W x H |
|---|---|---|
| backdrop | -60,56 | 560x520 |
| lamps | 63.2,0 | 265.6x108.8 |
| shelves | 24,110.7 | 136x73.05 |
| cashier | 248.4,169.2 | 120.4x289.9 |
| counter top `neutral/900` | 0,340 | 390x18 |
| counter front `orange/500` | 0,358 | 390x112, ornament 1.34,365.34 387.32x36.32. Only the first 6 show |
| tablet | 12,200 | 192x140 |
| tapping-arm | 167.77,264.89 | 97.36x51.89 |

Overlaps: the counter covers the lower body of the cashier. The tapping arm lies over the tablet screen. D: customers stand in front of the counter and floor. The header lies over the lamp cables.

### Counter front (**M only**, `72:2952`)

Section 0,934, 390x89, `orange/500`, clips. It continues the counter of the illustration above it, so there is no visible seam.

It holds a second instance of `Illustration/Site/Hero desktop` (`72:2953`) at -195,-388.92, scaled by 39/72 to 780x509.17, because the mobile artwork has one row of ornament and no foot. The pattern is the same one, on tiles of 72 on D and 39 on M. What shows:

| Part | Section y | Height |
|---|---|---|
| Ornament, two rows of 39, `orange/400` and `orange/600` | 934 | 78 |
| Rest of the front, `orange/500` | 1012 | 1.08 |
| Foot `orange/600` | 1013.08 | 9.92 |

The next section follows directly at 1023.

### D and M differ

- M only: the note, the menu button. D only: nav links, Masuk, customers, floor, plant.

---

## 2. Problem and solution

D `8:900`, M `12:2019`.

### Layout

| | D | M |
|---|---|---|
| Surface | Top block `bg/inverse` 0,0 1440x792. Bottom block `bg/app` 0,792 1440x292 | One block, `bg/inverse` |
| Padding | Top 96*/112*/0/112*. Bottom 0/112*/96*/112* | 64/0/64/0, gap 32 |
| Story | Row 1216x520 at 112,96, space between, centered vertically | Text, then illustration, stacked |
| Story text | 500 wide, section y 209, gap 24 | 358 wide, padding 0/16, gap 16 |
| Lead width | **480** (heading is 500) | 358 |
| Cards | Two rows of three. Card 389.33, gap 24 | Three pairs stacked, gap 16, padding 0/16 |

D: story to problem cards is gap 40, cards start at section y 656. Problem cards end exactly on the surface change (y 792), solution cards start there. M: a pair is one block, no gap between problem and solution.

### Text

| Text | D | M | Color |
|---|---|---|---|
| Yang bikin capek bukan jualannya, tapi hitungannya. | `heading`, 3 lines | `heading`, 3 lines | `text/on-inverse` |
| Toko sudah tutup, tapi nota masih menumpuk dan uang di laci belum cocok. Kalau malammu sering begini, Lumio dibuat untukmu. | `lead`, 3 lines | `lead`, 4 lines | `neutral/300` |
| Problem text | `title-l` | **`title-m`** | `text/on-inverse` |
| Solution title | `subheading` | `subheading` | `text/primary` |
| Solution text | `body-l` | `body-l` | `text/secondary` |

| Problem | Solution title | Solution text |
|---|---|---|
| Uang di laci kurang, entah di mana selisihnya. | Selisih kas ketahuan | Saat tutup shift, Lumio membandingkan uang yang kamu hitung dengan yang seharusnya ada. |
| Internet putus pas antrean lagi panjang. | Kasir jalan terus | Transaksi tersimpan di tablet sampai 7 hari, lalu terkirim sendiri begitu tersambung lagi. |
| Susu habis baru ketahuan waktu ada yang pesan. | Tahu sebelum kehabisan | Stok bahan berkurang setiap ada penjualan, dan kamu diberi tahu saat mulai menipis. |

### Cards

| | D | M |
|---|---|---|
| Problem | 389.33x136, `neutral/800`, r24/24/0/0*, padding 32/32/48/32 | 358x112, same fill and radius, padding 24/24/40/24 |
| Solution | 389.33x196, `bg/surface`, r0/0/24/24*, padding 48/32/32/32, gap 8, **border `border/default` 1 inside, all four sides** | 358x172, `bg/surface`, r0/0/24/24*, padding 40/24/24/24, gap 8, **no border** |
| Check circle | 48x48 at 32,-24 of the solution card, `orange/500`, full, icon 24 | 40x40 at 24,-20, same, icon 24 |

- Check circle: absolute, centered on the seam between the two cards, drawn above both. Icon `Icon/Check`, fill override `text/on-primary`.
- D cards in a row share one height. The middle solution text has 2 lines, the others 3.

### Illustration: `Illustration/Site/Problem night` (680x520)

| | D | M |
|---|---|---|
| Position | Section 648,96, scale 1 | 408x312 (scale 0.6) at -9,-10 of a 390x300 clip frame at section 0,344 |
| Lamp cable | Extra rectangle `9:637`, section 986.8,0 2.4x98, `neutral/800`. It joins the lamp to the top of the section and overlaps it by 2 | none. The artwork's own cable starts at the top of the clip frame |

Layers: backdrop, window, clock, light, lamp, owner, desk, papers, notebook, calculator, coins, arms, loose. D positions inside the artwork: lamp 286,0 108x121. light 194,118 292x270. owner 252.78,190.1 143.32x213.2. arms 252.78,259.88 174.95x134.23. clock 520,140 80x80. loose (flying receipts) 230.67,191.92 409.83x147.28.

---

## 3. Features

D `9:638`, M `12:2195`. Surface `bg/app`.

### Layout

| | D | M |
|---|---|---|
| Section padding | 64/112*/120*/112* | 64/16/64/16 |
| Gap between blocks | 48 | 32 |
| Header | Row 1216x116, space between, **bottom aligned**. Lead 488 wide at x 728 | Stacked, gap 16 |

| Text | Style | Color |
|---|---|---|
| Tiga layar,⏎satu catatan. (D and M) | `heading` | `text/primary` |
| Kasir menjual dari tablet, kamu memantau dari HP, dan toko diatur lewat web. Semuanya membaca data yang sama. | `lead`, 3 lines | `text/secondary` |

### Three screens, D (`9:642`)

Stage 1216x744 at section 112,228, `orange/200`, r24*, clips. Captions below, gap 24.

| In the stage, back to front | x,y | W x H | Style |
|---|---|---|---|
| Backdrop | 148,56 | 920x900 | `orange/100`, r300* |
| Table top | 0,676 | 1216x16 | `neutral/900` |
| Table front | 0,692 | 1216x52 | `orange/500` |
| Laptop (`Device/Laptop`, scale 1) | 138,86 | 940x592 | |
| Tablet (`Device/Tablet`, scale 0.86) | 40,325 | 550.4x350.88 | |
| Phone (`Device/Phone`, scale 0.98) | 936,182 | 227.36x493.92 | |

The tablet covers the lower left of the laptop, the phone its right edge. No shadows.

Captions: three columns of 389.33, gap 24. Icon 24 `text/brand`, gap 16, text column gap 4.

### Three screens, M

Three separate blocks, gap 32 (section gap). Inside a block: stage, gap 16, caption (icon, **gap 12**, text). Every stage: 358 wide, `orange/200`, r24*, clips, with a backdrop at 29,16, 300 wide, `orange/100`, r110/110/0/0*.

| Order | Block | Stage | Device x,y | Device size | Table |
|---|---|---|---|---|---|
| 1 | Kasir di tablet | 358x256 | 19,32 | 320x204 (scale 0.5) | top 0,236 358x10. Front 0,246, visible 10 |
| 2 | Pemilik di HP | 358x380 | 72.28,36 | 213.44x463.68 (scale 0.92), **cut at the stage bottom** | none |
| 3 | Pengaturan di web | 358x256 | 9.8,16.88 | 338.4x213.12 (scale 0.36) | top 0,230 358x10. Front 0,240, visible 16 |

### Caption text

| Icon | Title (`title-m`, `text/primary`) | Text (`body-l`, `text/secondary`) |
|---|---|---|
| DeviceTablet | Kasir di tablet | Pilih produk, terima pembayaran, cetak struk. |
| ChartBar | Pengaturan di web | Atur produk, stok, staf, dan baca laporan. |
| Storefront | Pemilik di HP | Lihat penjualan tiap outlet selagi toko buka. |

D order: tablet, web, phone. **M order: tablet, phone, web.**

### Device frames (native size, scale evenly)

| | Body | Screen | Other |
|---|---|---|---|
| Tablet 640x408 | `neutral/900`, r26 | 14,14 612x380.5, r14, clips. Screenshot 612x382.5 | Camera 317,5 6x3 `neutral/700` |
| Phone 232x504 | `neutral/900`, r30 | 9,9 214x485.5, r22, clips. Screenshot 214x475.56 | |
| Laptop 940x592 | Lid 50,0 840x566 `neutral/900` r24/24/0/0 | 66,18 808x536, r8, clips. Screenshot 808x561.11, top aligned | Camera 466,8 8x4 `neutral/700`. Base 0,564 940x22 `neutral/300` r4/4/18/18. Notch 410,564 120x8 `neutral/200` r0/0/8/8 |

Screen fill is `neutral/0`. Screenshots: `Screenshot/Kasir sell` 1280x800 with a layer of drawn product pictures on top, `Screenshot/Owner home` 360x800, `Screenshot/Back-office home` 1440x1000.

### Feature modules, layout

| | D (`9:934`, section 112,1096) | M (`13:2253`, section 16,1516) |
|---|---|---|
| Grid | Row 1: 736 + 456, height 488. Row 2: 456 + 736, height 496. Gap 24 both ways | One column 358, gap 16 |
| Card padding | 40 | 24 |
| Card inside | Text at the top, visual at the bottom (space between) | Stacked, gap 24 |
| Text gap | 12 | 8 |
| Radius | r24*, clips | r24* |

| Card | Fill | Border | Title color | Text color |
|---|---|---|---|---|
| Offline | `orange/500` | none | `text/primary` | `text/primary` |
| Shift close | `bg/surface` | `border/default` 1 inside | `text/primary` | `text/secondary` |
| Recipe and stock | `orange/200` | none | `text/primary` | `text/primary` |
| Staff and roles | `bg/subtle` | none | `text/primary` | `text/secondary` |

Titles `subheading`, texts `body-l`.

### Card: Offline

- Internet mati seminggu pun, kasir tetap jalan.
- Transaksi disimpan di tablet dan terkirim sendiri begitu tersambung lagi. Lewat 7 hari, tablet mengunci sampai online.
- **M only**, under the receipts, `body-m`, `text/primary`: Jumlah transaksi tersimpan per hari

Receipts: row, bottom aligned, all `bg/surface`.

| Day | Number | D height | M height |
|---|---|---|---|
| Sen | 42 | 156 | 92 |
| Sel | 38 | 146 | 86 |
| Rab | 51 | 172 | 104 |
| Kam | 47 | 164 | 98 |
| Jum | 63 | 196 | 120 |
| Sab | 88 | 248 | 156 |
| Min | 74 | 220 | 138 |

| | D | M |
|---|---|---|
| Receipt width, gap | 83.4 (seven equal columns in 656), gap 12 | 40, gap 5* |
| Text | Day `caption` `text/secondary`, number `title-l` `text/primary`, "transaksi" `caption` `text/secondary`. Gap 4, starts at y 24 | Day `caption`, number **`title-m`**. **No "transaksi"**. Gap 4, starts at y 14 |
| Outline | Top corners r6. Bottom edge: 6 teeth, 13.9 wide, 7 deep | Top corners r5. Bottom edge: 4 teeth, 10 wide, 5 deep |

The bottom corners are tooth tips: the outline reaches full height at x 0 and at the right edge.

### Card: Shift close

- Uang di laci cocok atau tidak, langsung tahu.
- Kamu tinggal menghitung uangnya. Lumio yang mencocokkan dengan penjualan tunai, refund, dan kas keluar.

Result panel: `bg/app`, `border/default` 1 inside, r16*, gap 12. D 376x196, padding 20. M 310x188, padding 16. Rows are space between, centered vertically, 24 high.

| Left | Style, color | Right | Style, color |
|---|---|---|---|
| Seharusnya ada | `body-l`, `text/secondary` | Rp 1.247.000 | `label`, `text/primary` |
| Dihitung | `body-l`, `text/secondary` | Rp 1.232.000 | `label`, `text/primary` |
| Selisih | `title-m`, `text/primary` | −Rp 15.000 (minus is U+2212, no space) | `title-m`, `text/primary` |

Then `StatusBanner` Tone=Warning, no title, action or close: "Kas kurang. Hitung ulang dulu." 48 high, `status/warning/bg`, radius/12, icon Warning in `status/warning/fg`, text `body-m` `text/primary`.

### Card: Recipe and stock

- Satu gelas terjual, bahannya ikut berkurang.
- Tulis resepnya sekali. Stok kopi, susu, dan gula terpotong sesuai takaran.

| | D | M |
|---|---|---|
| `Illustration/Site/Recipe cup` (native 260x340) | 176.8x231.2 (0.68) | 150.8x197.2 (0.58) |
| Gap to list | 24 | 20 |
| Gap between ingredients | 20 | 16 |

Cup and list are centered on each other. Layers: backdrop, shadow, straw, glass, layers, ice, rim.

| `label`, `text/primary` | `body-m`, `text/primary` (gap 4) |
|---|---|
| Espresso 30 ml | Sisa 1,8 liter |
| Susu segar 120 ml | Sisa 2,4 liter |
| Gula aren 20 ml | Sisa 3,1 liter |

### Card: Staff and roles

- Setiap staf masuk dengan PIN sendiri.
- Kamu yang menentukan siapa boleh memberi diskon atau refund, dan setiap transaksi tercatat atas nama kasirnya.

`StaffTile` State=Default, 176 high, `bg/surface`, `border/default` 1, radius/16. Avatar 56, `bg/selected`, initials `title-m` `text/brand`. Name `title-m`, role `caption` `text/secondary`, centered.

| | D | M |
|---|---|---|
| Tiles | **Three**: RM Rina Marlina, Kasir. BS Budi Santoso, Kasir. DL Dewi Lestari, Manajer | **Two**: RM Rina Marlina, Kasir. DL Dewi Lestari, Manajer |
| Tile width, gap | 208, gap 16 | 149, gap 12 |
| Tiles to PIN | 24 | 20 |

PIN: "PIN Rina Marlina" (`body-m`, `text/secondary`), gap 16, then six `PinDot`, 16x16, gap 16. Row 295 wide, 20 high, centered. Four Filled (`text/primary`), two Empty (`border/control` 2 inside).

---

## 4. A day in the shop

D `9:1229`, M `13:2396`. Surface `bg/surface`.

| | D | M |
|---|---|---|
| Section padding | 112*/0/0/0. The timeline touches the next section | 64/0/64/0 |
| Header to timeline | 64 | 40 |
| Header padding, gap | 0/112*, gap 20 | 0/16, gap 16 |
| Timeline | Four panels of 360, full bleed, no gap, square corners, 488 high | Horizontal scroll area 390x445.33. Row starts at x 16, four cards 312x445.33, **gap 12\***, r24*, clip |
| Panel padding | 40/0/0/0, text padding 0/32 | 32/0/0/0, text padding 0/24* |
| Text gap | 8 | 8 |
| Artwork | 360x320 at 0,168 of the panel, scale 1 | 312x277.33 at 0,168, scale 0.867 |

M: the card row is 1284 wide, so 50 of the second card shows at rest. The row has no end padding in Figma: the last card would stop at the row's own edge. The text block ends 16 above the artwork on M, and touches it (0) on D.

| Text | Style | Color |
|---|---|---|
| D: Begini rasanya sehari⏎tanpa nota tercecer. | `heading` | `text/primary` |
| M: Begini rasanya sehari tanpa nota tercecer. (wraps at the same place) | `heading` | `text/primary` |
| Dari buka sampai tutup, catatannya jadi sendiri sambil kasirmu bekerja. (D 560 wide) | `lead`, 2 lines | `text/secondary` |

| Time (`subheading`) | Title (`title-l`) | Text (`body-l`, 2 lines) | Fill | Text color | Artwork |
|---|---|---|---|---|---|
| 07.00 | Buka tanpa ribet | Kasir masukkan PIN, catat modal awal, lalu langsung jualan. | `orange/100` | `text/primary` | Day morning: sky, ground, shop, staff, front |
| 12.15 | Antrean tetap jalan | Pesanan, catatan, dan pembayaran selesai di satu layar. | `orange/300` | `text/primary` | Day noon: sky, ground, shop, cashier, counter, customers |
| 15.40 | Kamu boleh tidak di toko | Penjualan tiap outlet masuk ke HP-mu selagi toko buka. | `orange/500` | `text/primary` | Day afternoon: sky, city, ground, scooter, owner |
| 21.30 | Pulang tanpa bawa nota | Laporan shift sudah jadi, lengkap dengan selisih kas. | `neutral/900` | `text/on-inverse` | Day night: sky, ground, shop, lights, staff |

Artwork layer order is back to front as listed. The ground strip is the last 28 of the artwork (D) on all four, so the floor line runs level across the panels. Content is the same on D and M.

---

## 5. How it works

D `10:1405`, M `13:2887`. Surface `bg/app`.

### Layout

| | D | M |
|---|---|---|
| Section padding | 128*/112*/128*/112* | 64/16/64/16, gap 40 |
| Structure | Intro 440 at the left, steps 680 at the right (section x 648), space between 96 | Text, step 1, step 2, step 3, button |
| Intro | Text (gap 20), gap 32, button 211x56, gap 32, illustration | Text only, gap 16 |
| Button | Under the lead | **Last, after step 3**, 358x56 |
| Illustration | 440x293.33 at intro 0,320 | **none** |

| Text | Style | Color |
|---|---|---|
| Siap jualan dalam tiga langkah. | `heading`, 2 lines | `text/primary` |
| Semuanya kamu atur sendiri lewat web, tanpa menunggu teknisi datang. | `lead`, 2 lines | `text/secondary` |
| Coba gratis 30 hari (`Button` Primary Large) | `title-m` | `text/on-primary` |

Illustration: `Illustration/Hero/Back-office login`, from the illustration library, not one of the local `Site` components. Layers: backdrop, shadow, storefront, awning, chair, desk, laptop, owner, accent.

### Steps

| | D | M |
|---|---|---|
| Step row | Rail 48, gap 24, text 272, gap 32, visual 304 | Number 48, gap 16, text 294. Visual below, gap 16, 358 wide |
| Step bottom padding | 40 on steps 1 and 2, 0 on step 3 | Section gap 40 |
| Step heights | 236 / 263.41 / 216 | 304 / 331.12 / 348 |
| Number | 48x48, `neutral/900`, full, `title-l` `text/on-inverse` | same |
| Connector | 2 wide, `neutral/300`, from the number to the end of the step (188 and 215.41), touching the next number. None on step 3 | **none** |
| Text padding top, gap | 8, gap 8 | 8, gap 8 |

| Step | Title (`subheading`, `text/primary`) | Text (`body-l`, `text/secondary`) |
|---|---|---|
| 1 | Daftarkan usahamu | Isi nama usaha, email, dan kata sandi. Masa coba 30 hari langsung berjalan. |
| 2 | Isi produk dan staf | Tambahkan produk, harga, dan foto. Beri setiap staf PIN sendiri. |
| 3 | Hubungkan tablet | Ketik kode dari web di tablet kasir. Begitu data toko terunduh, kasir siap dipakai. |

### Visuals

All: `orange/100`, r16*, padding 24, gap 12. Inner width D 256, M 310.

**Step 1.** Two `TextField` Size=Small, State=Default, Filled=True, label on, helper off, 68 high (label 20, gap 8, field 40).

| Label (`body-m`, `text/primary`) | Value (`body-l`, `text/primary`) |
|---|---|
| Nama usaha | Kopi Senja |
| Email | halo@kopisenja.example |

Field: `bg/surface`, `border/control` 1 inside, radius/12, padding 0/12.

**Step 2.** List `bg/surface`, r12*, padding 4/16/4/8. Row padding 8/0, gap 8, centered vertically. Thumbnail 54x39.71 (artwork `product-1`, `product-7`, `product-12` from the Kasir screenshot component, square corners).

| Name (`title-s`, `text/primary`) | Price (`body-m`, `text/secondary`) |
|---|---|
| Es Kopi Susu | Rp 22.000 |
| Croissant | Rp 28.000 |
| Kentang Goreng (D: 2 lines, M: 1 line) | Rp 22.000 |

**Step 3.** Panel 132 high, `bg/surface`, r12*, padding 20, gap 8, centered. Badge below, gap 12, centered.

| Text | Style | Color |
|---|---|---|
| Kode hubungkan tablet | `body-m` | `text/secondary` |
| K7QM-2XRT9A | **28/36 on D and M** (Site/Desktop/Subheading on both) | `text/primary` |
| Berlaku 10 menit | `body-m` | `text/secondary` |
| Kasir A terhubung | `Badge` Tone=Success, 138x24, icon CheckCircle 16, `caption` | `status/success/fg` on `status/success/bg` |

---

## 6. Social proof

D `10:1903`, M `13:2968`. Surface `bg/surface`.

### Layout

| | D | M |
|---|---|---|
| Section padding | 96*/112*/128*/112* | 64/16/64/16, gap 32 |
| Header | Row 1216x320, space between, bottom aligned. Text 560 wide, gap 20, **bottom padding 64\*** | Text only, gap 16 |
| Illustration | 520x320 at section 808,96, scale 1 | 358x220.31 (scale 0.688), **after** the text, first item in the ledger |
| Ledger | 1216 wide from section y 416, no gap | 358 wide, no gap |

`Illustration/Site/Proof check`: its bottom edge is the first divider line, on D and M. The figure, receipt and box stand on the line. No space between. Layers: backdrop, receipt, box, person, magnifier, arm.

| Text | Style | Color |
|---|---|---|
| D: Jangan percaya dulu.⏎Cek sendiri. | `heading` | `text/primary` |
| M: Jangan percaya dulu. Cek sendiri. | `heading`, 2 lines | `text/primary` |
| Lumio masih baru, jadi kami tidak memintamu percaya pada janji. Ini empat hal yang kami sampaikan, lengkap dengan cara mengeceknya. | `lead` | `text/secondary` |

### Ledger rows

| | D | M |
|---|---|---|
| Row | Top border `border/default` 1 inside. Padding 32/0, gap 32, centered vertically. Heights 169, 169, 169, 161 | Stacked. Top border, padding 24/0, gap 12. Heights 289, 289, 289, 265 |
| Columns | Figure 432, text 376, check 344 | Full width |
| Figure | `figure`, `text/primary` | same |
| Text | `lead`, **`text/primary`** | same |
| Check box | `orange/50`, r12*, padding 16/20, gap 4 | `orange/50`, r12*, padding 16 |

Check box: "Cara ceknya" `label` `text/brand`, then text `body-l` `text/primary`. There is no border under the last row.

| Figure | Text | Cara ceknya |
|---|---|---|
| 30 hari | Semua fitur terbuka sejak hari pertama, tanpa kartu kredit. | Daftar, lalu lihat tanggal akhir masa coba di menu Langganan. |
| 7 hari | Kasir tetap bisa menjual tanpa internet sama sekali. | Matikan Wi-Fi tablet, lalu buat satu transaksi. |
| Rp 199.000 | Per outlet per bulan. Hanya ada satu paket, semua fitur termasuk. | Buka menu Langganan. Harganya sama dengan di halaman ini. |
| Datamu | Laporan bisa kamu unduh kapan saja, dan tetap bisa dibuka kalau langganan berhenti. | Buka Laporan, lalu tekan Unduh CSV. |

---

## 7. Final call to action

D `10:1932`, M `13:3064`. Surface `orange/500`.

### Layout

| | D (absolute, 1440x766, clips) | M |
|---|---|---|
| Message | Section 112,138, 559x464, gap 32 | Padding 64/0/0/0 on the section, 0/16 on the message, gap 24 |
| Headline to lead | 24 | 16 |
| Headline box | 559x252 | 358x150 |
| Lead box | 520x64, 2 lines | 358x84, 3 lines |
| Button | 211x56 | 358x56 |
| Button to note | 16 | 12 |
| Receipt area | Illustration at 0,0, scale 1 | Gap 40, frame 390x696 at section 0,466, clips |

| Text | Style | Color |
|---|---|---|
| D: Besok pagi,⏎buka toko⏎dengan Lumio. | `display` | `text/primary` |
| M: Besok pagi, buka toko dengan Lumio. (wraps at the same places) | `display` | `text/primary` |
| Coba semua fitur selama 30 hari. Kalau tidak cocok, berhenti saja. Tidak ada uang yang ditarik otomatis. | `lead` | `text/primary` |
| Coba gratis 30 hari | `title-m` | `text/on-inverse` |
| **D:** Tanpa kartu kredit. Daftar dengan email dan nama usaha. | `body-m` | `text/primary` |
| **M:** Tanpa kartu kredit, cukup daftar lewat email. | `body-m` | `text/primary` |

Button: `ButtonOnBrand`. 56 high, padding 0/24, `bg/inverse`, r12. Primary action on an `orange/500` surface, where Button Primary has no contrast. Hover, pressed and focus are chosen in code: `neutral/800`, `neutral/700`, and a ring in `bg/inverse`.

### Illustration

| Layer, back to front | D x,y (section) | D size | M x,y (frame) | M size |
|---|---|---|---|---|
| sun | 610,270 | 940x940, `orange/400` | **none** | |
| receipt | 760,56 | 380x520 | 24,20 | 342x540 |
| printer | 700,556 | 500x184 | 12,540 | 366x130 |
| counter | 0,740 | 1440x26 | 0,670 | 390x26 |
| owner | 1105,422 | 236x318 | **none** | |
| coffee | 1354,666 | 40x74 | **none** | |
| plant | 35,668 | 46x72 | **none** | |

- The printer covers the receipt's lower end, 20 on both.
- The center of the sun is on the counter, so only its upper half shows.
- The counter is 20 `neutral/900` and a front edge of 6 `neutral/800`.
- D: the owner's hand (x from 1105) reaches 35 over the receipt's edge and ends 2 right of the text column (1104).

### Receipt text (real text over the artwork)

D: section 796,102, 308x448. M: frame 44,68, 302x448. Gap 20 between blocks. Same content and same styles on both.

| Block | Left | Right |
|---|---|---|
| Header, centered, gap 4 | Logo 40, gap 12, Lumio, **28/36 on D and M**, `text/primary` | |
| | Masa coba 30 hari, semua fitur, `body-m`, `text/secondary` | |
| Dashed line | | |
| Lines, gap 12 | Kasir di tablet | termasuk |
| | Aplikasi pemilik di HP | termasuk |
| | Pengaturan di web | termasuk |
| | Stok, shift, dan laporan | termasuk |
| Dashed line | | |
| Lines, gap 12 | Setelah 30 hari, per outlet | (empty) |
| | Bulanan | Rp 199.000 |
| | Tahunan, hemat 2 bulan | Rp 1.990.000 |
| Dashed line | | |
| Total, centered vertically | Total hari ini, `title-l` | Rp 0, **28/36 on D and M** |

- Lines: left `body-l`, right `label`, both `text/primary`. Rows are space between and centered.
- Dashed line: `neutral/300`, 2 wide, dash 4, gap 6. It takes no height in the layout.

---

## 8. Footer

D `10:2027`, M `13:3122`. Surface `orange/50`.

| | D | M |
|---|---|---|
| Padding | 64/112*/64/112* | 48/16/48/16, gap 40 |
| Structure | Brand 400 left, links right (406 wide, ends at 1328), space between, top aligned | Brand, links, copyright stacked |
| Brand | Logo 80, gap 20, name and description (292 wide, gap 4), centered. Copyright 24 below | Logo 80, gap 20, name and description (258 wide, gap 4), centered |
| Link columns | Three in a row, gap 64 | Wrap, gap 48 across, 32 down. Produk and Akun in row 1, Ketentuan in row 2 |
| Gap in a column | 12 | 16 |
| Copyright | Inside Brand, under the logo | Last item of the footer, in a row of 48 with the button to the top |

| Text | Style | Color |
|---|---|---|
| Lumio | `subheading` | `text/primary` |
| Aplikasi kasir untuk kedai kopi, rumah makan, dan toko. | `body-l`, 2 lines | `text/secondary` |
| © 2026 Lumio | `body-m` | `text/secondary` |
| Produk · Akun · Ketentuan (column titles) | `label` | `text/primary` |
| Fitur · Sehari di toko · Cara mulai · Harga | `body-l` | `text/secondary` |
| Daftar · Masuk | `body-l` | `text/secondary` |
| Syarat layanan · Kebijakan privasi | `body-l` | `text/secondary` |

### Back to top button

Instance D `68:3353`, M `68:3359`, component `68:3352`, rules in the frame `66:3066` beside the pages. Added in Figma on 24 December 2026.

- 124x48, `bg/inverse`, full radius, padding 0/20/0/16, gap 8. `Icon/ArrowUp` 24 and "Ke atas" in `label`, both `text/on-inverse`. Hover `neutral/800`, pressed `neutral/700`, the usual focus ring.
- Shows once 128 of the footer is in view, and hides when the visitor scrolls back up.
- Fixed to the window. Its right edge follows the content, and it sits as high as the footer padding: 64 on D, 48 on M.
- Fades in and rises 8 in 200ms. A click scrolls to the top and moves keyboard focus to the header. With reduced motion neither is animated.
- Its name for screen readers is "Kembali ke atas".

---

## 9. Mobile sticky CTA

`14:2854`, beside the mobile page. Layer name: "Mobile sticky CTA (appears after the hero scrolls away)". No desktop version.

- 390x92, `bg/surface`, padding 12*/16*/24*/16*, no radius, no border.
- Effect `Elevation/Overlay` (`--elevation-overlay`): 0 16 40 at 20% and 0 4 8 at 8% of #1d1a18. The offset is downward, so most of the shadow falls below the bar.
- `Button` Primary Large, 358x56: Coba gratis 30 hari

---

## 10. Testimonial variant (not on the live page)

Page `5:2` "Social proof with testimonials", D `14:2878`, M `14:2915`, note `14:2952`.

The note, word for word: "Use this section after launch, below "Cek sendiri"". "Text in brackets is an empty slot, not copy. Fill it only with real quotes, names and photos that the merchant has approved in writing. Until then the page ships with the proof ledger, which needs no testimonials."

| | D 1440x826 | M 390x1300 |
|---|---|---|
| Surface | `orange/100` | same |
| Padding, gap | 112*/0/128*/0, gap 72* | 64*/0/64*/0, gap 40* |
| Header | padding 0/112*, gap 20* | padding 0/16*, gap 16* |
| Rail | Full width, 16 high, `neutral/900` | same |
| Tickets | Row under the rail, padding 0/112*, gap 32*, top aligned. 384 wide, heights **388, 340, 364** | Stacked, padding 0/16*, gap 32*, all 358x300 |
| Ticket | `bg/surface`, square top, zigzag bottom: 16 teeth, 24 wide, 8 deep | 15 teeth, 23.87 wide, 8 deep |
| Ticket padding | 56/32/40/32*, quote at the top, person at the bottom | same |
| Clip | 56x20, `orange/500`, r6* (not on the scale), centered, y -6: it overlaps the rail | same. Tickets 2 and 3 have a clip but no rail behind it |
| Person | Photo 48 round (`neutral/300` slot), gap 12*, name and business gap 4* | same |

| Text | Style | Color |
|---|---|---|
| Cerita dari meja kasir mereka. | `heading` | `text/primary` |
| Pemilik usaha yang sudah membuka dan menutup toko dengan Lumio. | `lead` | `text/secondary` |
| Quote | **20/32 on D and M** (Site/Desktop/Lead on both) | `text/primary` |
| Name | `label` | `text/primary` |
| Business, city | `body-m` | `text/secondary` |

Slots, never to be shown: [Kutipan asli dari pemilik kedai kopi. Satu atau dua kalimat, dengan kejadian atau angka nyata.] · [Kutipan asli dari pemilik rumah makan. Pilih cerita tentang tutup shift atau selisih kas.] · [Kutipan asli dari pemilik toko. Pilih cerita saat internet mati atau stok menipis.] · [Nama pemilik] · [Nama usaha, kota]

---

## 11. Component overrides

Library instances on the page change only properties (label, message, name and so on), their size, and in two cases a color. Everything else is the library default.

| Component | Set on the page | Library default |
|---|---|---|
| Button | Size Large or Small. Never Medium | Primary, Medium |
| Button on M (hero, how, sticky, final) | Stretched to 358 | Hugs its label |
| Icon/Check | Fill `text/on-primary` | |
| Icon/DeviceTablet, ChartBar, Storefront | Fill `text/brand` | |
| TextField | Size Small, Filled True | Medium, empty |
| StatusBanner | Tone Warning | Neutral |
| Badge | Tone Success | Neutral |
| StaffTile, PinDot | Size of the tile only | |

Local components of the site file: `Device/Tablet`, `Device/Phone`, `Device/Laptop`, `Screenshot/*`, `Illustration/Site/*`.

---

## 12. Inconsistencies inside Figma

What was observed. Whether each one is intended is **not known**. To match Figma to the pixel, build it as measured.

### A. Text that differs between D and M

| # | Where | D | M |
|---|---|---|---|
| A1 | Note under the final button | Tanpa kartu kredit. Daftar dengan email dan nama usaha. | Tanpa kartu kredit, cukup daftar lewat email. |
| A2 | Note under the hero buttons | none | Tanpa kartu kredit, cukup daftar lewat email. |
| A3 | Offline receipts | "transaksi" on each receipt | No unit on the receipts, one line below: Jumlah transaksi tersimpan per hari |
| A4 | Staff tiles | Three (with Budi Santoso) | Two |
| A5 | Hand-typed breaks | Hero, Features, Day, Proof, Final | Hero, Features only. The others wrap at the same places at 390 |
| A6 | Order of the three screens | tablet, web, phone | tablet, phone, web |

In A1, the M text says email is enough. How it works, step 1, asks for "nama usaha, email, dan kata sandi" on both sizes. The site therefore says "Tanpa kartu kredit, daftar dengan email." in both places.

### B. Baselines and alignment

| # | Where | Observed |
|---|---|---|
| B2 | Final receipt, total row | Centered boxes, so the 22 px label's baseline is 2 px above the 28 px amount's (render: 551 against 553) |
| B3 | Header | Centered boxes. The wordmark's baseline is 4 px below the nav's on D (51 against 47), 2 px below the button's on M (45 against 43) |
| B4 | Features, web screen | The laptop stands 4 above the table on D (base ends at 672, table starts at 676) and 2.16 above it on M. Tablet and phone stand on the table |
| B5 | Phone device | The screenshot is shorter than the screen: a 9.75 strip of `neutral/0` shows at the bottom on D. On M the stage cuts it off |
| B6 | Problem and solution, D | Heading 500 wide, lead 480 |

### C. Values off the spacing scale, or on it but not bound

| # | Value | Where |
|---|---|---|
| C1 | 112 | Every D gutter. Also the top padding of Day |
| C2 | 96, 120, 128 | D section paddings: Problem 96 top and bottom, Features 120 bottom, How 128 top and bottom, Proof 96 top and 128 bottom |
| C3 | D section top padding varies | Problem 96, Features 64, Day 112, How 128, Proof 96. M is 64 everywhere except the footer (48) |
| C4 | 5 | Gap between receipts on M |
| C6 | 12, 24, 64, and all four sticky CTA paddings | On the scale but typed: Day card gap and text padding on M, Proof header bottom padding on D, sticky CTA |
| C7 | Whole testimonial page | No spacing is bound, and 72 is off the scale |
| C8 | r300, r110, r9, r6, r1.2 | Backdrops, tablet screen, ticket clip, menu bars |

### D. Styles

| # | Observed |
|---|---|
| D1 | M uses the **desktop** Subheading (28/36) in three places: the pairing code, "Lumio" on the receipt, and "Rp 0". A `subheading` that switches by breakpoint would give 22/28 there |
| D2 | M testimonial quotes use the desktop Lead (20/32) |
| D3 | Problem text is `title-l` on D and `title-m` on M. Receipt numbers in Offline do the same |
| D4 | Solution cards have a border on D (over `bg/app`) and none on M (over `bg/inverse`) |
| D5 | Icon to text gap in the screen captions: 16 on D, 12 on M |
| D6 | Text on `orange/500` and `orange/200` is `text/primary`. On `bg/surface`, `bg/app` and `bg/subtle` it is `text/secondary`, except the ledger's lead text, which is `text/primary` |

### E. Small things

| # | Observed |
|---|---|
| E1 | Step 2, D: "Kentang Goreng" wraps, so that row is 56 high and the others 55.71 |
| E2 | The receipt row "Setelah 30 hari, per outlet" holds an empty text node on the right |
| E3 | Section heights on D and M have fractions (971.41, 3237.2, 765.33 and so on), because artwork is scaled |
| E4 | Hero, D: the screenshot frame is 176.25 high, the artwork's white screen 176 |
| E5 | Baked into the screenshots: the web and phone screens both show 14.32, the web says "Selamat sore" and the phone "Selamat siang" |
| E6 | Some layer names carry older copy than the text, for example `8:1054` "Selisih langsung kelihatan" against the text "Selisih kas ketahuan". Take copy from the text, never from layer names |
