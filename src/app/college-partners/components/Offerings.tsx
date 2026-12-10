"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Section from "@/components/Section";
import SectionTitle from "@/components/Common/SectionTitle";
import { offerings } from "../data";

export default function Offerings() {
  return (
    <Section id="offerings" aria-labelledby="offerings-heading">
      <div id="offerings-heading">
        <SectionTitle
          title="Webinars, Seminars & Workshops"
          className="mb-4 max-w-xl"
        />
      </div>
      <p className="mb-10 max-w-2xl text-muted-foreground">
        Affiliate with Classy Endeavors to host sessions that prepare students
        for real industry work—flexible formats that fit your campus calendar.
      </p>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {offerings.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="flex flex-col"
          >
            <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-foreground">
              {item.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
