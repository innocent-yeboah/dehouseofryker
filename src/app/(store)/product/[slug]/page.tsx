import { ProductBuy } from "@/components/store/ProductBuy";
import { SmallSizeNote } from "@/components/store/SmallSizeNote";
import {
  brand,
  formatGhs,
  fromPriceGhs,
  getProductBySlug,
  getSize,
  products,
  sizes,
  type SizeId,
} from "@/data/ryker-catalog";
import { publicSiteOrigin } from "@/lib/site";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ size?: string }>;
};

function parseSize(value: string | undefined): SizeId | undefined {
  return sizes.some((size) => size.id === value) ? (value as SizeId) : undefined;
}

function productPriceDescription(
  description: string,
  availableSizes: SizeId[],
  priceOnRequest?: boolean,
): string {
  if (priceOnRequest) {
    return `${description} Price on request — contact the shop.`;
  }
  const fromPrice = fromPriceGhs(availableSizes);
  if (fromPrice == null) {
    return `${description} Price on request — contact the shop.`;
  }
  return `${description} From ${formatGhs(fromPrice)}.`;
}

function sizeRangeLabel(availableSizes: SizeId[]): string {
  const labels = availableSizes.map((id) => getSize(id).label);
  if (labels.length === 1) return labels[0];
  return `${labels[0]} – ${labels[labels.length - 1]}`;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product" };
  }
  const path = `/product/${product.slug}`;
  const title = product.subtitle ? `${product.name} · ${product.subtitle}` : product.name;
  const description = productPriceDescription(
    product.description,
    product.availableSizes,
    product.priceOnRequest,
  );
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      images: [
        {
          url: product.image,
          alt: product.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { size } = await searchParams;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const origin = publicSiteOrigin();
  const pricedSizes = product.priceOnRequest
    ? []
    : product.availableSizes.filter((id) => typeof getSize(id).priceGhs === "number");
  const fromPrice = product.priceOnRequest ? null : fromPriceGhs(product.availableSizes);
  const highPrice =
    pricedSizes.length > 0
      ? Math.max(...pricedSizes.map((id) => getSize(id).priceGhs as number))
      : null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.subtitle ? `${product.name} · ${product.subtitle}` : product.name,
    description: product.description,
    image: `${origin}${product.image}`,
    brand: {
      "@type": "Brand",
      name: brand.name,
    },
    ...(fromPrice != null && highPrice != null
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "GHS",
            lowPrice: fromPrice,
            highPrice,
            offerCount: pricedSizes.length,
            offers: pricedSizes.map((id) => {
              const option = getSize(id);
              return {
                "@type": "Offer",
                name: option.label,
                priceCurrency: "GHS",
                price: option.priceGhs,
                availability: "https://schema.org/InStock",
                url: `${origin}/product/${product.slug}?size=${option.id}`,
              };
            }),
          },
        }
      : {}),
  };

  return (
    <div className="container-lp pb-28 py-12 sm:py-16 lg:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[3/4] overflow-hidden bg-brand-mist">
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-6 sm:p-10"
          />
        </div>
        <div className="space-y-6">
          <p className="badge-authentic">Genuine Ryker Scent</p>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-gold-ink">
              {product.category}
            </p>
            <h1 className="mt-2 font-display text-3xl leading-tight break-words text-brand-navy sm:text-4xl">{product.name}</h1>
            {product.subtitle ? (
              <p className="mt-2 text-sm text-brand-navy/80">{product.subtitle}</p>
            ) : null}
            {product.packPieces ? (
              <p className="mt-1 text-sm font-medium text-brand-navy">{product.packPieces} pieces per pack</p>
            ) : null}
            <p className="mt-2 text-sm text-brand-navy/70">Fragrance oil · Accra, Ghana</p>
          </div>
          <ProductBuy product={product} initialSize={parseSize(size)} />
          <div className="mt-10 border-t border-brand-navy/10 pt-8">
            <h2 className="font-display text-xl text-brand-navy">About this product</h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-navy/75">{product.description}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-gold-ink">House</p>
                <p className="mt-1 text-sm text-brand-navy/80">RYKER SCENTS</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-gold-ink">
                  {product.priceOnRequest ? "Pack" : "Sizes"}
                </p>
                <p className="mt-1 text-sm text-brand-navy/80">
                  {product.priceOnRequest
                    ? product.subtitle
                      ? `${product.packPieces ?? 50} pieces per pack · ${product.subtitle}`
                      : `${product.packPieces ?? 50} pieces per pack`
                    : sizeRangeLabel(product.availableSizes)}
                </p>
                {product.priceOnRequest ? null : <SmallSizeNote className="mt-2" />}
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-gold-ink">Order</p>
                <p className="mt-1 text-sm text-brand-navy/80">WhatsApp from Accra</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
