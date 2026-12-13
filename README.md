# Annette Classics: storefront redesign concept

This is a pitch prototype that redesigns [annetteclassics.com.ng](https://annetteclassics.com.ng). It keeps the live Bumpa store's structure and gives it a new look, real photography and motion.

It's built with **React, Tailwind CSS and Framer Motion** on Vite.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # builds both palettes: docs/ (forest) and docs/cream/ (cream)
npm run dev:cream  # dev server with the cream palette
```

## Two palettes

The same site comes in two colour palettes, set at build time:

| Version | Colours | Live path |
|---|---|---|
| A | forest `#0F3B2E`, sand `#F3EDE3`, tangerine `#FF6B2C` for buttons and accents | `/` |
| B | cream `#F5EEE2`, black `#141211`, burnt orange `#B84A12` for buttons and accents | `/cream/` |

Every colour is a CSS variable in `src/index.css`, so each palette is one block of values, with a dark version of each. Brand assets for each palette (favicon, app icons, manifest, share image) live in `public/brand/<palette>/` and come from `scripts/brand-assets.py`.

`docs/` holds the built site. To publish it, go to the repo's **Settings → Pages**, choose "Deploy from a branch", then pick `main` and the `/docs` folder.

## Pages

The site uses hash routes, so it works on any static host:

- Home: `#home`
- Shop all: `#shop`
- Just arrived: `#arrivals`
- Collections: `#c-<collection>`
- Products: `#p-<product>`
- Wishlist: `#wishlist`
- Account (email and OTP sign-in mock): `#account`
- About: `#about`
- FAQs: `#faq`
- Return policy: `#returns`
- Contact: `#contact`

The cart is a slide-in drawer, and search is a full-screen overlay.

## Look

- **Palette:** forest `#0F3B2E` (dominant), sand `#F3EDE3` (support) and tangerine `#FF6B2C` (buttons and accents only).
- **Type:** Syne (wide geometric display) for headings and prices, Jost (geometric sans, matching the logo's spaced wordmark) for text. Neither font has a ₦ sign, so `scripts/make-naira.py` builds a matching ₦ from each font's own N plus two bars, in tiny fonts (`public/fonts`) loaded through `unicode-range`.
- **Icons:** [Uicons by Flaticon](https://www.flaticon.com/uicons) (regular rounded), credited in the footer as the Flaticon license requires. `scripts/extract-icons.py` copies just the 27 icons in use out of the npm package's icon fonts into `src/icons.js` as SVG paths, about 16 KB in place of several 300 KB fonts.
- **Light and dark themes:** the toggle in the header switches themes with a circle that sweeps across the whole screen from the button (View Transitions API, with an instant fallback). The choice is remembered, and the default follows the device setting.
- **Logo:** the AC monogram is traced from the store's original logo and set in the new palette, with the spaced-capitals wordmark.
- **Glassmorphism:** frosted panels sit over photography in the hero, collection cards, banners and promo panels. The header, cart drawer, search, toasts and chips are frosted too, which suits an eyewear brand.

## SEO and sharing

- **Titles** follow the live store's pattern, for example "Dee Sunnies | Annette Classics. Bringing you classic trends...". Every page sets its own meta description.
- **Open Graph and X/Twitter tags** with a 1200×630 share image (`public/brand/<palette>/og-image.jpg`). It shows the logo, "Premium everyday eyewear" and the tagline "Bringing you classic trends...", with the delivery lines from the live site. `scripts/og.html` is its source, and `scripts/brand-assets.py` renders it.
- **Icons:** favicon, Apple touch icon, PWA manifest with 192 and 512 icons, and JSON-LD `Store` data (name, slogan, phone, Abuja address, price range).
- **URLs:** absolute URLs point at `https://abdvllah6323.github.io/Annette/`. They're set per palette in `.env` and `.env.cream`. Change them there if the site moves to the client's domain.

## Motion

| # | Motion | Where |
|---|---|---|
| 01 | Button press | Every button springs down when pressed |
| 02 | Tab indicator | "Just arrived" tabs and product tabs (shared-layout pill) |
| 03 | Number counter | Trust strip, cart badge, subtotal, quantity |
| 04 | Expanding cards | Shop by collection (desktop) |
| 05 | Magnetic buttons | Main calls to action (mouse only) |
| 06 | Mouse spotlight | Product cards (mouse only) |
| 07 | Icon morphing | Menu to close, heart fill, bag to check, plus to check |
| 08 | Expanding buttons | Quick add on cards, WhatsApp button |
| 09 | Slide direction | Page transitions follow navigation depth; the product gallery slides the way you go |
| 10 | Animated sorting | The shop grid re-flows on sort and filter; the custom sort dropdown has a sliding highlight and full keyboard support |
| 11 | Drag and drop | Drag a product onto the bag icon; swipe or drag the product gallery |
| 12 | Interruptible animations | Spring physics on drawers, tabs and the grid, so they reverse mid-flight |
| 13 | Animated undo | Removing a cart item collapses it, and an undo toast slides it back |

All motion respects the device's reduced-motion setting.

## Images

All photos are from [Unsplash](https://unsplash.com) and are free to use under the [Unsplash License](https://unsplash.com/license). They're saved in `public/images` as WebP files in two widths, 600 and 1200, for responsive `srcset`, which comes to about 6 MB in total. `node scripts/fetch-images.mjs` downloads them again from the IDs in `src/data.js`.

Product photos are stand-ins. The store's own product photography replaces them in the live build.

| Key | Photo | Photographer | Source |
|---|---|---|---|
| `hero` | Woman with curly hair wearing round black sunglasses | Justin Essah | [Unsplash](https://unsplash.com/photos/1583147610149-78ac5cb5a303) |
| `col-men-sunglasses` | Man in a leather jacket wearing black sunglasses | Siviwe Kapteyn | [Unsplash](https://unsplash.com/photos/1589483232057-5362d8fbc3bf) |
| `col-women-sunglasses` | Woman wearing white cat-eye sunglasses | Oladimeji Odunsi | [Unsplash](https://unsplash.com/photos/1548918901-9b31223c5c3a) |
| `col-women-clear` | Woman in a white shirt wearing black eyeglasses | Baptista Ime James | [Unsplash](https://unsplash.com/photos/1614174669570-037a92241af8) |
| `col-men-clear` | Man in a black shirt wearing black eyeglasses | Olawale Munna | [Unsplash](https://unsplash.com/photos/1614023342667-6f060e9d1e04) |
| `col-accessories` | A pair of glasses in a case on a table | Robert Torres | [Unsplash](https://unsplash.com/photos/1632986636968-04958bfbbf3f) |
| `col-premium` | Tortoiseshell sunglasses resting on a stone pedestal | ZEELOOL Glasses | [Unsplash](https://unsplash.com/photos/1760446032400-506ec8963e6a) |
| `col-titanium` | Silver round metal eyeglasses on a dark surface | Spencer Liao | [Unsplash](https://unsplash.com/photos/1786341132630-f3884e4502b0) |
| `band-screen` | Glasses resting on a laptop keyboard | Robert Torres | [Unsplash](https://unsplash.com/photos/1632986637807-3d1d3b644368) |
| `band-sun` | A man and a woman wearing white sunglasses | Osamudiamen Imasuen | [Unsplash](https://unsplash.com/photos/1702384890820-f5801012f8ad) |
| `popup` | Sunglasses displayed on tiered glass shelves in a shop | Kelvin Zyteng | [Unsplash](https://unsplash.com/photos/1789016862722-44d59fa0f80f) |
| `about-store` | Rows of eyeglasses on lit shelves in an optical store | Sabhyata Sahu | [Unsplash](https://unsplash.com/photos/1788347101825-f3a560ec1e2d) |
| `about-portrait` | Woman in black eyeglasses resting her chin on her hand | kofa boyah | [Unsplash](https://unsplash.com/photos/1745635190600-35ab4f1633b3) |
| `p-premium-vegas-sunnies` | Tortoiseshell sunglasses with tinted lenses | Fashion Needles | [Unsplash](https://unsplash.com/photos/1752127889780-6b13e679ba95) |
| `p-dee-sunnies` | Black cat-eye sunglasses on a textured surface | ZEELOOL Glasses | [Unsplash](https://unsplash.com/photos/1760446032732-c042b0d43580) |
| `p-sleek-retro-frame` | Round metal eyeglasses hanging on a fence | Yuri Krupenin | [Unsplash](https://unsplash.com/photos/1772392123504-c941fcf613bf) |
| `p-khloe-frame` | Black and clear eyeglasses | Vooglam Eyewear | [Unsplash](https://unsplash.com/photos/1769414017326-6ea5d70f7884) |
| `p-nath-frame` | Black-framed eyeglasses | Claudio Schwarz | [Unsplash](https://unsplash.com/photos/1556306510-31ca015374b0) |
| `p-blake-frame` | Black eyeglasses on a wooden table | Angus Gray | [Unsplash](https://unsplash.com/photos/1591076482161-42ce6da69f67) |
| `p-smart-ai-glasses` | Black sunglasses on a table | Robert Torres | [Unsplash](https://unsplash.com/photos/1632986637855-59a5ef8cf9d3) |
| `p-kamani-frame` | Clear eyeglasses on a book | Sincerely Media | [Unsplash](https://unsplash.com/photos/1574258495973-f010dfbb5371) |
| `p-adrian-frame` | Eyeglasses on a white surface | Bartosz Sujkowski | [Unsplash](https://unsplash.com/photos/1646084081219-1090f72a531c) |
| `p-premium-durban-sunnies` | Tortoiseshell sunglasses with gold accents | ZEELOOL Glasses | [Unsplash](https://unsplash.com/photos/1760446031507-ed534e0f9605) |
| `p-minimalist-square-frame` | Black and brown framed eyeglasses | Oli Woodman | [Unsplash](https://unsplash.com/photos/1603578119639-798b8413d8d7) |
| `p-nuel-square-frame` | Black eyeglasses on a white surface | Konsepta Studio | [Unsplash](https://unsplash.com/photos/1606357086272-eab87f3db598) |
| `p-oval-cateye-frame` | Black eyeglasses resting on wood | ZEELOOL Glasses | [Unsplash](https://unsplash.com/photos/1760446032123-f66e0c7a005b) |
| `p-retro-metal-frame` | Round metal spectacles on white cloth | Haley Owens | [Unsplash](https://unsplash.com/photos/1776392454319-00658fd3f30c) |
| `p-dave-frame` | Eyeglasses with black frames | Volodymyr Hryshchenko | [Unsplash](https://unsplash.com/photos/1577400983943-874919eca6ce) |
| `p-matte-sleek-frame` | Black framed eyeglasses | Libby Penner | [Unsplash](https://unsplash.com/photos/1556540241-5e1be298dd70) |
| `p-wade-frame` | Black eyeglasses on a white surface | Konsepta Studio | [Unsplash](https://unsplash.com/photos/1606357100116-f787c70ea04f) |
| `p-rimless-cateye-sunnies` | Cat-eye sunglasses on concrete | Marija Zaric | [Unsplash](https://unsplash.com/photos/1780297358024-1ba15e725ae1) |
| `p-2-in-1-cateye-glasses` | Black cat-eye glasses with clip-on sun lenses | Vooglam Eyewear | [Unsplash](https://unsplash.com/photos/1766998197662-f277a542cfd0) |
| `p-transparent-kenny-frame` | Clear geometric eyeglass frames | Irene Kredenets | [Unsplash](https://unsplash.com/photos/1701252374715-b5d8ab0b5f2c) |
| `p-ray-rimless-glasses` | Silver-framed eyeglasses on a white table | Jocelyn Morales | [Unsplash](https://unsplash.com/photos/1614715838608-dd527c46231d) |
| `p-kam-frame` | Black eyeglass frames on a stand | GlassesShop | [Unsplash](https://unsplash.com/photos/1725412001860-4428e645c178) |
| `p-noah-frame` | Hand holding eyeglasses | Josh Calabrese | [Unsplash](https://unsplash.com/photos/1516714819001-8ee7a13b71d7) |
| `p-titanium-matte-square-frame` | Metal eyeglass frames on a black surface | verdian chua | [Unsplash](https://unsplash.com/photos/1616560787695-b94e54457037) |
| `p-sylvia-frame` | Two pairs of glasses and a cup on fabric | Vooglam Eyewear | [Unsplash](https://unsplash.com/photos/1761896883591-0f3e5c9bfba7) |
| `p-vintage-aviator-sunnies` | Gold-framed aviator sunglasses | Daniel Schludi | [Unsplash](https://unsplash.com/photos/1567473810954-507d59716c25) |
## What's real and what's sample

- **Real, from the live store (Dec 2026):** product names, prices and stock; the collections; delivery terms; the ₦100,000 free-delivery threshold; the phone and WhatsApp number; the Abuja location.
- **Sample:** collection placement and colour options for most products, the top-selling order, product descriptions, and the About and return-policy wording.
- **Not connected:** checkout, sign-in, newsletter and contact form. These hand off to Bumpa in a live build.
