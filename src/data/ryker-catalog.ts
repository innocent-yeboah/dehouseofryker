/**
 * Ryker Scent catalog — edit prices, sizes, and copy here.
 * GH₵ amounts are the confirmed house prices for each listed size.
 */

export const SMALL_SIZE_NOTE = "10ml and below? Contact the shop";

export const brand = {
  name: "Ryker Scent",
  shortName: "Ryker",
  accentName: "Scent",
  labelName: "RYKER SCENTS",
  tagline: "FRAGRANCES · BEAUTY · STYLE",
  location: "Accra, Ghana",
  whatsappDigits: "233533304602",
  whatsappDisplay: "+233 53 330 4602",
  hours: "Monday–Saturday, 10:00–19:00",
} as const;

export type SizeId = "1L" | "500ml" | "250ml" | "100ml" | "50ml" | "30ml" | "20ml";

export type CatalogSize = {
  id: SizeId;
  label: string;
  /** Confirmed price in Ghana cedis. */
  priceGhs: number;
};

export const sizes: CatalogSize[] = [
  { id: "1L", label: "1L", priceGhs: 1300 },
  { id: "500ml", label: "500ml", priceGhs: 770 },
  { id: "250ml", label: "250ml", priceGhs: 385 },
  { id: "100ml", label: "100ml", priceGhs: 180 },
  { id: "50ml", label: "50ml", priceGhs: 110 },
  { id: "30ml", label: "30ml", priceGhs: 80 },
  { id: "20ml", label: "20ml", priceGhs: 60 },
];

export const ALL_SIZE_IDS: SizeId[] = sizes.map((size) => size.id);

export type ProductCategory =
  | "Bulk Aluminum Oils"
  | "Signature Glass Fragrance Oils"
  | "Perfume Sprays"
  | "Roll-On Oil Packs";

export type CatalogProduct = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  description: string;
  image: string;
  imageAlt: string;
  defaultSize: SizeId;
  availableSizes: SizeId[];
  featured?: boolean;
};

export const products: CatalogProduct[] = [
  {
    id: "bulk-aluminum-large",
    slug: "bulk-aluminum-large",
    name: "Bulk Aluminum Fragrance Oil",
    category: "Bulk Aluminum Oils",
    description:
      "Large silver aluminum bottle of undiluted Ryker Scent fragrance oil for refill, wholesale, and high-volume use.",
    image: "/images/ryker/bulk-aluminum-large.jpg",
    imageAlt: "Large silver aluminum Ryker Scent bulk fragrance oil bottle with white cap",
    defaultSize: "1L",
    availableSizes: ALL_SIZE_IDS,
    featured: true,
  },
  {
    id: "bulk-aluminum-tall",
    slug: "bulk-aluminum-tall",
    name: "Tall Aluminum Bulk Oil",
    category: "Bulk Aluminum Oils",
    description:
      "Tall silver aluminum bulk bottle of Ryker Scent fragrance oil, packed for shops, resellers, and studio blending.",
    image: "/images/ryker/bulk-aluminum-tall.jpg",
    imageAlt: "Tall silver aluminum Ryker Scent bulk fragrance oil bottle with white cap",
    defaultSize: "500ml",
    availableSizes: ALL_SIZE_IDS,
  },
  {
    id: "signature-glass-oil",
    slug: "signature-glass-oil",
    name: "Signature Glass Fragrance Oil",
    category: "Signature Glass Fragrance Oils",
    description:
      "Clear glass bottle with a gold cap, filled with golden Ryker Scent fragrance oil. The signature house presentation.",
    image: "/images/ryker/glass-gold-cap-oil.jpg",
    imageAlt: "Clear glass Ryker Scent bottle with gold cap filled with golden fragrance oil",
    defaultSize: "100ml",
    availableSizes: ALL_SIZE_IDS,
    featured: true,
  },
  {
    id: "perfume-spray-clear",
    slug: "perfume-spray-clear",
    name: "Clear Perfume Spray",
    category: "Perfume Sprays",
    description:
      "Clear glass perfume spray with a white cap and clear fragrance liquid, ready to wear.",
    image: "/images/ryker/spray-clear.jpg",
    imageAlt: "Clear glass Ryker Scent perfume spray bottle with white cap and clear liquid",
    defaultSize: "50ml",
    availableSizes: ALL_SIZE_IDS,
  },
  {
    id: "perfume-spray-golden",
    slug: "perfume-spray-golden",
    name: "Golden Perfume Spray",
    category: "Perfume Sprays",
    description:
      "Clear glass perfume spray with a white cap and golden fragrance liquid, ready to wear.",
    image: "/images/ryker/spray-golden.jpg",
    imageAlt: "Clear glass Ryker Scent perfume spray bottle with white cap and golden liquid",
    defaultSize: "50ml",
    availableSizes: ALL_SIZE_IDS,
    featured: true,
  },
  {
    id: "roll-on-pack-12",
    slug: "roll-on-pack-12",
    name: "12-Piece Roll-On Pack",
    category: "Roll-On Oil Packs",
    description:
      "Clear zip-lock pack of 12 roll-on perfume oil bottles. Undiluted fragrance oils for men and women.",
    image: "/images/ryker/roll-on-pack-12.jpg",
    imageAlt: "Clear zip-lock pack of 12 Ryker Scent roll-on perfume oil bottles",
    defaultSize: "20ml",
    availableSizes: ALL_SIZE_IDS,
    featured: true,
  },
  {
    id: "roll-on-bulk-bags",
    slug: "roll-on-bulk-bags",
    name: "Bulk Mini Roll-On Bags",
    category: "Roll-On Oil Packs",
    description:
      "Two bulk zip-lock bags of assorted mini roll-on perfume oil bottles for gifting, retail, and events.",
    image: "/images/ryker/roll-on-bulk-bags.jpg",
    imageAlt: "Two bulk zip-lock bags of assorted Ryker Scent mini roll-on perfume oil bottles",
    defaultSize: "20ml",
    availableSizes: ALL_SIZE_IDS,
  },
];

