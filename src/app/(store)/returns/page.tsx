import { brand, whatsappOrderUrl } from "@/data/ryker-catalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Returns",
  alternates: {
    canonical: "/returns",
  },
};

const returnsHref = whatsappOrderUrl(
  `Hello ${brand.name} — I need help with a return or a damaged order.`,
);

export default function ReturnsPage() {
  return (
    <div className="container-lp max-w-3xl py-12 sm:py-16">
      <h1 className="section-heading">Returns</h1>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-brand-navy/80">
        <p>
          For hygiene, opened fragrance oils, sprays, and roll-ons stay with you. If we sent the
          wrong item or it arrived damaged, WhatsApp{" "}
          <a
            className="text-brand-gold-ink underline"
            href={returnsHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {brand.whatsappDisplay}
          </a>{" "}
          or call{" "}
          <a className="text-brand-gold-ink underline" href={`tel:+${brand.whatsappDigits}`}>
            {brand.whatsappDisplay}
          </a>{" "}
          with photos and we will replace it.
        </p>
      </div>
    </div>
  );
}
