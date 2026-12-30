# Ryker Scent

Luxury fragrance storefront for Ryker Scent in Accra, Ghana. Product labels read **RYKER SCENTS — FRAGRANCES · BEAUTY · STYLE**.

Buyers browse `/`, `/shop`, and `/product/[slug]`, choose a size (1L, 500ml, 250ml, 100ml, 50ml, 30ml, 20ml), and order on WhatsApp at [+233 53 330 4602](https://wa.me/233533304602). Cart checkout on `/cart` opens a prefilled WhatsApp message.

## Update prices and copy

Edit `src/data/ryker-catalog.ts`. GH₵ amounts in that file are the confirmed prices for each listed size. 10ml and below have no fixed price; customers contact the shop on WhatsApp.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Owner admin routes remain at `/admin`.
