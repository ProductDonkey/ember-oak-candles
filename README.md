# Ember & Oak 🕯️

A small, dependency-free storefront for a hand-poured candle brand. Built as a static site (HTML + CSS + vanilla JS) so it deploys anywhere — including GitHub Pages — with no build step.

## Features

- Responsive storefront with a product collection of eight candles
- Client-side shopping cart with quantity controls, persisted in `localStorage`
- Slide-out cart drawer and a demo checkout dialog (no payment is processed)
- Inline SVG candle artwork tinted per product — no image assets to manage
- Zero dependencies, zero build tooling

## Project structure

```
.
├── index.html        # storefront markup
├── assets/
│   ├── styles.css    # all styling
│   └── app.js        # products, cart logic, rendering
└── .github/…         # (none required — Pages serves the static files directly)
```

## Run locally

It's plain static files, so any static server works:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Or just open `index.html` directly in a browser.

## Deploy (GitHub Pages)

This repo is configured to serve from the `main` branch root via GitHub Pages.
Once pushed, the site is published at:

```
https://<your-username>.github.io/<repo-name>/
```

To change the products, edit the `PRODUCTS` array at the top of `assets/app.js`.

## Notes

This is a demo store. The checkout flow is illustrative only — it does not collect
payment or personal information. To make it transactional you'd wire the cart to a
payment provider (e.g. a Stripe Payment Link or Checkout session) from `openCheckout()`.
