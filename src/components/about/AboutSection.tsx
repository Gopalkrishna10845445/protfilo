"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Compass, Eye, FlaskConical, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { PortraitPixelReveal } from "./PortraitPixelReveal";

const AI_PILLAR_ICONS = [Sparkles, Compass, Eye, FlaskConical] as const;

/**
 * About section reconstructing the 6-card asymmetric bento layout:
 * - Row 1: Some context (692fr) + GK Identity Card (284fr)
 * - Row 2: Education (284fr) + Certifications & Milestones with Resume↗ (692fr)
 * - Row 3: Reading novels & manhwa (488fr) + Exploring new AI technologies (488fr)
 */
export function AboutSection() {

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 mx-auto w-full max-w-[1000px] px-4 tablet:px-6 desktop:px-0"
    >
      <h2
        id="about-heading"
        className="font-display font-normal text-ink-primary text-[40px] leading-[48px] tablet:text-[56px] tablet:leading-[60px] desktop:text-[64px] desktop:leading-[64px] tracking-[-0.4px] mb-12"
      >
        A bit about me
      </h2>

      <div className="flex flex-col gap-4 tablet:gap-6">
        {/* Row 1: Portrait FIRST (400px tall) below 810px; desktop restores Context (692fr) + Portrait (284fr) */}
        <div className="grid grid-cols-1 tablet:grid-cols-[692fr_284fr] gap-4 tablet:gap-6">
          <div className="rounded-bento-sm tablet:rounded-bento bg-card border border-white/[0.06] p-6 tablet:p-10 min-h-[260px] tablet:min-h-[292px] flex flex-col justify-between gap-4">
            <h3 className="font-display font-normal text-[32px] leading-[40px] tablet:text-[40px] tablet:leading-[48px] tracking-[-0.2px] text-ink-primary">
              Some context
            </h3>
            <div className="space-y-3 text-[16px] leading-[28px] text-ink-secondary">
              {PROFILE.aboutContext.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          <PortraitPixelReveal
            src="/images/gopal-about.webp"
            alt="Gopal Krishna sitting outdoors"
            sizes="(max-width: 809px) 400px, 284px"
            className="order-first tablet:order-none w-full max-w-[400px] mx-auto tablet:max-w-none h-[400px] tablet:h-auto"
          />
        </div>

        {/* Row 2: Education (284fr) + Certifications & Milestones (692fr) */}
        <div className="grid grid-cols-1 tablet:grid-cols-[284fr_692fr] gap-4 tablet:gap-6">
          {/* Card 3: Education */}
          <div className="rounded-bento-sm tablet:rounded-bento bg-card border border-white/[0.06] p-6 tablet:p-10 min-h-[240px] tablet:min-h-[293px] flex flex-col justify-between gap-5">
            <h3 className="font-display font-normal text-[32px] leading-[40px] tablet:text-[40px] tablet:leading-[48px] tracking-[-0.2px] text-ink-primary">
              Education
            </h3>

            <div className="space-y-4">
              {PROFILE.education.map((edu) => (
                <div key={edu.degree} className="space-y-1">
                  <p className="text-[13px] leading-[20px] text-ink-muted">{edu.period}</p>
                  <div className="flex items-center gap-2 py-0.5" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-white/[0.96] shrink-0" />
                    <span className="h-[1px] w-full bg-white/[0.14]" />
                  </div>
                  <p className="text-[15px] leading-[24px] text-ink-primary font-normal">
                    {edu.degree}
                  </p>
                  <p className="text-[13px] leading-[20px] text-ink-muted">{edu.institution}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Card 4: Verified Certifications & Coursework (mirrors Work experience 3-node timeline) */}
          <div className="rounded-bento-sm tablet:rounded-bento bg-card border border-white/[0.06] p-6 tablet:p-10 min-h-[260px] tablet:min-h-[293px] flex flex-col justify-between gap-6">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display font-normal text-[32px] leading-[40px] tablet:text-[40px] tablet:leading-[48px] tracking-[-0.2px] text-ink-primary">
                Certifications
              </h3>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[16px] leading-[28px] text-ink-primary hover:text-crimson transition-colors shrink-0 mt-1"
              >
                <span>Resume</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 pt-2">
              {PROFILE.milestones.map((item) => (
                <div key={item.title} className="space-y-2">
                  <p className="text-[14px] leading-[24px] text-ink-muted">{item.period}</p>
                  <div className="flex items-center" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-white/[0.96] shrink-0" />
                    <span className="h-[1px] w-full bg-white/[0.14]" />
                  </div>
                  <div className="pt-1">
                    <p className="text-[16px] leading-[26px] text-ink-primary">{item.title}</p>
                    <p className="text-[14px] leading-[24px] text-ink-muted">{item.org}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 3: Reading Novels & Manhwa (488fr) + Exploring AI Technologies (488fr) */}
        <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4 tablet:gap-6">
          {/* Card 5: Reading novels and manhwa */}
          <article
            aria-label={PROFILE.reading.heading}
            className="reading-card bento-card group relative overflow-hidden rounded-bento-sm tablet:rounded-bento bg-card border border-white/[0.06] hover:border-white/[0.14] p-6 tablet:p-10 min-h-[390px] tablet:min-h-[488px] flex flex-col justify-between gap-6 transition-colors duration-300"
          >
            <div className="relative z-10 space-y-2">
              <p className="font-mono text-[13px] leading-[24px] tracking-wide text-ink-muted uppercase">
                {PROFILE.reading.eyebrow}
              </p>
              <h3 className="font-display font-normal text-[30px] leading-[38px] tablet:text-[36px] tablet:leading-[44px] tracking-[-0.2px] text-ink-primary">
                {PROFILE.reading.heading}
              </h3>
              {PROFILE.reading.lines.map((line, index) => (
                <p
                  key={index}
                  className="text-[16px] leading-[26px] text-ink-secondary pt-1"
                >
                  {line}
                </p>
              ))}
            </div>

            {/* Stacked vertical manhwa panels with soft crimson glow & halftone backing */}
            <div className="relative z-10 mt-auto pt-4 pb-2 flex items-end justify-center overflow-visible">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 bottom-0 h-[180px] rounded-full opacity-70"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 72%, rgba(221, 14, 69, 0.24) 0%, rgba(67, 15, 27, 0.10) 48%, transparent 78%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-2 -bottom-2 h-[170px] opacity-60"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(221, 14, 69, 0.34) 1px, transparent 1px)",
                  backgroundSize: "10px 10px",
                  maskImage:
                    "radial-gradient(210px circle at 50% 70%, black 15%, transparent 75%)",
                  WebkitMaskImage:
                    "radial-gradient(210px circle at 50% 70%, black 15%, transparent 75%)",
                }}
              />

              <div className="relative flex items-end justify-center px-2">
                {PROFILE.reading.panels.map((panel, idx) => (
                  <div
                    key={panel.src}
                    className={`reading-panel reading-panel-${idx} relative shrink-0 w-[68px] min-[390px]:w-[82px] tablet:w-[104px] aspect-[3/4] rounded-[12px] tablet:rounded-[14px] overflow-hidden border border-white/[0.14] bg-canvas shadow-[0_14px_32px_rgba(0,0,0,0.72)] -ml-3 first:ml-0`}
                    style={{ zIndex: idx + 1 }}
                  >
                    <Image
                      src={panel.src}
                      alt={panel.alt}
                      width={panel.width}
                      height={panel.height}
                      sizes="(max-width: 809px) 82px, 104px"
                      loading="lazy"
                      className="w-full h-full object-cover"
                      draggable={false}
                    />
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Card 6: Exploring the new AI technologies */}
          <article
            aria-label={PROFILE.aiExploration.heading}
            className="bento-card group relative overflow-hidden rounded-bento-sm tablet:rounded-bento bg-card border border-white/[0.06] hover:border-white/[0.14] p-6 tablet:p-10 min-h-[390px] tablet:min-h-[488px] flex flex-col justify-between gap-6 transition-colors duration-300"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out motion-reduce:transition-none"
              style={{
                background:
                  "radial-gradient(420px circle at 85% 90%, rgba(221, 14, 69, 0.14) 0%, transparent 72%)",
              }}
            />

            <div className="relative z-10 space-y-2">
              <p className="font-mono text-[13px] leading-[24px] tracking-wide text-ink-muted uppercase">
                {PROFILE.aiExploration.eyebrow}
              </p>
              <h3 className="font-display font-normal text-[30px] leading-[38px] tablet:text-[36px] tablet:leading-[44px] tracking-[-0.2px] text-ink-primary">
                {PROFILE.aiExploration.heading}
              </h3>
              {PROFILE.aiExploration.lines.map((line, index) => (
                <p
                  key={index}
                  className="text-[16px] leading-[26px] text-ink-secondary pt-1"
                >
                  {line}
                </p>
              ))}
            </div>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 mt-auto">
              {PROFILE.aiExploration.pillars.map((pillar, idx) => {
                const Icon = AI_PILLAR_ICONS[idx % AI_PILLAR_ICONS.length]!;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-black/45 border border-white/[0.06] hover:border-white/[0.12] p-3.5 transition-colors duration-300 space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-ink-primary">
                      <Icon
                        size={16}
                        className="text-crimson shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-[14px] leading-[20px] font-medium">
                        {pillar.title}
                      </span>
                    </div>
                    <p className="text-[13px] leading-[20px] text-ink-secondary">
                      {pillar.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
