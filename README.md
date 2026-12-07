<!-- Built by @frenkiofficial — https://github.com/frenkiofficial -->
# Luna Boutique — Product Catalog Builder

Live demo: https://frenkiofficial.github.io/product-catalog-builder/

A small product catalog builder for a fashion shop. Load the 12-product sample catalog, search and filter it, mark items as featured, and add your own products — the catalog stats update live.

## What it does

- 12 sample products across Dresses, Tops, Bottoms and Accessories, each with price, compare-at price, stock, rating and sizes
- Live search by name, category filter chips, and sorting (Featured, price low/high, rating, name A–Z)
- Product cards show price with struck-through compare price, a discount % badge, star rating, and stock status (In stock / Low stock / Out of stock)
- Click a card for a detail panel with the full description and a "Copy product listing" button that copies a formatted listing to the clipboard
- Stats row: total products, catalog value (price × stock), average price, low-stock count — all update live as products are added or cleared
- Add-product form with validation, a "Load sample catalog" reset, and a "Clear all" button
- Featured star toggle on each card — featured items sort first

## How it works

Pure HTML, CSS and JavaScript — no build step, no framework. Open `index.html` in a browser, or serve the folder with any static host. All catalog math lives in `app.js` as plain functions (`ctCatalogValue`, `ctFilterProducts`, `ctSortProducts`, …) and is covered by `smoke-test.js` (run `node smoke-test.js`).

## Files

- `index.html` — page layout, toolbar, product grid, detail panel, add-product form
- `styles.css` — warm neutral theme with a deep rose accent
- `app.js` — catalog logic and DOM wiring
- `data.js` — the 12 sample products for Luna Boutique
- `smoke-test.js` — Node smoke tests for the catalog math (not part of the live site)

Built by [@frenkiofficial](https://github.com/frenkiofficial)
