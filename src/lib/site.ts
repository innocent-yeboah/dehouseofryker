const PRODUCTION_SITE_ORIGIN = "https://dehouseofryker.com";

function originFrom(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  try {
    return new URL(trimmed).origin;
  } catch {
    // Ignore blank or malformed values and try the next candidate.
    return undefined;
  }
}

function isLocalOrigin(origin: string): boolean {
  return origin.startsWith("http://localhost") || origin.startsWith("http://127.0.0.1");
}

function isVercelAppOrigin(origin: string): boolean {
  try {
    const hostname = new URL(origin).hostname;
    return hostname === "vercel.app" || hostname.endsWith(".vercel.app");
  } catch {
    return false;
  }
}

/** Safe absolute origin for metadata. Empty Vercel env values must not crash the build. */
export function resolveSiteUrl(): string {
  const configured = originFrom(process.env.NEXT_PUBLIC_SITE_URL);
  if (configured && !isVercelAppOrigin(configured)) {
    return configured;
  }

  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const vercelOrigin = originFrom(vercelHost ? `https://${vercelHost}` : undefined);
  if (vercelOrigin && !isVercelAppOrigin(vercelOrigin)) {
    return vercelOrigin;
  }

  if (process.env.VERCEL || vercelOrigin) {
    return PRODUCTION_SITE_ORIGIN;
  }

  return "http://localhost:3000";
}

/** Official social profiles. Keep URLs here so footer, contact, and JSON-LD stay in sync. */
export const socialProfiles = [
  {
    id: "instagram",
    name: "Instagram",
    handle: "@rykerscent",
    href: "https://www.instagram.com/rykerscent",
  },
  {
    id: "facebook",
    name: "Facebook",
    handle: "@rykerscent",
    href: "https://www.facebook.com/rykerscent",
  },
  {
    id: "tiktok",
    name: "TikTok",
    handle: "@rykerscent",
    href: "https://www.tiktok.com/@rykerscent",
  },
] as const;

export type SocialProfile = (typeof socialProfiles)[number];
export type SocialNetworkId = SocialProfile["id"];

/** Public origin for sitemap.xml and robots.txt. Local builds advertise the production host. */
export function publicSiteOrigin(): string {
  const configured = resolveSiteUrl().replace(/\/$/, "");
  if (!configured || isLocalOrigin(configured) || isVercelAppOrigin(configured)) {
    return PRODUCTION_SITE_ORIGIN;
  }
  return configured;
}
