"use client";

import React, { useRef, useEffect } from "react";
import { Sparkles, ArrowRight, Wand2, XCircle } from "lucide-react";
import { CreationMode, GenerationStatus } from "@/lib/types/studio";

interface PromptComposerProps {
  mode: CreationMode;
  prompt: string;
  onPromptChange: (prompt: string) => void;
  status: GenerationStatus;
  onSubmit: () => void;
  onCancel: () => void;
  onApplyCatalyst: (enrichedPrompt: string) => void;
}

const IMAGE_SPARKS = [
  "Brutalist concrete observatory under a twin moon, Hasselblad 80mm f/2.8, atmospheric cosmic dust",
  "Sculptural obsidian silhouette in high-contrast monochrome studio, Leica Monochrom 35mm",
  "Bioluminescent architectural greenhouse with cantilevered quartz roofs at blue hour",
];

const PRODUCT_SPARKS = [
  "Minimalist portable haptic audio synthesizer with milled mechanical switches, grade 5 brushed titanium",
  "Monolithic manual coffee brewer, Apple-Braun minimalism, non-reflective white technical ceramic",
  "Aerospace-grade drone flight controller with smoked obsidian glass canopy and knurled dials",
];

export function PromptComposer({
  mode,
  prompt,
  onPromptChange,
  status,
  onSubmit,
  onCancel,
  onApplyCatalyst,
}: PromptComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const isImageMode = mode === "image";
  const isLoading = status === "submitting" || status === "processing" || status === "queued";
  const charCount = prompt.length;
  const maxChars = 1500;

  // Handle keyboard shortcut (Cmd/Ctrl + Enter)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      if (!isLoading && prompt.trim().length > 0) {
        onSubmit();
      }
    }
  };

  // Quick catalyst enrichment
  const handleEnhancePrompt = () => {
    if (!prompt.trim()) return;
    const addition = isImageMode
      ? ", 35mm prime lens, volumetric studio rim lighting, 8k resolution, editorial fine art masterwork"
      : ", industrial design prototype, precision CNC tolerance seams, studio softbox lighting, 8k octane render";
    onApplyCatalyst(prompt.trim() + addition);
  };

  const sparks = isImageMode ? IMAGE_SPARKS : PRODUCT_SPARKS;

  return (
    <div className="w-full space-y-3">
      {/* Quick Catalyst Spark Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs">
        <span className="flex items-center space-x-1 font-mono uppercase tracking-wider text-atelier-muted shrink-0">
          <Sparkles className="h-3 w-3 text-accent-catalyst" />
          <span>Sparks:</span>
        </span>
        <div className="flex gap-2">
          {sparks.map((spark, idx) => (
            <button
              key={idx}
              type="button"
              disabled={isLoading}
              onClick={() => onPromptChange(spark)}
              className="truncate max-w-[280px] sm:max-w-[360px] rounded-full border border-border-subtle bg-surface-panel px-3 py-1 text-xs text-atelier-secondary transition-all hover:border-border-medium hover:text-atelier-primary"
              title={spark}
            >
              {spark}
            </button>
          ))}
        </div>
      </div>

      {/* Main Composer Box */}
      <div className="relative rounded-2xl border border-border-medium bg-surface-panel p-3 sm:p-4 shadow-elevated transition-all focus-within:border-border-strong">
        <label htmlFor="prompt-input" className="sr-only">
          Creative Prompt Input
        </label>
        <textarea
          id="prompt-input"
          ref={textareaRef}
          value={prompt}
          onChange={(e) => onPromptChange(e.target.value.slice(0, maxChars))}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          rows={3}
          placeholder={
            isImageMode
              ? "Describe your visual concept... (e.g. A solitary architect surveying a brutalist observatory under a twin moon)"
              : "Describe your industrial product concept... (e.g. Minimalist portable haptic audio synthesizer with milled mechanical switches)"
          }
          className="w-full resize-none bg-transparent font-sans text-sm sm:text-base text-atelier-primary placeholder:text-atelier-muted focus:outline-none disabled:opacity-60"
        />

        {/* Action Toolbar */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-2.5">
          {/* Left: Catalyst Enricher & Counter */}
          <div className="flex items-center space-x-3">
            <button
              type="button"
              disabled={isLoading || !prompt.trim()}
              onClick={handleEnhancePrompt}
              className="flex items-center space-x-1.5 rounded-lg border border-border-subtle bg-surface-input px-2.5 py-1 text-xs text-accent-catalyst transition-all hover:border-accent-catalyst/40 hover:bg-accent-catalyst/10 disabled:opacity-40"
              title="Enrich prompt with photographic or industrial direction"
            >
              <Wand2 className="h-3 w-3" />
              <span className="hidden sm:inline">Enhance Prompt</span>
            </button>

            <span className="text-[11px] font-mono text-atelier-muted">
              {charCount} / {maxChars}
            </span>
          </div>

          {/* Right: Key hint & Primary Action Button */}
          <div className="flex items-center space-x-3">
            <span className="hidden text-[11px] font-mono text-atelier-muted lg:inline">
              <kbd className="rounded border border-border-subtle bg-surface-input px-1.5 py-0.5">
                Cmd+Enter
              </kbd>
            </span>

            {isLoading ? (
              <button
                type="button"
                onClick={onCancel}
                className="flex items-center space-x-1.5 rounded-xl border border-status-error/40 bg-status-error/10 px-4 py-2 text-xs font-semibold text-status-error transition-all hover:bg-status-error/20"
              >
                <XCircle className="h-4 w-4" />
                <span>Cancel</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={!prompt.trim()}
                onClick={onSubmit}
                className={`flex items-center space-x-2 rounded-xl px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed ${
                  isImageMode
                    ? "bg-accent-image text-surface-void hover:opacity-90 shadow-glow-image"
                    : "bg-accent-product text-surface-void hover:opacity-90 shadow-glow-product"
                }`}
              >
                <span>{isImageMode ? "Generate Image" : "Render Concept"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
