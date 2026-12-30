import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Authenticity",
  description:
    "Ryker Scent sells genuine fragrance oils, perfume sprays, and roll-on packs. Every product we list is quality guaranteed.",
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
          Ryker Scent sells genuine fragrance oils, perfume sprays, and roll-on packs. Every product
          we list is quality guaranteed.
        </p>
      </div>
    </div>
  );
}
