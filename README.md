# Annette Classics: storefront redesign concept

A pitch prototype that redesigns [annetteclassics.com.ng](https://annetteclassics.com.ng). It keeps the same structure as the live Bumpa store but uses a new look and adds motion.

It's plain HTML, CSS and JavaScript, with no build step. Open `index.html`, or turn on GitHub Pages (Settings → Pages → deploy from `main`, root).

## Pages

The site uses hash routes:

- Home: `#home`
- Shop all: `#shop`
- Just arrived: `#arrivals`
- Collections: `#c-<collection>`
- Product: `#p-<product>`
- Wishlist: `#wishlist`
- Account (email + OTP sign-in mock): `#account`
- About: `#about`
- FAQs: `#faq`
- Return policy: `#returns`
- Contact: `#contact`

The cart is a slide-in drawer, and search is a full-screen overlay.

## Palette

| Role | Colour |
|---|---|
| Dominant (forest) | `#0F3B2E` |
| Support (sand) | `#F3EDE3` |
| Accent, buttons only (tangerine) | `#FF6B2C` |

The type is Fraunces for headings and Inter for text.

## Motion

| # | Motion | Where |
|---|---|---|
| 01 | Button press | Every button springs down on press |
| 02 | Tab indicator | "Just arrived" tabs, product description tabs |
| 03 | Number counter | Trust strip, cart badge, subtotal, quantity |
| 04 | Expanding cards | Shop by collection (desktop hover) |
| 05 | Magnetic buttons | Main calls to action (mouse only) |
| 06 | Mouse spotlight | Product cards (mouse only) |
| 07 | Icon morphing | Menu → close, heart fill, bag → check |
| 08 | Expanding buttons | Quick add on cards, WhatsApp button |
| 09 | Slide direction | Page transitions follow navigation depth, gallery slides |
| 10 | Animated sorting | Shop grid re-flows on sort and filter |
| 11 | Drag and drop | Drag a product onto the bag; drag the product gallery |
| 12 | Interruptible animations | Drawers, tabs and sorting reverse mid-way without jumping |
| 13 | Animated undo | Removing a cart item collapses it with an undo toast |

All motion turns off when the device asks for reduced motion.

## What's real and what's sample

- **Real, from the live store (Dec 2026):** product names, prices and out-of-stock items; collections; delivery terms; the ₦100,000 free-delivery threshold; the phone and WhatsApp number; the Abuja location.
- **Sample:**
  - Collection placement, frame shapes and colour options for most products. Minimalist Square Frame's colours are real.
  - Top-selling order and product descriptions.
  - About and return-policy wording.
  - Product images are drawn illustrations. Swap in the store's photos for the live build.
- **Not connected:** checkout, sign-in, newsletter and contact form. In a live build these hand off to Bumpa.
