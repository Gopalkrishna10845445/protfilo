import React from "react";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { PhoneMockup } from "./PhoneMockup";
import { ProjectArchitectureDiagram } from "./ArchitectureDiagrams";

/**
 * Selected Work section matching reference geometry:
 * - 1000px container, H2 64/56/40 stepped display typography
 * - 1 Featured Full-Width Card (~1000x440px desktop) with right-staged PhoneMockup
 * - 1 Staggered 2-Column Row (488px columns, 24px gap) with bottom-clipped PhoneMockup
 * - Matte var(--bg-card) cards, 40px radius, 40px padding, burgundy/halftone hover
 * - Supports Figma LAY-01/WorkCardActionPill open & locked CTA states
 */
export function WorkSection() {
  const [featured, ...secondaryProjects] = PROJECTS;

  const renderHoverLayers = (maskPosition: string, maskRadius: string) => (
    <>
      {/* Full-Card Burgundy Hover/Focus Flood matching reference 64deg gradient */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500 ease-out motion-reduce:transition-none"
        style={{
          background:
            "linear-gradient(64deg, var(--accent-crimson-burgundy-start) 0%, var(--accent-crimson-burgundy-end) 100%)",
        }}
        aria-hidden="true"
      />
      {/* Masked Halftone Crimson Dot Matrix */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500 ease-out motion-reduce:transition-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(221, 14, 69, 0.36) 1px, transparent 1px)",
          backgroundSize: "10px 10px",
          maskImage: `radial-gradient(${maskRadius} circle at ${maskPosition}, black 5%, transparent 74%)`,
          WebkitMaskImage: `radial-gradient(${maskRadius} circle at ${maskPosition}, black 5%, transparent 74%)`,
        }}
        aria-hidden="true"
      />
    </>
  );

  const renderOpenMorphPill = () => (
    <span className="liquid-glass-pill h-12 min-w-[48px] rounded-pill inline-flex items-center justify-center overflow-hidden px-[15px] gap-0 group-hover:px-5 group-hover:gap-2.5 group-focus-within:px-5 group-focus-within:gap-2.5 transition-all duration-300 ease-out text-ink-primary motion-reduce:transition-none">
      <span className="max-w-0 opacity-0 overflow-hidden whitespace-nowrap text-[14px] leading-[28px] font-medium transition-all duration-300 ease-out group-hover:max-w-[96px] group-hover:opacity-100 group-focus-within:max-w-[96px] group-focus-within:opacity-100 motion-reduce:transition-none">
        Read more
      </span>
      <ArrowRight
        size={18}
        className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transform-none"
        aria-hidden="true"
      />
    </span>
  );

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative z-10 mx-auto w-full max-w-[1000px] px-4 tablet:px-6 desktop:px-0"
    >
      <h2
        id="work-heading"
        className="font-display font-normal text-ink-primary text-[40px] leading-[48px] tablet:text-[56px] tablet:leading-[60px] desktop:text-[64px] desktop:leading-[64px] tracking-[-0.4px] mb-12"
      >
        A few things I&apos;ve built
      </h2>

      <div className="flex flex-col gap-4 tablet:gap-6">
        {/* Featured Full-Width Card (1000 x 440px on desktop, bottom-clipped PhoneMockup) */}
        {featured && (
          <Link
            href={`/projects/${featured.slug}`}
            className="bento-card group relative overflow-hidden rounded-bento bg-card border border-white/[0.06] hover:border-white/[0.14] px-7 pt-7 pb-0 tablet:px-10 tablet:pt-10 tablet:pb-0 min-h-[580px] tablet:min-h-[440px] tablet:h-[440px] flex flex-col tablet:flex-row justify-between gap-8 transition-colors duration-300"
          >
            {renderHoverLayers("82% 72%", "600px")}

            {/* Left Editorial Copy */}
            <div className="relative z-10 flex flex-col justify-between tablet:max-w-[440px] tablet:pb-10">
              <div className="space-y-2">
                <p className="font-mono text-[14px] tablet:text-[15px] leading-[28px] text-ink-muted tracking-wide uppercase">
                  {featured.cardEyebrow}
                </p>
                <h3 className="font-display font-normal text-[32px] leading-[40px] tablet:text-[40px] tablet:leading-[48px] tracking-[-0.2px] text-ink-primary">
                  {featured.name}
                </h3>
                <p className="text-[16px] leading-[28px] tablet:text-[18px] tablet:leading-[30px] text-ink-secondary pt-1">
                  {featured.cardSummary}
                </p>
              </div>

              <div className="mt-6 tablet:mt-8 flex items-center">{renderOpenMorphPill()}</div>
            </div>

            {/* Right Phone Mockup (bottom-clipped, lifts upward 16px on hover) */}
            {featured.phoneImage && (
              <div className="relative z-10 w-[240px] sm:w-[272px] tablet:w-[300px] mx-auto tablet:mx-0 tablet:mr-4 self-end shrink-0 -mb-24 tablet:-mb-44">
                <PhoneMockup
                  src={featured.phoneImage}
                  alt={`${featured.name} mobile repository intelligence interface preview`}
                  sizes="(max-width: 809px) 272px, 300px"
                  variant="featured"
                  priority
                />
              </div>
            )}
          </Link>
        )}

        {/* Staggered 2-Column Row (488px columns, 24px gap) */}
        <div className="grid grid-cols-1 tablet:grid-cols-2 items-start gap-4 tablet:gap-6">
          {secondaryProjects.map((project, idx) => {
            const isLockedCard = !project.isDeployed;
            const staggerClass = idx === 1 ? "tablet:mt-10" : "";

            return (
              <article
                key={project.slug}
                className={`bento-card group relative overflow-hidden rounded-bento bg-card border border-white/[0.06] hover:border-white/[0.14] px-7 pt-7 pb-0 tablet:px-10 tablet:pt-10 tablet:pb-0 min-h-[580px] tablet:min-h-[604px] flex flex-col justify-between gap-6 transition-colors duration-300 ${staggerClass}`}
              >
                {/* Stretched primary card link to case study (avoids nested anchor elements) */}
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`Read ${project.name} ${isLockedCard ? "architecture specification" : "case study"}`}
                  className="absolute inset-0 z-10 rounded-bento focus-visible:outline-offset-[-2px]"
                />

                {renderHoverLayers("50% 82%", "480px")}

                {/* Header */}
                <div className="relative z-20 pointer-events-none space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[14px] leading-[28px] text-ink-muted uppercase">
                      {project.cardEyebrow}
                    </p>
                    {isLockedCard && (
                      <span className="px-2.5 py-0.5 rounded-pill bg-crimson/15 border border-crimson/35 text-[11px] font-mono text-white/90">
                        Spec Only
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-normal text-[32px] leading-[40px] tablet:text-[40px] tablet:leading-[48px] tracking-[-0.2px] text-ink-primary">
                    {project.name}
                  </h3>
                  <p className="text-[16px] leading-[28px] tablet:text-[18px] tablet:leading-[30px] text-ink-secondary pt-1">
                    {project.cardSummary}
                  </p>
                </div>

                {/* Action Pill Row: open case study vs. Figma LAY-01 locked "Get in touch" pill */}
                <div className="relative z-20 flex items-center justify-between gap-4">
                  {isLockedCard ? (
                    <Link
                      href="/#contact"
                      aria-label={`Get in touch regarding ${project.name} architecture specification`}
                      className="liquid-glass-pill relative z-20 h-12 min-w-[48px] rounded-pill inline-flex items-center justify-center overflow-hidden px-[15px] gap-0 group-hover:px-5 group-hover:gap-2.5 group-focus-within:px-5 group-focus-within:gap-2.5 transition-all duration-300 ease-out text-ink-primary motion-reduce:transition-none"
                    >
                      <Lock
                        size={16}
                        className="shrink-0 opacity-90 group-hover:opacity-0 group-hover:w-0 group-focus-within:opacity-0 group-focus-within:w-0 transition-all duration-200 overflow-hidden motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                      <span className="max-w-0 opacity-0 overflow-hidden whitespace-nowrap text-[14px] leading-[28px] font-medium transition-all duration-300 ease-out group-hover:max-w-[118px] group-hover:opacity-100 group-focus-within:max-w-[118px] group-focus-within:opacity-100 motion-reduce:transition-none">
                        Get in touch
                      </span>
                      <ArrowRight
                        size={18}
                        className="w-0 opacity-0 shrink-0 group-hover:w-[18px] group-hover:opacity-100 group-focus-within:w-[18px] group-focus-within:opacity-100 transition-all duration-300 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                    </Link>
                  ) : (
                    <div className="pointer-events-none">{renderOpenMorphPill()}</div>
                  )}

                  {isLockedCard && (
                    <span className="pointer-events-none font-mono text-[12px] text-ink-muted group-hover:text-ink-secondary transition-colors">
                      View blueprint &rarr;
                    </span>
                  )}
                </div>

                {/* Bottom-clipped PhoneMockup preview */}
                <div className="relative z-10 pointer-events-none w-[238px] sm:w-[258px] tablet:w-[272px] mx-auto mt-auto -mb-32 tablet:-mb-36">
                  {project.phoneImage ? (
                    <PhoneMockup
                      src={project.phoneImage}
                      alt={`${project.name} mobile interface preview`}
                      sizes="(max-width: 809px) 258px, 272px"
                      variant="secondary"
                    />
                  ) : (
                    <div className="pb-10">
                      <ProjectArchitectureDiagram slug={project.slug} compact />
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
