"use client";

import React from "react";
import { Sparkles, SlidersHorizontal, Archive, Cpu } from "lucide-react";
import { CreationMode, ProviderId } from "@/lib/types/studio";

interface StudioHeaderProps {
  mode: CreationMode;
  onModeChange: (mode: CreationMode) => void;
  activeProviderId: ProviderId;
  vaultCount: number;
  onOpenVault: () => void;
  onOpenSettings: () => void;
}

export function StudioHeader({
  mode,
  onModeChange,
  activeProviderId,
  vaultCount,
  onOpenVault,
  onOpenSettings,
}: StudioHeaderProps) {
  const isImageMode = mode === "image";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-subtle bg-surface-workbench/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <div className="flex items-center space-x-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-border-medium bg-surface-panel shadow-subtle">
            <div
              className={`h-3 w-3 rounded-full transition-colors duration-300 ${
                isImageMode ? "bg-accent-image shadow-glow-image" : "bg-accent-product shadow-glow-product"
              }`}
            />
          </div>
          <div>
            <span className="font-serif text-xl tracking-wider text-atelier-primary italic font-semibold">
              IMAGINE
            </span>
            <span className="ml-2 hidden text-xs font-mono tracking-widest text-atelier-muted uppercase sm:inline-block">
              Obsidian Atelier
            </span>
          </div>
        </div>

        {/* Mode Switcher Segment */}
        <div
          role="tablist"
          aria-label="Creative Mode Selection"
          className="flex items-center rounded-xl border border-border-subtle bg-surface-panel p-1 shadow-subtle"
        >
          <button
            role="tab"
            aria-selected={isImageMode}
            onClick={() => onModeChange("image")}
            className={`flex items-center space-x-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
              isImageMode
                ? "bg-surface-input text-accent-image shadow-sm border border-border-medium font-semibold"
                : "text-atelier-secondary hover:text-atelier-primary"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Images</span>
          </button>

          <button
            role="tab"
            aria-selected={!isImageMode}
            onClick={() => onModeChange("product")}
            className={`flex items-center space-x-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
              !isImageMode
                ? "bg-surface-input text-accent-product shadow-sm border border-border-medium font-semibold"
                : "text-atelier-secondary hover:text-atelier-primary"
            }`}
          >
            <Cpu className="h-3.5 w-3.5" />
            <span>Product Design</span>
          </button>
        </div>

        {/* Status Pill & Action Triggers */}
        <div className="flex items-center space-x-2.5">
          {/* Active Provider Pill */}
          <div
            className="hidden items-center space-x-2 rounded-full border border-border-subtle bg-surface-panel px-3 py-1 text-xs font-mono text-atelier-secondary md:flex"
            title="Active inference backend"
          >
            <span
              className={`h-2 w-2 rounded-full ${
                activeProviderId === "showcase"
                  ? "bg-status-demo animate-pulse"
                  : isImageMode
                  ? "bg-accent-image"
                  : "bg-accent-product"
              }`}
            />
            <span className="capitalize">
              {activeProviderId === "showcase" ? "Showcase Presets" : `${activeProviderId} (Live)`}
            </span>
          </div>

          {/* Studio Vault Trigger */}
          <button
            onClick={onOpenVault}
            className="flex items-center space-x-1.5 rounded-lg border border-border-subtle bg-surface-panel px-3 py-1.5 text-xs font-medium text-atelier-secondary transition-all hover:border-border-medium hover:text-atelier-primary focus-visible:ring-2 focus-visible:ring-accent-active min-h-[44px] sm:min-h-0"
            aria-label={`Open Studio Vault with ${vaultCount} saved items`}
          >
            <Archive className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Vault</span>
            {vaultCount > 0 && (
              <span className="ml-1 rounded-full bg-surface-input px-1.5 py-0.5 text-[10px] font-mono text-atelier-primary border border-border-subtle">
                {vaultCount}
              </span>
            )}
          </button>

          {/* Settings Modal Trigger */}
          <button
            onClick={onOpenSettings}
            className="flex items-center space-x-1.5 rounded-lg border border-border-subtle bg-surface-panel px-3 py-1.5 text-xs font-medium text-atelier-secondary transition-all hover:border-border-medium hover:text-atelier-primary focus-visible:ring-2 focus-visible:ring-accent-active min-h-[44px] sm:min-h-0"
            aria-label="Open Studio Settings and BYOK Keys"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Settings</span>
          </button>
        </div>
      </div>
    </header>
  );
}
