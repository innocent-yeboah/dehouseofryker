import { ShopBrowser } from "@/components/store/ShopBrowser";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Shop Ryker Scent fragrance oils, sprays, and roll-on packs. Choose 1L, 500ml, 250ml, 100ml, 50ml, 30ml, or 20ml.",
  alternates: {
    canonical: "/shop",
  },
};

export default function ShopPage() {
  return (
    <div className="container-lp py-12 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold-ink">Collection</p>
      <h1 className="section-heading mt-2">Shop fragrances</h1>
      <p className="mt-3 max-w-xl text-brand-navy/70">
        Ryker Scent oils, sprays, and roll-on packs from Accra. Sample prices in GH₵. Choose 1L,
        500ml, 250ml, 100ml, 50ml, 30ml, or 20ml, then open a product to order.
      </p>
      <ShopBrowser />
    </div>
  );
}
