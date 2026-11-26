"use client";

import React, { useEffect, useRef } from "react";

interface LiquidGlassWrapperProps {
  children: React.ReactNode;
  className?: string;
  tint?: [number, number, number, number];
}

export function LiquidGlassWrapper({
  children,
  className = "",
  tint,
}: LiquidGlassWrapperProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Accessibility guard: respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    // 2. Mobile guard: skip WebGL refraction on small screens (< 768px) to protect battery
    if (window.innerWidth < 768) return;

    const el = containerRef.current;
    if (!el) return;

    let active = true;

    // 3. Dynamically import liquid-gl on client
    import("liquid-gl")
      .then((mod) => {
        if (!active || !el) return;
        const liquidGL = (mod.default || (window as any).liquidGL) as any;
        if (typeof liquidGL === "function") {
          try {
            liquidGL({
              target: el,
              refraction: 0.015,
              frost: 0.08,
              bevelDepth: 0.04,
              bevelWidth: 0.1,
              shadow: true,
              tint: tint || [0, 0.94, 1, 0.04],
            });
          } catch (e) {
            // Graceful fallback to CSS backdrop filter
          }
        }
      })
      .catch(() => {
        // Fallback silently if module resolution fails
      });

    return () => {
      active = false;
    };
  }, [tint]);

  return (
    <div
      ref={containerRef}
      className={`relative backdrop-blur-md bg-surface-panel/80 border border-border-subtle shadow-subtle ${className}`}
    >
      {children}
    </div>
  );
}
