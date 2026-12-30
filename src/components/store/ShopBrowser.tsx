"use client";

import { ProductCard } from "@/components/store/ProductCard";
import { SmallSizeNote } from "@/components/store/SmallSizeNote";
import {
  categories,
  products,
  sizes,
  type ProductCategory,
  type SizeId,
} from "@/data/ryker-catalog";

import { useMemo, useState } from "react";

export function ShopBrowser() {
  const [category, setCategory] = useState<ProductCategory | "all">("all");
  const [size, setSize] = useState<SizeId | "all">("all");

  const visible = useMemo(() => {
    return products.filter((product) => {
      const categoryOk = category === "all" || product.category === category;
      const sizeOk = size === "all" || product.availableSizes.includes(size);
      return categoryOk && sizeOk;
    });
  }, [category, size]);

  return (
    <div>
      <div className="mt-8 flex flex-wrap gap-3">
        <select
          className="input-field max-w-xs"
          value={category}
          onChange={(event) => setCategory(event.target.value as ProductCategory | "all")}
          aria-label="Filter by category"
        >
          <option value="all">All collections</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select
          className="input-field max-w-xs"
          value={size}
          onChange={(event) => setSize(event.target.value as SizeId | "all")}
          aria-label="Filter by size"
        >
          <option value="all">All sizes</option>
          {sizes.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </div>
      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-ink" id="shop-size-label">
        Choose a size
      </p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-labelledby="shop-size-label">
        {sizes.map((item) => {
          const active = size === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSize(active ? "all" : item.id)}
              className={`rounded-sm border px-3 py-2 text-sm transition ${
                active
                  ? "border-brand-gold bg-brand-gold/15 font-semibold text-brand-navy"
                  : "border-brand-navy/20 text-brand-navy hover:border-brand-gold"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-brand-navy/70">
        Select a size to preview prices, then open a product to order.
      </p>
      <SmallSizeNote className="mt-2" />
      <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-3">
        {visible.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            heading="h2"
            size={size === "all" ? undefined : size}
          />
        ))}
      </div>
    </div>
  );
}
