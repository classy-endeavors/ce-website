"use client";

import Section from "@/components/Section";
import SectionTitle from "@/components/Common/SectionTitle";
import CustomButton from "@/components/Common/CustomButton";
import { collegePartnerSteps } from "../data";

export default function HowItWorks() {
  return (
    <Section id="how-it-works" aria-labelledby="how-it-works-heading">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div className="flex flex-col space-y-6">
          <div id="how-it-works-heading">
            <SectionTitle title="How It Works" className="mb-4" />
          </div>
          <p className="max-w-md text-muted-foreground">
            From first conversation to a campus-ready session in four clear
            steps. We handle content and delivery so your team can focus on
            students.
          </p>
          <CustomButton title="Book a Session" link="#contact" />
        </div>

        <ol className="relative space-y-10">
          {collegePartnerSteps.map((step, index) => (
            <li key={step.number} className="relative pl-14">
              <div
                className="absolute top-1 left-0 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-primary text-xs font-medium text-primary"
                aria-hidden="true"
              >
                {step.number}
              </div>
              {index !== collegePartnerSteps.length - 1 && (
                <div
                  className="absolute top-12 bottom-[-2rem] left-[14px] w-px bg-foreground/40 dark:bg-background/40"
                  aria-hidden="true"
                />
              )}
              <h3 className="text-sm font-medium">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
