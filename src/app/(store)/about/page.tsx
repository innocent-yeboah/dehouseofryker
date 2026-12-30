import { brand } from "@/data/ryker-catalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About Ryker Scent, a fragrance house in Accra, Ghana.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="container-lp max-w-3xl py-12 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold-ink">Our story</p>
      <h1 className="section-heading mt-2">About {brand.name}</h1>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-brand-navy/80">
        <p>
          {brand.name} prepares undiluted fragrance oils, perfume sprays, and roll-on packs for
          clients in Accra and across Ghana. The house line is {brand.labelName} — {brand.tagline}.
        </p>
        <p>
          Based in {brand.location}, we offer various sizes — 1L, 500ml, 250ml, 100ml, 50ml, 30ml, and
          20ml — so you can order a personal bottle, a gift, or bulk oil for refill and resale.
        </p>
        <p>
          Orders are confirmed on WhatsApp at {brand.whatsappDisplay}. We agree availability, final
          price, and delivery or pickup before dispatch.
        </p>
      </div>
    </div>
  );
}
