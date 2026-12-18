"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import SectionTitle from "@/components/Common/SectionTitle";
import { sessionDurations, sessionModes, sessionPrice } from "../data";

export default function Offerings() {
  return (
    <Section id="offerings" aria-labelledby="offerings-heading">
      <div id="offerings-heading">
        <SectionTitle
          title="Book a session"
          className="mb-4 max-w-xl"
        />
      </div>
      <p className="mb-10 max-w-2xl text-muted-foreground">
        Digital sessions of 1 hour and 3 hours are free. A 5-hour or full-day
        digital session, and every physical visit, is paid. Contact us for
        pricing on paid sessions.
      </p>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {sessionModes.map((mode, index) => (
          <motion.article
            key={mode.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="rounded-lg border border-border p-6"
          >
            <h3 className="mb-2 text-lg font-semibold text-foreground">{mode.label}</h3>
            <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{mode.summary}</p>
            <ul className="space-y-3">
              {sessionDurations.map((duration) => {
                const price = sessionPrice(mode.id, duration.id);
                return (
                  <li key={duration.id} className="flex items-center justify-between gap-4 text-sm">
                    <span>{duration.label}</span>
                    <span className={price === "free" ? "font-medium text-primary" : "text-muted-foreground"}>
                      {price === "free" ? "Free" : "Paid — contact for pricing"}
                    </span>
                  </li>
                );
              })}
            </ul>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
