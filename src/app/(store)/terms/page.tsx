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
          Listed GH₵ prices on this site are the confirmed amounts for 1L, 500ml, 250ml, 100ml,
          50ml, 30ml, and 20ml. For 10ml and below, contact {brand.name} on WhatsApp at{" "}
          {brand.whatsappDisplay}. An order is confirmed only after we agree availability and
          delivery or pickup.
        </p>
      </div>
    </div>
  );
}
