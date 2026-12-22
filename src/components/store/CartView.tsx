"use client";

import {
  brand,
  buildCartOrderMessage,
  formatGhs,
  getSize,
  PRICE_NOTICE,
  whatsappOrderUrl,
} from "@/data/ryker-catalog";
import { cartSubtotal, useRykerCart } from "@/store/ryker-cart";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

export function CartView() {
  const lines = useRykerCart((state) => state.lines);
  const setQty = useRykerCart((state) => state.setQty);
  const remove = useRykerCart((state) => state.remove);
  const [location, setLocation] = useState("");
  const [note, setNote] = useState("");
  const subtotal = cartSubtotal(lines);

  const checkoutHref = useMemo(
    () =>
      whatsappOrderUrl(
        buildCartOrderMessage({
          lines: lines.map((line) => ({
            name: line.name,
            size: line.size,
            quantity: line.quantity,
          })),
          location,
          note,
        }),
      ),
    [lines, location, note],
  );

  if (lines.length === 0) {
    return (
      <div className="container-lp py-20 text-center">
        <h1 className="section-heading">Your cart is empty</h1>
        <p className="mt-3 text-brand-navy/70">Discover a Ryker Scent that feels like you.</p>
        <Link href="/shop" className="btn-primary mt-8">
          Browse fragrances
        </Link>
      </div>
    );
  }

  return (
    <div className="container-lp py-12 sm:py-16">
      <h1 className="section-heading">Cart</h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
        <ul className="space-y-6">
          {lines.map((line) => {
            const unit = getSize(line.size).placeholderPriceGhs;
            return (
              <li key={line.key} className="flex gap-4 border-b border-brand-navy/10 pb-6">
                <div className="relative h-28 w-24 shrink-0 overflow-hidden bg-brand-mist">
                  <Image src={line.image} alt={line.name} fill className="object-contain p-1" sizes="96px" />
                </div>
                <div className="flex flex-1 flex-col">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-brand-gold">{line.category}</p>
                  <Link
                    href={`/product/${line.slug}`}
                    className="font-display text-lg text-brand-navy hover:text-brand-gold"
                  >
                    {line.name}
                  </Link>
                  <p className="text-sm text-brand-navy/60">{line.size}</p>
                  <div className="mt-auto flex items-center justify-between gap-4 pt-3">
                    <input
                      type="number"
                      min={1}
                      value={line.quantity}
                      onChange={(event) => setQty(line.key, Number(event.target.value) || 1)}
                      className="input-field !w-20 py-2"
                      aria-label={`Quantity for ${line.name}`}
                    />
                    <p className="font-medium text-brand-navy">{formatGhs(unit * line.quantity)}</p>
                  </div>
                  <button
                    type="button"
                    className="mt-2 self-start text-xs text-brand-navy/50 underline hover:text-brand-navy"
                    onClick={() => remove(line.key)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
        <aside className="h-fit border border-brand-navy/10 bg-white p-6">
          <h2 className="font-display text-xl text-brand-navy">Summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-brand-navy/60">Subtotal</dt>
              <dd>{formatGhs(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-brand-navy/60">Delivery</dt>
              <dd>Confirmed on WhatsApp</dd>
            </div>
            <div className="flex justify-between border-t border-brand-navy/10 pt-3 font-semibold">
              <dt>Sample total</dt>
              <dd>{formatGhs(subtotal)}</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs text-brand-navy/50">{PRICE_NOTICE}</p>
          <label className="mt-5 block">
            <span className="label-field">Delivery location (optional)</span>
            <input
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="e.g. East Legon, Accra"
              className="input-field"
            />
          </label>
          <label className="mt-3 block">
            <span className="label-field">Note (optional)</span>
            <textarea
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={3}
              placeholder="Pickup time or other details"
              className="input-field"
            />
          </label>
          <a
            href={checkoutHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-6 w-full"
          >
            Order on WhatsApp
          </a>
          <p className="mt-3 text-xs leading-relaxed text-brand-navy/55">
            Checkout opens WhatsApp to {brand.whatsappDisplay} with your cart, sizes, quantities, and
            any delivery note.
          </p>
        </aside>
      </div>
    </div>
  );
}
