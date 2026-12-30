"use client";

import { OrderFields } from "@/components/ryker/OrderFields";
import { BULK_SIZE_IDS, formatGhs, getSize } from "@/data/ryker-catalog";

export function QuickOrder() {
  return (
    <section id="order" className="scroll-mt-24 border-y border-soft-gold/70 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-deep-gold">Quick order</p>
          <h2 className="mt-3 font-serif text-3xl text-ink sm:text-4xl">Pick a size, send WhatsApp</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Choose 1L, 500ml, 250ml, 100ml, 50ml, 30ml, or 20ml. We prefill a WhatsApp message with
            the item, size, quantity, and any delivery note you add.
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {BULK_SIZE_IDS.map((id) => {
              const size = getSize(id);
              return (
              <li
                key={size.id}
                className="rounded-2xl border border-soft-gold bg-ivory px-3 py-3 text-center"
              >
                <p className="font-serif text-xl text-ink">{size.label}</p>
                <p className="mt-1 text-xs text-muted">
                  {typeof size.priceGhs === "number" ? formatGhs(size.priceGhs) : "Contact the shop"}
                </p>
              </li>
              );
            })}
          </ul>
        </div>
        <div className="rounded-3xl border border-soft-gold bg-ivory p-5 shadow-sm sm:p-6">
          <p className="font-serif text-2xl text-ink">Ryker Scent Fragrance Oil</p>
          <p className="mt-1 text-sm text-muted">Available in various sizes.</p>
          <div className="mt-5">
            <OrderFields
              itemName="Ryker Scent Fragrance Oil"
              availableSizes={BULK_SIZE_IDS}
              defaultSize="50ml"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
