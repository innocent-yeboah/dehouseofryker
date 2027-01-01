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
  whatsappDigits: "233554885914",
  whatsappDisplay: "+233 55 488 5914",
  hours: "Monday–Saturday, 10:00–19:00",
} as const;

export type SizeId =
  | "1L"
  | "500ml"
  | "250ml"
  | "100ml"
  | "50ml"
  | "30ml"
  | "20ml"
  | "6ml"
  | "3ml";

export type CatalogSize = {
  id: SizeId;
  label: string;
  /** Confirmed price in Ghana cedis. Null means contact the shop. */
  priceGhs: number | null;
};

export const sizes: CatalogSize[] = [
  { id: "1L", label: "1L", priceGhs: 1300 },
  { id: "500ml", label: "500ml", priceGhs: 770 },
  { id: "250ml", label: "250ml", priceGhs: 385 },
  { id: "100ml", label: "100ml", priceGhs: 180 },
  { id: "50ml", label: "50ml", priceGhs: 110 },
  { id: "30ml", label: "30ml", priceGhs: 80 },
  { id: "20ml", label: "20ml", priceGhs: 60 },
  { id: "6ml", label: "6ml", priceGhs: null },
  { id: "3ml", label: "3ml", priceGhs: null },
];

export const BULK_SIZE_IDS: SizeId[] = ["1L", "500ml", "250ml", "100ml", "50ml", "30ml", "20ml"];
export const MINI_PACK_SIZE_IDS: SizeId[] = ["6ml", "3ml"];
export const ALL_SIZE_IDS: SizeId[] = BULK_SIZE_IDS;
export const PACK_PIECES = 50;

export type ProductCategory = "Bulk Fragrance Oil" | "Mixed Fragrance Oil";

export type CatalogProduct = {
  id: string;
  slug: string;
  previousSlugs?: string[];
  name: string;
  subtitle?: string;
  category: ProductCategory;
  description: string;
  image: string;
  imageAlt: string;
  defaultSize: SizeId;
  availableSizes: SizeId[];
  packPieces?: number;
  priceOnRequest?: boolean;
  featured?: boolean;
};

export const products: CatalogProduct[] = [
  {
    id: "bulk-aluminum-large",
    slug: "bulk-fragrance-oil-1",
    previousSlugs: ["bulk-aluminum-large", "bulk-fragrance-oil-large"],
    name: "Undiluted Fragrance Oil in Canister",
    category: "Bulk Fragrance Oil",
    description:
      "Ryker Scent Undiluted Fragrance Oil in Canister for refill, wholesale, and high-volume use.",
    image: "/images/ryker/bulk-aluminum-large.jpg",
    imageAlt: "Ryker Scent Undiluted Fragrance Oil in Canister",
    defaultSize: "1L",
    availableSizes: BULK_SIZE_IDS,
    featured: true,
  },
  {
    id: "bulk-aluminum-tall",
    slug: "bulk-fragrance-oil-2",
    previousSlugs: ["bulk-aluminum-tall", "bulk-fragrance-oil-tall"],
    name: "Undiluted Fragrance Oil in Canister",
    category: "Bulk Fragrance Oil",
    description:
      "Ryker Scent Undiluted Fragrance Oil in Canister, packed for shops, resellers, and studio blending.",
    image: "/images/ryker/bulk-aluminum-tall.jpg",
    imageAlt: "Ryker Scent Undiluted Fragrance Oil in Canister",
    defaultSize: "500ml",
    availableSizes: BULK_SIZE_IDS,
  },
  {
    id: "signature-glass-oil",
    slug: "bulk-fragrance-oil-3",
    previousSlugs: ["signature-glass-oil", "bulk-fragrance-oil-glass"],
    name: "Undiluted Fragrance Oil in Spray Glass Bottle",
    category: "Bulk Fragrance Oil",
    description:
      "Ryker Scent Undiluted Fragrance Oil in Spray Glass Bottle. The signature house presentation.",
    image: "/images/ryker/glass-gold-cap-oil.jpg",
    imageAlt: "Ryker Scent Undiluted Fragrance Oil in Spray Glass Bottle",
    defaultSize: "100ml",
    availableSizes: BULK_SIZE_IDS,
    featured: true,
  },
  {
    id: "perfume-spray-clear",
    slug: "bulk-fragrance-oil-4",
    previousSlugs: ["perfume-spray-clear"],
    name: "Undiluted Fragrance Oil in Spray Glass Bottle",
    category: "Bulk Fragrance Oil",
    description:
      "Ryker Scent Undiluted Fragrance Oil in Spray Glass Bottle, ready to wear.",
    image: "/images/ryker/spray-clear.jpg",
    imageAlt: "Ryker Scent Undiluted Fragrance Oil in Spray Glass Bottle",
    defaultSize: "50ml",
    availableSizes: BULK_SIZE_IDS,
  },
  {
    id: "perfume-spray-golden",
    slug: "bulk-fragrance-oil-5",
    previousSlugs: ["perfume-spray-golden"],
    name: "Undiluted Fragrance Oil in Spray Glass Bottle",
    category: "Bulk Fragrance Oil",
    description:
      "Ryker Scent Undiluted Fragrance Oil in Spray Glass Bottle, ready to wear.",
    image: "/images/ryker/spray-golden.jpg",
    imageAlt: "Ryker Scent Undiluted Fragrance Oil in Spray Glass Bottle",
    defaultSize: "50ml",
    availableSizes: BULK_SIZE_IDS,
    featured: true,
  },
  {
    id: "roll-on-pack-12",
    slug: "mixed-fragrance-oil-pack",
    previousSlugs: ["roll-on-pack-12"],
    name: "Undiluted Fragrance Oil in Roll-On Glass Bottle",
    category: "Mixed Fragrance Oil",
    description:
      "Undiluted Fragrance Oil in Roll-On Glass Bottle pack with 50 pieces per pack. Undiluted fragrance oils for men and women.",
    image: "/images/ryker/roll-on-pack-12.jpg",
    imageAlt: "Ryker Scent Undiluted Fragrance Oil in Roll-On Glass Bottle pack with 50 pieces",
    defaultSize: "20ml",
    availableSizes: [],
    packPieces: PACK_PIECES,
    priceOnRequest: true,
    featured: true,
  },
  {
    id: "roll-on-bulk-bags",
    slug: "mixed-fragrance-oil-mini",
    previousSlugs: ["roll-on-bulk-bags"],
    name: "Undiluted Fragrance Oil in Roll-On Glass Bottle",
    subtitle: "6ml–3ml",
    category: "Mixed Fragrance Oil",
    description:
      "Smallest Undiluted Fragrance Oil in Roll-On Glass Bottle pack with 50 pieces per pack, in 6ml to 3ml sizes, for gifting, retail, and events.",
    image: "/images/ryker/roll-on-bulk-bags.jpg",
    imageAlt: "Ryker Scent Undiluted Fragrance Oil in Roll-On Glass Bottle mini pack, 50 pieces, 6ml to 3ml",
    defaultSize: "6ml",
    availableSizes: [],
    packPieces: PACK_PIECES,
    priceOnRequest: true,
  },
];

