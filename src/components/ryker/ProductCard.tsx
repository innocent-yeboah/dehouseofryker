"use client";

import { OrderFields } from "@/components/ryker/OrderFields";
import type { CatalogProduct } from "@/data/ryker-catalog";
import Image from "next/image";

export function ProductCard({ product }: { product: CatalogProduct }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-soft-gold/80 bg-white shadow-sm">
      <div className="relative aspect-[4/5] bg-white">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-3"
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-deep-gold">
            {product.category}
          </p>
          <h3 className="mt-2 font-serif text-2xl text-ink">{product.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{product.description}</p>
        </div>
        <OrderFields
          itemName={product.name}
          availableSizes={product.availableSizes}
          defaultSize={product.defaultSize}
          compact
        />
      </div>
    </article>
  );
}
