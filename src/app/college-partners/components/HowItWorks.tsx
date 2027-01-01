"use client";

import { motion, useReducedMotion } from "framer-motion";
import Section from "@/components/Section";
import SectionTitle from "@/components/Common/SectionTitle";
import CustomButton from "@/components/Common/CustomButton";
import { collegePartnerSteps } from "../data";

export default function HowItWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="how-it-works" aria-labelledby="how-it-works-heading">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div className="flex flex-col space-y-6">
          <div id="how-it-works-heading">
            <SectionTitle
              title="How do we book a session?"
              className="mb-4"
            />
          </div>
          <p className="max-w-md text-muted-foreground">
            Share the college details, pick a length, and we connect on Discord
            before the session.
          </p>
          <CustomButton title="Book a Session" link="#contact" />
        </div>

        <ol className="relative space-y-10">
          {collegePartnerSteps.map((step, index) => (
            <motion.li
              key={step.number}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.35,
                delay: reduceMotion ? 0 : index * 0.08,
              }}
              className="relative pl-14"
            >
              <div
                className="absolute top-1 left-0 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-primary text-xs font-medium text-primary"
                aria-hidden="true"
              >
                {step.number}
              </div>
              {index !== collegePartnerSteps.length - 1 && (
                <motion.div
                  className="absolute top-12 bottom-[-2rem] left-[14px] w-px origin-top bg-foreground/40 dark:bg-background/40"
                  initial={reduceMotion ? false : { scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: reduceMotion ? 0 : 0.45 }}
                  aria-hidden="true"
                />
              )}
              <h3 className="text-sm font-medium">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
