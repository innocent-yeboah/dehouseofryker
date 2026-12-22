"use client";

import { BagIcon, CloseIcon, MenuIcon } from "@/components/store/icons";
import { brand } from "@/data/ryker-catalog";
import { cartItemCount, useRykerCart } from "@/store/ryker-cart";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/authenticity", label: "Authenticity" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const MOBILE_NAV_ID = "store-mobile-nav";

export function Header() {
  const pathname = usePathname();
  const lines = useRykerCart((state) => state.lines);
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overHero = pathname === "/";
  const solid = !overHero || scrolled || open;
  const count = ready ? cartItemCount(lines) : 0;

  useEffect(() => {
    setReady(true);
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`z-50 transition duration-300 ${
        overHero && !solid
          ? "fixed inset-x-0 top-0 border-b-0 bg-gradient-to-b from-brand-navy/55 to-transparent"
          : "sticky top-0 border-b border-brand-navy/10 bg-brand-white/95 shadow-sm backdrop-blur"
      }`}
    >
      <div className="container-lp flex h-16 items-center justify-between sm:h-20">
        <Link
          href="/"
          className={`font-display text-xl sm:text-2xl ${solid ? "text-brand-navy" : "text-white"}`}
        >
          {brand.shortName}{" "}
          <span className={solid ? "text-brand-gold-ink" : "text-brand-gold"}>{brand.accentName}</span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition hover:text-brand-gold ${
                solid ? "text-brand-navy/80" : "text-white/85"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className={`relative rounded-sm p-2 transition hover:text-brand-gold ${
              solid ? "text-brand-navy" : "text-white"
            }`}
          >
            <BagIcon className="h-5 w-5" />
            {count > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-gold px-1 text-[10px] font-semibold text-brand-navy">
                {count}
              </span>
            ) : null}
          </Link>
          <button
            type="button"
            className={`rounded-sm p-2 md:hidden ${solid ? "text-brand-navy" : "text-white"}`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={MOBILE_NAV_ID}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <nav
        id={MOBILE_NAV_ID}
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-brand-navy/10 bg-brand-white px-4 py-4 md:hidden"
      >
        <div className="container-lp flex flex-col gap-3 px-0">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-1 text-sm font-medium tracking-wide text-brand-navy hover:text-brand-gold-ink"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
