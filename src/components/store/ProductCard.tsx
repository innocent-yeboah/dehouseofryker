import {
  formatGhs,
  fromPriceGhs,
  getSize,
  type CatalogProduct,
} from "@/data/ryker-catalog";
import Image from "next/image";
import Link from "next/link";

export function ProductCard({
  product,
  heading = "h3",
  size,
}: {
  product: CatalogProduct;
  heading?: "h2" | "h3";
  size?: CatalogProduct["defaultSize"];
}) {
  const Heading = heading;
  const selectedSize = size && product.availableSizes.includes(size) ? size : product.defaultSize;
  const fromPrice = fromPriceGhs(product.availableSizes);
  const fromSize =
    product.availableSizes.find((id) => getSize(id).priceGhs === fromPrice) ?? selectedSize;
  const selectedPrice = product.availableSizes.includes(selectedSize)
    ? getSize(selectedSize).priceGhs
    : null;
  const href = size && product.availableSizes.includes(size)
    ? `/product/${product.slug}?size=${selectedSize}`
    : `/product/${product.slug}`;
  const priceOnRequest = Boolean(product.priceOnRequest) || fromPrice == null;
  const priceLabel = priceOnRequest
    ? "Price on request"
    : size && typeof selectedPrice === "number"
      ? formatGhs(selectedPrice)
      : `From ${formatGhs(fromPrice)}`;

  return (
    <Link className="group block" href={href}>
      <div className="relative aspect-[3/4] overflow-hidden bg-brand-mist">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 1024px) 50vw, 25vw"
          className="object-contain p-3 transition duration-700 group-hover:scale-105 sm:p-5"
        />
      </div>
      <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-gold-ink sm:mt-4 sm:text-[11px] sm:tracking-[0.18em]">
        {product.category}
      </p>
      <Heading className="mt-0.5 font-display text-base leading-snug break-words text-brand-navy sm:mt-1 sm:text-xl">
        {product.name}
      </Heading>
      {product.subtitle ? (
        <p className="mt-0.5 text-xs text-brand-navy/70">{product.subtitle}</p>
      ) : null}
      {product.packPieces ? (
        <p className="mt-0.5 text-xs font-medium text-brand-navy/80">{product.packPieces} pieces per pack</p>
      ) : null}
      <p className="mt-0.5 text-xs text-brand-navy/70 sm:mt-1 sm:text-sm">
        {priceLabel}
        {!priceOnRequest ? (
          <span className="ml-2 text-brand-navy/70">{size ? selectedSize : fromSize}</span>
        ) : null}
      </p>
    </Link>
  );
}
