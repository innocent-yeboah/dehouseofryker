"use client";

import {
  brand,
  buildOrderMessage,
  formatGhs,
  getSize,
  SMALL_SIZE_NOTE,
  sizes,
  smallSizeWhatsappUrl,
  type SizeId,
  whatsappOrderUrl,
} from "@/data/ryker-catalog";
import { useMemo, useState } from "react";

type OrderFieldsProps = {
  itemName: string;
  availableSizes: SizeId[];
  defaultSize: SizeId;
  compact?: boolean;
};

export function OrderFields({
  itemName,
  availableSizes,
  defaultSize,
  compact = false,
}: OrderFieldsProps) {
  const [size, setSize] = useState<SizeId>(defaultSize);
  const [quantity, setQuantity] = useState(1);
  const [location, setLocation] = useState("");
  const [note, setNote] = useState("");
  const [showExtras, setShowExtras] = useState(!compact);

  const selected = getSize(size);
  const href = useMemo(
    () =>
      whatsappOrderUrl(
        buildOrderMessage({
          item: itemName,
          size,
          quantity,
          location,
          note,
        }),
      ),
    [itemName, size, quantity, location, note],
  );

  return (
    <div className="flex flex-col gap-3">
      <fieldset>
        <legend className="mb-2 text-xs font-medium uppercase tracking-[0.16em] text-muted">
          Size
        </legend>
        <div className="flex flex-wrap gap-2">
          {availableSizes.map((id) => {
            const option = sizes.find((item) => item.id === id);
            if (!option) return null;
            const active = option.id === size;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSize(option.id)}
                aria-pressed={active}
                className={`min-h-11 min-w-14 rounded-full border px-3 text-sm font-medium transition ${
                  active
                    ? "border-ink bg-ink text-white"
                    : "border-soft-gold bg-white text-ink hover:border-house-gold"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
        <a
          href={smallSizeWhatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block text-sm text-deep-gold underline-offset-2 hover:underline"
        >
          {SMALL_SIZE_NOTE}
        </a>
      </fieldset>

      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-muted">Price</p>
          <p className="font-serif text-2xl text-ink">
            {typeof selected.priceGhs === "number" ? formatGhs(selected.priceGhs) : "Contact the shop"}
          </p>
        </div>
        <div className="flex items-center rounded-full border border-soft-gold bg-white">
          <button
            type="button"
            className="min-h-11 min-w-11 text-lg"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
          >
            −
          </button>
          <span className="min-w-8 text-center text-sm font-medium" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            className="min-h-11 min-w-11 text-lg"
            aria-label="Increase quantity"
            onClick={() => setQuantity((value) => value + 1)}
          >
            +
          </button>
        </div>
      </div>

      {compact ? (
        <button
          type="button"
          className="self-start text-sm text-deep-gold underline-offset-2 hover:underline"
          onClick={() => setShowExtras((value) => !value)}
        >
          {showExtras ? "Hide delivery details" : "Add delivery location or note"}
        </button>
      ) : null}

      {showExtras ? (
        <div className="grid gap-3">
          <label className="grid gap-1 text-sm">
            <span className="text-muted">Delivery location (optional)</span>
            <input
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="e.g. East Legon, Accra"
              className="min-h-11 rounded-xl border border-soft-gold bg-white px-3 text-ink outline-none focus:border-house-gold"
            />
          </label>
          <label className="grid gap-1 text-sm">
            <span className="text-muted">Note (optional)</span>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Scent preference, pickup time, or other details"
              rows={compact ? 2 : 3}
              className="rounded-xl border border-soft-gold bg-white px-3 py-2 text-ink outline-none focus:border-house-gold"
            />
          </label>
        </div>
      ) : null}

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-5 text-sm font-medium text-white hover:bg-black"
      >
        Order on WhatsApp
      </a>
      <p className="sr-only">
        WhatsApp {brand.whatsappDisplay}. Message includes {itemName}, {selected.label}, quantity{" "}
        {quantity}.
      </p>
    </div>
  );
}
