"use client";

import React from "react";
import {
  CreationMode,
  AspectRatio,
  ImageAesthetic,
  ProductMaterial,
  ProductLighting,
  ProductPerspective,
} from "@/lib/types/studio";
import { RectangleHorizontal as AspectRatioIcon, Layers, Sun, Eye } from "lucide-react";

interface ParameterStripProps {
  mode: CreationMode;
  aspectRatio: AspectRatio;
  onAspectRatioChange: (ratio: AspectRatio) => void;
  aesthetic: ImageAesthetic;
  onAestheticChange: (aesthetic: ImageAesthetic) => void;
  material: ProductMaterial;
  onMaterialChange: (material: ProductMaterial) => void;
  lighting: ProductLighting;
  onLightingChange: (lighting: ProductLighting) => void;
  perspective: ProductPerspective;
  onPerspectiveChange: (perspective: ProductPerspective) => void;
  disabled?: boolean;
}

const ASPECT_RATIOS: { value: AspectRatio; label: string; iconShape: string }[] = [
  { value: "1:1", label: "1:1 Square", iconShape: "w-3 h-3" },
  { value: "16:9", label: "16:9 Cinema", iconShape: "w-4 h-2.5" },
  { value: "9:16", label: "9:16 Story", iconShape: "w-2.5 h-4" },
  { value: "4:3", label: "4:3 Classic", iconShape: "w-3.5 h-2.5" },
  { value: "3:2", label: "3:2 Film", iconShape: "w-3.5 h-2.5" },
];

const AESTHETICS: ImageAesthetic[] = [
  "Cinematic",
  "Editorial Noir",
  "Hyper-Realistic",
  "Bauhaus Minimalism",
  "Dark Fantasy",
];

const MATERIALS: ProductMaterial[] = [
  "Brushed Titanium",
  "Matte Ceramic",
  "Smoked Obsidian Glass",
  "Anodized Aerospace Aluminum",
  "Organic Bio-Composite",
  "Walnut & Brass",
];

const LIGHTING_RIGS: ProductLighting[] = [
  "Rim Noir",
  "Studio Softbox",
  "Dramatic Horizon Rim",
  "Cyber Neon Glow",
  "Dusk Ambient",
];

const PERSPECTIVES: ProductPerspective[] = [
  "Hero Front 3/4",
  "Isometric Overhead",
  "Macro Detail",
  "Profile Silhouette",
];

export function ParameterStrip({
  mode,
  aspectRatio,
  onAspectRatioChange,
  aesthetic,
  onAestheticChange,
  material,
  onMaterialChange,
  lighting,
  onLightingChange,
  perspective,
  onPerspectiveChange,
  disabled = false,
}: ParameterStripProps) {
  const isImageMode = mode === "image";

  return (
    <div
      className="w-full rounded-2xl border border-border-subtle bg-surface-panel/90 p-3 sm:p-4 shadow-subtle backdrop-blur-sm transition-all duration-300"
      aria-label="Generation Parameters"
    >
      {isImageMode ? (
        /* AI Images Parameter Suite */
        <div className="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-center md:justify-between">
          {/* Aspect Ratio Selector */}
          <div className="flex items-center space-x-2">
            <span className="flex items-center space-x-1.5 text-xs font-mono uppercase tracking-wider text-atelier-muted">
              <AspectRatioIcon className="h-3.5 w-3.5 text-accent-image" />
              <span>Ratio:</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {ASPECT_RATIOS.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  disabled={disabled}
                  onClick={() => onAspectRatioChange(item.value)}
                  className={`flex items-center space-x-1.5 rounded-lg border px-2.5 py-1 text-xs font-mono transition-all ${
                    aspectRatio === item.value
                      ? "border-accent-image bg-accent-image/10 text-accent-image font-semibold shadow-sm"
                      : "border-border-subtle bg-surface-input text-atelier-secondary hover:border-border-medium hover:text-atelier-primary"
                  }`}
                >
                  <span
                    className={`inline-block border border-current rounded-xs ${item.iconShape}`}
                  />
                  <span>{item.value}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Aesthetic Lens Selector */}
          <div className="flex items-center space-x-2">
            <span className="flex items-center space-x-1.5 text-xs font-mono uppercase tracking-wider text-atelier-muted">
              <Layers className="h-3.5 w-3.5 text-accent-image" />
              <span>Lens:</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {AESTHETICS.map((item) => (
                <button
                  key={item}
                  type="button"
                  disabled={disabled}
                  onClick={() => onAestheticChange(item)}
                  className={`rounded-lg border px-2.5 py-1 text-xs transition-all ${
                    aesthetic === item
                      ? "border-accent-image bg-accent-image/10 text-accent-image font-semibold shadow-sm"
                      : "border-border-subtle bg-surface-input text-atelier-secondary hover:border-border-medium hover:text-atelier-primary"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Product Design Parameter Suite */
        <div className="space-y-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Material Selector */}
            <div className="flex items-center space-x-2">
              <span className="flex items-center space-x-1.5 text-xs font-mono uppercase tracking-wider text-atelier-muted shrink-0">
                <Layers className="h-3.5 w-3.5 text-accent-product" />
                <span>Material:</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {MATERIALS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    disabled={disabled}
                    onClick={() => onMaterialChange(item)}
                    className={`rounded-lg border px-2.5 py-1 text-xs transition-all ${
                      material === item
                        ? "border-accent-product bg-accent-product/10 text-accent-product font-semibold shadow-sm"
                        : "border-border-subtle bg-surface-input text-atelier-secondary hover:border-border-medium hover:text-atelier-primary"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Lighting Rig Selector */}
            <div className="flex items-center space-x-2">
              <span className="flex items-center space-x-1.5 text-xs font-mono uppercase tracking-wider text-atelier-muted shrink-0">
                <Sun className="h-3.5 w-3.5 text-accent-product" />
                <span>Lighting:</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {LIGHTING_RIGS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    disabled={disabled}
                    onClick={() => onLightingChange(item)}
                    className={`rounded-lg border px-2.5 py-1 text-xs transition-all ${
                      lighting === item
                        ? "border-accent-product bg-accent-product/10 text-accent-product font-semibold shadow-sm"
                        : "border-border-subtle bg-surface-input text-atelier-secondary hover:border-border-medium hover:text-atelier-primary"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Perspective Selector */}
          <div className="flex items-center space-x-2 pt-1 border-t border-border-subtle/50">
            <span className="flex items-center space-x-1.5 text-xs font-mono uppercase tracking-wider text-atelier-muted shrink-0">
              <Eye className="h-3.5 w-3.5 text-accent-product" />
              <span>Perspective:</span>
            </span>
            <div className="flex flex-wrap gap-1.5">
              {PERSPECTIVES.map((item) => (
                <button
                  key={item}
                  type="button"
                  disabled={disabled}
                  onClick={() => onPerspectiveChange(item)}
                  className={`rounded-lg border px-2.5 py-1 text-xs transition-all ${
                    perspective === item
                      ? "border-accent-product bg-accent-product/10 text-accent-product font-semibold shadow-sm"
                      : "border-border-subtle bg-surface-input text-atelier-secondary hover:border-border-medium hover:text-atelier-primary"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
