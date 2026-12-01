"use client";

import React, { useRef, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROFILE } from "@/data/profile";
import { CONTENT } from "@/data/content";

const PortfolioScene3D = dynamic(
  () =>
    import("@/components/canvas/PortfolioScene3D").then(
      (mod) => mod.PortfolioScene3D
    ),
  { ssr: false }
);

export function Story3DWrapper() {
  const { locale } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);
  const [openPillarId, setOpenPillarId] = useState<string>("web");

  const hero = PROFILE.hero[locale];
  const about = CONTENT[locale].about;
  const whatIDo = CONTENT[locale].whatIDo;

  useEffect(() => {
    const updateScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) {
        scrollProgressRef.current = 0;
        return;
      }
      const raw = -rect.top / totalScrollable;
      scrollProgressRef.current = Math.max(0, Math.min(1, raw));
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    window.addEventListener("hashchange", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("hashchange", updateScroll);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Sticky Full-Viewport 3D Canvas Stage */}
      <div className="pointer-events-none sticky top-0 z-10 h-screen w-full overflow-hidden">
        {/* Subtle Ambient Glow Backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-60 dark:opacity-100"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, var(--accent-soft) 0%, transparent 56%)",
          }}
        />
        <PortfolioScene3D scrollProgressRef={scrollProgressRef} />
      </div>

      {/* Overlay Content Flowing Across the 3 Acts (-mt-[100vh] aligns Act 1 with sticky top) */}
      <div className="relative z-20 -mt-[100vh]">
        {/* ==================== ACT 1: HERO ==================== */}
        <section
          id="hero"
          className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-6 pt-28 pb-10 sm:px-10 lg:px-16"
        >
          <div className="my-auto grid grid-cols-1 items-center gap-12 md:grid-cols-12">
            {/* Left: Greeting + Name */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="md:col-span-4 md:text-left text-center"
            >
              <p className="font-editorial text-2xl sm:text-3xl text-accent tracking-wide">
                {hero.greeting}
              </p>
              <h1 className="mt-1 text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.02] tracking-tight text-fg uppercase">
                {PROFILE.firstName}
                <br />
                <span className="font-light tracking-wide text-fg/90">
                  {PROFILE.lastName}
                </span>
              </h1>
            </motion.div>

            {/* Center Spacer for the 3D Avatar */}
            <div className="h-[34vh] md:col-span-4 md:h-[52vh]" />

            {/* Right: Keywords + Main Title */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
              className="md:col-span-4 md:text-right text-center"
            >
              <p className="font-editorial text-xl sm:text-2xl text-accent tracking-wide">
                {hero.keywords}
              </p>
              <p className="mt-1 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.03] tracking-tight text-fg uppercase">
                {hero.roleLine1}
                <br />
                {hero.roleLine2}
              </p>
            </motion.div>
          </div>

          {/* Bottom Bar: Availability Pill & Scroll Cue */}
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border-subtle bg-surface/75 px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="text-xs font-medium text-muted">
                {hero.availability}
              </span>
            </div>

            <a
              href="#sobre"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-muted transition-colors hover:text-accent"
            >
              <span>{hero.scrollHint}</span>
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </a>
          </div>
        </section>

        {/* ==================== ACT 2: SOBRE MIM ==================== */}
        <section
          id="sobre"
          className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-24 sm:px-10 lg:px-16"
        >
          <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-12">
            {/* Left space reserved for Avatar 3D panning left */}
            <div className="hidden md:block md:col-span-5" />

            {/* Right: Editorial About Content */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65 }}
              className="md:col-span-7 lg:pl-8"
            >
              <div className="rounded-3xl border border-border-subtle/70 bg-bg/70 p-6 sm:p-8 backdrop-blur-md md:border-transparent md:bg-transparent md:p-0 md:backdrop-blur-none">
                <p className="font-editorial text-3xl sm:text-4xl text-accent">
                  {about.eyebrow}
                </p>

                <div className="mt-6 space-y-5 text-base sm:text-lg leading-relaxed text-fg/90">
                  {about.paragraphs.map((text, idx) => (
                    <p key={idx} className={idx === 0 ? "font-medium text-fg" : "text-muted"}>
                      {text}
                    </p>
                  ))}
                </div>

                {/* Inline Strategic Badges */}
                <div className="mt-8 flex flex-wrap gap-3">
                  {about.badges.map((badge) => (
                    <div
                      key={badge.label}
                      className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface/80 px-4 py-2 text-xs backdrop-blur-sm"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      <span className="font-semibold text-fg">{badge.label}</span>
                      <span className="text-muted">• {badge.detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ==================== ACT 3: O QUE EU FAÇO (SETUP GAMER CLEAN) ==================== */}
        <section
          id="atuacao"
          className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-24 sm:px-10 lg:px-16"
        >
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left: Bold Headline */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <h2 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.02] tracking-tight text-fg uppercase">
                {whatIDo.headingLine1}
                <br />
                <span className="text-accent">{whatIDo.headingHighlight}</span>
              </h2>
            </motion.div>

            {/* Center Spacer for the 3D Gamer Clean Desk Setup */}
            <div className="h-[36vh] lg:col-span-4 lg:h-[58vh]" />

            {/* Right: Expandable Accordion Cards */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="space-y-4 lg:col-span-5"
            >
              {whatIDo.pillars.map((pillar) => {
                const isOpen = openPillarId === pillar.id;
                return (
                  <div
                    key={pillar.id}
                    className={`rounded-xl border transition-all duration-300 backdrop-blur-md ${
                      isOpen
                        ? "border-accent/45 bg-surface/90 shadow-[0_0_30px_-12px_var(--accent-glow)]"
                        : "border-border-subtle bg-surface/70 hover:border-fg/25"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenPillarId(isOpen ? "" : pillar.id)
                      }
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span className="text-sm sm:text-base font-extrabold tracking-wide text-fg uppercase">
                        {pillar.title}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-accent transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-border-subtle px-5 pt-4 pb-5">
                            <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                              {whatIDo.descriptionLabel}
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-muted">
                              {pillar.description}
                            </p>

                            <p className="mt-4 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                              {whatIDo.skillsLabel}
                            </p>
                            <div className="mt-2.5 flex flex-wrap gap-2">
                              {pillar.skills.map((skill) => (
                                <span
                                  key={skill}
                                  className="rounded-md border border-border-subtle bg-surface-elevated px-2.5 py-1 font-mono text-[11px] font-medium text-fg/90"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}
