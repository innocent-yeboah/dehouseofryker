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
  if (
    !configured ||
    configured.startsWith("http://localhost") ||
    configured.startsWith("http://127.0.0.1")
  ) {
    return "https://dehouseofryker.vercel.app";
  }
  return configured;
}
