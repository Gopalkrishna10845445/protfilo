import React from "react";
import { PROFILE } from "@/data/portfolio";
import { GkMonogram } from "@/components/identity/GkMonogram";
import { Magnetic } from "@/components/motion/Magnetic";

const LINE_ONE = "Hi there,";
const LINE_TWO = "I'm Gopal Krishna";

/**
 * Editorial Hero reconstructing reference geometry as a zero-JS Server Component:
 * - Centered 1000px container (min-h-screen / 900px on desktop)
 * - Display scale: 120px/120px (>=1200px, 2-line composition), 100px/100px (810-1199px), 56px/64px (<=809px)
 * - CSS keyframe per-character reveal respecting prefers-reduced-motion in globals.css
 * - Mobile crimson circular GK badge above headline (<=809px)
 * - Frosted 200x56px "Get in touch" pill CTA
 */
export function HeroSection() {
  const renderAnimatedLine = (text: string, baseDelaySec: number) => {
    const words = text.split(" ");
    let charIndex = 0;

    return words.map((word, wIdx) => (
      <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
        {word.split("").map((char, cIdx) => {
          const delay = baseDelaySec + charIndex * 0.022;
          charIndex += 1;

          return (
            <span
              key={`${wIdx}-${cIdx}`}
              className="inline-block animate-hero-char"
              style={{ animationDelay: `${delay.toFixed(3)}s` }}
            >
              {char}
            </span>
          );
        })}
        {wIdx < words.length - 1 && <span className="inline-block">&nbsp;</span>}
      </span>
    ));
  };

  return (
    <section
      id="hero"
      className="relative z-10 mx-auto w-full max-w-[1000px] min-h-[844px] tablet:min-h-[900px] px-4 tablet:px-6 desktop:px-0 pt-24 tablet:pt-10 pb-12 flex flex-col items-center justify-center text-center"
    >
      {/* Mobile Identity Badge matching reference <=809px crimson hero centerpiece */}
      <div className="mb-8 tablet:hidden">
        <GkMonogram variant="badge" />
      </div>

      {/* Main Header Stack */}
      <div className="w-full max-w-[1000px] flex flex-col items-center gap-6">
        <h1
          aria-label="Hi there, I'm Gopal Krishna"
          className="font-display font-medium text-ink-primary tracking-[-0.02em] text-[56px] leading-[64px] tablet:text-[100px] tablet:leading-[100px] desktop:text-[120px] desktop:leading-[120px]"
        >
          <span className="block" aria-hidden="true">
            {renderAnimatedLine(LINE_ONE, 0.02)}
          </span>
          <span className="block" aria-hidden="true">
            {renderAnimatedLine(LINE_TWO, 0.2)}
          </span>
        </h1>

        <p
          className="max-w-[760px] text-[16px] leading-[28px] tablet:text-[18px] tablet:leading-[30px] text-ink-secondary font-normal animate-hero-fade"
          style={{ animationDelay: "0.42s" }}
        >
          {PROFILE.heroSubtitle}
        </p>
      </div>

      {/* Frosted Liquid Glass Primary CTA (200x56px) */}
      <div
        className="mt-12 animate-hero-fade"
        style={{ animationDelay: "0.56s" }}
      >
        <Magnetic maxOffset={8}>
          <a
            href="#contact"
            className="liquid-glass-pill inline-flex items-center justify-center w-[200px] h-[56px] px-6 rounded-pill text-[16px] leading-[28px] text-ink-primary"
          >
            Get in touch
          </a>
        </Magnetic>
      </div>
    </section>
  );
}
