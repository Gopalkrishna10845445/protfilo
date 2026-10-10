"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  CreationMode,
  AspectRatio,
  ImageAesthetic,
  ProductMaterial,
  ProductLighting,
  ProductPerspective,
  ProviderId,
  GenerationStatus,
  GenerationResult,
  ProviderErrorPayload,
} from "@/lib/types/studio";
import { StudioHeader } from "./StudioHeader";
import { ParameterStrip } from "./ParameterStrip";
import { PromptComposer } from "./PromptComposer";
import { CrucibleCanvas } from "./CrucibleCanvas";

export function StudioShell() {
  // Mode & Parameters
  const [mode, setMode] = useState<CreationMode>("image");
  const [prompt, setPrompt] = useState<string>("");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("16:9");
  const [aesthetic, setAesthetic] = useState<ImageAesthetic>("Cinematic");
  const [material, setMaterial] = useState<ProductMaterial>("Brushed Titanium");
  const [lighting, setLighting] = useState<ProductLighting>("Rim Noir");
  const [perspective, setPerspective] = useState<ProductPerspective>("Hero Front 3/4");

  // Operational State
  const [status, setStatus] = useState<GenerationStatus>("idle");
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<ProviderErrorPayload | null>(null);
  const [activeProviderId, setActiveProviderId] = useState<ProviderId>("pollinations");

  // Drawers & Modals (hooks prepared for Increments 5-7)
  const [vaultCount, setVaultCount] = useState<number>(0);
  const [isVaultOpen, setIsVaultOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isSpecSheetOpen, setIsSpecSheetOpen] = useState<boolean>(false);

  // AbortController for cancel
  const abortControllerRef = useRef<AbortController | null>(null);

  // Sync data-mode on document for CSS variable mapping
  useEffect(() => {
    document.documentElement.setAttribute("data-mode", mode);
  }, [mode]);

  // Handle Mode Change
  const handleModeChange = (newMode: CreationMode) => {
    setMode(newMode);
    // Smooth default aspect ratio shift if switching to product
    if (newMode === "product" && aspectRatio === "9:16") {
      setAspectRatio("16:9");
    }
  };

  // Submit Generation (Universal Endpoint trigger)
  const handleSubmit = async () => {
    if (!prompt.trim()) return;

    setStatus("submitting");
    setError(null);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      setStatus("processing");

      // Payload conforming to universal adapter schema
      const payload = {
        prompt: prompt.trim(),
        mode,
        providerId: activeProviderId,
        aspectRatio,
        parameters:
          mode === "product"
            ? { material, lighting, perspective }
            : { aesthetic },
      };

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const data = await response.json();

      if (!response.ok || data.status === "failed") {
        throw new Error(data.message || `Request failed with status ${response.status}`);
      }

      setResult(data);
      setStatus("completed");
    } catch (err: any) {
      if (err.name === "AbortError") {
        setStatus("cancelled");
        setTimeout(() => setStatus("idle"), 150);
      } else {
        setStatus("failed");
        setError({
          providerId: activeProviderId,
          code: "PROVIDER_ERROR",
          message: err.message || "An unexpected error occurred during creation.",
          isRetryable: true,
        });
      }
    } finally {
      abortControllerRef.current = null;
    }
  };

  // Cancel in-flight generation
  const handleCancel = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  };

  return (
    <div
      data-mode={mode}
      className="relative flex min-h-screen flex-col bg-surface-void text-atelier-primary transition-colors duration-500"
    >
      {/* Studio Header Bar */}
      <StudioHeader
        mode={mode}
        onModeChange={handleModeChange}
        activeProviderId={activeProviderId}
        vaultCount={vaultCount}
        onOpenVault={() => setIsVaultOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Main Studio Viewport */}
      <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col justify-between space-y-6">
        {/* The Central Crucible Canvas */}
        <section aria-label="Visual Crucible Viewport" className="w-full flex-1 flex items-center">
          <CrucibleCanvas
            mode={mode}
            status={status}
            result={result}
            error={error}
            aspectRatio={aspectRatio}
            onRetry={handleSubmit}
            onRefinePrompt={(refined) => setPrompt(refined)}
            onToggleSpecSheet={() => setIsSpecSheetOpen(!isSpecSheetOpen)}
          />
        </section>

        {/* Lower Control Deck: Parameters & Prompt Composer */}
        <section aria-label="Studio Control Deck" className="w-full max-w-5xl mx-auto space-y-3">
          <ParameterStrip
            mode={mode}
            aspectRatio={aspectRatio}
            onAspectRatioChange={setAspectRatio}
            aesthetic={aesthetic}
            onAestheticChange={setAesthetic}
            material={material}
            onMaterialChange={setMaterial}
            lighting={lighting}
            onLightingChange={setLighting}
            perspective={perspective}
            onPerspectiveChange={setPerspective}
            disabled={status === "processing" || status === "submitting"}
          />

          <PromptComposer
            mode={mode}
            prompt={prompt}
            onPromptChange={setPrompt}
            status={status}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            onApplyCatalyst={(enriched) => setPrompt(enriched)}
          />
        </section>
      </main>
    </div>
  );
}
