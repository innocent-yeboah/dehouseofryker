import { brand, whatsappOrderUrl } from "@/data/ryker-catalog";
import { socialProfiles } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Ryker Scent in Accra, Ghana on WhatsApp.",
  alternates: {
    canonical: "/contact",
  },
};

const chatHref = whatsappOrderUrl(`Hello ${brand.name} — I'd like help with an order.`);

export default function ContactPage() {
  return (
    <div className="container-lp py-12 sm:py-16">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="section-heading">Contact</h1>
          <p className="mt-4 max-w-xl text-brand-navy/70">
            Concierge support for orders, sizes, authenticity questions, and delivery updates.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-brand-navy/80">
            <li>
              Phone:{" "}
              <a className="text-brand-gold-ink underline" href={`tel:+${brand.whatsappDigits}`}>
                {brand.whatsappDisplay}
              </a>
            </li>
            <li>
              WhatsApp:{" "}
              <a
                className="text-brand-gold-ink underline"
                href={chatHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat with us
              </a>
            </li>
            {socialProfiles.map((profile) => (
              <li key={profile.id}>
                {profile.name}:{" "}
                <a
                  className="text-brand-gold-ink underline"
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {profile.handle}
                </a>
              </li>
            ))}
            <li>Location: {brand.location}</li>
            <li>Hours: {brand.hours}</li>
          </ul>
        </div>
        <aside className="border border-brand-navy/10 bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold-ink">
            Ordering
          </p>
          <h2 className="mt-2 font-display text-2xl text-brand-navy">How orders work</h2>
          <ol className="mt-5 space-y-3 text-sm leading-relaxed text-brand-navy/80">
            <li>1. Choose a fragrance and size from 1L to 20ml.</li>
            <li>2. Add it to your cart or send the product on WhatsApp.</li>
            <li>3. We confirm availability, the final price, and delivery or pickup.</li>
          </ol>
          <div className="mt-8 border-t border-brand-navy/10 pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold-ink">
              Delivery
            </p>
            <p className="mt-3 text-sm leading-relaxed text-brand-navy/80">
              Order from Accra for local delivery or pickup, or request nationwide delivery across
              Ghana. Share your location in the WhatsApp note so we can confirm timing and cost
              before dispatch.
            </p>
            <p className="mt-4 text-sm text-brand-navy/80">{brand.hours}</p>
          </div>
          <a
            href={chatHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-8"
          >
            Message on WhatsApp
          </a>
        </aside>
      </div>
    </div>
  );
}
