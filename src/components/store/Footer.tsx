import { DeveloperCredit } from "@/components/store/DeveloperCredit";
import { SocialFollowLinks } from "@/components/store/SocialLinks";
import { brand, whatsappOrderUrl } from "@/data/ryker-catalog";
import Link from "next/link";

const helloHref = whatsappOrderUrl(
  `Hello ${brand.name} — I'd like help with an order.`,
);

export function Footer() {
  return (
    <footer className="mt-12 border-t border-brand-navy/10 bg-brand-navy text-brand-white sm:mt-20">
      <DeveloperCredit />
      <div className="container-lp py-8 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-4 lg:gap-10">
          <div className="lg:col-span-1">
            <p className="font-display text-xl sm:text-2xl">
              {brand.shortName} <span className="text-brand-gold">{brand.accentName}</span>
            </p>
            <p className="mt-2 text-sm text-white/70">Fragrance oils, curated in Accra.</p>
            <p className="mt-2 hidden text-sm leading-relaxed text-white/60 sm:block">
              {brand.labelName} · {brand.tagline}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-10 lg:col-span-2 lg:grid-cols-2">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-gold sm:text-xs sm:tracking-[0.2em]">
                Explore
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-white/80 sm:mt-4 sm:space-y-2">
                <li>
                  <Link className="hover:text-brand-gold" href="/shop">
                    Shop
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-brand-gold" href="/authenticity">
                    Authenticity
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-brand-gold" href="/returns">
                    Returns
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-brand-gold" href="/about">
                    About
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-gold sm:text-xs sm:tracking-[0.2em]">
                Policies
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-white/80 sm:mt-4 sm:space-y-2">
                <li>
                  <Link className="hover:text-brand-gold" href="/privacy">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-brand-gold" href="/terms">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-brand-gold" href="/contact">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 lg:border-0 lg:pt-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-gold sm:text-xs sm:tracking-[0.2em]">
              Concierge
            </p>
            <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm text-white/80 sm:mt-4">
              <a className="hover:text-brand-gold" href={helloHref} target="_blank" rel="noopener noreferrer">
                WhatsApp or call {brand.whatsappDisplay}
              </a>
              <a
                className="text-xs hover:text-brand-gold"
                href={`tel:+${brand.whatsappDigits}`}
                aria-label={`Call ${brand.whatsappDisplay}`}
              >
                Call
              </a>
            </p>
            <p className="mt-3 text-xs text-white/50">{brand.location} · GHS</p>
            <div className="mt-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-gold sm:text-xs sm:tracking-[0.2em]">
                Follow us
              </p>
              <SocialFollowLinks className="mt-2 flex items-center gap-2 sm:mt-4" />
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-[11px] text-white/50 sm:py-5 sm:text-xs">
        © {new Date().getFullYear()} {brand.name}. All rights reserved.
      </div>
    </footer>
  );
}
