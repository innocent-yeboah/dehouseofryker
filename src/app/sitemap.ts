import type { MetadataRoute } from "next";
import { products } from "@/data/ryker-catalog";
import { resolveSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const configured = resolveSiteUrl().replace(/\/$/, "");
  const base =
    !configured ||
    configured.startsWith("http://localhost") ||
    configured.startsWith("http://127.0.0.1")
      ? "https://dehouseofryker.vercel.app"
      : configured;

  const paths = [
    "",
    "/shop",
    "/authenticity",
    "/about",
    "/contact",
    "/cart",
    "/returns",
    "/privacy",
    "/terms",
    ...products.map((product) => `/product/${product.slug}`),
  ];

  return paths.map((path) => ({ url: `${base}${path}` }));
}
