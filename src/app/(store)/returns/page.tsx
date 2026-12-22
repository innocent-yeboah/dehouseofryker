import { brand } from "@/data/ryker-catalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Returns",
};

export default function ReturnsPage() {
  return (
    <div className="container-lp max-w-3xl py-12 sm:py-16">
      <h1 className="section-heading">Returns</h1>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-brand-navy/80">
        <p>
          For hygiene, opened fragrance oils, sprays, and roll-ons stay with you. If we sent the
          wrong item or it arrived damaged, WhatsApp {brand.whatsappDisplay} with photos and we will
          replace it.
        </p>
      </div>
    </div>
  );
}
