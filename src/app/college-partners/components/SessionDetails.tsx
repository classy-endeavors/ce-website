"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Section from "@/components/Section";
import SectionTitle from "@/components/Common/SectionTitle";
import { audiences, sessionLogistics } from "../data";

export default function SessionDetails() {
  const reduceMotion = useReducedMotion();

  return (
    <Section id="who-can-book" aria-labelledby="who-heading">
      <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <div id="who-heading">
            <SectionTitle
              title="Who can book a College Partners session?"
              className="mb-4 max-w-xl"
            />
          </div>
          <p className="mb-8 max-w-xl text-muted-foreground">
            College Partners is for college students who want to ask the Classy
            Endeavors team about technology and the future. A student, club,
            faculty member, or placement cell can book for the group.
          </p>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="/images/college-partners/workshop-session.jpg"
              alt="People collaborating around a table during a working session"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <ul className="space-y-6">
            {audiences.map((audience, index) => (
              <motion.li
                key={audience.title}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.05 }}
              >
                <h3 className="mb-1 font-semibold text-foreground">
                  {audience.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {audience.description}
                </p>
              </motion.li>
            ))}
          </ul>

          <h3 className="mt-10 mb-4 text-lg font-semibold text-foreground">
            How do digital and physical sessions work?
          </h3>
          <ul className="space-y-4">
            {sessionLogistics.map((item) => (
              <li key={item.title}>
                <p className="font-medium text-foreground">{item.title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
