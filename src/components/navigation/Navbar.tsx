"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GkMonogram } from "@/components/identity/GkMonogram";
import { useActiveSection } from "@/hooks/useActiveSection";

const ORDERED_SECTIONS = ["hero", "work", "about", "contact"] as const;

const SECTIONS = [
  { id: "work", label: "Work", href: "#work" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

/**
 * Floating glass pill navigation matching reference behaviour:
 * - Desktop (>=810px): 480x64px, blur(40px), hidden above hero at scrollY=0, revealed at top-6 on scroll.
 * - Mobile (<=809px): compact pinned horizontal pill (56px high, top 8px), no hamburger drawer.
 */
export function Navbar() {
  const [visibleOnDesktop, setVisibleOnDesktop] = useState(false);
  const activeSection = useActiveSection(ORDERED_SECTIONS, "hero");

  useEffect(() => {
    let rafId: number | null = null;

    const syncVisibility = () => {
      rafId = null;
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setVisibleOnDesktop(y > 180);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(syncVisibility);
      }
    };

    syncVisibility();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <header
      className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ease-out
        top-2 w-[calc(100%-16px)] max-w-[440px]
        tablet:w-[480px] tablet:max-w-[480px]
        ${
          visibleOnDesktop
            ? "tablet:top-6 tablet:translate-y-0 tablet:opacity-100 tablet:pointer-events-auto"
            : "tablet:top-6 tablet:-translate-y-28 tablet:opacity-0 tablet:pointer-events-none focus-within:tablet:translate-y-0 focus-within:tablet:opacity-100 focus-within:tablet:pointer-events-auto"
        }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="liquid-glass-nav flex items-center justify-between h-[56px] tablet:h-[64px] px-5 tablet:px-8 rounded-pill"
      >
        {/* Monogram Logo */}
        <a
          href="#hero"
          aria-label="Gopal Krishna - Back to top"
          className="shrink-0 w-9 h-9 flex items-center justify-center rounded-md hover:opacity-85 transition-opacity"
        >
          <GkMonogram variant="nav" />
        </a>

        {/* Hairline Divider */}
        <span
          className="w-[1px] h-4 bg-white/[0.96] opacity-[0.14] shrink-0"
          aria-hidden="true"
        />

        {/* Anchor Navigation Links */}
        {SECTIONS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className={`relative flex flex-col items-center justify-center min-h-[36px] px-1.5 py-1 text-[13px] tablet:text-[14px] leading-[28px] transition-colors whitespace-nowrap ${
                isActive
                  ? "text-white/[0.96] font-medium"
                  : "text-white/[0.64] hover:text-white/[0.96]"
              }`}
            >
              <span>{item.label}</span>
              {isActive && (
                <span
                  className="block absolute bottom-[2px] tablet:bottom-0 w-1 h-1 tablet:w-1.5 tablet:h-1.5 rounded-full bg-white/[0.96]"
                  aria-hidden="true"
                />
              )}
            </a>
          );
        })}

        {/* External Resume PDF Link */}
        <a
          href={PROFILE.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 min-h-[36px] px-1.5 py-1 text-[13px] tablet:text-[14px] leading-[28px] text-white/[0.64] hover:text-white/[0.96] transition-colors whitespace-nowrap"
        >
          <span>Resume</span>
          <ArrowUpRight size={14} className="opacity-80" aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
