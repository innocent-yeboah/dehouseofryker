import type { MetadataRoute } from "next";
import { resolveSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const configured = resolveSiteUrl().replace(/\/$/, "");
  const base =
    !configured ||
    configured.startsWith("http://localhost") ||
    configured.startsWith("http://127.0.0.1")
      ? "https://dehouseofryker.vercel.app"
      : configured;

  return [{ url: base }];
}
