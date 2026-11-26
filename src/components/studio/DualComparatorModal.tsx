"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { StudioVaultItem } from "@/lib/types/studio";
import { X, Columns, MoveHorizontal } from "lucide-react";

interface DualComparatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemA: StudioVaultItem | null;
  itemB: StudioVaultItem | null;
}

export function DualComparatorModal({
  isOpen,
  onClose,
  itemA,
  itemB,
}: DualComparatorModalProps) {
  const [sliderPos, setSliderPos] = useState<number>(50); // percentage (0 - 100)
  const isDraggingRef = useRef<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Keyboard navigation & Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
      if (e.key === "ArrowLeft" && isOpen) {
        setSliderPos((prev) => Math.max(5, prev - 5));
      }
      if (e.key === "ArrowRight" && isOpen) {
        setSliderPos((prev) => Math.min(95, prev + 5));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handlePointerDown = () => {
    isDraggingRef.current = true;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(pct);
  };

  if (!isOpen || !itemA || !itemB) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-surface-void/80 p-4 backdrop-blur-md">
      <div className="relative flex h-full max-h-[90vh] w-full max-w-6xl flex-col rounded-3xl border border-border-medium bg-surface-panel p-6 shadow-modal">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border-subtle pb-4">
          <div className="flex items-center space-x-2">
            <Columns className="h-5 w-5 text-accent-image" />
            <h2 className="font-serif text-xl italic font-semibold text-atelier-primary">
              Dual Crucible Comparator
            </h2>
            <span className="text-xs font-mono text-atelier-muted">
              (Use Arrow Keys or Drag Divider to Inspect Diff)
            </span>
          </div>

          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle text-atelier-muted hover:border-border-medium hover:text-atelier-primary"
            aria-label="Close Comparator"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Comparison Stage */}
        <div
          ref={containerRef}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="relative mt-4 flex-1 w-full overflow-hidden rounded-2xl border border-border-subtle bg-surface-workbench select-none cursor-col-resize"
        >
          {/* Item B (Base / Right layer) */}
          <div className="absolute inset-0">
            <Image
              src={itemB.imageUrl}
              alt={itemB.prompt}
              fill
              unoptimized
              className="object-contain"
            />
            {/* Metadata Badge Right */}
            <div className="absolute right-4 top-4 rounded-xl border border-border-subtle bg-surface-panel/90 p-3 text-xs backdrop-blur-md max-w-xs pointer-events-none">
              <span className="font-mono text-[10px] uppercase text-accent-product tracking-wider block">
                Version B (v{itemB.version || 1})
              </span>
              <p className="line-clamp-2 text-atelier-primary font-medium mt-1">{itemB.prompt}</p>
              <div className="mt-1 font-mono text-[10px] text-atelier-muted">
                {itemB.aspectRatio} • {itemB.providerId}
              </div>
            </div>
          </div>

          {/* Item A (Clipped / Left layer) */}
          <div
            className="absolute inset-y-0 left-0 overflow-hidden"
            style={{ width: `${sliderPos}%` }}
          >
            <div className="relative h-full w-full" style={{ width: containerRef.current?.clientWidth || "100%" }}>
              <Image
                src={itemA.imageUrl}
                alt={itemA.prompt}
                fill
                unoptimized
                className="object-contain"
              />
            </div>
            {/* Metadata Badge Left */}
            <div className="absolute left-4 top-4 rounded-xl border border-border-subtle bg-surface-panel/90 p-3 text-xs backdrop-blur-md max-w-xs pointer-events-none">
              <span className="font-mono text-[10px] uppercase text-accent-image tracking-wider block">
                Version A (v{itemA.version || 1})
              </span>
              <p className="line-clamp-2 text-atelier-primary font-medium mt-1">{itemA.prompt}</p>
              <div className="mt-1 font-mono text-[10px] text-atelier-muted">
                {itemA.aspectRatio} • {itemA.providerId}
              </div>
            </div>
          </div>

          {/* Split Slider Draggable Divider Line */}
          <div
            onPointerDown={handlePointerDown}
            className="absolute inset-y-0 w-1 bg-atelier-primary/80 shadow-2xl flex items-center justify-center -ml-0.5 cursor-col-resize hover:bg-accent-image transition-colors"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-border-strong bg-surface-panel shadow-modal">
              <MoveHorizontal className="h-4 w-4 text-atelier-primary" />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between text-xs text-atelier-secondary font-mono border-t border-border-subtle pt-3">
          <span>Split: {Math.round(sliderPos)}% / {Math.round(100 - sliderPos)}%</span>
          <span>Tip: Drag horizontal handle or tap left/right arrow keys</span>
        </div>
      </div>
    </div>
  );
}
