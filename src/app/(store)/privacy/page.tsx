import { brand } from "@/data/ryker-catalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="container-lp max-w-3xl py-12 sm:py-16">
      <h1 className="section-heading">Privacy</h1>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-brand-navy/80">
        <p>
          {brand.name} uses the details you send on WhatsApp — name, phone, delivery location, and
          order notes — only to confirm and fulfil your order from {brand.location}.
        </p>
      </div>
    </div>
  );
}
