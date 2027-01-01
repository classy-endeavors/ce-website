import React from "react";
import { Hero } from "@/components/Common/ServicesHero";
import { PageJsonLd } from "@/components/seo/PageJsonLd";
import { buildPageMetadata } from "@/lib/seo-metadata";
import FAQ from "@/components/Common/FAQ/FAQ";
import { Clock, MapPin, MessageCircle, Video } from "lucide-react";
import SessionDetails from "./components/SessionDetails";
import Offerings from "./components/Offerings";
import SampleTopics from "./components/SampleTopics";
import HowItWorks from "./components/HowItWorks";
import InquiryForm from "./components/InquiryForm";
import { BookingProvider } from "./booking-context";
import { collegePartnerFaqs } from "./data";

/*
 * Image credits (Unsplash License — free to use):
 * - hero-seminar.jpg — Product School / Unsplash
 *   https://images.unsplash.com/photo-1540575467063-178a50c2df87
 * - workshop-session.jpg — Headway / Unsplash
 *   https://images.unsplash.com/photo-1517245386807-bb43f82c33c4
 */

const title = "College Partners Sessions for Colleges | Classy Endeavors";
const description =
  "College Partners is a booked session where college students ask the Classy Endeavors team about technology and the future. Digital 1-hour and 3-hour sessions are free.";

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
    <BookingProvider>
      <PageJsonLd path="/college-partners" name={title} crumbs={crumbs} faqs={collegePartnerFaqs} />
      <Hero
        title="College Partners sessions for colleges"
        subtitle="College Partners is a booked session where college students ask the Classy Endeavors team about technology and the future. Students, clubs, faculty, and placement cells can book a digital or on-campus session. Digital sessions of 1 hour and 3 hours are free. After you book, the team connects with you on Discord."
        cta="Book a Session"
        ctaHref="#contact"
        crumbs={crumbs}
        backgroundImage="/images/college-partners/hero-seminar.jpg"
        backgroundAlt="Speaker presenting to a seated audience at a seminar"
        services={[
          {
            icon: <Video className="mt-1 size-4" aria-hidden="true" />,
            label: "Digital 1-hour and 3-hour sessions are free",
          },
          {
            icon: <Clock className="mt-1 size-4" aria-hidden="true" />,
            label: "5-hour, full-day, and physical sessions are paid",
          },
          {
            icon: <MapPin className="mt-1 size-4" aria-hidden="true" />,
            label: "Book online or invite the team to campus",
          },
          {
            icon: <MessageCircle className="mt-1 size-4" aria-hidden="true" />,
            label: "After booking, the team connects on Discord",
          },
        ]}
      />
      <nav aria-label="On this page" className="relative z-10 mx-auto max-w-7xl scroll-mt-28 px-6 pt-10">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <li>
            <a href="#who-can-book" className="text-primary underline-offset-2 hover:underline">
              Who can book
            </a>
          </li>
          <li>
            <a href="#sessions" className="text-primary underline-offset-2 hover:underline">
              Session lengths
            </a>
          </li>
          <li>
            <a href="#sample-topics" className="text-primary underline-offset-2 hover:underline">
              Sample questions
            </a>
          </li>
          <li>
            <a href="#how-it-works" className="text-primary underline-offset-2 hover:underline">
              How booking works
            </a>
          </li>
          <li>
            <a href="#contact" className="text-primary underline-offset-2 hover:underline">
              Book a session
            </a>
          </li>
        </ul>
      </nav>
      <SessionDetails />
      <Offerings />
      <SampleTopics />
      <HowItWorks />
      <FAQ
        faqs={collegePartnerFaqs}
        bannerTitle="Book a College Partners session"
        bannerDesc="Tell us your college and the length you need. Digital sessions of 1 hour and 3 hours are free. We will connect with you on Discord."
        bannerCTA="Book a Session"
        bannerHref="#contact"
      />
      <InquiryForm />
    </BookingProvider>
  );
};

export default CollegePartnersPage;
