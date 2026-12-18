import React from "react";
import { Hero } from "@/components/Common/ServicesHero";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { buildPageMetadata } from "@/lib/seo-metadata";
import { aiServices } from "@/components/Common/ServiceFeatures/serviceFeaturesData";
import ServiceFeatures from "@/components/Common/ServiceFeatures";
import FAQ from "@/components/Common/FAQ/FAQ";
import { aiFaqs } from "@/components/Common/FAQ/faqData";
import ServiceIndustries from "@/components/Common/ServiceIndustries";
import { industries } from "@/components/Common/ServiceIndustries/serviceIndustriesData";
import { Solutions } from "./components/Solutions";
import ContactUs from "@/components/ContactUs";
import { aiTestimonials } from "@/components/ContactUs/testimonialsData";
import { Process } from "./components/Process";
import Steps from "../../../components/Common/Steps/Steps";
import { aiSteps } from "@/components/Common/Steps/stepsData";

const title = "Artificial Intelligence Services | Classy Endeavors";
const description =
  "Classy Endeavors builds AI systems, from machine learning models to workflow automation, so teams can decide faster and spend less time on repetitive work.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/services/artificial-intelligence",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Artificial Intelligence", path: "/services/artificial-intelligence" },
];

const ArtificialIntelligence = () => {
  return (
    <>
      <PageJsonLd path="/services/artificial-intelligence" name={title} crumbs={crumbs} faqs={aiFaqs} />
      <Hero
        crumbs={crumbs}
        ctaHref="#contact"
        title="Boost Your Business with Agentic AI"
        subtitle="Harness the transformative power of Artificial Intelligence to optimize workflows, personalize user experiences, and automate operations. At Classy Endeavors, we design and deliver custom AI solutions that make businesses smarter, faster, and more scalable."
        backgroundImage="/images/services/AIBackground.svg"
      />
      <ServiceFeatures title="What We Offer" features={aiServices} />
      <Solutions />
      <Process />
      <Steps title="How We Build AI Solutions" desc="Answer just a few questions to receive a personalized recommendation specifically designed to align with your business goals and industry needs." buttonCta="Get Started" steps={aiSteps} />
      <ServiceIndustries title="Industries we serve" industries={industries} />
      <FAQ faqs={aiFaqs} bannerTitle="Lead the Market with AI Today!" bannerDesc="AI isn’t the future, it’s the now. Let’s create intelligent solutions that put your business ahead of the curve." bannerCTA="Talk to Our Experts"  />      
      <ContactUs testimonials={aiTestimonials} />
    </>
  );
};

export default ArtificialIntelligence;
