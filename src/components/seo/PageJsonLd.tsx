import type { FaqData } from "@/types";
import { pageJsonLd, type Crumb } from "@/lib/seo-jsonld";
import type { SitemapPublicPath } from "@/lib/sitemap-paths";
import { JsonLd } from "./JsonLd";

export function PageJsonLd({
  path,
  name,
  crumbs,
  faqs,
}: {
  path: SitemapPublicPath;
  name: string;
  crumbs: Crumb[];
  faqs?: FaqData[];
}) {
  return (
    <JsonLd
      data={pageJsonLd({
        path,
        name,
        crumbs,
        faqs: faqs?.map((item) => ({ q: item.question, a: item.answer })),
      })}
    />
  );
}
