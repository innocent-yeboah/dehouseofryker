import { StorefrontChrome } from "@/components/house/StorefrontChrome";
import { STOREFRONT_LIMITED_TO_FRAGRANCE } from "@/lib/public-shelf";
import Link from "next/link";

export default function NotFound() {
  return (
    <StorefrontChrome>
      <h1 className="font-serif text-3xl sm:text-4xl">Let’s find another path</h1>
      <p className="mt-3 text-sm text-muted">That page is not in the house. Try the shop with us.</p>
      <Link
        href={STOREFRONT_LIMITED_TO_FRAGRANCE ? "/shop/fragrance" : "/shop"}
        className="mt-6 inline-block text-deep-gold"
      >
        {STOREFRONT_LIMITED_TO_FRAGRANCE ? "Shop fragrance" : "Shop"}
      </Link>
    </StorefrontChrome>
  );
}
