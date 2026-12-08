import { HouseNav } from "@/components/house/HouseNav";
import { MobileDock } from "@/components/house/MobileDock";
import { storefrontMenu } from "@/lib/ia";
import { STOREFRONT_LIMITED_TO_FRAGRANCE } from "@/lib/public-shelf";
import { formatShopPhone, shopTelHref, site, whatsappHref } from "@/lib/site";
import Link from "next/link";

export function HouseFooter() {
  const menu = storefrontMenu();
  const phone = formatShopPhone(site.whatsapp);
  return (
    <footer className="mt-10 border-t border-black/5 bg-ink text-white sm:mt-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-serif text-2xl">{site.name}</p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            {STOREFRONT_LIMITED_TO_FRAGRANCE
              ? "Accra perfume house. Perfumes, perfume oils, and attars on the shelf."
              : "Accra perfume house. Fragrance, skincare, and wellness on the shelf. Custom blends by WhatsApp — pay when you smell them."}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-house-gold">Shop</p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-white/80">
            {STOREFRONT_LIMITED_TO_FRAGRANCE ? null : (
              <Link href="/shop" className="hover:text-house-gold">
                All products
              </Link>
            )}
            {menu.departments.map((department) => (
              <Link key={department.href} href={department.href} className="hover:text-house-gold">
                {department.label}
              </Link>
            ))}
            {menu.quick.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-house-gold">
                {link.label}
              </Link>
            ))}
            {STOREFRONT_LIMITED_TO_FRAGRANCE ? null : (
              <Link href="/customize" className="hover:text-house-gold">
                Custom blend
              </Link>
            )}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-house-gold">Help</p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-white/80">
            <Link href="/order/find" className="hover:text-house-gold">
              Track your order
            </Link>
            <Link href="/policies" className="hover:text-house-gold">
              Policies
            </Link>
            <Link href="/contact" className="hover:text-house-gold">
              Contact
            </Link>
            <a
              href={whatsappHref("Hello, I have a question about De House of Ryker.")}
              className="hover:text-house-gold"
            >
              WhatsApp
            </a>
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-house-gold">Visit</p>
          <div className="mt-3 space-y-2 text-sm text-white/80">
            <p>{site.address}</p>
            <p>{site.hours}</p>
            {phone ? (
              <a className="inline-block text-house-gold" href={shopTelHref()}>
                {phone}
              </a>
            ) : null}
            <a className="inline-block text-house-gold" href={site.mapsUrl}>
              Open map
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {site.name}. Accra, Ghana.
      </div>
    </footer>
  );
}

export function StorefrontChrome({
  children,
  fullBleed,
  contained = true,
}: {
  children: React.ReactNode;
  fullBleed?: React.ReactNode;
  /** When false, children span full width (homepage rails). */
  contained?: boolean;
}) {
  const menu = storefrontMenu();
  return (
    <>
      <HouseNav departments={menu.departments} quick={menu.quick} />
      {fullBleed}
      {contained ? (
        <main className="mx-auto min-h-[50vh] max-w-7xl px-4 py-6 pb-[calc(10.5rem+env(safe-area-inset-bottom))] sm:py-8 md:pb-8">{children}</main>
      ) : (
        <main className="min-h-[50vh] pb-[calc(10.5rem+env(safe-area-inset-bottom))] md:pb-0">{children}</main>
      )}
      <HouseFooter />
      <MobileDock />
    </>
  );
}
