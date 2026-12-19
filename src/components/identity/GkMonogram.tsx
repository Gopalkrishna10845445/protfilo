import React from "react";

interface GkMonogramProps {
  variant?: "badge" | "card" | "nav";
  className?: string;
}

/**
 * Bespoke GK pixel/halftone monogram built strictly with crisp SVG geometry.
 * Zero WebGL or continuous requestAnimationFrame loops.
 */
export function GkMonogram({ variant = "card", className = "" }: GkMonogramProps) {
  if (variant === "nav") {
    return (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <rect width="24" height="24" rx="6" fill="#FFFFFF" fillOpacity="0.96" />
        {/* Crisp pixel G + K */}
        <path
          d="M5 7h5v2H7v6h3v-2H8.5v-1.5H12V17H5V7ZM14 7h2v4l3-4h2.5l-3.2 4.3L21.5 17H19l-3-4.3V17h-2V7Z"
          fill="#000000"
        />
      </svg>
    );
  }

  // Pixel bitmap matrix for "G K" (13 cols x 7 rows)
  const grid = [
    [0, 1, 1, 1, 1, 0, 0, 1, 0, 0, 0, 1, 0],
    [1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0],
    [1, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0],
    [1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0],
    [1, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0],
    [0, 1, 1, 1, 1, 0, 0, 1, 0, 0, 0, 1, 0],
  ];

  if (variant === "badge") {
    return (
      <div
        className={`relative flex items-center justify-center w-[108px] h-[108px] rounded-full bg-crimson shadow-[0_0_60px_rgba(221,14,69,0.5)] border border-white/15 ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 130 70" className="w-[74px] h-[40px]" aria-hidden="true">
          {grid.map((row, r) =>
            row.map((cell, c) =>
              cell ? (
                <rect
                  key={`${r}-${c}`}
                  x={c * 10 + 1}
                  y={r * 10 + 1}
                  width="8"
                  height="8"
                  rx="1.5"
                  fill="rgba(255,255,255,0.96)"
                />
              ) : (
                <circle
                  key={`${r}-${c}`}
                  cx={c * 10 + 5}
                  cy={r * 10 + 5}
                  r="1"
                  fill="rgba(255,255,255,0.22)"
                />
              )
            )
          )}
        </svg>
      </div>
    );
  }

  // "card" variant for About Identity Card (284x292 ratio)
  return (
    <div
      className={`relative w-full h-full min-h-[260px] flex flex-col items-center justify-center overflow-hidden bg-card ${className}`}
    >
      {/* Subtle crimson radial backlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(221, 14, 69, 0.28) 0%, rgba(221, 14, 69, 0.05) 55%, transparent 80%)",
        }}
        aria-hidden="true"
      />

      {/* Halftone ambient dot field */}
      <svg
        viewBox="0 0 284 292"
        className="relative z-10 w-full h-full max-w-[284px] max-h-[292px]"
        role="img"
        aria-label="GK pixel halftone monogram representing Gopal Krishna"
      >
        {/* Subtle background dot matrix */}
        {Array.from({ length: 14 }).map((_, r) =>
          Array.from({ length: 14 }).map((__, c) => {
            const cx = 18 + c * 19;
            const cy = 22 + r * 19;
            const dist = Math.hypot(cx - 142, cy - 146);
            const opacity = Math.max(0.03, 0.16 - dist / 950);
            return (
              <circle
                key={`bg-${r}-${c}`}
                cx={cx}
                cy={cy}
                r="1.4"
                fill="#FFFFFF"
                fillOpacity={opacity.toFixed(2)}
              />
            );
          })
        )}

        {/* Crimson halo ring */}
        <circle
          cx="142"
          cy="142"
          r="92"
          fill="#DD0E45"
          fillOpacity="0.14"
          stroke="#DD0E45"
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        {/* Crisp Pixel GK Monogram centered */}
        <g transform="translate(51, 93)">
          {grid.map((row, r) =>
            row.map((cell, c) =>
              cell ? (
                <rect
                  key={`fg-${r}-${c}`}
                  x={c * 14 + 1}
                  y={r * 14 + 1}
                  width="11"
                  height="11"
                  rx="2.5"
                  fill="rgba(255,255,255,0.96)"
                />
              ) : null
            )
          )}
        </g>

        {/* Bottom subtle metadata tag */}
        <text
          x="142"
          y="264"
          textAnchor="middle"
          fill="rgba(255,255,255,0.42)"
          fontSize="11"
          fontFamily="var(--font-mono), monospace"
          letterSpacing="2"
        >
          GOPAL KRISHNA · 2027
        </text>
      </svg>
    </div>
  );
}
