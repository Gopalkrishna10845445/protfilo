"use client";

import React from "react";
import dynamic from "next/dynamic";
import { FileText, Download, ExternalLink, GraduationCap, Code2, Award } from "lucide-react";
import ScrambleText from "@/components/originkit/ui/scrambletext";

const VelourBolster = dynamic(
  () => import("@/components/originkit/ui/velour-bolster"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 rounded-full border-2 border-apple-blue border-t-transparent animate-spin" />
        <span className="text-xs font-mono text-apple-muted">Loading Velour Bolster...</span>
      </div>
    ),
  }
);

export function ResumeSection() {
  return (
    <section
      id="resume"
      className="relative py-24 bg-apple-black border-t border-apple-hairline overflow-hidden"
    >
      {/* Background Ambience */}
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(41, 151, 255, 0.05), transparent 75%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col space-y-4 mb-14 text-center items-center">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[2px] bg-apple-blue-dark rounded-full" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-widest uppercase text-apple-blue-dark font-mono">
              <ScrambleText text="04 / RESUME" speed={35} triggerOnView={true} />
            </span>
            <span className="w-6 h-[2px] bg-apple-blue-dark rounded-full" aria-hidden="true" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
            Curriculum Vitae &amp; Credentials
          </h2>

          <p className="text-apple-secondary text-base sm:text-lg max-w-2xl leading-relaxed">
            A comprehensive record of my academic standing, core technical stack, and software engineering projects.
          </p>
        </div>

        {/* Centerpiece: Velour Bolster Showcase Stage */}
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div className="w-full rounded-3xl bg-[#070709] border border-white/10 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.85)] p-4 sm:p-8 flex flex-col items-center relative overflow-hidden">
            {/* Top Bar Indicator */}
            <div className="w-full flex items-center justify-between pb-4 border-b border-white/5 text-[11px] font-mono text-apple-muted">
              <div className="flex items-center gap-2">
                <FileText size={14} className="text-apple-blue-dark" />
                <span className="text-white font-medium">Dasari_Gopal_Krishna_Resume_Revised.pdf</span>
              </div>
              <span className="hidden sm:inline text-apple-secondary">Interactive Velour Pill</span>
            </div>

            {/* Velour Bolster Component Frame */}
            <div className="w-full max-w-[680px] aspect-[1200/800] my-4 flex items-center justify-center">
              <VelourBolster
                text="VIEW RESUME"
                link="/Dasari_Gopal_Krishna_Resume_Revised.pdf"
                fabric="#0066CC"
                textColor="#FFFFFF"
                background="transparent"
                buttonWidth={520}
                buttonHeight={176}
                radius={88}
                advanced={{
                  hem: 5,
                  nap: 100,
                  fuzz: 0.45,
                  glow: 0,
                  pile: 100,
                  sheen: 100,
                  shadow: 28,
                  wrinkles: 100,
                  lightAngle: 35,
                  lightHeight: 41,
                }}
              />
            </div>

            {/* Interaction Hint & Secondary Actions */}
            <div className="w-full pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs font-mono text-apple-muted text-center sm:text-left">
                Hover to swell the velvet cushion • Click bolster to view
              </p>

              <div className="flex items-center gap-3">
                <a
                  href="/Dasari_Gopal_Krishna_Resume_Revised.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-apple-pill bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-medium text-white transition-all apple-btn-active"
                >
                  <span>Open PDF</span>
                  <ExternalLink size={13} className="text-apple-secondary" />
                </a>

                <a
                  href="/Dasari_Gopal_Krishna_Resume_Revised.pdf"
                  download="Dasari_Gopal_Krishna_Resume.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-apple-pill bg-apple-blue hover:bg-apple-blue-focus text-xs font-medium text-white transition-all apple-btn-active shadow-apple-card"
                >
                  <span>Download</span>
                  <Download size={13} />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Credential Highlights */}
          <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <div className="p-5 rounded-2xl bg-[#1D1D1F]/70 border border-white/5 backdrop-blur-md">
              <div className="flex items-center gap-2.5 mb-2 text-apple-blue-dark">
                <GraduationCap size={16} />
                <span className="text-xs font-mono text-apple-muted">Education</span>
              </div>
              <h4 className="text-sm font-semibold text-white">B.Tech in CSE</h4>
              <p className="text-xs text-apple-secondary mt-1">Class of 2027 • CGPA 8.5+</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#1D1D1F]/70 border border-white/5 backdrop-blur-md">
              <div className="flex items-center gap-2.5 mb-2 text-apple-blue-dark">
                <Code2 size={16} />
                <span className="text-xs font-mono text-apple-muted">Primary Focus</span>
              </div>
              <h4 className="text-sm font-semibold text-white">Full-Stack Architecture</h4>
              <p className="text-xs text-apple-secondary mt-1">Python, FastAPI, React, PostgreSQL</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#1D1D1F]/70 border border-white/5 backdrop-blur-md">
              <div className="flex items-center gap-2.5 mb-2 text-emerald-400">
                <Award size={16} />
                <span className="text-xs font-mono text-apple-muted">Verification</span>
              </div>
              <h4 className="text-sm font-semibold text-white">Certified Skills</h4>
              <p className="text-xs text-apple-secondary mt-1">Oracle Foundations &amp; NPTEL</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