export const categories: ProductCategory[] = [
  "Bulk Aluminum Oils",
  "Signature Glass Fragrance Oils",
  "Perfume Sprays",
  "Roll-On Oil Packs",
];

export const featuredProducts = products.filter((product) => product.featured);

export function isSizeId(value: unknown): value is SizeId {
  return typeof value === "string" && sizes.some((item) => item.id === value);
}

export function findSize(id: string | null | undefined): CatalogSize | undefined {
  if (!id) return undefined;
  return sizes.find((item) => item.id === id);
}

export function getSize(id: SizeId | string): CatalogSize {
  const size = findSize(id);
  if (!size) {
    throw new Error(`Unknown size: ${id}`);
  }
  return size;
}

export function fromPriceGhs(availableSizes: SizeId[] = ALL_SIZE_IDS): number {
  return Math.min(...availableSizes.map((id) => getSize(id).priceGhs));
}

export function getProductBySlug(slug: string): CatalogProduct | undefined {
  return products.find((product) => product.slug === slug);
}

export function formatGhs(amount: number): string {
  return new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function whatsappOrderUrl(message: string): string {
  return `https://wa.me/${brand.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function smallSizeWhatsappUrl(): string {
  return whatsappOrderUrl(
    `Hello ${brand.name}, I'd like to ask about 10ml and below.`,
  );
}

export function buildOrderMessage(input: {
  item: string;
  size: SizeId;
  quantity: number;
  location?: string;
  note?: string;
}): string {
  const size = getSize(input.size);
  const quantity = Math.max(1, Math.floor(input.quantity) || 1);
  const lineTotal = size.priceGhs * quantity;
  const lines = [
    `Hello ${brand.name},`,
    "",
    "I would like to order:",
    `• Item: ${input.item}`,
    `• Size: ${size.label}`,
    `• Quantity: ${quantity}`,
    `• Price: ${formatGhs(size.priceGhs)} each (${formatGhs(lineTotal)} total)`,
  ];

  const location = input.location?.trim();
  const note = input.note?.trim();
  if (location) {
    lines.push(`• Delivery location: ${location}`);
  }
  if (note) {
    lines.push(`• Note: ${note}`);
  }

  lines.push("", "Please confirm availability and delivery or pickup. Thank you.");
  return lines.join("\n");
}

export type CartOrderLine = {
  name: string;
  size: SizeId | string;
  quantity: number;
};

export function buildCartOrderMessage(input: {
  lines: CartOrderLine[];
  location?: string;
  note?: string;
}): string {
  const lines = [`Hello ${brand.name},`, "", "I would like to order:"];
  let total = 0;

  for (const line of input.lines) {
    const size = findSize(line.size);
    if (!size) continue;
    const quantity = Math.max(1, Math.floor(line.quantity) || 1);
    const lineTotal = size.priceGhs * quantity;
    total += lineTotal;
    lines.push(
      `• ${line.name} — ${size.label} × ${quantity} (${formatGhs(lineTotal)})`,
    );
  }

  lines.push(`• Total: ${formatGhs(total)}`);

  const location = input.location?.trim();
  const note = input.note?.trim();
  if (location) {
    lines.push(`• Delivery location: ${location}`);
  }
  if (note) {
    lines.push(`• Note: ${note}`);
  }

  lines.push("", "Please confirm availability and delivery or pickup. Thank you.");
  return lines.join("\n");
}
