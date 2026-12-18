import React from "react";
import { Hero } from "@/components/Common/ServicesHero";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { buildPageMetadata } from "@/lib/seo-metadata";
import { softwareDevelopmentServices } from "@/components/Common/ServiceFeatures/serviceFeaturesData";
import Banner from "@/components/Common/Banner";
import TechStack from "../cloud-computing/components/TechStack/TechStack";
import Showcase from "@/components/Common/Showcase/Showcase";
import ServiceFeatures from "@/components/Common/ServiceFeatures";
import ServiceIndustries from "@/components/Common/ServiceIndustries";
import { industries } from "@/components/Common/ServiceIndustries/serviceIndustriesData";
import CaseStudies from "@/components/Common/CaseStudies";
import { caseStudies } from "@/components/Common/CaseStudies/caseStudiesData";
import Testimonials from "@/components/Common/Testimonials";
const title = "Custom Software Development Services | Classy Endeavors";
const description =
  "Classy Endeavors designs and ships custom web, mobile, and enterprise software, from the first release through the integrations your operations depend on.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/services/software-development",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Software Development", path: "/services/software-development" },
];
const SoftwareDevelopment = () => {
  return (
    <>
      <PageJsonLd path="/services/software-development" name={title} crumbs={crumbs} />
      <Hero
        crumbs={crumbs}
        title="Build Powerful Software That Solves Real Problems"
        subtitle="From web and mobile applications to enterprise-grade platforms, we develop custom software solutions that scale with your business."
        backgroundImage="/images/services/SDBackground.svg"
      />
      <ServiceFeatures title="Software Development Features" features={softwareDevelopmentServices} />
      <Showcase imageSrc="/images/services/cloud/Background (2).svg" title="Enhancement and Technology Refresh" description="Whether you're transitioning to new infrastructure or
              upgrading existing environments, we handle end-to-end
              modernization, security enhancements, and technology migrations to
              support your growth." buttonCta="Get Your Project" />
      <TechStack />
      <ServiceIndustries title="Industries we serve" industries={industries} />
      <CaseStudies title="Case studies of our software development services" caseStudies={caseStudies} />
      <Banner title="Let's talk about your software vision" description="You share your vision, and we’ll handle the rest — from concept to launch, we build the right solution that works for you and your customers." buttonText="Contact Us" />
    </>

  );
};

export default SoftwareDevelopment;
