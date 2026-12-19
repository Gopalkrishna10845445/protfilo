"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Restrained non-blocking scroll reveal wrapper:
 * - Renders visible immediately (SSR opacity: 1, never opacity: 0 traps).
 * - Only applies a subtle 14px rise once when scrolled cleanly into viewport.
 * - Obeys prefers-reduced-motion cleanly in globals.css.
 */
export function ScrollReveal({ children, className = "" }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [settled, setSettled] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    // Only stage a gentle rise when the element sits below the current fold
    const rect = el.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.92) {
      setSettled(false);
    } else {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setSettled(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${settled ? "scroll-reveal-settled" : "scroll-reveal-pending"} ${className}`}
    >
      {children}
    </div>
  );
}
