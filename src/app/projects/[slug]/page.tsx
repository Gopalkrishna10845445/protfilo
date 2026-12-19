import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECTS, PROFILE, getProjectBySlug } from "@/data/portfolio";
import { AtmosphereBackdrop } from "@/components/background/AtmosphereBackdrop";
import { ProjectArchitectureDiagram } from "@/components/work/ArchitectureDiagrams";
import { PhoneMockup } from "@/components/work/PhoneMockup";
import { ImpactStats } from "@/components/work/ImpactStats";
import { CopyEmailPill } from "@/components/contact/CopyEmailPill";
import { GithubIcon } from "@/components/icons/TechIcons";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.name,
    description: project.cardSummary,
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="relative min-h-screen bg-canvas text-ink-primary overflow-x-hidden">
      <AtmosphereBackdrop showTopOrb={false} />

      <main
        id="main-content"
        className="relative z-10 mx-auto w-full max-w-[1000px] px-4 tablet:px-6 desktop:px-0 pt-6 pb-[160px]"
      >
        {/* 1. Top Back Button (48 x 48px matching reference) */}
        <div className="mb-12">
          <Link
            href="/#work"
            aria-label="Back to selected work"
            className="liquid-glass-pill inline-flex items-center justify-center w-12 h-12 rounded-pill text-ink-primary"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>
        </div>

        {/* Title & Metadata Line (centered on case study pages) */}
        <header className="space-y-4 mb-10 text-center flex flex-col items-center">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <h1 className="font-display font-normal text-[40px] leading-[48px] tablet:text-[56px] tablet:leading-[60px] desktop:text-[64px] desktop:leading-[64px] tracking-[-0.4px] text-ink-primary">
              {project.name}
            </h1>
            {!project.isDeployed && (
              <span className="px-3 py-1 rounded-pill bg-crimson/15 border border-crimson/40 text-xs font-mono text-white">
                Architecture &amp; System Specification
              </span>
            )}
          </div>
          <p className="font-mono text-[16px] tablet:text-[18px] leading-[30px] text-ink-muted uppercase">
            {project.cardEyebrow} · {project.statusLabel}
          </p>
        </header>

        {/* 2. Hero Visual (dark-stage screenshot + optional PhoneMockup showcase) */}
        <section aria-label="Project hero visual" className="mb-16 tablet:mb-24">
          {project.heroImage ? (
            <div className="relative w-full h-[300px] sm:h-[420px] tablet:h-[600px] rounded-bento-sm tablet:rounded-bento overflow-hidden border border-white/[0.08] bg-card">
              <Image
                src={project.heroImage}
                alt={`${project.name} deployed application screenshot`}
                fill
                sizes="(max-width: 1000px) 100vw, 1000px"
                className="object-cover object-top"
                priority
              />
              {project.phoneImage && (
                <div className="hidden tablet:block absolute right-8 -bottom-24 w-[240px] z-10 pointer-events-none">
                  <PhoneMockup
                    src={project.phoneImage}
                    alt={`${project.name} mobile companion preview`}
                    sizes="240px"
                    variant="caseStudy"
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="w-full rounded-bento-sm tablet:rounded-bento overflow-hidden border border-white/[0.08] bg-card p-5 tablet:p-8 grid grid-cols-1 tablet:grid-cols-[1fr_240px] gap-8 items-center">
              <ProjectArchitectureDiagram slug={project.slug} />
              {project.phoneImage && (
                <div className="w-[210px] tablet:w-[240px] mx-auto">
                  <PhoneMockup
                    src={project.phoneImage}
                    alt={`${project.name} mobile specification blueprint`}
                    sizes="240px"
                    variant="caseStudy"
                  />
                </div>
              )}
            </div>
          )}
        </section>

        {/* 3. Three-Column Metadata Strip */}
        <section
          aria-label="Project metadata"
          className="grid grid-cols-1 tablet:grid-cols-3 gap-8 pb-16 mb-16 border-b border-white/[0.08]"
        >
          <div className="space-y-2">
            <h2 className="font-mono text-[14px] tablet:text-[16px] leading-[28px] text-ink-muted uppercase">
              ROLE &amp; SCOPE
            </h2>
            <p className="text-[16px] leading-[28px] text-ink-secondary">
              {project.roleScope}
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-mono text-[14px] tablet:text-[16px] leading-[28px] text-ink-muted uppercase">
              STACK
            </h2>
            <p className="text-[16px] leading-[28px] text-ink-secondary">
              {project.coreStack.join(", ")}
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-mono text-[14px] tablet:text-[16px] leading-[28px] text-ink-muted uppercase">
              TIMELINE &amp; LINKS
            </h2>
            <p className="text-[16px] leading-[28px] text-ink-secondary mb-3">
              {project.timeline}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-pill bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.08] text-sm text-ink-primary transition-colors"
              >
                <GithubIcon size={15} />
                <span>Repository</span>
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-pill bg-crimson/20 hover:bg-crimson/35 border border-crimson/50 text-sm text-white transition-colors"
                >
                  <span>Live Deployment</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
            {project.liveUrlNote && (
              <p className="text-xs text-ink-muted pt-1">{project.liveUrlNote}</p>
            )}
          </div>
        </section>

        {/* 3.5 Case Study KPI Impact Cards */}
        <ImpactStats metrics={project.impactMetrics} />

        {/* Narrative Sections */}
        <div className="space-y-20">
          {/* 4. Project Overview */}
          <section className="space-y-4">
            <h2 className="font-display font-normal text-[32px] leading-[40px] tablet:text-[40px] tablet:leading-[48px] tracking-[-0.2px] text-ink-primary">
              Project overview
            </h2>
            <p className="text-[16px] leading-[28px] tablet:text-[18px] tablet:leading-[30px] text-ink-secondary">
              {project.overview}
            </p>
          </section>

          {/* 5. Problem & Objective */}
          <section className="space-y-4">
            <h2 className="font-display font-normal text-[32px] leading-[40px] tablet:text-[40px] tablet:leading-[48px] tracking-[-0.2px] text-ink-primary">
              Problem &amp; objective
            </h2>
            <div className="space-y-4 text-[16px] leading-[28px] tablet:text-[18px] tablet:leading-[30px] text-ink-secondary">
              {project.problemAndObjective.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </section>

          {/* 6. Technical Approach */}
          <section className="space-y-4">
            <h2 className="font-display font-normal text-[32px] leading-[40px] tablet:text-[40px] tablet:leading-[48px] tracking-[-0.2px] text-ink-primary">
              Technical approach
            </h2>
            <ul className="space-y-3 text-[16px] leading-[28px] tablet:text-[18px] tablet:leading-[30px] text-ink-secondary">
              {project.technicalApproach.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span
                    className="w-2 h-2 rounded-full bg-crimson mt-3 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 7. Architecture Visuals */}
          <section className="space-y-6">
            <h2 className="font-display font-normal text-[32px] leading-[40px] tablet:text-[40px] tablet:leading-[48px] tracking-[-0.2px] text-ink-primary">
              System architecture
            </h2>
            <div className="rounded-bento-sm tablet:rounded-bento bg-card border border-white/[0.08] p-4 tablet:p-8">
              <ProjectArchitectureDiagram slug={project.slug} />
            </div>

            {project.secondaryImage && (
              <div className="relative w-full h-[260px] sm:h-[420px] tablet:h-[560px] rounded-bento-sm tablet:rounded-bento overflow-hidden border border-white/[0.08] bg-card">
                <Image
                  src={project.secondaryImage}
                  alt={`${project.name} live interface detail`}
                  fill
                  sizes="(max-width: 1000px) 100vw, 1000px"
                  className="object-cover object-top"
                  loading="eager"
                />
              </div>
            )}
          </section>

          {/* 8. Genuine Implementation Details */}
          <section className="space-y-6">
            <h2 className="font-display font-normal text-[32px] leading-[40px] tablet:text-[40px] tablet:leading-[48px] tracking-[-0.2px] text-ink-primary">
              {project.isDeployed ? "Implementation details" : "Planned vs. implemented scope"}
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {project.implementationDetails.map((item) => (
                <div
                  key={item.title}
                  className="rounded-bento-sm tablet:rounded-[28px] bg-card border border-white/[0.06] p-6 tablet:p-8 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-[18px] leading-[28px] font-medium text-ink-primary">
                      {item.title}
                    </h3>
                    {item.isPlanned !== undefined && (
                      <span
                        className={`px-2.5 py-0.5 rounded-pill text-xs font-mono border ${
                          item.isPlanned
                            ? "bg-crimson/15 border-crimson/35 text-white/90"
                            : "bg-emerald-500/15 border-emerald-500/35 text-emerald-300"
                        }`}
                      >
                        {item.isPlanned ? "Planned Blueprint" : "Committed Artifact"}
                      </span>
                    )}
                  </div>
                  <p className="text-[16px] leading-[28px] text-ink-secondary">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 9. Challenges & Learnings */}
          <section className="space-y-4">
            <h2 className="font-display font-normal text-[32px] leading-[40px] tablet:text-[40px] tablet:leading-[48px] tracking-[-0.2px] text-ink-primary">
              Challenges &amp; learnings
            </h2>
            <ul className="space-y-3 text-[16px] leading-[28px] tablet:text-[18px] tablet:leading-[30px] text-ink-secondary">
              {project.challengesAndLearnings.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span
                    className="w-2 h-2 rounded-full bg-white/40 mt-3 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* 10. Closing CTA ("Want to know more?") */}
        <section className="mt-28 pt-16 border-t border-white/[0.08] flex flex-col items-center text-center">
          <div className="max-w-[720px] space-y-4 mb-10">
            <h2 className="font-display font-normal text-[40px] leading-[48px] tablet:text-[64px] tablet:leading-[64px] tracking-[-0.4px] text-ink-primary">
              Want to know more?
            </h2>
            <p className="text-[16px] leading-[28px] tablet:text-[18px] tablet:leading-[30px] text-ink-secondary">
              Happy to walk through the architecture, tradeoffs, or repository code in detail.
            </p>
          </div>

          <CopyEmailPill />

          <div className="mt-6 flex items-center gap-4 text-sm text-ink-muted">
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-ink-secondary hover:text-ink-primary underline decoration-white/20 underline-offset-4 transition-colors"
            >
              Open in mail app
            </a>
            <span aria-hidden="true">·</span>
            <Link href="/#work" className="text-ink-secondary hover:text-ink-primary transition-colors">
              All projects
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
