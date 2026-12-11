"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { CONTENT } from "@/data/content";
import { TechIcon } from "@/components/ui/TechIcon";

export function SkillsSection() {
  const { locale } = useLanguage();
  const skills = CONTENT[locale].skills;

  return (
    <section
      id="tecnologias"
      className="section-cv relative z-20 mx-auto max-w-6xl px-6 py-28 sm:px-10 lg:px-16"
    >
      {/* Centered Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-fg uppercase">
          {skills.heading}
        </h2>
        <p className="mt-1 font-editorial text-2xl sm:text-3xl text-accent">
          {skills.subtitle}
        </p>
      </motion.div>

      {/* 4 Categorized Quadrants (Reference 2 architecture + Reference 1 minimalist circular orbs) */}
      <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2">
        {skills.categories.map((category, catIdx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: catIdx * 0.08 }}
            className="flex flex-col items-center rounded-2xl border border-border-subtle bg-surface/50 p-7 text-center"
          >
            <h3 className="font-mono text-[11px] font-semibold tracking-[0.22em] text-muted uppercase">
              {category.label}
            </h3>

            <div className="mt-7 flex flex-wrap justify-center gap-5">
              {category.items.map((item) => (
                <div
                  key={item.name}
                  className="group flex flex-col items-center gap-2.5"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-border-subtle bg-surface-elevated transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent/60 group-hover:shadow-[0_0_24px_-4px_var(--accent-glow)]">
                    <TechIcon iconKey={item.iconKey} />
                  </div>
                  <span className="font-mono text-[11px] text-muted transition-colors group-hover:text-fg">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
