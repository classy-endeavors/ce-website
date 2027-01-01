"use client";

import { motion, useReducedMotion } from "framer-motion";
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
  const reduceMotion = useReducedMotion();

  return (
    <Section id="sample-topics" aria-labelledby="topics-heading">
      <div id="topics-heading">
        <SectionTitle
          title="What can students ask?"
          className="mb-4 max-w-xl"
        />
      </div>
      <p className="mb-10 max-w-2xl text-muted-foreground">
        Students can ask about technology and the future. These are starting
        points. Bring the questions your batch actually has.
      </p>

      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sampleTopics.map((topic, index) => {
          const Icon = topicIcons[index] ?? Briefcase;
          return (
            <motion.li
              key={topic.title}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: reduceMotion ? 0 : index * 0.06,
              }}
              className="rounded-lg border border-transparent p-4 transition-colors hover:border-border hover:bg-muted/30"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-primary/30">
                <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">
                {topic.title}
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                {topic.description}
              </p>
              <ul className="space-y-2 text-sm text-foreground">
                {topic.questions.map((question) => (
                  <li key={question} className="border-l-2 border-primary/50 pl-3">
                    {question}
                  </li>
                ))}
              </ul>
            </motion.li>
          );
        })}
      </ul>
    </Section>
  );
}
