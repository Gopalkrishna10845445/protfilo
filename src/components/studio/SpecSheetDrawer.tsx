"use client";

import React, { useEffect } from "react";
import { GenerationResult } from "@/lib/types/studio";
import { X, Layers, Sun, Eye, Cpu, ShieldAlert, Download, Copy, Check } from "lucide-react";

interface SpecSheetDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  result: GenerationResult | null;
}

export function SpecSheetDrawer({ isOpen, onClose, result }: SpecSheetDrawerProps) {
  const [copied, setCopied] = React.useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !result) return null;

  const params = result.parameters || {};
  const material = (params.material as string) || "Not Specified";
  const lighting = (params.lighting as string) || "Not Specified";
  const perspective = (params.perspective as string) || "Not Specified";

  const handleCopySpecs = () => {
    const text = `IMAGINE INDUSTRIAL SPEC SHEET
Concept: ${result.prompt}
Material: ${material}
Lighting: ${lighting}
Perspective: ${perspective}
Aspect Ratio: ${result.aspectRatio}
Provider: ${result.providerId}
Seed: ${result.seed || "N/A"}
Date: ${result.createdAt}
Disclaimer: 2D visual concept render; not parametric CAD.`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(result, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `industrial-spec-${result.id.slice(0, 8)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-surface-void/70 backdrop-blur-sm transition-opacity duration-300">
      {/* Scrim click outside */}
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      {/* Drawer Body */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Industrial Design Specification Sheet"
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border-medium bg-surface-panel p-6 shadow-modal overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border-subtle pb-4">
          <div className="flex items-center space-x-2">
            <Cpu className="h-5 w-5 text-accent-product" />
            <h2 className="font-serif text-xl italic font-semibold text-atelier-primary">
              Industrial Spec Sheet
            </h2>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle text-atelier-muted transition-colors hover:border-border-medium hover:text-atelier-primary"
            aria-label="Close Spec Sheet"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* CAD Disclaimer Reality Check */}
        <div className="mt-4 flex items-start space-x-3 rounded-xl border border-accent-product/30 bg-accent-product/10 p-3.5 text-xs text-atelier-secondary">
          <ShieldAlert className="h-5 w-5 text-accent-product shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong className="text-accent-product font-semibold block mb-0.5">
              Visual Concept Disclosure
            </strong>
            This generation is an industrial design concept render for visual prototyping. It does
            not constitute parametric CAD geometry, a STEP file, or production-ready tooling.
          </div>
        </div>

        {/* Specification Attributes */}
        <div className="mt-6 space-y-4">
          {/* Material */}
          <div className="rounded-xl border border-border-subtle bg-surface-input p-3.5">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-atelier-muted">
              <Layers className="h-3.5 w-3.5 text-accent-product" />
              <span>Material Composition</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-atelier-primary">{material}</p>
          </div>

          {/* Lighting */}
          <div className="rounded-xl border border-border-subtle bg-surface-input p-3.5">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-atelier-muted">
              <Sun className="h-3.5 w-3.5 text-accent-product" />
              <span>Studio Lighting Rig</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-atelier-primary">{lighting}</p>
          </div>

          {/* Perspective */}
          <div className="rounded-xl border border-border-subtle bg-surface-input p-3.5">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-atelier-muted">
              <Eye className="h-3.5 w-3.5 text-accent-product" />
              <span>Perspective Framing</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-atelier-primary">{perspective}</p>
          </div>

          {/* Technical Telemetry */}
          <div className="rounded-xl border border-border-subtle bg-surface-input p-3.5 space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-atelier-muted">
              Hardware Telemetry
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div>
                <span className="text-atelier-muted">Aspect Ratio:</span>{" "}
                <span className="text-atelier-primary">{result.aspectRatio}</span>
              </div>
              <div>
                <span className="text-atelier-muted">Provider:</span>{" "}
                <span className="text-atelier-primary capitalize">{result.providerId}</span>
              </div>
              <div>
                <span className="text-atelier-muted">Seed:</span>{" "}
                <span className="text-atelier-primary">{result.seed || "Dynamic"}</span>
              </div>
              <div>
                <span className="text-atelier-muted">Timestamp:</span>{" "}
                <span className="text-atelier-primary">
                  {new Date(result.createdAt).toLocaleTimeString()}
                </span>
              </div>
            </div>
          </div>

          {/* Synthesized Directive Prompt */}
          <div className="rounded-xl border border-border-subtle bg-surface-input p-3.5 space-y-1.5">
            <div className="text-xs font-mono uppercase tracking-wider text-atelier-muted">
              Synthesized Directive
            </div>
            <p className="text-xs text-atelier-secondary font-mono leading-relaxed max-h-32 overflow-y-auto">
              {result.synthesizedPrompt || result.prompt}
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-auto pt-6 border-t border-border-subtle flex items-center space-x-3">
          <button
            type="button"
            onClick={handleCopySpecs}
            className="flex-1 flex items-center justify-center space-x-2 rounded-xl border border-border-subtle bg-surface-input py-2.5 text-xs font-medium text-atelier-primary hover:border-border-medium hover:bg-surface-workbench transition-all"
          >
            {copied ? <Check className="h-4 w-4 text-status-success" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? "Copied" : "Copy Specs"}</span>
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="flex-1 flex items-center justify-center space-x-2 rounded-xl border border-accent-product/30 bg-accent-product/10 py-2.5 text-xs font-semibold text-accent-product hover:bg-accent-product/20 transition-all"
          >
            <Download className="h-4 w-4" />
            <span>Export JSON</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
