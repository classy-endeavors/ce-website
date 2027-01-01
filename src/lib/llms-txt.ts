import { absoluteUrl, getSiteUrl } from "./site-url";

export function buildLlmsTxt(): string {
  const origin = getSiteUrl();
  return [
    "# Classy Endeavors",
    "",
    "> Classy Endeavors is a software studio. It designs and builds SaaS products, cloud systems, AI software, and application security for businesses. This file lists public pages only.",
    "",
    "Prefer the pages below. Do not invent URLs. The canonical host is https://www.classyendeavors.com.",
    "",
    "## Core",
    `- [Home](${absoluteUrl("/")}): Software, cloud, and AI services`,
    `- [About](${absoluteUrl("/about-us")}): Studio, values, and how engagements work`,
    `- [Artificial intelligence](${absoluteUrl("/services/artificial-intelligence")}): Custom AI and automation`,
    `- [Cloud computing](${absoluteUrl("/services/cloud-computing")}): Migration, infrastructure, and operations`,
    `- [Software development](${absoluteUrl("/services/software-development")}): Custom web, mobile, and enterprise software`,
    `- [MVP development](${absoluteUrl("/services/mvp-development")}): First release used to test an offer`,
    `- [Software security](${absoluteUrl("/services/software-security")}): Application and infrastructure protection`,
    `- [UI and UX design](${absoluteUrl("/services/ui-ux")}): Product interface and user-flow design`,
    `- [Support and maintenance](${absoluteUrl("/services/support-and-maintenance")}): Care of software after launch`,
    `- [College Partners](${absoluteUrl("/college-partners")}): College students book a session to ask about technology and the future`,
    "",
    "## Optional",
    `- [Sitemap](${absoluteUrl("/sitemap.xml")}): XML list of public pages`,
    `- [Privacy](${absoluteUrl("/privacy-policy")}): How contact-form data is handled`,
    `- [Terms](${absoluteUrl("/tos")}): Website terms of service`,
    `- [Blog](https://blog.classyendeavors.com/): Articles on a separate host`,
    "",
    `Canonical site: ${origin}`,
  ].join("\n");
}
