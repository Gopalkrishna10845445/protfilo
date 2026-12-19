import React from "react";
import type { ProjectImpactMetric } from "@/data/portfolio";

interface ImpactStatsProps {
  metrics?: ProjectImpactMetric[];
}

/**
 * Three-column case study KPI stat grid matching Figma CMP-01/ImpactStatCard:
 * - Desktop (>=810px): 3 equal columns, 24px gap
 * - Mobile (<810px): 1 column stack, 16px gap
 * - Surface: #141414 (bg-card), 40px radius on desktop, 40px medium numeral,
 *   green/red up/down trend triangle driven by `positive`, and 16px caption.
 */
export function ImpactStats({ metrics }: ImpactStatsProps) {
  if (!metrics || metrics.length === 0) {
    return null;
  }

  return (
    <section aria-label="Key project metrics" className="mb-16 tablet:mb-20">
      <div className="grid grid-cols-1 tablet:grid-cols-3 gap-4 tablet:gap-6">
        {metrics.map((metric) => {
          const isDown = metric.direction === "down";
          const triangleColor = metric.positive
            ? "var(--status-success)"
            : "var(--accent-crimson)";

          return (
            <div
              key={metric.label}
              className="rounded-bento-sm tablet:rounded-bento bg-card border-[1.5px] border-white/[0.06] p-7 tablet:p-8 min-h-[144px] flex flex-col justify-center gap-2"
            >
              <div className="flex items-center gap-3">
                <span className="font-sans font-medium text-[40px] leading-[48px] tracking-[-0.02em] text-ink-primary">
                  {metric.value}
                </span>
                <svg
                  width="22"
                  height="20"
                  viewBox="0 0 22 20"
                  fill="none"
                  className={`shrink-0 ${isDown ? "rotate-180" : ""}`}
                  aria-hidden="true"
                >
                  <path d="M11 2L20.5 17.5H1.5L11 2Z" fill={triangleColor} />
                </svg>
                <span className="sr-only">
                  {metric.direction === "up" ? "Up" : "Down"},{" "}
                  {metric.positive ? "positive indicator" : "negative indicator"}
                </span>
              </div>

              <p className="text-[16px] leading-[28px] text-ink-secondary font-normal">
                {metric.label}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
