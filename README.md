# Ryker Scent

Simple mobile-first perfume storefront for Ryker Scent in Accra, Ghana. Product labels read **RYKER SCENTS — FRAGRANCES · BEAUTY · STYLE**.

The public shop is a single page at `/`. Buyers pick a size (1L, 500ml, 250ml, 100ml, 50ml, 30ml, 20ml) and order on WhatsApp at [+233 53 330 4602](https://wa.me/233533304602).

## Update prices and copy

Edit `src/data/ryker-catalog.ts`. All GHS amounts in that file are placeholder / sample prices.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Old public shop, cart, checkout, and department URLs redirect to `/`. Owner admin routes remain at `/admin`.
