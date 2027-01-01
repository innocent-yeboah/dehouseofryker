import { ShopBrowser } from "@/components/store/ShopBrowser";
import { SmallSizeNote } from "@/components/store/SmallSizeNote";
import { catalogFromPriceGhs, formatGhs } from "@/data/ryker-catalog";
import type { Metadata } from "next";

const fromPrice = formatGhs(catalogFromPriceGhs());

export const metadata: Metadata = {
  title: "Shop",
  description:
    `Shop Ryker Scent fragrance oils, sprays, and roll-on packs from ${fromPrice}. Choose 1L, 500ml, 250ml, 100ml, 50ml, 30ml, or 20ml.`,
  alternates: {
    canonical: "/shop",
  },
  openGraph: {
    title: "Shop · Ryker Scent",
    description:
      `Shop Ryker Scent fragrance oils, sprays, and roll-on packs from ${fromPrice}. Choose 1L, 500ml, 250ml, 100ml, 50ml, 30ml, or 20ml.`,
    images: [
      {
        url: "/images/ryker/og-share.jpg",
        width: 1200,
        height: 630,
        alt: "Ryker Scent Bulk Fragrance Oil",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shop · Ryker Scent",
    description:
      `Shop Ryker Scent fragrance oils, sprays, and roll-on packs from ${fromPrice}. Choose 1L, 500ml, 250ml, 100ml, 50ml, 30ml, or 20ml.`,
    images: ["/images/ryker/og-share.jpg"],
  },
};

export default function ShopPage() {
  return (
    <div className="container-lp py-12 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold-ink">Collection</p>
      <h1 className="section-heading mt-2">Shop fragrances</h1>
      <p className="mt-3 max-w-xl text-brand-navy/70">
        Ryker Scent oils, sprays, and roll-on packs from Accra. Prices in GH₵ from {fromPrice}. Choose 1L,
        500ml, 250ml, 100ml, 50ml, 30ml, or 20ml, then open a product to order.
      </p>
      <SmallSizeNote className="mt-3" />
      <ShopBrowser />
    </div>
  );
}
