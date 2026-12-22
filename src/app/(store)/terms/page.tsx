import { brand } from "@/data/ryker-catalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="container-lp max-w-3xl py-12 sm:py-16">
      <h1 className="section-heading">Terms</h1>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-brand-navy/80">
        <p>
          Sample GH₵ prices on this site are placeholders until {brand.name} confirms the final
          amount on WhatsApp. An order is confirmed only after we agree availability, price, and
          delivery or pickup.
        </p>
      </div>
    </div>
  );
}
