import ScrollUp from "@/components/Common/ScrollUp";
import ContactUs from "@/components/ContactUs";
import Hero from "./(home)/components/Hero";
import Brands from "./(home)/components/Brands";
import Services from "./(home)/components/Services";
import Technologies from "./(home)/components/Technologies";
import Industries from "./(home)/components/Industries";
import Statistics from "./(home)/components/Statistics";
import Innovations from "./(home)/components/Innovations";
import Blog from "@/components/Common/Blog";
import brandsData from "./(home)/components/Brands/data";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeJsonLdGraph } from "@/lib/seo-jsonld";
import { buildPageMetadata } from "@/lib/seo-metadata";

const title = "Custom Software and Cloud Services | Classy Endeavors";
const description =
  "Classy Endeavors designs SaaS products, cloud platforms, and AI software that help companies launch faster and run daily operations with less manual work.";

export const metadata = buildPageMetadata({ title, description, path: "/" });

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLdGraph(title)} />
      <ScrollUp />
      <Hero />
      <Brands brands={brandsData} />
      <Services />
      <Innovations />
      <Technologies />
      <Industries />
      <Statistics />
      <Blog blogLink="https://blog.classyendeavors.com/feed" />
      <ContactUs />
    </>
  );
}
