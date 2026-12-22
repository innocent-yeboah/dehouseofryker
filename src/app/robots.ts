import type { MetadataRoute } from "next";
import { publicSiteOrigin } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const base = publicSiteOrigin();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/admin/"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
