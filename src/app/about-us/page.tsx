import React from 'react'
import { PageJsonLd } from '@/components/seo/PageJsonLd';
import { buildPageMetadata } from '@/lib/seo-metadata';
import Statistics from './components/Statistics';
import MissionVision from './components/MissionVision';
import WhyUs from './components/WhyUs';
import OurValues from './components/ourValues';
import Challenges from './components/Challenges';
import ContactUs from '@/components/ContactUs';
import { Quote } from 'lucide-react';
import Hero from './components/Hero';

const title = "About Classy Endeavors | Product Engineering Studio";
const description =
  "Meet the Classy Endeavors team, the product studio behind our software, cloud, and AI work, and how we partner with companies from first idea through launch.";

export const metadata = buildPageMetadata({ title, description, path: "/about-us" });

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about-us" },
];

const AboutUsPage = () => {
  return (
    <>
      <PageJsonLd path="/about-us" name={title} crumbs={crumbs} />
      <Hero />
      <Statistics />
      <MissionVision />
      <WhyUs />
      <Challenges />
      <OurValues />
      <ContactUs />
    </>
  )
}

export default AboutUsPage