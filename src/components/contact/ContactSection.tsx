"use client";

import React, { useState } from "react";
import { Check, Copy, FileText, ArrowUpRight, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/icons/TechIcons";
import { Magnetic } from "@/components/motion/Magnetic";

/**
 * Contact closing section (replaces separate conventional footer, matching reference #contact):
 * - 1000px container, padding 120px 0 200px
 * - Desktop (>=810px): 2 icons (GitHub, LinkedIn) + 360x80 "Email me" pill + 2 icons (Resume, Mail) in 1 row
 * - Mobile (<810px): Row 1 = full-width max-328x64 "Email me" pill, Row 2 = four 64x64 circular icons
 * - DOM / Tab order: Email pill first, followed by the 4 circular icon links
 */
export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 mx-auto w-full max-w-[1000px] px-4 tablet:px-6 desktop:px-0 pt-[120px] pb-[160px] tablet:pb-[200px] flex flex-col items-center text-center"
    >
      <div className="space-y-3 max-w-[720px]">
        <h2
          id="contact-heading"
          className="font-display font-normal text-ink-primary text-[40px] leading-[48px] tablet:text-[56px] tablet:leading-[60px] desktop:text-[64px] desktop:leading-[64px] tracking-[-0.4px]"
        >
          Your turn. Say hello
        </h2>
        <p className="text-[16px] leading-[28px] tablet:text-[18px] tablet:leading-[30px] text-ink-secondary">
          Open to software engineering internships, full-stack roles, or technical collaborations.
        </p>
      </div>

      {/* Interactive Contact Row:
          DOM/Tab order = Email pill first, then GitHub, LinkedIn, Resume, Mail.
          Visual desktop (>=810px) order via tablet:order-* = [GitHub, LinkedIn, Email pill, Resume, Mail]. */}
      <div className="mt-14 w-full flex flex-wrap tablet:flex-nowrap items-center justify-center gap-x-2 min-[360px]:gap-x-4 gap-y-4 tablet:gap-4 desktop:gap-6">
        {/* Tab stop 1 (Mobile Row 1 max-w-328x64, Desktop Center 360x80) */}
        <div className="w-full flex justify-center tablet:w-auto tablet:order-3">
          <Magnetic
            maxOffset={8}
            className="w-full max-w-[328px] tablet:w-[360px] tablet:max-w-[360px]"
          >
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${PROFILE.email}`}
              className="liquid-glass-pill group relative overflow-hidden w-full h-[64px] tablet:h-[80px] px-6 tablet:px-8 rounded-pill flex items-center justify-center text-ink-primary cursor-pointer"
            >
              <span className="sr-only" aria-live="polite">
                {copied ? `Copied ${PROFILE.email} to clipboard` : ""}
              </span>

              {copied ? (
                <span className="inline-flex items-center gap-2 text-[16px] leading-[28px] text-white font-medium">
                  <Check size={18} className="text-emerald-400" aria-hidden="true" />
                  <span>Copied to clipboard</span>
                </span>
              ) : (
                <span className="relative h-[30px] w-full overflow-hidden flex items-center justify-center">
                  <span className="inline-flex items-center gap-2 text-[17px] tablet:text-[18px] leading-[30px] text-ink-primary transition-transform duration-300 ease-out group-hover:-translate-y-[34px] group-focus-visible:-translate-y-[34px]">
                    <span>Email me</span>
                    <Copy size={15} className="opacity-60" aria-hidden="true" />
                  </span>
                  <span className="absolute inset-0 inline-flex items-center justify-center text-[14px] tablet:text-[15px] leading-[30px] text-ink-primary translate-y-[34px] transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 truncate">
                    {PROFILE.email}
                  </span>
                </span>
              )}
            </button>
          </Magnetic>
        </div>

        {/* Tab stop 2 (Desktop pos 1) */}
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="liquid-glass-pill shrink-0 tablet:order-1 w-16 h-16 tablet:w-[80px] tablet:h-[80px] rounded-pill flex items-center justify-center text-ink-primary hover:-translate-y-0.5"
        >
          <GithubIcon size={24} />
        </a>

        {/* Tab stop 3 (Desktop pos 2) */}
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="liquid-glass-pill shrink-0 tablet:order-2 w-16 h-16 tablet:w-[80px] tablet:h-[80px] rounded-pill flex items-center justify-center text-ink-primary hover:-translate-y-0.5"
        >
          <LinkedinIcon size={24} />
        </a>

        {/* Tab stop 4 (Desktop pos 4) */}
        <a
          href={PROFILE.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View Resume PDF"
          className="liquid-glass-pill shrink-0 tablet:order-4 w-16 h-16 tablet:w-[80px] tablet:h-[80px] rounded-pill flex items-center justify-center text-ink-primary hover:-translate-y-0.5"
        >
          <FileText size={24} aria-hidden="true" />
        </a>

        {/* Tab stop 5 (Desktop pos 5 - Email app link from PROFILE.email) */}
        <a
          href={`mailto:${PROFILE.email}`}
          aria-label={`Send email to ${PROFILE.email}`}
          className="liquid-glass-pill shrink-0 tablet:order-5 w-16 h-16 tablet:w-[80px] tablet:h-[80px] rounded-pill flex items-center justify-center text-ink-primary hover:-translate-y-0.5"
        >
          <Mail size={24} aria-hidden="true" />
        </a>
      </div>

      {/* Reliable Mailto Fallback + Subtle Identity Line */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[14px] text-ink-muted">
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex items-center gap-1.5 whitespace-nowrap text-ink-secondary hover:text-ink-primary transition-colors underline decoration-white/20 underline-offset-4"
        >
          <span>Open in mail client</span>
          <ArrowUpRight size={14} className="shrink-0" aria-hidden="true" />
        </a>
        <span aria-hidden="true">·</span>
        <span className="break-all">{PROFILE.email}</span>
      </div>
    </section>
  );
}
