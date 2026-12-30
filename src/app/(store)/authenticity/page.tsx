import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Authenticity",
  description: "Ryker Scent authenticity guarantee for fragrance oils, sprays, and mixed fragrance oil packs in Accra.",
  alternates: {
    canonical: "/authenticity",
  },
};

export default function AuthenticityPage() {
  return (
    <div className="container-lp max-w-3xl py-12 sm:py-16">
      <h1 className="section-heading">Authenticity Guarantee</h1>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-brand-navy/80">
        <p className="badge-authentic">Genuine Ryker Scent</p>
        <p>
          Ryker Scent sells genuine house fragrance oils, perfume sprays, and roll-on packs. Every
          product we list is packed in Accra and checked before it leaves us.
        </p>
        <p>
          Product labels read RYKER SCENTS · FRAGRANCES · BEAUTY · STYLE. If you ever have a concern
          about an item you received, WhatsApp us with your order details and photos — we will make
          it right for damaged or incorrect items.
        </p>
      </div>
    </div>
  );
}
