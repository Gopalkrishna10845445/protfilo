"use client";

import React, { useEffect, useRef, useState } from "react";

interface MagneticProps {
  children: React.ReactNode;
  maxOffset?: number;
  className?: string;
}

/**
 * Gently pulls its child toward the cursor (capped at maxOffset px, default 8px)
 * on desktop fine-pointer devices when reduced motion is not active.
 */
export function Magnetic({
  children,
  maxOffset = 8,
  className = "inline-block",
}: MagneticProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      setInteractive(pointerQuery.matches && !motionQuery.matches);
    };

    sync();
    pointerQuery.addEventListener("change", sync);
    motionQuery.addEventListener("change", sync);

    return () => {
      pointerQuery.removeEventListener("change", sync);
      motionQuery.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !interactive) {
      if (el) {
        el.style.transform = "";
      }
      return;
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

      const clampedX = Math.max(-1, Math.min(1, relX)) * maxOffset;
      const clampedY = Math.max(-1, Math.min(1, relY)) * maxOffset;

      el.style.transition = "transform 140ms cubic-bezier(0.16, 1, 0.3, 1)";
      el.style.transform = `translate3d(${clampedX.toFixed(2)}px, ${clampedY.toFixed(2)}px, 0)`;
    };

    const handleReset = () => {
      el.style.transition = "transform 320ms cubic-bezier(0.16, 1, 0.3, 1)";
      el.style.transform = "translate3d(0px, 0px, 0)";
    };

    el.addEventListener("pointermove", handlePointerMove, { passive: true });
    el.addEventListener("pointerleave", handleReset);
    el.addEventListener("blur", handleReset, true);

    return () => {
      el.removeEventListener("pointermove", handlePointerMove);
      el.removeEventListener("pointerleave", handleReset);
      el.removeEventListener("blur", handleReset, true);
      el.style.transform = "";
      el.style.transition = "";
    };
  }, [interactive, maxOffset]);

  return (
    <div ref={wrapRef} className={className}>
      {children}
    </div>
  );
}
