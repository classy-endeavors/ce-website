"use client";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

type HeroProps = {
  title: string;
  titleStyles?: string;
  subtitle: string;
  cta?: string;
  ctaHref?: string;
  crumbs?: { name: string; path: string }[];
  backgroundImage: string;
  backgroundAlt?: string;
  services?: {
    label: string;
    icon: React.ReactNode;
  }[];
  section?: React.ReactElement
};

export const Hero = ({
  title,
  titleStyles,
  subtitle,
  cta,
  ctaHref = "/#contact",
  crumbs,
  backgroundImage,
  backgroundAlt = "",
  services,
  section
}: HeroProps) => {
  const reduceMotion = useReducedMotion();
  const isInPageCta = ctaHref.startsWith("#");

  return (
    <section
      id="home"
      className="relative z-10 overflow-hidden pt-24 pb-16 md:pt-28 md:pb-24 lg:pt-42 lg:pb-28"
    >
      <Image
        src={backgroundImage}
        alt={backgroundAlt}
        fill
        quality={90}
        sizes="100vw"
        className="absolute inset-0 z-0 object-cover"
        priority
      />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-black/55" />
      <div className="pointer-events-none absolute inset-0 flex items-end justify-end [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black" />

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black" />
      <div className="relative z-10 container mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
          <div className="w-full">
            <div
              className="mx-auto max-w-[900px] text-white"
            >
              {crumbs && crumbs.length > 0 && (
                <nav aria-label="Breadcrumb" className="mb-6">
                  <ol className="flex flex-wrap items-center gap-2 text-sm text-white/80">
                    {crumbs.map((crumb, index) => (
                      <li key={crumb.path} className="flex items-center gap-2">
                        {index > 0 && <span aria-hidden="true">/</span>}
                        {index === crumbs.length - 1 ? (
                          <span className="text-white">{crumb.name}</span>
                        ) : (
                          <Link href={crumb.path} className="hover:text-white">
                            {crumb.name}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
              <h1
                className={cn("mb-6 max-w-2xl text-3xl leading-tight font-semibold md:text-4xl [text-shadow:0_1px_12px_rgba(0,0,0,0.55)]", titleStyles)}
              >
                {title}
              </h1>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.5 }}
                className="lede-answer mb-8 w-full max-w-sm text-sm leading-relaxed md:max-w-md md:text-base lg:max-w-xl [text-shadow:0_1px_10px_rgba(0,0,0,0.55)]"
              >
                {subtitle}
              </motion.p>
              <Button asChild className="bg-background hover:bg-background rounded-full text-foreground p-6 cursor-pointer">
                <Link href={ctaHref}>
                  {cta || "Get Started"}
                  {!isInPageCta && <ExternalLink className="size-4" />}
                </Link>
              </Button>
              <div className="mt-8">
                {services?.map((item, index) => {
                  return (
                    <motion.div
                      key={index}
                      className="mb-2 flex items-start justify-start gap-2 text-sm"
                    >
                      {item.icon}
                      <p className="mt-1 font-medium">{item.label}</p>
                    </motion.div>
                  );
                })}
              </div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.15,
                      delayChildren: 0.6,
                    },
                  },
                }}
                className="flex flex-wrap gap-4"
              >
              </motion.div>
            </div>
          </div>
          {section}
        </div>
      </div>
    </section>
  );
};
