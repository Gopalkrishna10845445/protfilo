"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  BookOpen,
  Activity,
  Terminal,
  ShoppingBag,
} from "lucide-react";
import ScrambleText from "@/components/originkit/ui/scrambletext";
import OrbitCardStack, { OrbitCardItem } from "@/components/originkit/ui/orbit-card-stack";
import { GithubIcon } from "../icons/TechIcons";
import { ArchitectureDrawer, ProjectArchitectureDetails } from "./ArchitectureDrawer";

const projectsData: ProjectArchitectureDetails[] = [
  // 1. Lead Project: EnterpriseFlow
  {
    id: "enterprise-flow",
    name: "EnterpriseFlow",
    subtitle: "AI-Powered Multi-Tenant Enterprise Operations Platform",
    badge: "FLAGSHIP • FULL-STACK",
    categories: ["fullstack", "ai"],
    githubUrl: "https://github.com/Gopalkrishna10845445/enterprise-flow",
    demoUrl: "https://enterpriseflow.systems/demo",
    isDemoVerified: false,
    problemSolved:
      "Enterprise organizations frequently manage employees, projects, IT service requests, and internal knowledge using fragmented, disconnected software tools. EnterpriseFlow centralizes operations into a unified platform with strict relational tenant isolation, asynchronous worker queues, and an intelligent knowledge retrieval assistant.",
    architectureNotes: [
      "Multi-tenant organization hierarchy with role-based access control (RBAC) ensuring zero cross-tenant data leakage.",
      "Asynchronous background task processing using Celery and Redis to offload heavy notification and ticket indexing pipelines.",
      "FastAPI ASGI backend paired with PostgreSQL 16 schema isolation and SQLAlchemy ORM.",
      "pgvector similarity indexing to retrieve organization policies and ground internal enterprise assistant responses.",
      "Containerized with Docker Compose and automated testing via Pytest and Playwright.",
    ],
    techStack: {
      frontend: ["React 18", "TypeScript", "Tailwind CSS", "Zustand", "React Query"],
      backend: ["Python 3.12", "FastAPI", "SQLAlchemy", "Pydantic", "Celery"],
      database: ["PostgreSQL 16", "Redis 7", "pgvector"],
      ai: ["RAG Pipeline", "Vector Search", "LLM Orchestration"],
      devops: ["Docker", "Docker Compose", "Nginx", "Pytest", "Playwright"],
    },
    keyDecisions: [
      {
        title: "Relational Multi-Tenancy over Flat Tables",
        rationale:
          "Enforced organization-scoped schema boundaries in PostgreSQL so tenant queries are mathematically partitioned, preventing IDOR vulnerabilities at the database layer.",
      },
      {
        title: "Celery Task Queues for Non-Blocking I/O",
        rationale:
          "Decoupled resource-intensive operations like report generation and AI ticket categorization into worker pools, maintaining <10ms ASGI API response times.",
      },
    ],
  },

  // 2. DevPilot
  {
    id: "devpilot",
    name: "DevPilot",
    subtitle: "AI Developer Intelligence & Codebase RAG Platform",
    badge: "CODEBASE INTELLIGENCE",
    categories: ["ai", "fullstack"],
    githubUrl: "https://github.com/Gopalkrishna10845445/devpulse-ai",
    demoUrl: "https://devpulse-ai.vercel.app",
    isDemoVerified: false,
    problemSolved:
      "Engineering teams lose velocity inspecting unfamiliar repositories, identifying circular dependency cycles, and reviewing massive pull requests for regression blast radius. DevPilot ingests repositories, parses AST symbol graphs, performs commit-aware pgvector RAG, and runs automated PR audits with cryptographic human review gates.",
    architectureNotes: [
      "Multi-language AST parser (TypeScript, JavaScript, Python, Go) extracting functions, classes, and import relationship graphs.",
      "Commit-aware hybrid vector retrieval using PostgreSQL pgvector with BM25 lexical reranking and verified line citations.",
      "Deterministic code health checks: Tarjan's cycle detection for circular imports and maintainability metrics.",
      "Pull request impact review computing modified symbol mappings, blast radius scorecards, and test coverage gaps.",
      "Human-in-the-loop patch application requiring explicit SHA-256 diff hash validation before mutations.",
    ],
    techStack: {
      frontend: ["Next.js 14 (App Router)", "React 18", "TypeScript 5.6", "Tailwind CSS", "Recharts"],
      backend: ["Next.js Server Actions", "Redis 7", "BullMQ Queue", "Local AST Engine"],
      database: ["PostgreSQL 16", "pgvector extension"],
      ai: ["Google Gemini 1.5", "OpenAI GPT-4o", "AST Synthesizer"],
      devops: ["Docker (Node 20 Alpine)", "Vitest (88 suites, 615 tests)", "GitHub Actions"],
    },
    keyDecisions: [
      {
        title: "Deterministic AST Baseline without AI Dependency",
        rationale:
          "Designed structural dependency graphs and cycle detection to run deterministically using local AST parsers, ensuring the platform remains fully functional even during AI provider rate limits.",
      },
      {
        title: "Cryptographic Human Approval Gates",
        rationale:
          "All code mutations and automated fixes require explicit developer sign-off with SHA-256 diff hash matching, preventing unauthorized code injection.",
      },
    ],
  },

  // 3. LOOMERA
  {
    id: "loomera",
    name: "LOOMERA",
    subtitle: "Artisan Fashion Platform & Autonomous BI Engine",
    badge: "COMMERCE & ANALYTICS",
    categories: ["fullstack", "web"],
    githubUrl: "https://github.com/Gopalkrishna10845445/loomera",
    demoUrl: "https://loomera-store.vercel.app",
    isDemoVerified: false,
    problemSolved:
      "Online retail platforms frequently suffer from double-selling race conditions during inventory spikes and lack automated predictive restocking. LOOMERA pairs a luxury artisan storefront with server-authoritative checkout mechanics, 15-minute TTL stock reservation locks, and an autonomous Business Intelligence command center that forecasts replenishment demand and detects customer churn.",
    architectureNotes: [
      "75 production routes across storefront, customer portal, and executive administration atelier.",
      "48 relational PostgreSQL 17 tables managed through type-safe Drizzle ORM schemas.",
      "15-minute TTL stock reservation locks during checkout preventing overselling without premature inventory depletion.",
      "Autonomous BI command center with statistical time-series demand forecasting (SMA, EWMA velocity run-rates).",
      "Integrated with Razorpay payment processing and cryptographic webhook signature verification.",
    ],
    techStack: {
      frontend: ["Next.js 16 (App Router)", "React 19 Server Components", "TypeScript 5.x", "Tailwind CSS v4"],
      backend: ["Next.js Server Actions", "Drizzle ORM", "Argon2 Password Hashing"],
      database: ["PostgreSQL 17", "Drizzle Migrations"],
      ai: ["Statistical Demand Forecasting", "RFM Behavioral Scoring", "Conversational BI Analyst"],
      devops: ["Vercel Serverless", "Full Regression Suites (825 assertions)"],
    },
    keyDecisions: [
      {
        title: "15-Minute TTL Inventory Reservation Locks",
        rationale:
          "Implemented atomic checkout reservation holds that expire automatically after 15 minutes, ensuring stock availability without manual replenishment intervention.",
      },
      {
        title: "Server-Authoritative Pricing & Settlements",
        rationale:
          "All promotional rules, discounts, and currency calculations are strictly enforced server-side, eliminating client-side price tampering vectors.",
      },
    ],
  },
];

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<ProjectArchitectureDetails | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const activeProject = projectsData[activeIndex];
  const totalProjects = projectsData.length;

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalProjects);
  }, [totalProjects]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalProjects) % totalProjects);
  }, [totalProjects]);

  // Keyboard navigation: Left/Right arrow keys when drawer is not open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isDrawerOpen) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDrawerOpen, handlePrev, handleNext]);

  const handleOpenDrawer = (project: ProjectArchitectureDetails, e: React.MouseEvent<HTMLButtonElement>) => {
    triggerRef.current = e.currentTarget;
    setSelectedProject(project);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  // Stack items with authentic telemetry preview widgets
  const stackItems: OrbitCardItem[] = [
    {
      id: "enterprise-flow",
      name: "EnterpriseFlow",
      badge: "FLAGSHIP • FULL-STACK",
      subtitle: "AI-Powered Multi-Tenant Enterprise Operations Platform",
      linkUrl: "https://github.com/Gopalkrishna10845445/enterprise-flow",
      linkLabel: "View on GitHub ↗",
      description:
        "Centralized operations platform with relational tenant isolation, Celery worker queues, and pgvector RAG.",
      preview: (
        <div className="p-3.5 sm:p-4 rounded-xl bg-black/70 border border-white/10 font-mono text-[11px] space-y-2.5">
          <div className="flex items-center justify-between pb-2 border-b border-white/5">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-white/60">enterpriseflow.cluster.v1</span>
            </div>
            <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-500/20">
              99.98% SLA
            </span>
          </div>
          <div className="space-y-1 text-white/70">
            <div className="flex justify-between items-center text-apple-secondary">
              <span>GET /v1/tenants/cluster</span>
              <span className="text-white font-semibold">200 OK • 8ms</span>
            </div>
            <div className="flex justify-between items-center text-apple-secondary">
              <span>ASYNC WORKER POOL</span>
              <span className="text-apple-blue-dark">CELERY ACTIVE</span>
            </div>
          </div>
          <div className="h-8 w-full relative pt-1">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 200 32" preserveAspectRatio="none">
              <defs>
                <linearGradient id="orbitChartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2997FF" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#2997FF" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path
                d="M0,24 C30,22 50,28 80,14 C110,4 130,18 160,8 C180,2 195,6 200,4 L200,32 L0,32 Z"
                fill="url(#orbitChartGradient)"
              />
              <path
                d="M0,24 C30,22 50,28 80,14 C110,4 130,18 160,8 C180,2 195,6 200,4"
                fill="none"
                stroke="#2997FF"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      ),
    },
    {
      id: "devpilot",
      name: "DevPilot",
      badge: "CODEBASE INTELLIGENCE",
      subtitle: "AI Developer Intelligence & Codebase RAG Platform",
      linkUrl: "https://devpulse-ai.vercel.app",
      linkLabel: "View Live ↗",
      description:
        "Multi-language AST parser, commit-aware pgvector RAG, and automated PR audits with cryptographic human review gates.",
      preview: (
        <div className="p-3.5 sm:p-4 rounded-xl bg-black/70 border border-white/10 font-mono text-[11px] space-y-2 select-none">
          <div className="flex items-center justify-between text-white/50 border-b border-white/5 pb-1.5">
            <div className="flex items-center gap-1.5">
              <Terminal size={12} className="text-apple-blue-dark" />
              <span>devpilot / ast_parser.py</span>
            </div>
            <span className="text-emerald-400 text-[10px]">BM25 + RAG</span>
          </div>
          <div className="space-y-1 text-white/70">
            <div>&gt; index_repo(owner=&apos;gopal&apos;, branch=&apos;main&apos;)</div>
            <div className="text-emerald-400">&gt; AST Symbol Graph: 42 modules</div>
            <div className="text-apple-blue-dark">&gt; Human-in-the-Loop Diff Gate: Verified ✓</div>
          </div>
        </div>
      ),
    },
    {
      id: "loomera",
      name: "LOOMERA",
      badge: "COMMERCE & ANALYTICS",
      subtitle: "Artisan Fashion Platform & Autonomous BI Engine",
      linkUrl: "https://loomera-store.vercel.app",
      linkLabel: "View Live ↗",
      description:
        "75 production routes, 48 PostgreSQL 17 tables, 15-minute TTL inventory locks, and statistical demand forecasting.",
      preview: (
        <div className="p-3.5 sm:p-4 rounded-xl bg-black/70 border border-white/10 font-mono text-[11px] space-y-2 select-none">
          <div className="flex items-center justify-between text-white/50 border-b border-white/5 pb-1.5">
            <div className="flex items-center gap-1.5">
              <ShoppingBag size={12} className="text-apple-blue-dark" />
              <span>loomera.atelier.bi</span>
            </div>
            <span className="text-emerald-400 text-[10px]">PostgreSQL 17</span>
          </div>
          <div className="space-y-1 text-white/70">
            <div>&gt; Cart TTL Locks: 15-min reservation active</div>
            <div>&gt; Demand Radar: EWMA velocity forecast</div>
            <div className="text-emerald-400">&gt; 12 Test Suites • 825 Assertions</div>
          </div>
        </div>
      ),
    },
  ];

  // Tech stack pills for the active project
  const activeTechPills =
    activeProject.id === "enterprise-flow"
      ? ["FastAPI", "Python", "PostgreSQL 16", "Redis", "Celery", "React", "TypeScript", "Docker", "pgvector"]
      : activeProject.id === "devpilot"
      ? ["Next.js 14", "TypeScript", "PostgreSQL", "pgvector", "BullMQ", "Redis", "AST Engine"]
      : ["Next.js 16", "React 19", "PostgreSQL 17", "Drizzle", "Tailwind v4", "Razorpay"];

  return (
    <section id="projects" className="py-28 lg:py-36 bg-apple-black select-none overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16">
          <div className="space-y-3.5 max-w-2xl">
            {/* Monospace Eyebrow matching Hero, About, and Skills */}
            <div className="flex items-center gap-3">
              <span className="w-6 h-[2px] bg-apple-blue-dark rounded-full" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-widest uppercase text-apple-blue-dark font-mono">
                <ScrambleText text="03 / PROJECTS" speed={35} triggerOnView={true} />
              </span>
            </div>

            {/* Apple-tight display headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.12]">
              Selected systems, full-stack builds, and practical tools.
            </h2>
          </div>

          {/* Stack Navigation & Counter (Chevron controls on header for desktop) */}
          <div className="inline-flex items-center gap-3 p-1.5 rounded-apple-pill bg-white/[0.04] border border-white/10 backdrop-blur-md self-start lg:self-end">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project card"
              className="w-8 h-8 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 flex items-center justify-center text-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-apple-blue"
            >
              <ChevronLeft size={15} />
            </button>

            <div className="flex items-center gap-1.5 text-xs font-mono px-2">
              <span className="text-white font-semibold">0{activeIndex + 1}</span>
              <span className="text-white/30">/</span>
              <span className="text-apple-muted">0{totalProjects}</span>
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project card"
              className="w-8 h-8 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 flex items-center justify-center text-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-apple-blue"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        {/* OrbitCardStack Centerpiece (Apple Restraint: zero heavy blue background aura) */}
        <div className="relative w-full my-6 flex items-center justify-center">
          <OrbitCardStack
            items={stackItems}
            activeIndex={activeIndex}
            onActiveChange={(idx) => setActiveIndex(idx)}
          />
        </div>

        {/* Bottom Control Bar Strictly Partitioned:
            Left: Strictly read-only tech stack pills (bg-[#161618] border-white/[0.08] text-[#A1A1A6])
            Right: Grouped interactive CTAs:
              - Architecture Notes (secondary button with icon)
              - View Repository -> (primary accent link)
        */}
        <div className="mt-10 sm:mt-12 p-4 sm:p-5 rounded-2xl bg-[#161618]/90 border border-white/[0.08] backdrop-blur-md flex flex-col md:flex-row items-start md:items-center justify-between gap-5 transition-all">
          {/* Left: Strictly Read-Only Tech Stack Pills */}
          <div className="flex flex-wrap items-center gap-1.5 max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-wider text-apple-muted mr-1">
              Stack:
            </span>
            {activeTechPills.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-apple-pill bg-[#161618] border border-white/[0.08] text-[#A1A1A6] text-xs font-mono"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Right: Grouped Interactive CTAs */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end shrink-0">
            {/* Secondary CTA: Architecture Notes */}
            <button
              type="button"
              onClick={(e) => handleOpenDrawer(activeProject, e)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-apple-pill bg-white/[0.08] hover:bg-white/[0.14] text-white border border-white/15 text-xs font-medium transition-all group cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-apple-blue"
            >
              <BookOpen size={13} className="text-apple-blue-dark group-hover:scale-110 transition-transform" />
              <span>Architecture Notes</span>
            </button>

            {/* Primary Accent CTA: View Repository */}
            <a
              href={activeProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-apple-pill bg-apple-blue/15 hover:bg-apple-blue/25 border border-apple-blue/30 text-apple-blue-dark hover:text-white text-xs font-semibold transition-all group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-apple-blue"
            >
              <GithubIcon size={13} />
              <span>View Repository</span>
              <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Keyboard Navigation Hint */}
        <div className="mt-4 flex items-center justify-center gap-2 text-[11px] font-mono text-apple-muted/60">
          <span>Tip: Use</span>
          <kbd className="px-1.5 py-0.5 rounded bg-white/[0.05] border border-white/10 text-white/70">←</kbd>
          <kbd className="px-1.5 py-0.5 rounded bg-white/[0.05] border border-white/10 text-white/70">→</kbd>
          <span>arrow keys or click flanking cards to cycle stack</span>
        </div>
      </div>

      {/* Interactive Architecture Dossier Drawer */}
      <ArchitectureDrawer
        project={selectedProject}
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        triggerElementRef={triggerRef}
      />
    </section>
  );
}
