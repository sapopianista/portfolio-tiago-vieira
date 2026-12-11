"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROFILE } from "@/data/profile";
import { CONTENT } from "@/data/content";

export function ContactFooter() {
  const { locale } = useLanguage();
  const contact = CONTENT[locale].contact;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = PROFILE.socials.email;
    }
  };

  const socialLinks = [
    { label: "GitHub", href: PROFILE.socials.github },
    { label: "LinkedIn", href: PROFILE.socials.linkedin },
    { label: "Instagram", href: PROFILE.socials.instagram },
    { label: "WhatsApp", href: PROFILE.socials.whatsapp },
    { label: "Email", href: PROFILE.socials.email },
  ];

  return (
    <footer
      id="contato"
      className="section-cv relative z-20 border-t border-border-subtle bg-surface/35"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-fg uppercase">
            {contact.heading}
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-12">
            {/* Left Column: Direct Contact Info */}
            <div className="space-y-7 md:col-span-5">
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                  {contact.emailLabel}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={PROFILE.socials.email}
                    className="text-base sm:text-lg font-medium text-fg transition-colors hover:text-accent break-all"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3 py-1 font-mono text-[11px] text-muted transition-colors hover:border-accent hover:text-accent cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-accent" />
                        <span className="text-accent">{contact.copiedEmail}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>{contact.copyEmail}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                  {contact.whatsappLabel}
                </p>
                <a
                  href={PROFILE.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1.5 text-base sm:text-lg font-medium text-fg transition-colors hover:text-accent"
                >
                  <span>{PROFILE.whatsappDisplay}</span>
                  <ArrowUpRight className="h-4 w-4 text-accent" />
                </a>
              </div>

              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                  {contact.locationLabel}
                </p>
                <p className="mt-1.5 text-base sm:text-lg font-medium text-fg">
                  {PROFILE.location[locale]}
                </p>
              </div>
            </div>

            {/* Middle Column: Social Editorial List */}
            <div className="md:col-span-3">
              <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
                {contact.socialLabel}
              </p>
              <ul className="mt-4 space-y-3">
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.label === "Email" ? undefined : "_blank"}
                      rel={
                        item.label === "Email"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="group inline-flex items-center gap-2 text-lg sm:text-xl font-bold text-fg transition-colors hover:text-accent"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Editorial Signature */}
            <div className="flex flex-col justify-between md:col-span-4 md:items-end md:text-right">
              <p className="max-w-xs text-sm leading-relaxed text-muted">
                {contact.availabilityNote}
              </p>

              <div className="mt-10 md:mt-0">
                <p className="font-editorial text-2xl sm:text-3xl text-muted">
                  {contact.developedBy}
                </p>
                <p className="font-editorial text-3xl sm:text-4xl text-accent">
                  {PROFILE.fullName}
                </p>
                <p className="mt-3 font-mono text-xs text-muted">
                  © 2026 {PROFILE.fullName}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
