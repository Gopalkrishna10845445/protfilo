"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import ScrambleText from "@/components/originkit/ui/scrambletext";
import SpotlightCard from "@/components/originkit/ui/spotlight-card";
import {
  PythonIcon,
  JavaIcon,
  FastAPIIcon,
  ReactIcon,
  PostgreSQLIcon,
  GitIcon,
  TypeScriptIcon,
  DockerIcon,
  VSCodeIcon,
  AntigravityIcon,
} from "../icons/TechIcons";
import { Terminal, Cpu, Database, Layout, Wrench } from "lucide-react";

type SkillCategory = "all" | "backend" | "frontend" | "ai-tools";

interface FilterTab {
  id: SkillCategory;
  label: string;
}

const filterTabs: FilterTab[] = [
  { id: "all", label: "All" },
  { id: "backend", label: "Backend & Data" },
  { id: "frontend", label: "Frontend" },
  { id: "ai-tools", label: "AI & Tooling" },
];

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillCategory>("all");

  const isCardDimmed = (categories: SkillCategory[]) => {
    if (activeFilter === "all") return false;
    return !categories.includes(activeFilter);
  };

  return (
    <section id="skills" className="py-28 lg:py-36 bg-apple-black overflow-hidden select-none">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header & Apple-Style Segmented Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="space-y-3.5 max-w-2xl">
            {/* Monospace Eyebrow matching Upgraded About Section */}
            <div className="flex items-center gap-3">
              <span className="w-6 h-[2px] bg-apple-blue-dark rounded-full" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-widest uppercase text-apple-blue-dark font-mono">
                <ScrambleText text="02 / SKILLS" speed={35} triggerOnView={true} />
              </span>
            </div>

            {/* Apple-tight display headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.12]">
              A practical stack built for end-to-end execution.
            </h2>
          </div>

          {/* Segmented Filter Pill Bar (Right-Aligned on Desktop) */}
          <div className="inline-flex p-1 rounded-apple-pill bg-white/[0.05] border border-white/10 backdrop-blur-md self-start lg:self-end">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-4 py-2 rounded-apple-pill text-xs font-medium transition-colors ${
                    isActive ? "text-white font-semibold" : "text-apple-secondary hover:text-white"
                  }`}
                  aria-pressed={isActive}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-filter-indicator"
                      className="absolute inset-0 rounded-apple-pill bg-white/15 border border-white/20 shadow-sm"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-Column Spotlight Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card 1: Backend & Distributed APIs (lg:col-span-7) */}
          <SpotlightCard
            dimmed={isCardDimmed(["backend"])}
            className="lg:col-span-7 p-6 lg:p-7 min-h-[300px]"
          >
            <div>
              {/* Card Header & Badge */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Terminal size={15} className="text-apple-blue-dark" />
                  <span className="text-xs font-mono text-apple-muted">
                    Backend &amp; Distributed APIs
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-apple-secondary text-[10px] font-mono">
                  Hands-on
                </span>
              </div>

              {/* Title & Description */}
              <div className="pt-4 space-y-1.5">
                <h3 className="text-xl font-semibold text-white tracking-tight">
                  FastAPI, Python &amp; REST Services
                </h3>
                <p className="text-sm text-apple-secondary leading-relaxed">
                  Asynchronous endpoints, structured request serialization, schema isolation, and JWT session authentication.
                </p>
              </div>

              {/* Tech Badges Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5">
                <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.03] border border-white/5">
                  <FastAPIIcon size={20} />
                  <span className="text-xs font-medium text-white/90">FastAPI</span>
                </div>
                <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.03] border border-white/5">
                  <PythonIcon size={20} />
                  <span className="text-xs font-medium text-white/90">Python</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-apple-blue/20 text-apple-blue-dark font-semibold">
                    REST
                  </span>
                  <span className="text-xs font-medium text-white/90">APIs</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-white font-semibold">
                    JWT
                  </span>
                  <span className="text-xs font-medium text-white/90">Auth</span>
                </div>
              </div>
            </div>

            {/* Subtle Visual Texture: Code bar with latency indicator */}
            <div className="mt-6 p-3 rounded-xl bg-black/50 border border-white/5 flex items-center justify-between font-mono text-xs">
              <div className="flex items-center gap-2 text-white/70">
                <span className="text-apple-blue-dark font-bold">GET</span>
                <span>/api/v1/health</span>
              </div>
              <div className="flex items-center gap-2 text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-emerald-400 font-semibold">200 OK</span>
                <span className="text-white/40">• 4ms</span>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2: Applied AI & Retrieval (lg:col-span-5) */}
          <SpotlightCard
            dimmed={isCardDimmed(["ai-tools"])}
            className="lg:col-span-5 p-6 lg:p-7 min-h-[300px]"
          >
            <div>
              {/* Header & Badge */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Cpu size={15} className="text-apple-blue-dark" />
                  <span className="text-xs font-mono text-apple-muted">
                    Applied AI &amp; Search
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-apple-secondary text-[10px] font-mono">
                  Fundamentals
                </span>
              </div>

              {/* Title & Description */}
              <div className="pt-4 space-y-1.5">
                <h3 className="text-xl font-semibold text-white tracking-tight">
                  AI APIs &amp; RAG Fundamentals
                </h3>
                <p className="text-sm text-apple-secondary leading-relaxed">
                  Context-grounded prompt pipelines, structured tool calling, and semantic vector retrieval over codebases.
                </p>
              </div>

              {/* Focus Points */}
              <div className="pt-4 space-y-2 text-xs text-white/80 font-mono">
                <div className="flex items-center gap-2">
                  <span className="text-apple-blue-dark">✓</span>
                  <span>LLM API Orchestration &amp; Schemas</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-apple-blue-dark">✓</span>
                  <span>Semantic Vector Retrieval &amp; Embeddings</span>
                </div>
              </div>
            </div>

            {/* Subtle Visual Texture: 3-Node RAG Pipeline */}
            <div className="mt-6 p-3 rounded-xl bg-black/50 border border-white/5 flex items-center justify-between font-mono text-xs">
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-white/90">
                Query
              </span>
              <span className="text-apple-blue-dark">→</span>
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-white/90">
                Retrieve
              </span>
              <span className="text-apple-blue-dark">→</span>
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-white/90">
                Generate
              </span>
            </div>
          </SpotlightCard>

          {/* Card 3: Database & Data Persistence (lg:col-span-5) */}
          <SpotlightCard
            dimmed={isCardDimmed(["backend"])}
            className="lg:col-span-5 p-6 lg:p-7 min-h-[300px]"
          >
            <div>
              {/* Header & Badge */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Database size={15} className="text-apple-blue-dark" />
                  <span className="text-xs font-mono text-apple-muted">
                    Data Persistence
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-apple-secondary text-[10px] font-mono">
                  Working Knowledge
                </span>
              </div>

              {/* Title & Description */}
              <div className="pt-4 space-y-1.5">
                <h3 className="text-xl font-semibold text-white tracking-tight">
                  PostgreSQL &amp; Relational Schemas
                </h3>
                <p className="text-sm text-apple-secondary leading-relaxed">
                  Third-normal-form table design, indexed querying, relational integrity, and connection pooling.
                </p>
              </div>

              {/* Database Tech Items */}
              <div className="flex items-center gap-3 pt-5">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0">
                  <PostgreSQLIcon size={24} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">PostgreSQL 16</div>
                  <div className="text-xs font-mono text-apple-muted">ACID • Indices • Migrations</div>
                </div>
              </div>
            </div>

            {/* Subtle Visual Texture: Compact Schema Model */}
            <div className="mt-6 p-3 rounded-xl bg-black/50 border border-white/5 flex items-center justify-between font-mono text-xs text-white/70">
              <div className="flex items-center gap-2">
                <span className="text-apple-blue-dark font-semibold">SCHEMA</span>
                <span className="text-white/40">v2.4</span>
              </div>
              <div className="text-[11px] text-white/60">
                users <span className="text-white/20">·</span> sessions <span className="text-white/20">·</span> embeddings
              </div>
            </div>
          </SpotlightCard>

          {/* Card 4: Frontend Craft & Architecture (lg:col-span-7) */}
          <SpotlightCard
            dimmed={isCardDimmed(["frontend"])}
            className="lg:col-span-7 p-6 lg:p-7 min-h-[300px]"
          >
            <div>
              {/* Header & Badge */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Layout size={15} className="text-apple-blue-dark" />
                  <span className="text-xs font-mono text-apple-muted">
                    Frontend Architecture
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-apple-secondary text-[10px] font-mono">
                  Hands-on
                </span>
              </div>

              {/* Title & Description */}
              <div className="pt-4 space-y-1.5">
                <h3 className="text-xl font-semibold text-white tracking-tight">
                  React, TypeScript &amp; Interface Craft
                </h3>
                <p className="text-sm text-apple-secondary leading-relaxed">
                  Strict typing, modular component architectures, predictable state management, and Apple-minimalist design systems.
                </p>
              </div>

              {/* Tech Badges Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5">
                <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.03] border border-white/5">
                  <ReactIcon size={20} />
                  <span className="text-xs font-medium text-white/90">React</span>
                </div>
                <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/[0.03] border border-white/5">
                  <TypeScriptIcon size={20} />
                  <span className="text-xs font-medium text-white/90">TypeScript</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-apple-blue/20 text-apple-blue-dark font-semibold">
                    UI
                  </span>
                  <span className="text-xs font-medium text-white/90">Systems</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-xl bg-white/[0.03] border border-white/5">
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-white font-semibold">
                    A11y
                  </span>
                  <span className="text-xs font-medium text-white/90">Responsive</span>
                </div>
              </div>
            </div>

            {/* Subtle Visual Texture: State Pills */}
            <div className="mt-6 flex flex-wrap gap-2 text-[11px] font-mono">
              <span className="px-2.5 py-1 rounded bg-black/50 border border-white/5 text-white/80">
                Strict Types
              </span>
              <span className="px-2.5 py-1 rounded bg-black/50 border border-white/5 text-white/80">
                SSR / App Router
              </span>
              <span className="px-2.5 py-1 rounded bg-black/50 border border-white/5 text-white/80">
                Accessible (a11y)
              </span>
              <span className="px-2.5 py-1 rounded bg-black/50 border border-white/5 text-emerald-400">
                0.0 CLS
              </span>
            </div>
          </SpotlightCard>

          {/* Card 5: Core Languages & Developer Tooling Dock (lg:col-span-12) */}
          <SpotlightCard
            dimmed={isCardDimmed(["ai-tools", "backend"])}
            className="lg:col-span-12 p-6 lg:p-7"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Wrench size={15} className="text-apple-blue-dark" />
                  <span className="text-xs font-mono text-apple-muted">
                    Development Environment &amp; Foundations
                  </span>
                </div>
                <span className="text-[11px] font-mono text-apple-muted">
                  5 Core Tools
                </span>
              </div>

              {/* Title & Description */}
              <div className="pt-4 space-y-1">
                <h3 className="text-xl font-semibold text-white tracking-tight">
                  Engineering Foundations &amp; Workflows
                </h3>
                <p className="text-sm text-apple-secondary leading-relaxed">
                  Disciplined version control, containerized environments, and autonomous agent orchestration tools.
                </p>
              </div>

              {/* Horizontal Dock Strip of 5 Tools */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 pt-6">
                {/* Java */}
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 hover:border-white/20 transition-all flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.04] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <JavaIcon size={24} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">Java</div>
                    <div className="text-[11px] text-apple-muted font-mono truncate">Familiar • OOP</div>
                  </div>
                </div>

                {/* Git & GitHub */}
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 hover:border-white/20 transition-all flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.04] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <GitIcon size={24} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">Git &amp; GitHub</div>
                    <div className="text-[11px] text-apple-muted font-mono truncate">Professional</div>
                  </div>
                </div>

                {/* Docker */}
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 hover:border-white/20 transition-all flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.04] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <DockerIcon size={24} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">Docker</div>
                    <div className="text-[11px] text-apple-muted font-mono truncate">Fundamentals</div>
                  </div>
                </div>

                {/* VS Code */}
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 hover:border-white/20 transition-all flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.04] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <VSCodeIcon size={24} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">VS Code</div>
                    <div className="text-[11px] text-apple-muted font-mono truncate">Primary IDE</div>
                  </div>
                </div>

                {/* Antigravity IDE */}
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 hover:border-white/20 transition-all flex items-center gap-3 group col-span-2 sm:col-span-1">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.04] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <AntigravityIcon size={24} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">Antigravity</div>
                    <div className="text-[11px] text-apple-blue-dark font-mono truncate">Agentic Eng.</div>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
