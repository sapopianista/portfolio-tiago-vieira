"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CONTENT, type ProjectItem } from "@/data/content";
import { TechIcon } from "@/components/ui/TechIcon";

function ProjectVisualPreview({
  variant,
  title,
}: {
  variant: ProjectItem["previewVariant"];
  title: string;
}) {
  if (variant === "dashboard") {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-border-subtle bg-[#0d1016] p-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono text-[10px] text-zinc-400">{title}</span>
        </div>
        <div className="mt-3.5 grid grid-cols-3 gap-2.5">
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
              <div className="mt-2 space-y-1.5">
                <div className="h-5 rounded bg-white/[0.06]" />
                <div className="h-5 rounded bg-white/[0.04]" />
                {idx === 1 && (
                  <div className="h-5 rounded border border-emerald-400/40 bg-emerald-400/10" />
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
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-border-subtle bg-[#0c1117] p-4">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-emerald-400">
            MONTHLY OVERVIEW
          </span>
          <span className="rounded bg-emerald-400/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            +18.4%
          </span>
        </div>
        <p className="mt-2 font-mono text-xl font-bold text-white">R$ 12.480</p>
        <div className="mt-5 flex h-20 items-end gap-2">
          {[38, 56, 44, 72, 62, 88, 76, 94].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md transition-all"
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
      <div className="relative h-48 w-full overflow-hidden rounded-xl border border-border-subtle bg-[#0a0c10] p-4 font-mono text-[11px]">
        <div className="flex items-center gap-2 text-zinc-400">
          <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] text-emerald-400">
            POST
          </span>
          <span>/api/v1/auth/session</span>
          <span className="ml-auto text-emerald-400">200 OK</span>
        </div>
        <div className="mt-3 space-y-1.5 rounded-lg border border-white/8 bg-black/40 p-3 text-zinc-300">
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
    <div className="relative h-48 w-full overflow-hidden rounded-xl border border-border-subtle bg-[#0b0d11] p-4 font-mono text-[11px] text-zinc-300">
      <div className="flex items-center gap-1.5 border-b border-white/10 pb-2 text-zinc-500">
        <span>terminal — zsh</span>
      </div>
      <div className="mt-3 space-y-1.5">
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
  const projects = CONTENT[locale].projects;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollByCard = (direction: -1 | 1) => {
    if (!scrollRef.current) return;
    const cardWidth = 420;
    scrollRef.current.scrollBy({
      left: direction * cardWidth,
      behavior: "smooth",
    });
    setActiveIndex((prev) =>
      Math.max(0, Math.min(projects.items.length - 1, prev + direction))
    );
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const el = scrollRef.current;
    const idx = Math.min(
      projects.items.length - 1,
      Math.max(0, Math.round(el.scrollLeft / 420))
    );
    setActiveIndex(idx);
  };

  const totalFormatted = String(projects.items.length).padStart(2, "0");
  const currentFormatted = String(activeIndex + 1).padStart(2, "0");

  return (
    <section
      id="projetos"
      className="relative z-20 mx-auto max-w-7xl px-6 py-28 sm:px-10 lg:px-16"
    >
      {/* Header Row with Counter & Navigation Arrows */}
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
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
        </motion.div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-xs tracking-widest text-muted">
            <span className="text-fg font-semibold">{currentFormatted}</span> /{" "}
            {totalFormatted}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous project"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-surface text-fg transition-colors hover:border-accent hover:text-accent cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next project"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-surface text-fg transition-colors hover:border-accent hover:text-accent cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Carousel of Project Cards */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="no-scrollbar mt-12 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory"
      >
        {projects.items.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: idx * 0.06 }}
            className="group flex w-[86vw] shrink-0 snap-start flex-col justify-between rounded-2xl border border-border-subtle bg-surface/80 p-5 transition-all duration-300 hover:border-accent/45 hover:shadow-[0_14px_40px_-20px_var(--accent-glow)] sm:w-[400px]"
          >
            <div>
              {/* Visual Mockup Preview */}
              <ProjectVisualPreview
                variant={project.previewVariant}
                title={project.title}
              />

              {/* Index & Badge */}
              <div className="mt-5 flex items-center justify-between font-mono text-[11px] text-muted">
                <span>
                  {project.index}
                  {project.badge ? ` • ${project.badge}` : ""}
                </span>
              </div>

              {/* Title & Category */}
              <h3 className="mt-2 text-xl font-bold text-fg transition-colors group-hover:text-accent">
                {project.title}
              </h3>
              <p className="font-editorial text-lg text-accent">
                {project.category}
              </p>

              {/* Mini Metrics */}
              {project.metrics && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.metrics.map((m) => (
                    <span
                      key={m.label}
                      className="rounded-md border border-border-subtle bg-surface-elevated px-2.5 py-1 text-[11px]"
                    >
                      <strong className="font-semibold text-fg">{m.value}</strong>{" "}
                      <span className="text-muted">{m.label}</span>
                    </span>
                  ))}
                </div>
              )}

              {/* Description */}
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
            </div>

            {/* Footer: Tech Stack + Action Buttons */}
            <div className="mt-6 border-t border-border-subtle pt-4">
              <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
                {projects.technologiesLabel}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                {project.techs.map((tech) => (
                  <div
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-elevated px-2.5 py-1 text-[11px] text-fg/90"
                  >
                    <TechIcon iconKey={mapTechToKey(tech)} className="h-3.5 w-3.5" />
                    <span>{tech}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-3">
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
          </motion.article>
        ))}
      </div>
    </section>
  );
}
