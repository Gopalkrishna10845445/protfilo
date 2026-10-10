"use client";

import React, { useState } from "react";
import { useStudioState } from "@/hooks/useStudioState";
import { StudioHeader } from "./StudioHeader";
import { ParameterStrip } from "./ParameterStrip";
import { PromptComposer } from "./PromptComposer";
import { CrucibleCanvas } from "./CrucibleCanvas";

export function StudioShell() {
  const {
    mode,
    setMode,
    prompt,
    setPrompt,
    aspectRatio,
    setAspectRatio,
    aesthetic,
    setAesthetic,
    material,
    setMaterial,
    lighting,
    setLighting,
    perspective,
    setPerspective,
    status,
    result,
    setResult,
    error,
    activeProviderId,
    setActiveProviderId,
    handleSubmit,
    handleCancel,
    handleRetry,
  } = useStudioState();

  // Drawers & Modals
  const [vaultCount, setVaultCount] = useState<number>(0);
  const [isVaultOpen, setIsVaultOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isSpecSheetOpen, setIsSpecSheetOpen] = useState<boolean>(false);

  return (
    <div
      data-mode={mode}
      className="relative flex min-h-screen flex-col bg-surface-void text-atelier-primary transition-colors duration-500"
    >
      {/* Studio Header Bar */}
      <StudioHeader
        mode={mode}
        onModeChange={setMode}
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
            onRetry={handleRetry}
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
            onSubmit={() => handleSubmit()}
            onCancel={handleCancel}
            onApplyCatalyst={(enriched) => setPrompt(enriched)}
          />
        </section>
      </main>
    </div>
  );
}
