"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Check, Copy, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROFILE } from "@/data/profile";
import { CONTENT } from "@/data/content";

export function Header() {
  const { locale, setLocale } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const t = CONTENT[locale].nav;

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = PROFILE.socials.email;
    }
  };

  const navLinks = [
    { href: "#sobre", label: t.about },
    { href: "#atuacao", label: t.whatIDo },
    { href: "#carreira", label: t.career },
    { href: "#projetos", label: t.projects },
    { href: "#contato", label: t.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg/80 backdrop-blur-md border-b border-border-subtle py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Left: Monogram */}
        <a
          href="#hero"
          className="text-lg font-extrabold tracking-tight text-fg transition-opacity hover:opacity-80"
          aria-label={PROFILE.fullName}
        >
          {PROFILE.brand.slice(0, -1)}
          <span className="text-accent">.</span>
        </a>

        {/* Center: Clickable/Copyable Email (desktop) */}
        <button
          type="button"
          onClick={handleCopyEmail}
          className="hidden xl:inline-flex items-center gap-2 rounded-full border border-transparent px-3 py-1 font-mono text-xs text-muted transition-colors hover:border-border-subtle hover:bg-surface/70 hover:text-fg cursor-pointer"
          title={PROFILE.email}
        >
          <span>{copied ? t.copied : PROFILE.email}</span>
          {copied ? (
            <Check className="h-3.5 w-3.5 text-accent" />
          ) : (
            <Copy className="h-3 w-3 opacity-60" />
          )}
        </button>

        {/* Right: Navigation + Controls */}
        <div className="flex items-center gap-4 lg:gap-6">
          <nav className="hidden md:flex items-center gap-5 lg:gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] font-semibold tracking-[0.14em] text-muted transition-colors hover:text-fg"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Language Toggle PT | EN */}
          <div
            className="inline-flex items-center rounded-full border border-border-subtle bg-surface/70 p-0.5 text-[11px] font-semibold"
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => setLocale("pt")}
              className={`rounded-full px-2.5 py-1 transition-all cursor-pointer ${
                locale === "pt"
                  ? "bg-fg text-bg shadow-sm"
                  : "text-muted hover:text-fg"
              }`}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-2.5 py-1 transition-all cursor-pointer ${
                locale === "en"
                  ? "bg-fg text-bg shadow-sm"
                  : "text-muted hover:text-fg"
              }`}
            >
              EN
            </button>
          </div>

          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle bg-surface/70 text-muted transition-colors hover:border-accent/50 hover:text-fg cursor-pointer"
            aria-label="Toggle theme"
          >
            {mounted && resolvedTheme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle bg-surface/70 text-fg md:hidden cursor-pointer"
            aria-label="Menu"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-b border-border-subtle bg-bg/95 backdrop-blur-lg px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs font-semibold tracking-[0.16em] text-muted transition-colors hover:text-accent"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-2 inline-flex w-fit items-center gap-2 font-mono text-xs text-muted hover:text-fg"
            >
              <span>{copied ? t.copied : PROFILE.email}</span>
              {copied ? (
                <Check className="h-3.5 w-3.5 text-accent" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
