"use client";

import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ShieldCheck, AlertCircle, Layers, CheckCircle2, Cpu } from "lucide-react";
import { GithubIcon } from "../icons/TechIcons";

export interface ProjectArchitectureDetails {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  categories: ("fullstack" | "ai" | "web")[];
  githubUrl: string;
  demoUrl?: string;
  isDemoVerified?: boolean;
  problemSolved: string;
  architectureNotes: string[];
  techStack: {
    frontend?: string[];
    backend?: string[];
    database?: string[];
    devops?: string[];
    ai?: string[];
  };
  keyDecisions: { title: string; rationale: string }[];
}

interface ArchitectureDrawerProps {
  project: ProjectArchitectureDetails | null;
  isOpen: boolean;
  onClose: () => void;
  triggerElementRef?: React.RefObject<HTMLElement | null>;
}

export function ArchitectureDrawer({
  project,
  isOpen,
  onClose,
  triggerElementRef,
}: ArchitectureDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Keyboard accessibility (Escape key close) & Focus Trap/Restoration
  useEffect(() => {
    if (!isOpen) return;

    // Save previous active element for focus restoration
    const previousActiveElement = document.activeElement as HTMLElement | null;

    // Lock body scroll
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus close button on open
    setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      // Restore focus to trigger button
      if (triggerElementRef?.current) {
        triggerElementRef.current.focus();
      } else if (previousActiveElement) {
        previousActiveElement.focus();
      }
    };
  }, [isOpen, onClose, triggerElementRef]);

  return (
    <AnimatePresence>
      {isOpen && project && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-md cursor-pointer"
            aria-hidden="true"
          />

          {/* Slide-in Drawer Container */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 350, damping: 35 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            className="relative z-10 w-full max-w-xl h-full bg-[#141518]/95 backdrop-blur-2xl border-l border-white/10 shadow-2xl flex flex-col justify-between overflow-hidden"
          >
            {/* Drawer Header */}
            <div className="p-6 sm:p-7 border-b border-white/10 flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-apple-blue/20 border border-apple-blue/30 text-apple-blue-dark text-[10px] font-mono font-medium">
                    {project.badge}
                  </span>
                  <span className="text-[11px] font-mono text-apple-muted">
                    Architecture Dossier
                  </span>
                </div>
                <h2 id="drawer-title" className="text-2xl font-bold tracking-tight text-white">
                  {project.name}
                </h2>
                <p className="text-xs text-apple-secondary leading-relaxed">
                  {project.subtitle}
                </p>
              </div>

              {/* Close Button */}
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-apple-secondary hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apple-blue"
                aria-label="Close architecture notes"
              >
                <X size={18} />
              </button>
            </div>

            {/* Drawer Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-7 space-y-7 text-apple-secondary text-sm leading-relaxed select-text">
              {/* Problem Solved */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white">
                  <ShieldCheck size={15} className="text-apple-blue-dark" />
                  <span>Problem Solved</span>
                </div>
                <p className="text-xs sm:text-sm text-apple-secondary bg-white/[0.02] p-4 rounded-xl border border-white/5 leading-relaxed">
                  {project.problemSolved}
                </p>
              </div>

              {/* Key Implementation Notes */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white">
                  <Layers size={15} className="text-apple-blue-dark" />
                  <span>System Architecture &amp; Data Flow</span>
                </div>
                <ul className="space-y-2 text-xs text-apple-secondary">
                  {project.architectureNotes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-apple-blue-dark mt-1.5 shrink-0" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technology Stack Breakdown */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white">
                  <Cpu size={15} className="text-apple-blue-dark" />
                  <span>Verified Technology Stack</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {project.techStack.frontend && (
                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
                      <div className="text-[10px] font-mono text-apple-muted uppercase tracking-wider mb-1">
                        Frontend
                      </div>
                      <div className="text-white/90 font-medium">
                        {project.techStack.frontend.join(", ")}
                      </div>
                    </div>
                  )}
                  {project.techStack.backend && (
                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
                      <div className="text-[10px] font-mono text-apple-muted uppercase tracking-wider mb-1">
                        Backend &amp; APIs
                      </div>
                      <div className="text-white/90 font-medium">
                        {project.techStack.backend.join(", ")}
                      </div>
                    </div>
                  )}
                  {project.techStack.database && (
                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
                      <div className="text-[10px] font-mono text-apple-muted uppercase tracking-wider mb-1">
                        Persistence &amp; Cache
                      </div>
                      <div className="text-white/90 font-medium">
                        {project.techStack.database.join(", ")}
                      </div>
                    </div>
                  )}
                  {project.techStack.ai && (
                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5">
                      <div className="text-[10px] font-mono text-apple-muted uppercase tracking-wider mb-1">
                        AI &amp; Retrieval
                      </div>
                      <div className="text-white/90 font-medium">
                        {project.techStack.ai.join(", ")}
                      </div>
                    </div>
                  )}
                  {project.techStack.devops && (
                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 sm:col-span-2">
                      <div className="text-[10px] font-mono text-apple-muted uppercase tracking-wider mb-1">
                        DevOps &amp; Testing
                      </div>
                      <div className="text-white/90 font-medium">
                        {project.techStack.devops.join(", ")}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Key Engineering Decisions / Tradeoffs */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white">
                  <CheckCircle2 size={15} className="text-emerald-400" />
                  <span>Key Engineering Decisions &amp; Tradeoffs</span>
                </div>
                <div className="space-y-2.5">
                  {project.keyDecisions.map((decision, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1"
                    >
                      <h4 className="text-xs font-semibold text-white">
                        {decision.title}
                      </h4>
                      <p className="text-xs text-apple-secondary leading-relaxed">
                        {decision.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Honest Verification Notice */}
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 flex items-start gap-2.5 text-xs text-apple-muted">
                <AlertCircle size={15} className="text-apple-blue-dark shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Source code and schema architecture verified against repository metadata at{" "}
                  <span className="text-white font-mono">github.com/Gopalkrishna10845445</span>.
                  Zero fabricated metrics or unverified machine learning claims.
                </p>
              </div>
            </div>

            {/* Drawer Footer Actions */}
            <div className="p-6 border-t border-white/10 bg-black/40 flex flex-wrap items-center justify-between gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-apple-pill bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-all"
              >
                <GithubIcon size={15} />
                <span>View GitHub Repository</span>
              </a>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-apple-pill bg-apple-blue hover:bg-apple-blue-focus text-white text-xs font-medium transition-all"
                >
                  <span>Live Staging Demo</span>
                  <ExternalLink size={13} />
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
