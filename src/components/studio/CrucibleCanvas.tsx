"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  CreationMode,
  GenerationStatus,
  GenerationResult,
  ProviderErrorPayload,
  AspectRatio,
} from "@/lib/types/studio";
import {
  Sparkles,
  Download,
  RotateCcw,
  Sliders,
  AlertCircle,
  Copy,
  Check,
  Maximize2,
} from "lucide-react";

interface CrucibleCanvasProps {
  mode: CreationMode;
  status: GenerationStatus;
  result: GenerationResult | null;
  error: ProviderErrorPayload | null;
  aspectRatio: AspectRatio;
  onRetry: () => void;
  onRefinePrompt: (prompt: string) => void;
  onToggleSpecSheet?: () => void;
  onSelectShowcaseItem?: (preset: any) => void;
}

const ASPECT_RATIO_CLASSES: Record<AspectRatio, string> = {
  "1:1": "aspect-square",
  "16:9": "aspect-[16/9]",
  "9:16": "aspect-[9/16]",
  "4:3": "aspect-[4/3]",
  "3:2": "aspect-[3/2]",
};

export function CrucibleCanvas({
  mode,
  status,
  result,
  error,
  aspectRatio,
  onRetry,
  onRefinePrompt,
  onToggleSpecSheet,
}: CrucibleCanvasProps) {
  const [copied, setCopied] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const isImageMode = mode === "image";
  const isLoading = status === "submitting" || status === "processing" || status === "queued";
  const activeRatioClass = result
    ? ASPECT_RATIO_CLASSES[result.aspectRatio] || "aspect-[16/9]"
    : ASPECT_RATIO_CLASSES[aspectRatio] || "aspect-[16/9]";

  const handleCopyPrompt = () => {
    if (result) {
      navigator.clipboard.writeText(result.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = async () => {
    if (!result) return;
    try {
      // Trigger download via proxy or direct link
      const a = document.createElement("a");
      a.href = `/api/proxy-image?url=${encodeURIComponent(result.imageUrl)}`;
      a.download = `imagine-${result.mode}-${result.id.slice(0, 8)}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch {
      window.open(result.imageUrl, "_blank");
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      {/* Aspect Ratio Container (Zero Layout Shift) */}
      <div
        className={`relative w-full ${activeRatioClass} max-h-[68vh] overflow-hidden rounded-3xl border border-border-subtle bg-surface-workbench shadow-2xl transition-all duration-500`}
      >
        {/* State 1: IDLE / WELCOME */}
        {status === "idle" && !result && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            {/* Ambient Crucible Halo */}
            <div
              className={`mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-border-medium bg-surface-panel shadow-elevated transition-colors duration-500 ${
                isImageMode ? "shadow-glow-image/20" : "shadow-glow-product/20"
              }`}
            >
              <div
                className={`h-8 w-8 rounded-full border-2 border-dashed transition-all duration-700 animate-spin ${
                  isImageMode ? "border-accent-image" : "border-accent-product"
                }`}
                style={{ animationDuration: "12s" }}
              />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl italic text-atelier-primary font-medium tracking-wide">
              The Creative Crucible
            </h2>
            <p className="mt-2 max-w-md text-xs sm:text-sm text-atelier-secondary font-sans leading-relaxed">
              {isImageMode
                ? "An idea is invisible until the moment you give it form. Enter a prompt to synthesize editorial visual worlds."
                : "Specify materials, studio lighting rigs, and perspectives to materialize 2D industrial concept prototypes."}
            </p>

            <div className="mt-6 flex items-center space-x-2 text-xs font-mono text-atelier-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-status-success animate-ping" />
              <span>Studio Engine Ready</span>
            </div>
          </div>
        )}

        {/* State 2: PROCESSING (Honest Indeterminate Breathing) */}
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface-void/90 p-6 text-center backdrop-blur-md">
            {/* Breathing Halo (No Fake Numbers!) */}
            <div
              className={`relative mb-6 flex h-28 w-28 items-center justify-center rounded-full border animate-crucible-breathe ${
                isImageMode
                  ? "border-accent-image/40 bg-accent-image/5"
                  : "border-accent-product/40 bg-accent-product/5"
              }`}
            >
              <div
                className={`h-12 w-12 rounded-full border-2 border-t-transparent animate-spin ${
                  isImageMode ? "border-accent-image" : "border-accent-product"
                }`}
              />
            </div>

            <div className="space-y-1.5">
              <span className="font-mono text-xs uppercase tracking-widest text-atelier-muted">
                {status === "submitting" ? "Initiating Crucible..." : "Crystallizing Form Out of Darkness..."}
              </span>
              <h3 className="font-serif text-xl sm:text-2xl italic text-atelier-primary">
                {isImageMode ? "Synthesizing Visual Emulsion" : "Allocating Industrial Shader Specs"}
              </h3>
              <p className="text-xs text-atelier-secondary max-w-sm font-sans pt-1">
                Telemetry active. Displaying honest indeterminate processing state.
              </p>
            </div>
          </div>
        )}

        {/* State 3: FAILED (Structured Error Recovery) */}
        {status === "failed" && error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface-void/95 p-6 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-status-error/30 bg-status-error/10 text-status-error">
              <AlertCircle className="h-7 w-7" />
            </div>

            <h3 className="font-serif text-xl sm:text-2xl text-atelier-primary italic">
              Generation Interrupted
            </h3>
            <p className="mt-2 max-w-md text-xs sm:text-sm text-atelier-secondary">
              {error.message}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {error.isRetryable && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="flex items-center space-x-2 rounded-xl bg-surface-input border border-border-medium px-4 py-2 text-xs font-semibold text-atelier-primary transition-all hover:border-border-strong hover:bg-surface-panel"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Retry Generation</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* State 4: COMPLETED / RESULT DISPLAY */}
        {result && (
          <div className="relative h-full w-full group">
            <Image
              src={result.imageUrl}
              alt={result.prompt}
              fill
              unoptimized
              priority
              className={`object-contain transition-transform duration-700 ${
                isZoomed ? "scale-125 cursor-zoom-out" : "scale-100 cursor-zoom-in"
              }`}
              onClick={() => setIsZoomed(!isZoomed)}
            />

            {/* Subtle Gradient Vignette Overlay for Controls */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface-void via-surface-void/70 to-transparent p-4 sm:p-6 opacity-90 transition-opacity duration-300 group-hover:opacity-100">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                {/* Result Metadata Badges */}
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider ${
                        result.mode === "image"
                          ? "bg-accent-image/10 text-accent-image border border-accent-image/30"
                          : "bg-accent-product/10 text-accent-product border border-accent-product/30"
                      }`}
                    >
                      {result.mode === "image" ? "AI Image" : "Product Concept"}
                    </span>
                    <span className="rounded-full bg-surface-panel px-2 py-0.5 text-[10px] font-mono text-atelier-muted border border-border-subtle">
                      {result.aspectRatio}
                    </span>
                    {result.isDemoPreset && (
                      <span className="rounded-full bg-status-demo/10 text-status-demo border border-status-demo/30 px-2 py-0.5 text-[10px] font-mono">
                        Showcase Preset
                      </span>
                    )}
                    {result.seed && (
                      <span className="rounded-full bg-surface-panel px-2 py-0.5 text-[10px] font-mono text-atelier-muted border border-border-subtle">
                        Seed: {result.seed}
                      </span>
                    )}
                  </div>
                  <p className="line-clamp-2 text-xs sm:text-sm text-atelier-primary font-sans leading-snug">
                    {result.prompt}
                  </p>
                </div>

                {/* Interactive Action Toolbar */}
                <div className="flex items-center space-x-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyPrompt}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface-panel/80 text-atelier-secondary transition-all hover:border-border-medium hover:text-atelier-primary backdrop-blur-md"
                    title="Copy Prompt"
                  >
                    {copied ? <Check className="h-4 w-4 text-status-success" /> : <Copy className="h-4 w-4" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => onRefinePrompt(`${result.prompt}, variation perspective, alternative dramatic framing`)}
                    className="flex items-center space-x-1.5 rounded-xl border border-border-subtle bg-surface-panel/80 px-3 py-2 text-xs font-medium text-atelier-secondary transition-all hover:border-border-medium hover:text-atelier-primary backdrop-blur-md"
                    title="Generate Stylistic Variation"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Variation</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onRefinePrompt(result.prompt)}
                    className="flex items-center space-x-1.5 rounded-xl border border-border-subtle bg-surface-panel/80 px-3 py-2 text-xs font-medium text-atelier-secondary transition-all hover:border-border-medium hover:text-atelier-primary backdrop-blur-md"
                    title="Refine Prompt in Composer"
                  >
                    <Sliders className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Refine</span>
                  </button>

                  {result.mode === "product" && onToggleSpecSheet && (
                    <button
                      type="button"
                      onClick={onToggleSpecSheet}
                      className="flex items-center space-x-1.5 rounded-xl border border-accent-product/40 bg-accent-product/10 px-3 py-2 text-xs font-semibold text-accent-product transition-all hover:bg-accent-product/20 backdrop-blur-md"
                    >
                      <span>Spec Sheet</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleDownload}
                    className="flex items-center space-x-1.5 rounded-xl border border-border-subtle bg-surface-panel/80 px-3 py-2 text-xs font-medium text-atelier-secondary transition-all hover:border-border-medium hover:text-atelier-primary backdrop-blur-md"
                    title="Download High-Resolution Asset"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Download</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsZoomed(!isZoomed)}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface-panel/80 text-atelier-secondary transition-all hover:border-border-medium hover:text-atelier-primary backdrop-blur-md"
                    title={isZoomed ? "Zoom Out" : "Zoom In"}
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
