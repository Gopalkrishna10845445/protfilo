import React from "react";
import { TopOrbHover } from "./TopOrbHover";

interface AtmosphereBackdropProps {
  showTopOrb?: boolean;
}

/**
 * Pure-CSS atmospheric backdrop replicating the reference's:
 * - Top & bottom #DD0E45 crimson radial anchor orbs (480x480px)
 * - 1000px centered vertical hairline gradient stack
 * - Lightweight static SVG film-grain overlay (zero continuous rAF loops)
 */
export function AtmosphereBackdrop({ showTopOrb = true }: AtmosphereBackdropProps) {
  const lineSpecs = [
    { left: "0%", height: 120 },
    { left: "14.28%", height: 280 },
    { left: "28.57%", height: 440 },
    { left: "42.85%", height: 600 },
    { left: "57.14%", height: 600 },
    { left: "71.42%", height: 440 },
    { left: "85.71%", height: 280 },
    { left: "100%", height: 120 },
  ];

  return (
    <>
      {/* Top Crimson Atmospheric Glow + Symmetric Vertical Line Stack */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[960px] overflow-hidden z-0"
        aria-hidden="true"
      >
        {/* Soft crimson ambient wash extending across mobile & desktop hero */}
        <div
          className="absolute left-1/2 -top-[220px] -translate-x-1/2 w-[960px] h-[880px] rounded-full opacity-45 tablet:opacity-40 blur-[130px]"
          style={{
            background:
              "radial-gradient(circle at 50% 38%, rgba(221, 14, 69, 0.72) 0%, rgba(221, 14, 69, 0.20) 52%, transparent 80%)",
          }}
        />

        {/* Centered 1000px Top Vertical Line Stack (symmetric 120-600px cathedral curve) */}
        <div className="relative mx-auto max-w-[1000px] h-[600px] opacity-[0.045]">
          {lineSpecs.map(({ left, height }) => (
            <div
              key={`top-${left}`}
              className="absolute top-0 w-[2px]"
              style={{
                left,
                height: `${height}px`,
                background:
                  "linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%)",
              }}
            />
          ))}
        </div>
      </div>

      {showTopOrb && <TopOrbHover />}

      {/* Bottom Crimson Atmospheric Glow + Symmetric Bottom Line Stack + Peeking Orb */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[660px] overflow-hidden z-0"
        aria-hidden="true"
      >
        <div
          className="absolute left-1/2 -bottom-[240px] -translate-x-1/2 w-[900px] h-[640px] rounded-full opacity-40 blur-[130px]"
          style={{
            background:
              "radial-gradient(circle at 50% 62%, rgba(221, 14, 69, 0.70) 0%, rgba(221, 14, 69, 0.16) 52%, transparent 80%)",
          }}
        />
        <div
          className="hidden tablet:block absolute left-1/2 -bottom-[400px] -translate-x-1/2 w-[480px] h-[480px] rounded-[1000px]"
          style={{ backgroundColor: "var(--accent-crimson)" }}
        />

        {/* Centered 1000px Bottom Vertical Line Stack */}
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1000px] h-[600px] opacity-[0.045]">
          {lineSpecs.map(({ left, height }) => (
            <div
              key={`bottom-${left}`}
              className="absolute bottom-0 w-[2px]"
              style={{
                left,
                height: `${height}px`,
                background:
                  "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 1) 100%)",
              }}
            />
          ))}
        </div>
      </div>

      {/* Static Film Grain Layer */}
      <div
        className="pointer-events-none fixed inset-0 z-[1] film-grain-overlay opacity-80"
        aria-hidden="true"
      />
    </>
  );
}
