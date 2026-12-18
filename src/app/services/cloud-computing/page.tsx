import React from "react";
import { Hero } from "@/components/Common/ServicesHero";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { buildPageMetadata } from "@/lib/seo-metadata";
import Brands from "@/app/(home)/components/Brands";
import FAQ from "@/components/Common/FAQ/FAQ";
import { cloudFaqs } from "@/components/Common/FAQ/faqData";
import ContactUs from "@/components/ContactUs";
import { aiTestimonials } from "@/components/ContactUs/testimonialsData";
import WhatWeOffer from "./components/WhatWeOffer.tsx/WhatWeOffer";
import CloudServices from "./CloudServices/CloudServices";
import Steps from "@/components/Common/Steps/Steps";
import { cloudComputingSteps } from "@/components/Common/Steps/stepsData";
import CloudBenefits from "./CloudBenefits/CloudBenefits";
import CloudServicesModels from "./CloudServicesModels/CloudServicesModels";
import WhyChooseUs from "./WhyChooseUs/WhyChooseUs";
import { HowWeDeliver } from "./HowWeDeliver/HowWeDeliver";
import CloudDepModels from "./CloudDepModels/CloudDepModels";
import { cloudBrandsData } from "@/app/(home)/components/Brands/data";

const title = "Cloud Computing, Migration, and Ops | Classy Endeavors";
const description =
  "Classy Endeavors plans cloud migrations and runs infrastructure on AWS, Azure, and Google Cloud so applications stay available as demand grows.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/services/cloud-computing",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Cloud Computing", path: "/services/cloud-computing" },
];
const CloudComputing = () => {

  return (
    <>
      <PageJsonLd path="/services/cloud-computing" name={title} crumbs={crumbs} faqs={cloudFaqs} />
      <Hero
        crumbs={crumbs}
        ctaHref="#contact"
        title="Scalable, Secure, and Smarter Cloud Solutions for Your Business"
        subtitle="At Classy Endeavors, we help businesses harness the full power of the cloud. From 
optimizing legacy systems to building cloud-native apps, our tailored cloud computing 
services ensure your business runs faster, scales smarter, and stays secure without breaking 
the bank. "
        cta="Get Started with Cloud Transformation"
        backgroundImage="/images/services/CloudBackground.svg"
      />
      <WhatWeOffer />
      <CloudServices />
      <Steps title="Our Cloud Expertise" desc="Answer just a few questions to receive a personalized recommendation specifically designed to align with your business goals and industry needs." buttonCta="Get Started" steps={cloudComputingSteps} />
      <CloudBenefits />
      <HowWeDeliver />
      <CloudServicesModels />
      <CloudDepModels />
      <Brands brands={cloudBrandsData} />
      <WhyChooseUs />
      <FAQ faqs={cloudFaqs} bannerTitle="Frequently Asked Questions" bannerDesc="Find answers to common questions about cloud computing, deployment models, security, and how our solutions can help your business thrive in the digital era."/>
      <ContactUs testimonials={aiTestimonials} />
    </>
  );
};

export default CloudComputing;
