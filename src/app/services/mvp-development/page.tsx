import React from "react";

import { Hero } from "@/components/Common/ServicesHero";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { buildPageMetadata } from "@/lib/seo-metadata";
import { mvpServices } from "@/components/Common/ServiceFeatures/serviceFeaturesData";
import AboutUs from "./components/About";
import Features from "./components/Features/Features";
import HowWeWork from "./components/HowWeWork";
import Banner from "@/components/Common/Banner";
import ServiceFeatures from "@/components/Common/ServiceFeatures";
import CaseStudies from "@/components/Common/CaseStudies";
import { caseStudies } from "@/components/Common/CaseStudies/caseStudiesData";

const title = "MVP Development Services for Startups | Classy Endeavors";
const description =
  "Classy Endeavors builds minimum viable products that let startups test an offer, show it to investors, and reach first users without funding a full platform.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/services/mvp-development",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "MVP Development", path: "/services/mvp-development" },
];

const MvpDevelopment = () => {
  return (
    <>
      <PageJsonLd path="/services/mvp-development" name={title} crumbs={crumbs} />
      <Hero
        crumbs={crumbs}
        title="MVP Development Services"
        subtitle="Bring your product vision to life—fast. At Classy Endeavors, we specialize in MVP (Minimum Viable Product) development that helps startups and enterprises validate ideas, attract investors, and accelerate market entry. Our iterative development approach ensures you get a functional, user-ready product in record time."
        backgroundImage="/images/services/MVPBackground.svg"  
      />
      <ServiceFeatures title="MVP Services we offer" features={mvpServices} />
      <AboutUs />
      <Features />
      <HowWeWork />
      <CaseStudies title="MVP Case Studies" caseStudies={caseStudies} />
      <Banner title="Let's develop your MVP" description="Share the offer you want to test. We will scope the first release, build something people can try, and leave you with a product you can put in front of users." buttonText="Book a call" />
    </>
  );
};

export default MvpDevelopment;
