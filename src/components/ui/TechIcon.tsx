"use client";

import React from "react";

interface TechIconProps {
  iconKey: string;
  className?: string;
}

const BADGE_MAP: Record<string, { label: string; color: string }> = {
  js: { label: "JS", color: "#F7DF1E" },
  ts: { label: "TS", color: "#3178C6" },
  python: { label: "Py", color: "#3776AB" },
  sql: { label: "SQL", color: "#38BDF8" },
  html: { label: "H5", color: "#E34F26" },
  css: { label: "C3", color: "#1572B6" },
  react: { label: "Re", color: "#61DAFB" },
  nextjs: { label: "NX", color: "#E4E4E7" },
  tailwind: { label: "TW", color: "#38BDF8" },
  vite: { label: "Vi", color: "#A855F7" },
  threejs: { label: "3D", color: "#34D399" },
  figma: { label: "Fg", color: "#F24E1E" },
  nodejs: { label: "Nd", color: "#5FA04E" },
  postgres: { label: "PG", color: "#4169E1" },
  mysql: { label: "MY", color: "#00758F" },
  api: { label: "API", color: "#34D399" },
  git: { label: "Git", color: "#F05032" },
  github: { label: "GH", color: "#E4E4E7" },
  docker: { label: "Dk", color: "#2496ED" },
  linux: { label: "Lx", color: "#FACC15" },
  vercel: { label: "▲", color: "#E4E4E7" },
  vscode: { label: "VS", color: "#007ACC" },
};

export function TechIcon({ iconKey, className = "" }: TechIconProps) {
  const key = iconKey.toLowerCase();
  const meta = BADGE_MAP[key] ?? {
    label: iconKey.slice(0, 2).toUpperCase(),
    color: "#34D399",
  };

  if (key === "react") {
    return (
      <svg
        viewBox="0 0 24 24"
        className={`h-6 w-6 ${className}`}
        fill="none"
        stroke={meta.color}
        strokeWidth="1.5"
      >
        <circle cx="12" cy="12" r="2.1" fill={meta.color} stroke="none" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
      </svg>
    );
  }

  if (key === "tailwind") {
    return (
      <svg
        viewBox="0 0 24 24"
        className={`h-6 w-6 ${className}`}
        fill={meta.color}
      >
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12Z" />
      </svg>
    );
  }

  if (key === "vercel") {
    return (
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 text-fg ${className}`}
        fill="currentColor"
      >
        <path d="M12 4L21 20H3L12 4Z" />
      </svg>
    );
  }

  if (key === "github") {
    return (
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 text-fg ${className}`}
        fill="currentColor"
      >
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.16 1.18a10.94 10.94 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
      </svg>
    );
  }

  return (
    <span
      className={`font-mono text-xs font-bold tracking-tight ${className}`}
      style={{ color: meta.color }}
    >
      {meta.label}
    </span>
  );
}
