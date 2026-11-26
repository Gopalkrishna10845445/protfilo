/* eslint-disable */
"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import { useReducedMotion } from "framer-motion";

export interface OrbitCardItem {
  id: string;
  name: string;
  badge: string;
  subtitle: string;
  description: string;
  preview: React.ReactNode;
  linkUrl?: string;
  linkLabel?: string;
}

interface OrbitCardStackProps {
  items: OrbitCardItem[];
  activeIndex: number;
  onActiveChange: (index: number) => void;
  className?: string;
}

export default function OrbitCardStack({
  items,
  activeIndex,
  onActiveChange,
  className = "",
}: OrbitCardStackProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const reduceMotion = useReducedMotion() ?? false;
  const isReducedMotion = mounted && Boolean(reduceMotion);
  const n = items.length;

  // Responsive mobile tuning (< 640px) and client mount tracking
  useEffect(() => {
    setMounted(true);
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Keyboard navigation within the stack component
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        onActiveChange((activeIndex - 1 + n) % n);
      } else if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        onActiveChange((activeIndex + 1) % n);
      }
    },
    [activeIndex, n, onActiveChange]
  );

  // Dynamic spread and lift tuning per viewport
  // Mobile (< 640px): tight spread so flanking cards stay within 390px viewport without overflow
  // Desktop (>= 640px): generous spread for editorial Apple-minimalist presentation
  const spread = isMobile ? 48 : 210;
  const lift = isMobile ? 14 : 32;
  const cardWidth = isMobile ? 320 : 430;
  const cardHeight = isMobile ? 430 : 440;

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Orbiting Project Cards"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={`relative w-full flex items-center justify-center select-none outline-none focus-visible:ring-1 focus-visible:ring-apple-blue/50 rounded-2xl ${className}`}
      style={{
        height: cardHeight + (isMobile ? 30 : 60),
        perspective: "1200px",
        overflow: "visible",
      }}
    >
      <div
        className="relative w-full flex items-center justify-center"
        style={{
          height: cardHeight,
          maxWidth: "100%",
        }}
      >
        {items.map((item, i) => {
          let offset = i - activeIndex;
          if (n > 1) {
            while (offset > n / 2) offset -= n;
            while (offset < -n / 2) offset += n;
          }
          const isActive = i === activeIndex;
          const absOffset = Math.abs(offset);

          // Calculate fan position
          const posX = offset * spread;
          const posY = isActive ? -lift : absOffset * (isMobile ? 10 : 20);
          const rotZ = offset * (isMobile ? 3.5 : 6);
          const scale = isActive ? 1.0 : isMobile ? 0.94 : 0.92;
          const zIndex = isActive ? 50 : 30 - absOffset * 5;

          // Surface contrast & lighting:
          // Active card on #1D1D1F with border-white/[0.16] and deep shadow
          // Flanking inactive cards on #121214 with muted opacity (0.65)
          const bgColor = isActive ? "#1D1D1F" : "#121214";
          const borderColor = isActive
            ? "rgba(255, 255, 255, 0.16)"
            : "rgba(255, 255, 255, 0.06)";
          const opacity = isActive ? 1.0 : 0.65;
          const boxShadow = isActive
            ? "0 28px 60px -15px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(255, 255, 255, 0.08)"
            : "0 12px 28px -10px rgba(0, 0, 0, 0.6)";

          return (
            <article
              key={item.id}
              role="button"
              tabIndex={isActive ? 0 : -1}
              aria-current={isActive ? "true" : undefined}
              aria-label={`${item.name} (${i + 1} of ${n})`}
              onClick={() => onActiveChange(i)}
              className="absolute rounded-2xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden cursor-pointer"
              style={{
                width: `${cardWidth}px`,
                maxWidth: "calc(100vw - 40px)",
                height: `${cardHeight}px`,
                backgroundColor: bgColor,
                border: `1px solid ${borderColor}`,
                opacity,
                boxShadow,
                zIndex,
                transform: `translateX(${posX}px) translateY(${posY}px) rotate(${rotZ}deg) scale(${scale})`,
                transformOrigin: "50% 100%",
                transition: isReducedMotion
                  ? "opacity 200ms ease"
                  : "transform 420ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease, background-color 300ms ease, border-color 300ms ease, box-shadow 300ms ease",
              }}
            >
              {/* Card Header & Badge */}
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium transition-colors ${
                      isActive
                        ? "bg-apple-blue/20 border border-apple-blue/30 text-apple-blue-dark"
                        : "bg-white/[0.04] border border-white/[0.06] text-white/50"
                    }`}
                  >
                    {item.badge}
                  </span>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-apple-muted">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isActive ? "bg-emerald-400 animate-pulse" : "bg-white/30"
                      }`}
                    />
                    <span>0{i + 1} / 0{n}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                    {item.name}
                  </h3>

                  {item.linkUrl && (
                    <div className="pt-0.5">
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-apple-blue-dark hover:text-white transition-colors underline decoration-apple-blue-dark/50 hover:decoration-white underline-offset-4 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-apple-blue rounded cursor-pointer group/link"
                        aria-label={`${item.name} - ${item.linkLabel}`}
                      >
                        <span className="group-hover/link:translate-x-0.5 transition-transform inline-block">
                          {item.linkLabel}
                        </span>
                      </a>
                    </div>
                  )}

                  <p className="text-xs sm:text-sm text-apple-secondary font-medium pt-0.5">
                    {item.subtitle}
                  </p>
                </div>

                <p className="text-xs text-apple-secondary leading-relaxed line-clamp-2 sm:line-clamp-3">
                  {item.description}
                </p>
              </div>

              {/* Card Interactive Preview Body */}
              <div className="my-2 w-full">{item.preview}</div>

              {/* Subtle status bottom hint */}
              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-apple-muted">
                <span>{isActive ? "Active Inspection" : "Click to view"}</span>
                <span className="text-white/40">Verified Architecture</span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
