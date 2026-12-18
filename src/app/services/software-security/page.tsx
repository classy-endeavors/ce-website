import { Hero } from "@/components/Common/ServicesHero";
import React from "react";
import Banner from "@/components/Common/Banner";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import ServiceIndustries from "@/components/Common/ServiceIndustries";
import { industries } from "@/components/Common/ServiceIndustries/serviceIndustriesData";
import CaseStudies from "@/components/Common/CaseStudies";
import { caseStudies } from "@/components/Common/CaseStudies/caseStudiesData";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { buildPageMetadata } from "@/lib/seo-metadata";

const title = "Software Security and App Protection | Classy Endeavors";
const description =
  "Classy Endeavors reviews applications and infrastructure, then monitors and hardens them so customer data stays protected as your software changes.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/services/software-security",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Software Security", path: "/services/software-security" },
];

const SofwareSecurity = () => {
  return (
    <>
      <PageJsonLd path="/services/software-security" name={title} crumbs={crumbs} />
      <Hero
        crumbs={crumbs}
        title="Proactive Software Security to Protect Your Business"
        subtitle="We build secure applications and safeguard your systems from evolving threats with end-to-end cybersecurity practices."
        backgroundImage="/images/services/MVPBackground.svg"
      />
      <WhyUs />
      <Services />
      <ServiceIndustries title="Industries we serve" industries={industries} />
      <CaseStudies title="Software Security Case Studies" caseStudies={caseStudies} />
      <Banner
        title="Get Your Software Secured"
        description="Schedule a free consultation with our security experts and discover how to keep your software safe, compliant, and resilient."
        buttonText="Contact Us"
      />
    </>
  );
};

export default SofwareSecurity;
