/** Shop line for calls, WhatsApp, and manual MoMo. Digits only, no leading plus. */
export const SHOP_MSISDN = "233554885914";

function envOr(value: string | undefined, fallback: string): string {
  return value?.trim() || fallback;
}

function firstValidUrl(candidates: Array<string | undefined>): string {
  for (const candidate of candidates) {
    const value = candidate?.trim();
    if (!value) continue;
    try {
      return new URL(value).origin;
    } catch {
      // Try the next candidate when an env value is blank or malformed.
    }
  }
  return "http://localhost:3000";
}

/** Safe absolute origin for metadata. Empty Vercel env values must not crash the build. */
export function resolveSiteUrl(): string {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  return firstValidUrl([
    process.env.NEXT_PUBLIC_SITE_URL,
    vercelHost ? `https://${vercelHost}` : undefined,
    "http://localhost:3000",
  ]);
}

/** Public origin for sitemap.xml and robots.txt. Local builds advertise the production host. */
export function publicSiteOrigin(): string {
  const configured = resolveSiteUrl().replace(/\/$/, "");
  if (
    !configured ||
    configured.startsWith("http://localhost") ||
    configured.startsWith("http://127.0.0.1")
  ) {
    return "https://dehouseofryker.vercel.app";
  }
  return configured;
}

export function formatShopPhone(raw: string): string | null {
  const trimmed = raw.trim();
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 9) {
    return null;
  }
  if (digits.startsWith("233") && digits.length >= 12) {
    return `+${digits.slice(0, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
  }
  return trimmed;
}

export const site = {
  name: "Ryker Scent",
  tagline:
    "Fragrance oils, perfume sprays, and mixed fragrance oil packs in Accra. Order on WhatsApp.",
  heroPromise: "Choose a size. Order on WhatsApp.",
  whatsapp: envOr(process.env.NEXT_PUBLIC_WHATSAPP, SHOP_MSISDN),
  momoMerchant: envOr(process.env.NEXT_PUBLIC_MOMO_MERCHANT, SHOP_MSISDN),
  address: process.env.NEXT_PUBLIC_SHOP_ADDRESS ?? "Accra, Ghana",
  hours: process.env.NEXT_PUBLIC_SHOP_HOURS ?? "Monday–Saturday, 10:00–19:00",
  mapsUrl: process.env.NEXT_PUBLIC_MAPS_URL ?? "https://maps.google.com/?q=Accra",
  siteUrl: resolveSiteUrl(),
} as const;

export function shopTelHref(raw: string = site.whatsapp): string {
  return `tel:+${raw.replace(/\D/g, "")}`;
}

export function whatsappHref(message: string): string {
  const digits = site.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const copy = {
  deliveryGoodsOnly:
    "You are paying for products only. Delivery cost is agreed by phone. We will not send the order until we agree that cost.",
  blendNotOnShelf:
    "We will blend this. It is not sitting on the shelf. We will tell you when it is ready to pick up.",
  customWhatsapp:
    "Tell us the scent you have in mind on WhatsApp. Come smell it, then pay at the shop. This is not an online purchase.",
  returns:
    "We do not take back opened fragrance, for hygiene. If we sent the wrong item or it arrived damaged, we will replace it.",
  heroFulfillment:
    "Accra pickup or Ghana delivery — products only at checkout.",
} as const;
