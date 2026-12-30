"use client";

import { BagIcon } from "@/components/store/icons";
import {
  brand,
  buildOrderMessage,
  formatGhs,
  getSize,
  packWhatsappUrl,
  productDisplayName,
  sizes,
  type CatalogProduct,
  type SizeId,
  whatsappOrderUrl,
} from "@/data/ryker-catalog";
import { SmallSizeNote } from "@/components/store/SmallSizeNote";
import { useRykerCart } from "@/store/ryker-cart";
import { useMemo, useState } from "react";

export function ProductBuy({
  product,
  initialSize,
}: {
  product: CatalogProduct;
  initialSize?: SizeId;
}) {
  const add = useRykerCart((state) => state.add);
  const priceOnRequest = Boolean(product.priceOnRequest);
  const startSize =
    initialSize && product.availableSizes.includes(initialSize) ? initialSize : product.defaultSize;
  const [size, setSize] = useState<SizeId>(startSize);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const selected = getSize(size);
  const unitPrice = selected.priceGhs;
  const priced = !priceOnRequest && typeof unitPrice === "number";
  const lineTotal = priced ? unitPrice * quantity : null;
  const orderName = productDisplayName(product);

  const whatsappHref = useMemo(() => {
    if (priceOnRequest) {
      return packWhatsappUrl(product);
    }
    return whatsappOrderUrl(
      buildOrderMessage({
        item: orderName,
        size,
        quantity,
      }),
    );
  }, [orderName, priceOnRequest, product, size, quantity]);

  function addToCart() {
    if (!priced) return;
    add(
      {
        productId: product.id,
        slug: product.slug,
        name: orderName,
        category: product.category,
        image: product.image,
        size,
      },
      quantity,
    );
    setAdded(true);
  }

  if (priceOnRequest) {
    return (
      <div className="space-y-6">
        <p className="font-display text-2xl text-brand-navy sm:text-3xl">
          Price on request — contact the shop
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary inline-flex w-full justify-center py-4 text-base shadow-md sm:w-auto sm:px-8"
        >
          WhatsApp {brand.whatsappDisplay}
        </a>
        <p className="text-sm leading-relaxed text-brand-navy/70">
          WhatsApp opens a prefilled message to {brand.whatsappDisplay} with this product name.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="font-display text-3xl text-brand-navy sm:text-4xl">
          {priced ? formatGhs(unitPrice) : "Contact the shop"}
        </p>
      </div>

      <div>
        <p className="label-field" id="product-size-label">
          Size
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-labelledby="product-size-label">
          {product.availableSizes.map((id) => {
            const option = sizes.find((item) => item.id === id);
            if (!option) return null;
            const active = option.id === size;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSize(option.id);
                  setAdded(false);
                }}
                className={`rounded-sm border px-4 py-2 text-sm transition ${
                  active
                    ? "border-brand-gold bg-brand-gold/15 font-semibold text-brand-navy"
                    : "border-brand-navy/20 text-brand-navy"
                }`}
              >
                {typeof option.priceGhs === "number"
                  ? `${option.label} — ${formatGhs(option.priceGhs)}`
                  : option.label}
              </button>
            );
          })}
        </div>
        <SmallSizeNote className="mt-3" />
      </div>

      <div>
        <label className="label-field" htmlFor="product-qty">
          Quantity
        </label>
        <input
          id="product-qty"
          type="number"
          min={1}
          value={quantity}
          onChange={(event) => {
            setQuantity(Math.max(1, Number(event.target.value) || 1));
            setAdded(false);
          }}
          className="input-field max-w-[120px]"
        />
      </div>

      <div className="hidden space-y-3 lg:block">
        {priced && lineTotal !== null ? (
          <button type="button" className="btn-primary w-full py-4 text-base shadow-md" onClick={addToCart}>
            <BagIcon className="h-5 w-5" />
            Add to cart — {formatGhs(lineTotal)}
          </button>
        ) : null}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary w-full py-3"
        >
          Order on WhatsApp
        </a>
        {added ? <p className="text-sm font-medium text-brand-navy/70">Added to cart.</p> : null}
      </div>

      <p className="text-sm leading-relaxed text-brand-navy/70">
        WhatsApp opens a prefilled message to {brand.whatsappDisplay} with this product, size, and
        quantity.
      </p>

      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-brand-navy/10 bg-brand-white/95 p-3 shadow-[0_-4px_24px_rgba(26,26,46,0.12)] backdrop-blur-sm lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-brand-navy/70">{orderName}</p>
            <p className="font-display text-lg text-brand-navy">
              {lineTotal !== null ? formatGhs(lineTotal) : "Contact the shop"}
            </p>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary shrink-0 px-3 py-3 text-xs"
          >
            WhatsApp
          </a>
          {priced ? (
            <button type="button" className="btn-primary shrink-0 px-4 py-3.5 text-sm shadow-md" onClick={addToCart}>
              <BagIcon className="h-4 w-4" />
              Add
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
