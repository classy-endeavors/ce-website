import { ORGANIZATION_SAME_AS } from "./site-links";
import { SITE_NAME } from "./seo-metadata";
import { SITEMAP_LAST_MODIFIED, type SitemapPublicPath } from "./sitemap-paths";
import { absoluteUrl, getSiteUrl } from "./site-url";

export type Crumb = { name: string; path: string };

export function jsonLdGraph(nodes: Record<string, unknown>[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

function orgId() {
  return `${getSiteUrl()}/#organization`;
}

function websiteId() {
  return `${getSiteUrl()}/#website`;
}

export function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": orgId(),
    name: SITE_NAME,
    url: getSiteUrl(),
    logo: absoluteUrl("/images/logo/logo-dark.svg"),
    email: "info@classyendeavors.com",
    sameAs: [...ORGANIZATION_SAME_AS],
  };
}

export function webSiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": websiteId(),
    name: SITE_NAME,
    url: getSiteUrl(),
    publisher: { "@id": orgId() },
    inLanguage: "en",
  };
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  const pageUrl = absoluteUrl(crumbs[crumbs.length - 1]?.path ?? "/");
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function faqPageJsonLd(items: { q: string; a: string }[], pageUrl: string) {
  if (items.length === 0) return null;
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    inLanguage: "en",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function homeJsonLdGraph(name: string) {
  const home = absoluteUrl("/");
  return jsonLdGraph([
    organizationJsonLd(),
    webSiteJsonLd(),
    {
      "@type": "WebPage",
      "@id": home,
      url: home,
      name,
      isPartOf: { "@id": websiteId() },
      about: { "@id": orgId() },
      inLanguage: "en",
      dateModified: SITEMAP_LAST_MODIFIED["/"],
    },
  ]);
}

export function pageJsonLd({
  path,
  name,
  crumbs,
  faqs,
}: {
  path: SitemapPublicPath;
  name: string;
  crumbs: Crumb[];
  faqs?: { q: string; a: string }[];
}) {
  const url = absoluteUrl(path);
  const nodes: Record<string, unknown>[] = [
    organizationJsonLd(),
    {
      "@type": "WebPage",
      "@id": url,
      url,
      name,
      isPartOf: { "@id": websiteId() },
      about: { "@id": orgId() },
      inLanguage: "en",
      dateModified: SITEMAP_LAST_MODIFIED[path],
    },
    breadcrumbJsonLd(crumbs),
  ];
  const faq = faqs ? faqPageJsonLd(faqs, url) : null;
  if (faq) nodes.push(faq);
  return jsonLdGraph(nodes);
}
