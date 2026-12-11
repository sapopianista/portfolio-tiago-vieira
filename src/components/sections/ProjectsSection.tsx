"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useLenis } from "@/components/Providers";
import { CONTENT, type ProjectItem } from "@/data/content";
import { TechIcon } from "@/components/ui/TechIcon";

const SCROLL_PAUSE_PAD = 0.06;
const MIN_PINNED_VIEWPORT_HEIGHT = 640;

function ProjectVisualPreview({
  variant,
  title,
}: {
  variant: ProjectItem["previewVariant"];
  title: string;
}) {
  if (variant === "dashboard") {
    return (
      <div className="relative h-36 sm:h-44 w-full overflow-hidden rounded-xl border border-border-subtle bg-[#0d1016] p-3.5 sm:p-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono text-[10px] text-zinc-400">{title}</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {["To Do", "In Progress", "Done"].map((col, idx) => (
            <div
              key={col}
              className="rounded-lg border border-white/8 bg-white/[0.03] p-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] text-zinc-400">{col}</span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    idx === 2 ? "bg-emerald-400" : "bg-zinc-600"
                  }`}
                />
              </div>
              <div className="mt-1.5 space-y-1.5">
                <div className="h-4 rounded bg-white/[0.06]" />
                <div className="h-4 rounded bg-white/[0.04]" />
                {idx === 1 && (
                  <div className="h-4 rounded border border-emerald-400/40 bg-emerald-400/10" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "webapp") {
    return (
      <div className="relative h-36 sm:h-44 w-full overflow-hidden rounded-xl border border-border-subtle bg-[#0c1117] p-3.5 sm:p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-emerald-400">
            MONTHLY OVERVIEW
          </span>
          <span className="rounded bg-emerald-400/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            +18.4%
          </span>
        </div>
        <p className="mt-1.5 font-mono text-lg sm:text-xl font-bold text-white">
          R$ 12.480
        </p>
        <div className="mt-3.5 sm:mt-4 flex h-16 sm:h-20 items-end gap-2">
          {[38, 56, 44, 72, 62, 88, 76, 94].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md"
              style={{
                height: `${h}%`,
                background:
                  i === 7
                    ? "linear-gradient(to top, #059669, #34d399)"
                    : "rgba(255,255,255,0.12)",
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (variant === "api") {
    return (
      <div className="relative h-36 sm:h-44 w-full overflow-hidden rounded-xl border border-border-subtle bg-[#0a0c10] p-3.5 sm:p-4 font-mono text-[11px]">
        <div className="flex items-center gap-2 text-zinc-400">
          <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] text-emerald-400">
            POST
          </span>
          <span className="truncate">/api/v1/auth/session</span>
          <span className="ml-auto shrink-0 text-emerald-400">200 OK</span>
        </div>
        <div className="mt-2.5 space-y-1 rounded-lg border border-white/8 bg-black/40 p-2.5 text-zinc-300">
          <p className="text-zinc-500">{"{"}</p>
          <p className="pl-3">
            <span className="text-sky-400">&quot;status&quot;</span>:{" "}
            <span className="text-emerald-400">&quot;healthy&quot;</span>,
          </p>
          <p className="pl-3">
            <span className="text-sky-400">&quot;latency_ms&quot;</span>:{" "}
            <span className="text-amber-300">14</span>,
          </p>
          <p className="pl-3">
            <span className="text-sky-400">&quot;jwt&quot;</span>:{" "}
            <span className="text-emerald-400">&quot;verified&quot;</span>
          </p>
          <p className="text-zinc-500">{"}"}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-36 sm:h-44 w-full overflow-hidden rounded-xl border border-border-subtle bg-[#0b0d11] p-3.5 sm:p-4 font-mono text-[11px] text-zinc-300">
      <div className="flex items-center gap-1.5 border-b border-white/10 pb-2 text-zinc-500">
        <span>terminal — zsh</span>
      </div>
      <div className="mt-2.5 space-y-1.5">
        <p>
          <span className="text-emerald-400">$</span> datapulse run --input
          report.csv
        </p>
        <p className="text-zinc-400">› Scanning 4,820 rows...</p>
        <p className="text-zinc-400">› Normalizing columns &amp; dates</p>
        <p className="text-emerald-400">✓ Exported clean_output.json (0.34s)</p>
      </div>
    </div>
  );
}

function mapTechToKey(name: string): string {
  const n = name.toLowerCase();
  if (n.includes("type")) return "ts";
  if (n.includes("java")) return "js";
  if (n.includes("react")) return "react";
  if (n.includes("next")) return "nextjs";
  if (n.includes("tail")) return "tailwind";
  if (n.includes("node")) return "nodejs";
  if (n.includes("post")) return "postgres";
  if (n.includes("dock")) return "docker";
  if (n.includes("pyth")) return "python";
  if (n.includes("sql")) return "sql";
  if (n.includes("linux")) return "linux";
  if (n.includes("git")) return "git";
  return n.slice(0, 3);
}

export function ProjectsSection() {
  const { locale } = useLanguage();
  const { scrollTo } = useLenis();
  const projects = CONTENT[locale].projects;
  const itemCount = projects.items.length;

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef<number>(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [viewportHeight, setViewportHeight] = useState(0);
  const [maxTranslate, setMaxTranslate] = useState(0);

  // Detect prefers-reduced-motion dynamically
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Measure horizontal track overflow & viewport height via ResizeObserver
  useEffect(() => {
    const viewportEl = viewportRef.current;
    const trackEl = trackRef.current;
    if (!viewportEl || !trackEl) return;

    const measure = () => {
      const vh = window.innerHeight;
      const overflow = Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth);
      setViewportHeight(vh);
      setMaxTranslate(overflow);
    };

    measure();

    const ro = new ResizeObserver(measure);
    ro.observe(viewportEl);
    ro.observe(trackEl);
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [locale, itemCount]);

  const isPinnedMode =
    !prefersReducedMotion &&
    viewportHeight >= MIN_PINNED_VIEWPORT_HEIGHT &&
    maxTranslate > 4;

  const scrollDistance = isPinnedMode
    ? Math.max(Math.round(maxTranslate * 1.25), (itemCount - 1) * 400)
    : 0;

  // Sync vertical scroll progress -> GPU horizontal translate3d + progress bar (rAF-coalesced)
  useEffect(() => {
    const trackEl = trackRef.current;
    const barEl = progressBarRef.current;

    if (!isPinnedMode) {
      if (trackEl) trackEl.style.transform = "";
      if (barEl) {
        const ratio = itemCount > 1 ? activeIndexRef.current / (itemCount - 1) : 1;
        barEl.style.transform = `scaleX(${ratio})`;
      }
      return;
    }

    let rafId = 0;

    const applyScrollSync = () => {
      rafId = 0;
      const sectionEl = sectionRef.current;
      const currentTrack = trackRef.current;
      if (!sectionEl || !currentTrack) return;

      const rect = sectionEl.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const raw =
        scrollable > 0 ? Math.max(0, Math.min(1, -rect.top / scrollable)) : 0;

      const travel =
        raw <= SCROLL_PAUSE_PAD
          ? 0
          : raw >= 1 - SCROLL_PAUSE_PAD
          ? 1
          : (raw - SCROLL_PAUSE_PAD) / (1 - 2 * SCROLL_PAUSE_PAD);

      currentTrack.style.transform = `translate3d(${-(travel * maxTranslate)}px, 0, 0)`;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${travel})`;
      }

      const nextIdx =
        itemCount > 1
          ? Math.min(itemCount - 1, Math.max(0, Math.round(travel * (itemCount - 1))))
          : 0;

      if (nextIdx !== activeIndexRef.current) {
        activeIndexRef.current = nextIdx;
        setActiveIndex(nextIdx);
      }
    };

    const scheduleSync = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(applyScrollSync);
    };

    applyScrollSync();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
    };
  }, [isPinnedMode, maxTranslate, itemCount]);

  // Fallback native horizontal scroll handler (used only when !isPinnedMode)
  const handleFallbackScroll = useCallback(() => {
    if (isPinnedMode) return;
    const viewportEl = viewportRef.current;
    if (!viewportEl) return;

    const maxScroll = Math.max(1, viewportEl.scrollWidth - viewportEl.clientWidth);
    const ratio = Math.max(0, Math.min(1, viewportEl.scrollLeft / maxScroll));

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${ratio})`;
    }

    const nextIdx =
      itemCount > 1
        ? Math.min(itemCount - 1, Math.max(0, Math.round(ratio * (itemCount - 1))))
        : 0;

    if (nextIdx !== activeIndexRef.current) {
      activeIndexRef.current = nextIdx;
      setActiveIndex(nextIdx);
    }
  }, [isPinnedMode, itemCount]);

  const scrollToProject = useCallback(
    (targetIndex: number) => {
      const clamped = Math.max(0, Math.min(itemCount - 1, targetIndex));

      if (isPinnedMode && sectionRef.current) {
        const targetTravel = itemCount > 1 ? clamped / (itemCount - 1) : 0;
        const targetRaw =
          SCROLL_PAUSE_PAD + targetTravel * (1 - 2 * SCROLL_PAUSE_PAD);
        const sectionTop =
          sectionRef.current.getBoundingClientRect().top + window.scrollY;
        const scrollable = Math.max(
          0,
          sectionRef.current.offsetHeight - window.innerHeight
        );
        const targetY = sectionTop + targetRaw * scrollable;
        scrollTo(targetY);
        return;
      }

      if (viewportRef.current) {
        const maxScroll = Math.max(
          0,
          viewportRef.current.scrollWidth - viewportRef.current.clientWidth
        );
        const ratio = itemCount > 1 ? clamped / (itemCount - 1) : 0;
        viewportRef.current.scrollTo({
          left: ratio * maxScroll,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
        activeIndexRef.current = clamped;
        setActiveIndex(clamped);
      }
    },
    [isPinnedMode, itemCount, scrollTo, prefersReducedMotion]
  );

  const totalFormatted = String(itemCount).padStart(2, "0");
  const currentFormatted = String(activeIndex + 1).padStart(2, "0");
  const isAtEnd = activeIndex >= itemCount - 1;

  return (
    <section
      id="projetos"
      ref={sectionRef}
      className="relative z-20"
      style={
        isPinnedMode
          ? { height: `${viewportHeight + scrollDistance}px` }
          : undefined
      }
    >
      <div
        className={
          isPinnedMode
            ? "sticky top-0 flex h-[100svh] w-full flex-col justify-center overflow-hidden pt-20 pb-8"
            : "py-24"
        }
      >
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-16">
          {/* Header Row with Scroll Hint, Counter & Navigation Arrows */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-fg">
                {projects.headingPart1}{" "}
                <span className="font-editorial font-normal text-accent">
                  {projects.headingHighlight}
                </span>
              </h2>
              {isPinnedMode && (
                <p
                  className={`mt-2 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-muted uppercase transition-opacity duration-300 ${
                    isAtEnd ? "opacity-45" : "opacity-90"
                  }`}
                >
                  <MoveHorizontal className="h-3.5 w-3.5 text-accent" />
                  <span>{projects.scrollHint}</span>
                </p>
              )}
            </motion.div>

            <div className="flex items-center gap-4">
              <span className="font-mono text-xs tracking-widest text-muted">
                <span className="text-fg font-semibold">{currentFormatted}</span> /{" "}
                {totalFormatted}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollToProject(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous project"
                  className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-border-subtle bg-surface text-fg transition-colors hover:border-accent hover:text-accent disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToProject(activeIndex + 1)}
                  disabled={isAtEnd}
                  aria-label="Next project"
                  className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-border-subtle bg-surface text-fg transition-colors hover:border-accent hover:text-accent disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Project Track Viewport */}
          <div
            ref={viewportRef}
            onScroll={isPinnedMode ? undefined : handleFallbackScroll}
            className={
              isPinnedMode
                ? "relative mt-7 sm:mt-9 overflow-hidden"
                : "no-scrollbar relative mt-10 overflow-x-auto pb-4 snap-x snap-mandatory"
            }
          >
            <div
              ref={trackRef}
              className={`flex gap-6 lg:gap-8 ${
                isPinnedMode ? "w-max will-change-transform" : ""
              }`}
            >
              {projects.items.map((project, idx) => {
                const isActive = idx === activeIndex;

                return (
                  <article
                    key={project.id}
                    className={`group flex w-[84vw] sm:w-[460px] lg:w-[520px] shrink-0 flex-col justify-between rounded-2xl border bg-surface/85 p-4 sm:p-5 transition-[border-color,box-shadow,opacity] duration-300 ${
                      isPinnedMode ? "" : "snap-start"
                    } ${
                      isActive
                        ? "border-accent/50 opacity-100 shadow-[0_16px_44px_-22px_var(--accent-glow)]"
                        : "border-border-subtle opacity-90 hover:border-accent/35 hover:opacity-100"
                    }`}
                  >
                    <div>
                      {/* Visual Mockup Preview */}
                      <ProjectVisualPreview
                        variant={project.previewVariant}
                        title={project.title}
                      />

                      {/* Index & Badge */}
                      <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-muted">
                        <span>
                          {project.index}
                          {project.badge ? ` • ${project.badge}` : ""}
                        </span>
                      </div>

                      {/* Title & Category */}
                      <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-fg transition-colors group-hover:text-accent">
                        {project.title}
                      </h3>
                      <p className="font-editorial text-base sm:text-lg text-accent">
                        {project.category}
                      </p>

                      {/* Mini Metrics */}
                      {project.metrics && (
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {project.metrics.map((m) => (
                            <span
                              key={m.label}
                              className="rounded-md border border-border-subtle bg-surface-elevated px-2.5 py-0.5 text-[11px]"
                            >
                              <strong className="font-semibold text-fg">
                                {m.value}
                              </strong>{" "}
                              <span className="text-muted">{m.label}</span>
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Description */}
                      <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted">
                        {project.description}
                      </p>
                    </div>

                    {/* Footer: Tech Stack + Action Buttons */}
                    <div className="mt-4 sm:mt-5 border-t border-border-subtle pt-3.5">
                      <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                        {projects.technologiesLabel}
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-2">
                        {project.techs.map((tech) => (
                          <div
                            key={tech}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-elevated px-2.5 py-1 text-[11px] text-fg/90"
                          >
                            <TechIcon
                              iconKey={mapTechToKey(tech)}
                              className="h-3.5 w-3.5"
                            />
                            <span>{tech}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center gap-3">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-fg px-3.5 py-2 text-xs font-semibold text-bg transition-opacity hover:opacity-90"
                        >
                          <span>{projects.viewLive}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border-subtle bg-surface-elevated px-3.5 py-2 text-xs font-semibold text-fg transition-colors hover:border-accent hover:text-accent"
                        >
                          <svg
                            viewBox="0 0 24 24"
                            className="h-3.5 w-3.5"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.16 1.18a10.94 10.94 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                          </svg>
                          <span>{projects.viewCode}</span>
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Subtle right-edge fade hint while more projects remain */}
            {isPinnedMode && !isAtEnd && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 hidden w-16 bg-gradient-to-l from-bg to-transparent sm:block"
              />
            )}
          </div>

          {/* Scroll Progress Bar & Clickable Project Segment Indicators */}
          <div className="mt-6 flex items-center gap-4">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-border-subtle">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left scale-x-0 rounded-full bg-accent will-change-transform"
              />
            </div>

            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Project navigation"
            >
              {projects.items.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`${project.index} ${project.title}`}
                    onClick={() => scrollToProject(idx)}
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] transition-colors cursor-pointer ${
                      isActive
                        ? "bg-accent text-zinc-950 font-bold"
                        : "bg-surface-elevated text-muted hover:text-fg"
                    }`}
                  >
                    {project.index}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
