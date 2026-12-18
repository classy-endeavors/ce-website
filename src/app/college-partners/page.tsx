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

const title = "College Partners | Host Industry Webinars & Seminars";
const description =
  "Partner with Classy Endeavors to host webinars, seminars, and workshops that bridge the gap between outdated college syllabi and modern industry practice.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/college-partners",
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "College Partners", path: "/college-partners" },
];

const CollegePartnersPage = () => {
  return (
    <>
      <PageJsonLd path="/college-partners" name={title} crumbs={crumbs} faqs={collegePartnerFaqs} />
      <Hero
        title="Bridge the syllabus gap. Prepare students for industry."
        subtitle="Colleges teach an outdated syllabus. Modern industry works very differently. Affiliate with Classy Endeavors to host webinars, seminars, and workshops that give your students real-world skills."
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
        bannerTitle="Ready to affiliate?"
        bannerDesc="Book a discovery call and we will help you plan webinars or workshops that close the gap between campus learning and industry practice."
        bannerCTA="Book a Session"
      />
      <InquiryForm />
    </>
  );
};

export default CollegePartnersPage;
