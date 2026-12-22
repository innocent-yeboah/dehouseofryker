import type { MetadataRoute } from "next";
import { products } from "@/data/ryker-catalog";
import { publicSiteOrigin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = publicSiteOrigin();

  const paths = [
    "",
    "/shop",
    "/authenticity",
    "/about",
    "/contact",
    "/returns",
    "/privacy",
    "/terms",
    ...products.map((product) => `/product/${product.slug}`),
  ];

  return paths.map((path) => ({ url: `${base}${path}` }));
}
