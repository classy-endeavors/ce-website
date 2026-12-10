"use client";

import { motion } from "framer-motion";
import {
  Bot,
  GitBranch,
  FolderKanban,
  Cloud,
  Briefcase,
  type LucideIcon,
} from "lucide-react";
import Section from "@/components/Section";
import SectionTitle from "@/components/Common/SectionTitle";
import { sampleTopics } from "../data";

const topicIcons: LucideIcon[] = [
  Bot,
  GitBranch,
  FolderKanban,
  Cloud,
  Briefcase,
];

export default function SampleTopics() {
  return (
    <Section id="sample-topics" aria-labelledby="topics-heading">
      <div id="topics-heading">
        <SectionTitle title="Sample Topics" className="mb-4 max-w-md" />
      </div>
      <p className="mb-10 max-w-2xl text-muted-foreground">
        Starter themes we commonly deliver. Every agenda can be customized to
        your department, year of study, and placement goals.
      </p>

      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sampleTopics.map((topic, index) => {
          const Icon = topicIcons[index] ?? Briefcase;
          return (
            <motion.li
              key={topic.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="p-1"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-primary/30">
                <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">
                {topic.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {topic.description}
              </p>
            </motion.li>
          );
        })}
      </ul>
    </Section>
  );
}
