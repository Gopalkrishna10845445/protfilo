import React from "react";
import Image from "next/image";

interface PhoneMockupProps {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  statusTime?: string;
  variant?: "featured" | "secondary" | "caseStudy";
  className?: string;
}

/**
 * Pure CSS/SVG smartphone device frame staging dark project previews inside
 * Selected Work cards and Case Study showcases.
 * - Features dark titanium bezel, side hardware keys, Dynamic Island & status bar,
 *   specular screen sheen, and upward lift (`translateY(-16px)`) on parent hover/focus.
 * - Uses CSS tokens and respects `prefers-reduced-motion`.
 */
export function PhoneMockup({
  src,
  alt,
  sizes = "(max-width: 809px) 280px, 320px",
  priority = false,
  statusTime = "9:41",
  variant = "secondary",
  className = "",
}: PhoneMockupProps) {
  const isCardClipped = variant === "featured" || variant === "secondary";

  return (
    <div
      className={`relative select-none ${
        isCardClipped
          ? "translate-y-4 group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:transition-none"
          : ""
      } ${className}`}
    >
      {/* Side hardware buttons (purely decorative) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2px] top-[76px] w-[2px] h-[20px] rounded-l-sm bg-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2px] top-[108px] w-[2px] h-[34px] rounded-l-sm bg-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[2px] top-[150px] w-[2px] h-[34px] rounded-l-sm bg-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[2px] top-[122px] w-[2px] h-[52px] rounded-r-sm bg-white/25"
      />

      {/* Titanium outer chassis */}
      <div
        className="relative w-full aspect-[390/790] rounded-[38px] tablet:rounded-[44px] p-[8px] tablet:p-[10px] bg-gradient-to-b from-[#2b2b30] via-[#17171a] to-[#0f0f12] shadow-[0_24px_60px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.22)] ring-1 ring-white/[0.14]"
      >
        {/* Inner OLED bezel */}
        <div className="relative w-full h-full rounded-[31px] tablet:rounded-[35px] bg-[#060608] p-[3px] overflow-hidden ring-1 ring-black">
          {/* Viewport display */}
          <div className="relative w-full h-full rounded-[28px] tablet:rounded-[32px] overflow-hidden bg-[var(--bg-canvas)]">
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              priority={priority}
              className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] motion-reduce:transform-none motion-reduce:transition-none"
            />

            {/* iOS-style status bar + Dynamic Island */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[38px] px-5 pt-2 flex items-center justify-between text-white/90"
            >
              <span className="font-sans text-[11px] font-semibold tracking-tight leading-none">
                {statusTime}
              </span>

              <span className="w-[78px] tablet:w-[86px] h-[20px] tablet:h-[22px] rounded-full bg-black border border-white/[0.08] shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)] flex items-center justify-end pr-2">
                <span className="w-[7px] h-[7px] rounded-full bg-[#13131a] ring-1 ring-white/10" />
              </span>

              <span className="flex items-center gap-1 opacity-85">
                <svg width="13" height="9" viewBox="0 0 13 9" fill="currentColor">
                  <rect x="0" y="6" width="2" height="3" rx="0.5" />
                  <rect x="3.5" y="4" width="2" height="5" rx="0.5" />
                  <rect x="7" y="2" width="2" height="7" rx="0.5" />
                  <rect x="10.5" y="0" width="2" height="9" rx="0.5" />
                </svg>
                <svg width="17" height="9" viewBox="0 0 17 9" fill="none">
                  <rect x="0.5" y="0.5" width="14" height="8" rx="2.2" stroke="currentColor" strokeOpacity="0.55" />
                  <rect x="2" y="2" width="10.5" height="5" rx="1" fill="currentColor" />
                  <path d="M15.8 3V6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.55" />
                </svg>
              </span>
            </div>

            {/* Subtle angled glass glare across screen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-tr from-transparent via-white/[0.025] to-white/[0.08] opacity-65 group-hover:opacity-90 transition-opacity duration-500 motion-reduce:transition-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
