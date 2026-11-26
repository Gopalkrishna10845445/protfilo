"use client";

import React, { useState, useRef } from "react";
import dynamic from "next/dynamic";
import { Server, Award, Terminal, Users, CheckCircle2 } from "lucide-react";
import ScrambleText from "@/components/originkit/ui/scrambletext";
import TextMorph from "@/components/originkit/ui/textmorph";
import CardStack, { SwipeCardData, SwipeStackHandle } from "@/components/originkit/ui/swipe-stack";

const KineticGrid = dynamic(
  () => import("@/components/originkit/ui/kineticgrid"),
  {
    ssr: false,
    loading: () => null,
  }
);

export function AboutSection() {
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const swipeStackRef = useRef<SwipeStackHandle>(null);

  // 3 Draggable/Clickable Dark Frosted Cards
  const stackCards: SwipeCardData[] = [
    // Card 1: Availability, Degree & Active Stack
    {
      id: "card-availability-education",
      content: (
        <div className="w-full h-full p-6 sm:p-7 rounded-2xl bg-[#1D1D1F]/90 backdrop-blur-2xl border border-white/10 flex flex-col justify-between shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)] select-none">
          <div>
            {/* Live Status Badge */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Open to Internships &amp; SWE Roles</span>
              </div>
              <span className="text-[11px] font-mono text-apple-muted">2027</span>
            </div>

            {/* Degree & College */}
            <div className="pt-4 space-y-1.5">
              <h3 className="text-lg font-semibold text-white tracking-tight">
                B.Tech CSE (Class of 2027)
              </h3>
              <p className="text-sm text-apple-secondary font-medium">
                Sri Vasavi Engineering College
              </p>
              <p className="text-xs text-apple-muted pt-2 leading-relaxed">
                Focused on engineering fundamentals: Relational Databases, Data Structures &amp; Algorithms, Operating Systems, and Distributed Networks.
              </p>
            </div>
          </div>

          {/* Stack Pills */}
          <div className="pt-4 border-t border-white/10">
            <div className="text-[11px] font-mono text-apple-muted mb-2">
              Core Technologies
            </div>
            <div className="flex flex-wrap gap-1.5">
              {["Python", "FastAPI", "React", "TypeScript", "PostgreSQL"].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-apple-pill bg-white/5 border border-white/10 text-xs font-mono text-apple-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      ),
    },

    // Card 2: Technical Focus
    {
      id: "card-technical-focus",
      content: (
        <div className="w-full h-full p-6 sm:p-7 rounded-2xl bg-[#1D1D1F]/90 backdrop-blur-2xl border border-white/10 flex flex-col justify-between shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)] select-none">
          <div>
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Server size={15} className="text-apple-blue-dark" />
                <span className="text-xs font-medium text-white">
                  Technical Focus
                </span>
              </div>
              <span className="text-[11px] font-mono text-apple-muted">Architecture</span>
            </div>

            {/* Focus Pillars */}
            <div className="pt-3.5 space-y-3">
              <div>
                <div className="text-[11px] font-mono text-apple-blue-dark">
                  01 • Backend Architecture
                </div>
                <p className="text-sm text-white font-medium">
                  FastAPI &amp; PostgreSQL
                </p>
                <p className="text-xs text-apple-secondary leading-relaxed">
                  Clean REST endpoints, relational schemas, async task queues, and secure JWT authentication.
                </p>
              </div>

              <div>
                <div className="text-[11px] font-mono text-apple-blue-dark">
                  02 • Frontend Engineering
                </div>
                <p className="text-sm text-white font-medium">
                  React &amp; TypeScript
                </p>
                <p className="text-xs text-apple-secondary leading-relaxed">
                  Type-safe component architectures, predictable state management, and Apple-grade minimalism.
                </p>
              </div>

              <div>
                <div className="text-[11px] font-mono text-apple-blue-dark">
                  03 • Applied Intelligence
                </div>
                <p className="text-sm text-white font-medium">
                  AI APIs &amp; RAG Fundamentals
                </p>
                <p className="text-xs text-apple-secondary leading-relaxed">
                  Semantic embeddings, context-grounded retrieval, and AST code indexing.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-apple-muted">
            <span>Engineering Discipline</span>
            <span className="text-apple-blue-dark">Production Ready</span>
          </div>
        </div>
      ),
    },

    // Card 3: Track Record
    {
      id: "card-track-record",
      content: (
        <div className="w-full h-full p-6 sm:p-7 rounded-2xl bg-[#1D1D1F]/90 backdrop-blur-2xl border border-white/10 flex flex-col justify-between shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)] select-none">
          <div>
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Award size={15} className="text-apple-blue-dark" />
                <span className="text-xs font-medium text-white">
                  Track Record
                </span>
              </div>
              <span className="text-[11px] font-mono text-apple-muted">Milestones</span>
            </div>

            {/* Highlights */}
            <div className="pt-4 space-y-3.5">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-apple-blue-dark shrink-0 mt-0.5">
                  <Terminal size={13} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Hackathon Participant</h4>
                  <p className="text-xs text-apple-secondary mt-0.5 leading-relaxed">
                    Collaborated under tight deadlines to prototype, build, and deliver full-stack solutions.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-apple-blue-dark shrink-0 mt-0.5">
                  <Users size={13} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">College Fest Coordinator</h4>
                  <p className="text-xs text-apple-secondary mt-0.5 leading-relaxed">
                    Orchestrated student technical challenges, logistics, and inter-department coordination.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                  <CheckCircle2 size={13} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Oracle &amp; NPTEL Certified</h4>
                  <p className="text-xs text-apple-secondary mt-0.5 leading-relaxed">
                    Completed verified certifications in programming foundations and database management.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-apple-muted">
            <span>Verified Credentials</span>
            <span className="text-emerald-400">Validated ✓</span>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-apple-tile-1 border-y border-apple-hairline overflow-hidden">
      {/* Background: Kinetic Grid with subtle opacity and radial/vertical fade masks */}
      <div
        className="absolute inset-0 pointer-events-none -z-10 opacity-20 overflow-hidden"
        style={{
          maskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
        }}
        aria-hidden="true"
      >
        <KineticGrid
          background="transparent"
          lineColor="#2997FF"
          dotColor="#FFFFFF"
          trailColor="#0066CC"
          spacing={44}
          radius={260}
          strength={3}
          trail={true}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header with Scramble Text Eyebrow & Text Morph Headline */}
        <div className="flex flex-col space-y-4 mb-16">
          {/* Eyebrow: Scramble Text triggered once on scroll-into-view */}
          <div className="flex items-center gap-3">
            <span className="w-6 h-[2px] bg-apple-blue-dark rounded-full" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-widest uppercase text-apple-blue-dark font-mono">
              <ScrambleText text="01 / ABOUT" speed={35} triggerOnView={true} />
            </span>
          </div>

          {/* Headline: Text Morph dynamic cycle */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.18] max-w-4xl">
            Engineering reliable full-stack systems—from{" "}
            <TextMorph
              words={["FastAPI backends", "scalable APIs", "RAG workflows"]}
              interval={3000}
              className="px-1 text-apple-blue-dark underline decoration-apple-blue-dark/40 underline-offset-4"
            />{" "}
            to interactive web interfaces.
          </h2>
        </div>

        {/* Story Narrative & Swipe Stack Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column (lg:col-span-7): Honest Engineering Narrative */}
          <div className="lg:col-span-7 space-y-6 text-apple-secondary text-[17px] leading-relaxed">
            <p className="text-white text-xl sm:text-2xl font-normal leading-snug">
              I&apos;m Gopal Krishna, a Computer Science and Engineering student graduating in 2027.
            </p>
            <p>
              I enjoy building practical software applications and exploring how frontend and backend architectures interconnect to produce reliable, high-performance digital experiences.
            </p>
            <p>
              Rather than chasing fleeting buzzwords, I focus on software engineering fundamentals: understanding relational schemas and transaction consistency in PostgreSQL, architecting modular RESTful services with FastAPI, structuring type-safe interfaces in React and TypeScript, and maintaining disciplined Git workflows.
            </p>
            <p>
              Currently, I am expanding my full-stack depth through end-to-end project implementations, API integrations, and continuous exploration of developer tooling.
            </p>
          </div>

          {/* Right Column (lg:col-span-5): Originkit Swipe Stack */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="w-full max-w-[340px] sm:max-w-[360px] h-[400px] flex items-center justify-center">
              <CardStack
                ref={swipeStackRef}
                cardsData={stackCards}
                cardWidth="100%"
                cardHeight={390}
                cardRadius={16}
                tiltAngle={-8}
                xOffset={12}
                onCardChange={(idx) => setActiveCardIndex(idx)}
              />
            </div>

            {/* Interactive hint button underneath Swipe Stack */}
            <button
              type="button"
              onClick={() => swipeStackRef.current?.cycleNext()}
              className="inline-flex items-center justify-center gap-2 pt-5 text-xs font-mono text-apple-muted hover:text-white transition-colors cursor-pointer select-none group focus:outline-none"
              aria-label="Cycle to next about card"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-apple-blue-dark group-hover:bg-white transition-colors" />
              <span>Drag or click • 0{activeCardIndex + 1} / 03</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
