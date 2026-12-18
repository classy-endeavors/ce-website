import type { MetadataRoute } from "next";
import { isProductionHost } from "@/lib/seo-metadata";
import { ROBOTS_DISALLOW_PATHS } from "@/lib/sitemap-paths";
import { getSiteUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  if (!isProductionHost()) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [...ROBOTS_DISALLOW_PATHS],
      },
    ],
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  };
}
