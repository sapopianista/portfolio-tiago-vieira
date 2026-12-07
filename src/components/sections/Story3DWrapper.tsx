"use client";

import React, { useRef, useEffect, useState, useCallback, memo } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ChevronDown, ArrowDown, Code2, Database, Terminal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROFILE } from "@/data/profile";
import { CONTENT, type PortfolioContent } from "@/data/content";

const PortfolioScene3D = dynamic(
  () =>
    import("@/components/canvas/PortfolioScene3D").then(
      (mod) => mod.PortfolioScene3D
    ),
  { ssr: false }
);

const HOVER_SWITCH_DELAY_MS = 85;
const HOVER_CLICK_GUARD_MS = 350;

const PILLAR_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  web: Code2,
  backend: Database,
  tools: Terminal,
};

interface WhatIDoCardsProps {
  whatIDo: PortfolioContent["whatIDo"];
}

const WhatIDoCards = memo(function WhatIDoCards({ whatIDo }: WhatIDoCardsProps) {
  const [openPillarId, setOpenPillarId] = useState<string>("web");
  const openPillarIdRef = useRef<string>(openPillarId);
  const hoverTimerRef = useRef<number | null>(null);
  const lastHoverOpenRef = useRef<{ id: string; time: number }>({
    id: "",
    time: 0,
  });

  useEffect(() => {
    openPillarIdRef.current = openPillarId;
  }, [openPillarId]);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const clearHoverTimer = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  const openFromHover = useCallback((id: string) => {
    lastHoverOpenRef.current = { id, time: performance.now() };
    setOpenPillarId(id);
  }, []);

  const scheduleHoverExpand = useCallback(
    (id: string) => {
      clearHoverTimer();
      if (openPillarIdRef.current === id) return;

      // Expand immediately when all cards are closed; brief intent delay when switching
      if (!openPillarIdRef.current) {
        openFromHover(id);
        return;
      }

      hoverTimerRef.current = window.setTimeout(() => {
        hoverTimerRef.current = null;
        openFromHover(id);
      }, HOVER_SWITCH_DELAY_MS);
    },
    [clearHoverTimer, openFromHover]
  );

  const cancelPendingHover = useCallback(
    (id: string) => {
      if (openPillarIdRef.current !== id) {
        clearHoverTimer();
      }
    },
    [clearHoverTimer]
  );

  const handleCardClick = useCallback((id: string) => {
    const justHoveredOpen =
      lastHoverOpenRef.current.id === id &&
      performance.now() - lastHoverOpenRef.current.time < HOVER_CLICK_GUARD_MS;

    if (justHoveredOpen) {
      setOpenPillarId(id);
      return;
    }

    setOpenPillarId((prev) => (prev === id ? "" : id));
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col justify-center space-y-4 lg:col-span-5 lg:min-h-[390px]"
    >
      {whatIDo.pillars.map((pillar, idx) => {
        const isOpen = openPillarId === pillar.id;
        const panelId = `pillar-panel-${pillar.id}`;
        const Icon = PILLAR_ICONS[pillar.id] ?? Code2;
        const indexLabel = String(idx + 1).padStart(2, "0");

        return (
          <div
            key={pillar.id}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") scheduleHoverExpand(pillar.id);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") cancelPendingHover(pillar.id);
            }}
            className={`group relative overflow-hidden rounded-2xl border transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] backdrop-blur-md ${
              isOpen
                ? "border-accent/50 bg-gradient-to-br from-surface/95 to-surface-elevated/85 shadow-[0_14px_38px_-16px_var(--accent-glow)]"
                : "border-border-subtle bg-surface/65 hover:border-fg/25 hover:bg-surface/80"
            }`}
          >
            {/* Subtle left accent bar when expanded */}
            <span
              aria-hidden="true"
              className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-accent transition-all duration-400 ${
                isOpen ? "opacity-100 scale-y-100" : "opacity-0 scale-y-50"
              }`}
            />

            <button
              type="button"
              onClick={() => handleCardClick(pillar.id)}
              onFocus={() => setOpenPillarId(pillar.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
              aria-expanded={isOpen}
              aria-controls={panelId}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                    isOpen
                      ? "border-accent/40 bg-accent-soft text-accent shadow-[0_0_16px_-4px_var(--accent-glow)]"
                      : "border-border-subtle bg-surface-elevated text-muted group-hover:text-fg"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] tracking-[0.18em] text-muted">
                    {indexLabel}
                  </span>
                  <span className="block truncate text-sm sm:text-base font-extrabold tracking-wide text-fg uppercase">
                    {pillar.title}
                  </span>
                </div>
              </div>

              <ChevronDown
                className={`h-4 w-4 shrink-0 text-accent transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div id={panelId} inert={!isOpen} className="overflow-hidden">
                <div
                  className={`border-t border-border-subtle/80 px-5 pt-4 pb-5 transition-all duration-300 ease-out ${
                    isOpen ? "translate-y-0 opacity-100 delay-75" : "-translate-y-1.5 opacity-0"
                  }`}
                >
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
                        className="rounded-md border border-border-subtle bg-surface-elevated/90 px-2.5 py-1 font-mono text-[11px] font-medium text-fg/90 transition-colors hover:border-accent/40 hover:text-accent"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </motion.div>
  );
});

export function Story3DWrapper() {
  const { locale } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);
  const metricsRef = useRef<{ top: number; scrollable: number }>({
    top: 0,
    scrollable: 1,
  });
  const [isSceneActive, setIsSceneActive] = useState(true);

  const hero = PROFILE.hero[locale];
  const about = CONTENT[locale].about;
  const whatIDo = CONTENT[locale].whatIDo;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateProgressFromScrollY = () => {
      const { top, scrollable } = metricsRef.current;
      if (scrollable <= 0) {
        scrollProgressRef.current = 0;
        return;
      }
      const raw = (window.scrollY - top) / scrollable;
      scrollProgressRef.current = Math.max(0, Math.min(1, raw));
    };

    const measure = () => {
      const rect = el.getBoundingClientRect();
      metricsRef.current = {
        top: rect.top + window.scrollY,
        scrollable: Math.max(0, rect.height - window.innerHeight),
      };
      updateProgressFromScrollY();
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(el);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        setIsSceneActive(entry.isIntersecting);
      },
      { rootMargin: "250px 0px" }
    );
    visibilityObserver.observe(el);

    window.addEventListener("scroll", updateProgressFromScrollY, {
      passive: true,
    });
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("hashchange", measure);

    return () => {
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("scroll", updateProgressFromScrollY);
      window.removeEventListener("resize", measure);
      window.removeEventListener("hashchange", measure);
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
        <PortfolioScene3D
          scrollProgressRef={scrollProgressRef}
          isActive={isSceneActive}
        />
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

            {/* Right: Expandable Hover/Focus Accordion Cards */}
            <WhatIDoCards whatIDo={whatIDo} />
          </div>
        </section>
      </div>
    </div>
  );
}
