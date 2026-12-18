import type { MetadataRoute } from "next";
import { SITEMAP_LAST_MODIFIED, SITEMAP_PUBLIC_PATHS } from "@/lib/sitemap-paths";
import { absoluteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_PUBLIC_PATHS.map((path) => ({
    url: absoluteUrl(path),
    lastModified: SITEMAP_LAST_MODIFIED[path],
  }));
}
