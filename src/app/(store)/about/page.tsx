import { brand } from "@/data/ryker-catalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ryker Scent is a legendary brand in perfumery, known for top-notch customization, formulation, and production.",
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
          Ryker Scent is a legendary brand in perfumery, known for top-notch customization,
          formulation, and production.
        </p>
        <p>
          Ryker Scent offers undiluted fragrance oil, lasting spray perfumes, and cosmetics in
          wholesale and retail.
        </p>
        <p>Head office in Accra, Ghana, and branches across Africa.</p>
      </div>
    </div>
  );
}
