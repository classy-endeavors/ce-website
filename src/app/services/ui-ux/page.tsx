import React from "react";
import { Hero } from "@/components/Common/ServicesHero";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { buildPageMetadata } from "@/lib/seo-metadata";
import Tools from "./components/Tools";
import DesignProcess from "./components/DesignProcess";
import ContactUs from "@/components/ContactUs";
import ServiceIndustries from "@/components/Common/ServiceIndustries";
import { industries } from "@/components/Common/ServiceIndustries/serviceIndustriesData";
import ServiceFeatures from "@/components/Common/ServiceFeatures";
import { uiuxServices } from "@/components/Common/ServiceFeatures/serviceFeaturesData";
import FAQ from "@/components/Common/FAQ/FAQ";
import ProductsOffered from "./components/ProductsOffered";
import Blog from "@/components/Common/Blog";
import { uiuxFaqs } from "@/components/Common/FAQ/faqData";
import { uiuxTestimonials } from "@/components/ContactUs/testimonialsData";
const title = "Product UI and UX Design Services | Classy Endeavors";
const description =
  "Classy Endeavors designs product interfaces and user flows for web and mobile apps, so people can finish tasks without getting lost or dropping off.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/services/ui-ux",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "UI/UX Design", path: "/services/ui-ux" },
];

const UIUXPage = () => {
  return (
    <>
      <PageJsonLd path="/services/ui-ux" name={title} crumbs={crumbs} faqs={uiuxFaqs} />
      <Hero
        crumbs={crumbs}
        ctaHref="#contact"
        title="Transform Ideas into Exceptional Digital Experiences"
        subtitle="At Classy Endeavors, we craft user experiences that delight, engage,
and convert. Our UI/UX design services blend creativity, functionality, and
business goals—turning your vision into intuitive digital products that leave a
lasting impression."
        backgroundImage="/images/services/UIUXBackground.svg"
      />
      <ServiceFeatures title="Turning Your Ideas into Seamless Designs" features={uiuxServices} />
      <ProductsOffered />
      <Tools />
      <DesignProcess />
      <ServiceIndustries title="Industries we serve" industries={industries} />
      <Blog blogLink="https://blog.classyendeavors.com/feed" />
      <FAQ faqs={uiuxFaqs} />
      <ContactUs testimonials={uiuxTestimonials} />
    </>
  );
};

export default UIUXPage;
