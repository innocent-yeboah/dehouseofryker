"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { findSize, getProductById, isSizeId, productDisplayName, type SizeId } from "@/data/ryker-catalog";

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

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" ? (value as Record<string, unknown>) : null;
}

export function sanitizeCartLines(value: unknown): RykerCartLine[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const lines: RykerCartLine[] = [];
  for (const entry of value) {
    const line = asRecord(entry);
    if (!line) continue;
    if (!isSizeId(line.size)) continue;
    if (typeof line.productId !== "string" || !line.productId) continue;
    if (typeof line.slug !== "string" || !line.slug) continue;
    if (typeof line.name !== "string" || !line.name) continue;
    if (typeof line.category !== "string") continue;
    if (typeof line.image !== "string" || !line.image) continue;

    const product = getProductById(line.productId);
    if (product?.priceOnRequest) continue;
    if (product && !product.availableSizes.includes(line.size)) continue;
    if (product && findSize(line.size)?.priceGhs == null) continue;

    const quantity = Math.max(1, Math.floor(Number(line.quantity)) || 1);
    const key =
      typeof line.key === "string" && line.key
        ? line.key
        : cartLineKey(line.productId, line.size);

    lines.push({
      key,
      productId: line.productId,
      slug: product?.slug ?? line.slug,
      name: product ? productDisplayName(product) : line.name,
      category: product?.category ?? line.category,
      image: product?.image ?? line.image,
      size: line.size,
      quantity,
    });
  }
  return lines;
}

export const useRykerCart = create<RykerCartState>()(
  persist(
    (set, get) => ({
      lines: [],
      add: (line, quantity = 1) => {
        if (!isSizeId(line.size)) {
          return;
        }
        const product = getProductById(line.productId);
        if (product?.priceOnRequest) {
          return;
        }
        if (product && !product.availableSizes.includes(line.size)) {
          return;
        }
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
    {
      name: "ryker-scent-cart",
      merge: (persistedState, currentState) => {
        const persisted = asRecord(persistedState);
        return {
          ...currentState,
          lines: sanitizeCartLines(persisted?.lines),
        };
      },
    },
  ),
);

export function cartItemCount(lines: RykerCartLine[]): number {
  return sanitizeCartLines(lines).reduce((sum, line) => sum + line.quantity, 0);
}

export function cartSubtotal(lines: RykerCartLine[]): number {
  return sanitizeCartLines(lines).reduce((sum, line) => {
    const size = findSize(line.size);
    if (!size) return sum;
    if (typeof size.priceGhs !== "number") return sum;
    return sum + size.priceGhs * line.quantity;
  }, 0);
}
