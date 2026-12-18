/** Indexable marketing paths (no trailing slash). Single source of truth. */
export const SITEMAP_PUBLIC_PATHS = [
  "/",
  "/about-us",
  "/college-partners",
  "/services/artificial-intelligence",
  "/services/cloud-computing",
  "/services/mvp-development",
  "/services/software-development",
  "/services/software-security",
  "/services/support-and-maintenance",
  "/services/ui-ux",
  "/privacy-policy",
  "/tos",
] as const;

export type SitemapPublicPath = (typeof SITEMAP_PUBLIC_PATHS)[number];

/**
 * W3C datetime for the last meaningful content change.
 * Legal pages stay on the date printed in the document.
 */
export const SITEMAP_LAST_MODIFIED: Record<SitemapPublicPath, string> = {
  "/": "2026-12-18T00:00:00Z",
  "/about-us": "2026-12-18T00:00:00Z",
  "/college-partners": "2026-12-18T00:00:00Z",
  "/services/artificial-intelligence": "2026-12-18T00:00:00Z",
  "/services/cloud-computing": "2026-12-18T00:00:00Z",
  "/services/mvp-development": "2026-12-18T00:00:00Z",
  "/services/software-development": "2026-12-18T00:00:00Z",
  "/services/software-security": "2026-12-18T00:00:00Z",
  "/services/support-and-maintenance": "2026-12-18T00:00:00Z",
  "/services/ui-ux": "2026-12-18T00:00:00Z",
  "/privacy-policy": "2026-11-02T00:00:00Z",
  "/tos": "2026-11-02T00:00:00Z",
};

/** robots.txt Disallow prefixes. APIs are not marketing pages. */
export const ROBOTS_DISALLOW_PATHS = ["/api/"] as const;
