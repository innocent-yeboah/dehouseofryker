import { brand, whatsappOrderUrl } from "@/data/ryker-catalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Ryker Scent in Accra, Ghana on WhatsApp.",
};

const chatHref = whatsappOrderUrl(`Hello ${brand.name} — I'd like help with an order.`);

export default function ContactPage() {
  return (
    <div className="container-lp max-w-3xl py-12 sm:py-16">
      <h1 className="section-heading">Contact</h1>
      <p className="mt-4 text-brand-navy/70">
        Concierge support for orders, sizes, authenticity questions, and delivery updates.
      </p>
      <ul className="mt-8 space-y-3 text-sm text-brand-navy/80">
        <li>
          Phone:{" "}
          <a className="text-brand-gold underline" href={`tel:+${brand.whatsappDigits}`}>
            {brand.whatsappDisplay}
          </a>
        </li>
        <li>
          WhatsApp:{" "}
          <a className="text-brand-gold underline" href={chatHref} target="_blank" rel="noopener noreferrer">
            Chat with us
          </a>
        </li>
        <li>Location: {brand.location}</li>
        <li>Hours: {brand.hours}</li>
      </ul>
    </div>
  );
}