export const categories: ProductCategory[] = [
  "Bulk Fragrance Oil",
  "Mixed Fragrance Oil",
];

export const productSlugRedirects = products.flatMap((product) =>
  (product.previousSlugs ?? []).map((from) => ({
    from,
    to: product.slug,
  })),
);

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

export function fromPriceGhs(availableSizes: SizeId[] = ALL_SIZE_IDS): number | null {
  const prices = availableSizes
    .map((id) => getSize(id).priceGhs)
    .filter((price): price is number => typeof price === "number");
  if (prices.length === 0) {
    return null;
  }
  return Math.min(...prices);
}

export function catalogFromPriceGhs(): number {
  const price = fromPriceGhs();
  if (price == null) {
    throw new Error("Catalog is missing a confirmed from-price.");
  }
  return price;
}

export function getProductBySlug(slug: string): CatalogProduct | undefined {
  return products.find(
    (product) => product.slug === slug || product.previousSlugs?.includes(slug),
  );
}

export function getProductById(id: string): CatalogProduct | undefined {
  return products.find((product) => product.id === id);
}

export function productDisplayName(product: CatalogProduct): string {
  const details = [
    product.subtitle,
    product.packPieces ? `${product.packPieces} pieces per pack` : null,
  ].filter(Boolean);
  return details.length ? `${product.name} (${details.join(" · ")})` : product.name;
}

export function pricedSizeGhs(id: SizeId | string): number | null {
  return findSize(id)?.priceGhs ?? null;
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

export function packWhatsappUrl(product: CatalogProduct): string {
  return whatsappOrderUrl(
    `Hello ${brand.name}, I'd like to ask about ${productDisplayName(product)}.`,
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
  const lines = [
    `Hello ${brand.name},`,
    "",
    "I would like to order:",
    `• Item: ${input.item}`,
    `• Size: ${size.label}`,
    `• Quantity: ${quantity}`,
  ];
  if (typeof size.priceGhs === "number") {
    const lineTotal = size.priceGhs * quantity;
    lines.push(`• Price: ${formatGhs(size.priceGhs)} each (${formatGhs(lineTotal)} total)`);
  } else {
    lines.push("• Price: Contact the shop");
  }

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
    if (typeof size.priceGhs !== "number") {
      lines.push(`• ${line.name} — ${size.label} × ${quantity} (contact the shop)`);
      continue;
    }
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
