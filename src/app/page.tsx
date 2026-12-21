import { ProductCard } from "@/components/ryker/ProductCard";
import { QuickOrder } from "@/components/ryker/QuickOrder";
import {
  brand,
  categories,
  PRICE_NOTICE,
  products,
  sizes,
  whatsappOrderUrl,
} from "@/data/ryker-catalog";
import Image from "next/image";

const helloHref = whatsappOrderUrl(
  `Hello ${brand.name}, I would like to place an order. Please share availability and delivery options.`,
);

export default function HomePage() {
  return (
    <div className="min-h-screen bg-ivory text-ink">
      <a
        href="#order"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to order
      </a>

      <header className="sticky top-0 z-40 border-b border-soft-gold/70 bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <a href="#top" className="min-w-0">
            <p className="font-serif text-xl tracking-wide text-ink sm:text-2xl">{brand.name}</p>
            <p className="text-[10px] uppercase leading-tight tracking-[0.12em] text-deep-gold sm:text-xs sm:tracking-[0.18em]">
              <span className="sm:hidden">Accra, Ghana</span>
              <span className="hidden sm:inline">
                {brand.labelName} · {brand.tagline}
              </span>
            </p>
          </a>
          <nav className="hidden items-center gap-5 text-sm text-muted md:flex">
            <a href="#order" className="hover:text-ink">
              Sizes
            </a>
            <a href="#shop" className="hover:text-ink">
              Shop
            </a>
            <a href="#delivery" className="hover:text-ink">
              Delivery
            </a>
          </nav>
          <a
            href={helloHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center rounded-full bg-ink px-4 text-sm font-medium text-white"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 lg:grid-cols-2 lg:py-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-deep-gold">
              {brand.location}
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-tight text-ink sm:text-6xl">
              Ryker Scent fragrance oils, ready to order.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              Undiluted perfume oils, glass sprays, and roll-on packs from Accra. Choose a size from
              20ml to 1L and send the order on WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {sizes.map((size) => (
                <a
                  key={size.id}
                  href="#order"
                  className="inline-flex min-h-11 items-center rounded-full border border-soft-gold bg-white px-3 text-sm font-medium"
                >
                  {size.label}
                </a>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#order"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-6 text-sm font-medium text-white"
              >
                Choose a size
              </a>
              <a
                href="#shop"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink px-6 text-sm font-medium"
              >
                View products
              </a>
            </div>
            <p className="mt-4 text-xs text-muted">{PRICE_NOTICE}</p>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] border border-soft-gold bg-white shadow-sm">
            <Image
              src="/images/ryker/glass-gold-cap-oil.jpg"
              alt="Ryker Scent signature glass fragrance oil bottle with gold cap"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 420px"
              className="object-contain p-4"
            />
          </div>
        </section>

        <QuickOrder />

        <section id="shop" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-12">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-deep-gold">Showcase</p>
          <h2 className="mt-3 font-serif text-3xl text-ink sm:text-4xl">The Ryker Scent range</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Bulk aluminum oils, signature glass fragrance oils, perfume sprays, and roll-on packs.
            Every photo below is a real Ryker Scent product.
          </p>

          {categories.map((category) => {
            const items = products.filter((product) => product.category === category);
            return (
              <div key={category} className="mt-10">
                <h3 className="font-serif text-2xl text-ink">{category}</h3>
                <div
                  className={`mt-4 grid gap-5 ${items.length === 1 ? "mx-auto max-w-xl" : "sm:grid-cols-2"}`}
                >
                  {items.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        <section id="delivery" className="scroll-mt-24 border-y border-soft-gold/70 bg-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-deep-gold">
                How to order
              </p>
              <h2 className="mt-3 font-serif text-3xl text-ink">Three simple steps</h2>
              <ol className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
                <li>
                  <span className="font-medium text-ink">1. Pick a size.</span> Select 1L, 500ml,
                  250ml, 100ml, 50ml, 30ml, or 20ml, then set quantity.
                </li>
                <li>
                  <span className="font-medium text-ink">2. Send WhatsApp.</span> The order button
                  opens a prefilled message to {brand.whatsappDisplay}.
                </li>
                <li>
                  <span className="font-medium text-ink">3. Confirm and receive.</span> We confirm
                  availability, final price, and delivery or pickup.
                </li>
              </ol>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-deep-gold">
                Delivery
              </p>
              <h2 className="mt-3 font-serif text-3xl text-ink">Accra and nationwide</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Order from Accra for local delivery or pickup, or request nationwide delivery across
                Ghana. Share your location in the WhatsApp note so we can confirm timing and cost
                before dispatch.
              </p>
              <p className="mt-4 text-sm text-muted">{brand.hours}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-serif text-3xl">{brand.name}</p>
            <p className="mt-2 text-sm text-white/70">
              {brand.labelName} — {brand.tagline}
            </p>
            <p className="mt-2 text-sm text-white/70">{brand.location}</p>
          </div>
          <div className="text-sm text-white/80">
            <p>WhatsApp {brand.whatsappDisplay}</p>
            <a
              href={helloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center rounded-full bg-house-gold px-5 font-medium text-ink"
            >
              Message Ryker Scent
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
