import type { MetadataRoute } from "next";
import { seedProducts } from "@/data/seed-catalog";
import { listingPaths } from "@/lib/ia";
import { isPublicCatalogProduct, STOREFRONT_LIMITED_TO_FRAGRANCE } from "@/lib/public-shelf";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const configured = site.siteUrl.replace(/\/$/, "");
  const base =
    !configured ||
    configured.startsWith("http://localhost") ||
    configured.startsWith("http://127.0.0.1")
      ? "https://dehouseofryker.vercel.app"
      : configured;
  const openProducts = seedProducts.filter(
    (item) => item.active && isPublicCatalogProduct(item),
  );
  const paths = STOREFRONT_LIMITED_TO_FRAGRANCE
    ? [
        "",
        "/shop/fragrance",
        "/shop/fragrance/perfumes",
        "/shop/fragrance/perfume-oils",
        "/about",
        "/contact",
        "/policies",
        "/order/find",
        "/cart",
        "/checkout",
        ...openProducts.map((item) => `/product/${item.slug}`),
      ]
    : [
        "",
        "/about",
        "/contact",
        "/policies",
        "/wholesale",
        "/branding",
        "/customize",
        "/cart",
        "/order/find",
        ...listingPaths(),
        ...seedProducts.filter((item) => item.active).map((item) => `/product/${item.slug}`),
      ];

  return paths.map((path) => ({
    url: `${base}${path}`,
  }));
}
