"use client";

import React, { useState } from "react";
import { GkMonogram } from "@/components/identity/GkMonogram";

const HALFTONE_GRID_COLS = 9;
const HALFTONE_GRID_ROWS = 9;

/**
 * Interactive desktop-only (>=810px) crimson peeking orb:
 * - At rest: 480x480 #DD0E45 circle at top: -400px (bottom edge at y=80px).
 * - On hover: contracts 1/3 to 160px and drops +284px so its top sits at y=44px,
 *   fading in a radial halftone dot field and GK monogram.
 * - Uses a non-moving top hit zone so the orb translating downward cannot flicker.
 */
export function TopOrbHover() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="hidden tablet:block pointer-events-none absolute inset-x-0 top-0 h-[300px] overflow-hidden z-[15]"
      aria-hidden="true"
    >
      {/* Static non-moving hover zone (expands downward to wrap the dropped 160px orb without edge flicker) */}
      <div
        data-top-orb-trigger="true"
        data-hovered={hovered ? "true" : "false"}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`pointer-events-auto absolute left-1/2 -translate-x-1/2 top-0 w-[340px] ${
          hovered ? "h-[214px]" : "h-[90px]"
        }`}
      />

      {/* Contracting 480px -> 160px #DD0E45 orb (translateY 284px + scale 1/3 => top y=44px) */}
      <div
        data-top-orb-circle="true"
        className="pointer-events-none absolute left-1/2 -top-[400px] w-[480px] h-[480px] rounded-[1000px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none will-change-transform"
        style={{
          backgroundColor: "var(--accent-crimson)",
          transformOrigin: "center center",
          transform: hovered
            ? "translate3d(-50%, 284px, 0) scale(0.333333)"
            : "translate3d(-50%, 0px, 0) scale(1)",
        }}
      />

      {/* Dropped 160px interior overlay: halftone dot field + existing GkMonogram */}
      <div
        data-top-orb-content="true"
        className={`pointer-events-none absolute left-1/2 -translate-x-1/2 top-[44px] w-[160px] h-[160px] rounded-full overflow-hidden flex items-center justify-center transition-opacity duration-300 ease-out motion-reduce:transition-none motion-reduce:delay-0 ${
          hovered ? "opacity-100 delay-100" : "opacity-0 delay-0"
        }`}
      >
        {/* Subtle radial halftone dot field inside the 160px crimson sphere */}
        <svg
          viewBox="0 0 160 160"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {Array.from({ length: HALFTONE_GRID_ROWS }).map((_, r) =>
            Array.from({ length: HALFTONE_GRID_COLS }).map((__, c) => {
              const cx = 16 + c * 16;
              const cy = 16 + r * 16;
              const dist = Math.hypot(cx - 80, cy - 80) / 80;
              if (dist > 0.94) return null;
              const radius = 0.8 + Math.max(0, dist - 0.15) * 1.9;
              const opacity = Math.min(0.38, 0.08 + dist * 0.3);
              return (
                <circle
                  key={`${r}-${c}`}
                  cx={cx}
                  cy={cy}
                  r={radius.toFixed(2)}
                  fill="#0A0A0A"
                  fillOpacity={opacity.toFixed(2)}
                />
              );
            })
          )}
        </svg>

        <GkMonogram
          variant="badge"
          className="relative z-10 !w-[100px] !h-[100px] !bg-transparent !border-0 !shadow-none"
        />
      </div>
    </div>
  );
}
