"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getSize, type SizeId } from "@/data/ryker-catalog";

export type RykerCartLine = {
  key: string;
  productId: string;
  slug: string;
  name: string;
  category: string;
  image: string;
  size: SizeId;
  quantity: number;
};

type RykerCartState = {
  lines: RykerCartLine[];
  add: (line: Omit<RykerCartLine, "key" | "quantity">, quantity?: number) => void;
  setQty: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

export function cartLineKey(productId: string, size: SizeId): string {
  return `${productId}:${size}`;
}

export const useRykerCart = create<RykerCartState>()(
  persist(
    (set, get) => ({
      lines: [],
      add: (line, quantity = 1) => {
        const qty = Math.max(1, Math.floor(quantity) || 1);
        const key = cartLineKey(line.productId, line.size);
        const existing = get().lines.find((item) => item.key === key);
        if (existing) {
          set({
            lines: get().lines.map((item) =>
              item.key === key ? { ...item, quantity: item.quantity + qty } : item,
            ),
          });
          return;
        }
        set({ lines: [...get().lines, { ...line, key, quantity: qty }] });
      },
      setQty: (key, quantity) => {
        if (quantity < 1) {
          set({ lines: get().lines.filter((line) => line.key !== key) });
          return;
        }
        set({
          lines: get().lines.map((line) =>
            line.key === key ? { ...line, quantity: Math.floor(quantity) } : line,
          ),
        });
      },
      remove: (key) => set({ lines: get().lines.filter((line) => line.key !== key) }),
      clear: () => set({ lines: [] }),
    }),
    { name: "ryker-scent-cart" },
  ),
);

export function cartItemCount(lines: RykerCartLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

export function cartSubtotal(lines: RykerCartLine[]): number {
  return lines.reduce((sum, line) => sum + getSize(line.size).placeholderPriceGhs * line.quantity, 0);
}
