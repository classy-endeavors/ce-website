import React from "react";

import { Hero } from "@/components/Common/ServicesHero";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { buildPageMetadata } from "@/lib/seo-metadata";
import Banner from "@/components/Common/Banner";
import SystemServices from "./components/Statistics";
import Industries from "./components/Industries";
import Showcase from "../../../components/Common/Showcase/Showcase";
import Statistics from "./components/Statistics";
import SupportServices from "./components/SupportServices";
import ServiceContactForm from "@/components/Common/ServiceContactForm";

const title = "Software Support and Maintenance | Classy Endeavors";
const description =
  "Classy Endeavors maintains live software with monitoring, fixes, and planned upgrades so applications stay available after the original launch team moves on.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/services/support-and-maintenance",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Support and Maintenance", path: "/services/support-and-maintenance" },
];

const SupportAndMaintenance = () => {
  return (
    <>
      <PageJsonLd path="/services/support-and-maintenance" name={title} crumbs={crumbs} />
      <Hero
        crumbs={crumbs}
        title="Software Care Solutions"
        subtitle="At Classy Endeavors, we understand that consistent system performance, secure frameworks, and reliable uptime are essential for business growth. Our software support and maintenance services are designed to optimize your systems and keep operations running seamlessly."
        backgroundImage="/images/services/SupportBackground.svg"
        section={<ServiceContactForm />}
      />
      <Statistics />
      <Showcase imageSrc="/images/services/cloud/Background (2).svg" title="Enhancement and Technology Refresh" description="Whether you're transitioning to new infrastructure or
              upgrading existing environments, we handle end-to-end
              modernization, security enhancements, and technology migrations to
              support your growth." buttonCta="Get Your Project" />
      <SupportServices />
      <Industries />
      <Banner
        title="Don't let security issues disrupt your business"
        description="Our experts at Classy Endeavors are ready to provide insights and strategies tailored to your unique requirements."
        buttonText="Book a Consultation"
      />
    </>
  );
};

export default SupportAndMaintenance;
