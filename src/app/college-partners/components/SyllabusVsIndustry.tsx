"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Section from "@/components/Section";
import SectionTitle from "@/components/Common/SectionTitle";
import { syllabusVsIndustry } from "../data";

export default function SyllabusVsIndustry() {
  return (
    <Section id="syllabus-vs-industry" aria-labelledby="syllabus-heading">
      <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <div id="syllabus-heading">
            <SectionTitle
              title="Syllabus vs. Industry"
              className="mb-4 max-w-md"
            />
          </div>
          <p className="mb-8 max-w-md text-muted-foreground">
            Colleges teach an outdated syllabus. Modern industry works very
            differently. We bridge that gap so your students graduate ready for
            how teams actually build software.
          </p>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="/images/college-partners/workshop-session.jpg"
              alt="Team collaborating in a modern workshop setting"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div
          className="space-y-4"
          role="list"
          aria-label="Syllabus versus industry comparison"
        >
          <div className="mb-2 grid grid-cols-2 gap-4 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            <span>Typical syllabus</span>
            <span>Industry reality</span>
          </div>
          {syllabusVsIndustry.map((row, index) => (
            <motion.div
              key={row.syllabus}
              role="listitem"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="grid grid-cols-1 gap-3 border-b border-border/40 pb-4 sm:grid-cols-2 sm:gap-4"
            >
              <p className="text-sm text-muted-foreground">{row.syllabus}</p>
              <p className="text-sm font-medium text-foreground">
                {row.industry}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
