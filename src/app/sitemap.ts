import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "";
  const base =
    !configured ||
    configured.startsWith("http://localhost") ||
    configured.startsWith("http://127.0.0.1")
      ? "https://dehouseofryker.vercel.app"
      : configured;

  return [{ url: base || "https://dehouseofryker.vercel.app" }];
}
