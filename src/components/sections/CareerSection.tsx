"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CONTENT } from "@/data/content";

export function CareerSection() {
  const { locale } = useLanguage();
  const career = CONTENT[locale].career;

  return (
    <section
      id="carreira"
      className="relative z-20 mx-auto max-w-6xl px-6 py-28 sm:px-10 lg:px-16"
    >
      {/* Centered Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-fg">
          {career.headingPart1}{" "}
          <span className="font-editorial font-normal text-accent">
            {career.headingHighlight}
          </span>
        </h2>
      </motion.div>

      {/* Glowing Vertical Timeline */}
      <div className="relative mt-20">
        {/* Center vertical line on desktop */}
        <div
          aria-hidden="true"
          className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-accent/80 via-accent/30 to-transparent md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-14">
          {career.experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="relative grid grid-cols-1 gap-4 pl-12 md:grid-cols-12 md:items-start md:gap-8 md:pl-0"
            >
              {/* Timeline Glow Dot */}
              <span
                aria-hidden="true"
                className="absolute left-[11px] top-2 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_14px_3px_var(--accent-glow)] md:left-1/2 md:-translate-x-1/2"
              />

              {/* Left Column: Role & Company */}
              <div className="md:col-span-5 md:pr-8 md:text-right">
                <h3 className="text-xl sm:text-2xl font-bold text-fg">
                  {exp.role}
                </h3>
                <p className="mt-1 font-editorial text-xl text-accent">
                  {exp.company}
                </p>
                <p className="mt-2 font-mono text-xs tracking-wider text-muted uppercase md:hidden">
                  {exp.period}
                </p>
              </div>

              {/* Center Spacer / Period Pill on Desktop */}
              <div className="hidden md:col-span-2 md:flex md:justify-center">
                <span className="mt-0.5 rounded-full border border-border-subtle bg-surface px-3 py-1 font-mono text-[11px] font-medium text-fg whitespace-nowrap">
                  {exp.period}
                </span>
              </div>

              {/* Right Column: Description & Highlights */}
              <div className="md:col-span-5 md:pl-8">
                <p className="text-sm sm:text-base leading-relaxed text-muted">
                  {exp.description}
                </p>
                {exp.highlights && exp.highlights.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {exp.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border-subtle bg-surface px-2.5 py-0.5 font-mono text-[11px] text-fg/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Education & Certifications Block (inspired by Reference 2) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6 }}
        className="mt-24 border-t border-border-subtle pt-14"
      >
        <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-accent uppercase">
          <GraduationCap className="h-4 w-4" />
          <span>{career.educationHeading}</span>
        </div>

        <div className="mt-8 space-y-6">
          {career.education.map((edu) => (
            <div
              key={edu.id}
              className="grid grid-cols-1 gap-6 rounded-2xl border border-border-subtle bg-surface/65 p-6 sm:p-8 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-5">
                <h3 className="text-lg sm:text-xl font-bold text-fg">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-muted">{edu.institution}</p>
              </div>
              <div className="md:col-span-2">
                <span className="font-mono text-sm font-semibold text-accent">
                  {edu.period}
                </span>
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-muted md:col-span-5">
                {edu.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
