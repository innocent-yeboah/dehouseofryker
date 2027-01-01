import { ProductCard } from "@/components/store/ProductCard";
import { brand, catalogFromPriceGhs, featuredProducts, formatGhs } from "@/data/ryker-catalog";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const fromPrice = formatGhs(catalogFromPriceGhs());

export const metadata: Metadata = {
  title: {
    absolute: "Ryker Scent | Fragrance Oils in Accra",
  },
  description:
    `Ryker Scent fragrance oils in Accra, Ghana. Signature perfume oils, sprays, bulk bottles, and roll-on packs from ${fromPrice}.`,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Ryker Scent | Fragrance Oils in Accra",
    description:
      `Ryker Scent fragrance oils in Accra, Ghana. Signature perfume oils, sprays, bulk bottles, and roll-on packs from ${fromPrice}.`,
    images: [
      {
        url: "/images/ryker/og-share.jpg",
        width: 1200,
        height: 630,
        alt: "Ryker Scent Bulk Fragrance Oil",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ryker Scent | Fragrance Oils in Accra",
    description:
      `Ryker Scent fragrance oils in Accra, Ghana. Signature perfume oils, sprays, bulk bottles, and roll-on packs from ${fromPrice}.`,
    images: ["/images/ryker/og-share.jpg"],
  },
};

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[100svh] overflow-hidden bg-brand-navy sm:min-h-[92vh]">
        <div className="absolute inset-x-0 bottom-0 top-16 animate-hero-ken sm:inset-0">
          <Image
            src="/images/ryker/hero-gold-cap.jpg"
            alt="Ryker Scent Bulk Fragrance Oil"
            fill
            priority
            sizes="100vw"
            className="origin-top object-cover object-[88%_0%] sm:object-[72%_0%]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/45 via-transparent to-transparent" />
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-[78%] bg-gradient-to-r from-brand-navy via-brand-navy/70 to-transparent sm:w-[58%] sm:via-brand-navy/45"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-brand-navy from-30% via-brand-navy/92 to-transparent sm:h-[42%]"
          aria-hidden="true"
        />
        <div className="container-lp relative flex min-h-[100svh] flex-col justify-end pb-24 pt-28 sm:min-h-[92vh] sm:pb-24">
          <div className="max-w-xl">
            <h1 className="animate-fade-up font-display text-[2.6rem] leading-[1.05] tracking-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)] sm:text-6xl lg:text-7xl">
              {brand.shortName} <span className="text-brand-gold">{brand.accentName}</span>
            </h1>
            <div className="mt-4 h-px w-20 origin-left bg-brand-gold animate-gold-line sm:mt-5 sm:w-24" aria-hidden="true" />
            <p className="mt-5 max-w-md animate-fade-up text-[15px] leading-relaxed text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)] sm:mt-6 sm:text-lg [animation-delay:160ms]">
              Signature perfume oil, gift-ready. Undiluted fragrance in Accra — beautifully presented,
              ready to order in various sizes.
            </p>
            <div className="mt-8 flex w-full animate-fade-up flex-col gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:flex-wrap [animation-delay:280ms]">
              <Link
                className="btn-primary w-full justify-center px-8 py-3.5 text-base shadow-[0_8px_30px_rgba(201,169,98,0.35)] sm:w-auto"
                href="/product/bulk-fragrance-oil-3"
              >
                Discover the signature oil
              </Link>
              <Link
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-white/70 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-brand-gold hover:bg-white/15 sm:w-auto"
                href="/shop"
              >
                Shop the collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-lp py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold-ink">Featured</p>
            <h2 className="section-heading mt-2">Signature scents</h2>
          </div>
          <Link className="btn-ghost hidden sm:inline-flex" href="/shop">
            View all
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="border-y border-brand-navy/10 bg-gold-fade py-16">
        <div className="container-lp max-w-3xl text-center">
          <p className="badge-authentic justify-center">Genuine Ryker Scent</p>
          <h2 className="section-heading mt-4">Packed with care</h2>
          <p className="mt-4 text-brand-navy/75">
            Ryker Scent sells genuine fragrance oils, perfume sprays, and roll-on packs. Every product
            we list is quality guaranteed.
          </p>
          <Link className="btn-secondary mt-8" href="/authenticity">
            Read our guarantee
          </Link>
        </div>
      </section>
    </>
  );
}
