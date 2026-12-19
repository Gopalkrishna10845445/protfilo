"use client";

import { useEffect, useState } from "react";

/**
 * Tracks the currently active section ID using `getBoundingClientRect()`
 * inside a `requestAnimationFrame`-throttled passive scroll/resize listener.
 * Immune to parent CSS transforms (e.g. ScrollReveal translateY) and
 * locks to the final section when scrolled to the bottom of the page.
 */
export function useActiveSection(
  sectionIds: readonly string[],
  defaultId = "hero"
): string {
  const [activeId, setActiveId] = useState<string>(defaultId);

  useEffect(() => {
    let rafId: number | null = null;

    const computeActive = () => {
      rafId = null;
      const y = window.scrollY || document.documentElement.scrollTop || 0;

      if (y < 120) {
        setActiveId(defaultId);
        return;
      }

      const scrollBottom = y + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const lastId = sectionIds[sectionIds.length - 1];
      if (lastId && scrollBottom >= docHeight - 4) {
        setActiveId(lastId);
        return;
      }

      const probeY = window.innerHeight * 0.38;
      let current = defaultId;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = id;
        }
      }

      setActiveId(current);
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [sectionIds, defaultId]);

  return activeId;
}
