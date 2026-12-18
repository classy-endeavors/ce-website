import React from "react";
import { Hero } from "@/components/Common/ServicesHero";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { buildPageMetadata } from "@/lib/seo-metadata";
import FAQ from "@/components/Common/FAQ/FAQ";
import SyllabusVsIndustry from "./components/SyllabusVsIndustry";
import Offerings from "./components/Offerings";
import SampleTopics from "./components/SampleTopics";
import HowItWorks from "./components/HowItWorks";
import InquiryForm from "./components/InquiryForm";
import { collegePartnerFaqs } from "./data";

/*
 * Image credits (Unsplash License — free to use):
 * - hero-seminar.jpg — Product School / Unsplash
 *   https://images.unsplash.com/photo-1540575467063-178a50c2df87
 * - workshop-session.jpg — Headway / Unsplash
 *   https://images.unsplash.com/photo-1517245386807-bb43f82c33c4
 * - coding-collaboration.jpg — Brooke Cagle / Unsplash
 *   https://images.unsplash.com/photo-1522202176988-66273c2fd55f
 * - speaker-presentation.jpg — LinkedIn Sales Solutions / Unsplash
 *   https://images.unsplash.com/photo-1475721027785-f74eccf877e2
 */

const title = "Classy Connect Sessions for Colleges | Classy Endeavors";
const description =
  "Classy Connect is where college students ask the Classy Endeavors team about technology and the future. One-hour and three-hour digital sessions are free.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/college-partners",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Classy Connect", path: "/college-partners" },
];

const CollegePartnersPage = () => {
  return (
    <>
      <PageJsonLd path="/college-partners" name={title} crumbs={crumbs} faqs={collegePartnerFaqs} />
      <Hero
        title="Classy Connect"
        subtitle="A place where college students ask the Classy Endeavors team about technology and the future. Book a digital or on-campus session. One-hour and three-hour digital sessions are free."
        cta="Book a Session"
        ctaHref="#contact"
        crumbs={crumbs}
        backgroundImage="/images/college-partners/hero-seminar.jpg"
      />
      <SyllabusVsIndustry />
      <Offerings />
      <SampleTopics />
      <HowItWorks />
      <FAQ
        faqs={collegePartnerFaqs}
        bannerTitle="Book a Classy Connect session"
        bannerDesc="Tell us your college and the length you need. Digital sessions of 1 hour and 3 hours are free. We will connect with you on Discord."
        bannerCTA="Book a Session"
      />
      <InquiryForm />
    </>
  );
};

export default CollegePartnersPage;
