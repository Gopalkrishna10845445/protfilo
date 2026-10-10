"use client";

import React, { useState, useEffect } from "react";
import { useStudioState } from "@/hooks/useStudioState";
import { StudioHeader } from "./StudioHeader";
import { ParameterStrip } from "./ParameterStrip";
import { PromptComposer } from "./PromptComposer";
import { CrucibleCanvas } from "./CrucibleCanvas";
import { SpecSheetDrawer } from "./SpecSheetDrawer";
import { VaultDrawer } from "./VaultDrawer";
import { DualComparatorModal } from "./DualComparatorModal";
import { SettingsModal } from "./SettingsModal";
import { ParticleCanvas } from "../background/ParticleCanvas";
import { StudioVaultItem } from "@/lib/types/studio";
import { getVaultItems } from "@/lib/storage/vault-db";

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

  // Comparator State
  const [comparatorItems, setComparatorItems] = useState<{
    itemA: StudioVaultItem | null;
    itemB: StudioVaultItem | null;
    isOpen: boolean;
  }>({
    itemA: null,
    itemB: null,
    isOpen: false,
  });

  // Initial Vault Count Sync
  useEffect(() => {
    getVaultItems().then((items) => {
      setVaultCount(items.length);
    });
  }, [result]);

  const handleLaunchComparator = (itemA: StudioVaultItem, itemB: StudioVaultItem) => {
    setComparatorItems({ itemA, itemB, isOpen: true });
    setIsVaultOpen(false);
  };

  const handleSelectVaultItem = (item: StudioVaultItem) => {
    setResult(item);
    setMode(item.mode);
    setAspectRatio(item.aspectRatio);
    setIsVaultOpen(false);
  };

  return (
    <div
      data-mode={mode}
      className="relative flex min-h-screen flex-col bg-surface-void text-atelier-primary transition-colors duration-500 overflow-x-hidden"
    >
      {/* Background Particle Constellation & Ambient Luster */}
      <ParticleCanvas />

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
      <main className="relative z-10 flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex flex-col justify-between space-y-6">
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

      {/* Industrial Spec Sheet Drawer */}
      <SpecSheetDrawer
        isOpen={isSpecSheetOpen}
        onClose={() => setIsSpecSheetOpen(false)}
        result={result}
      />

      {/* Studio Vault History Drawer */}
      <VaultDrawer
        isOpen={isVaultOpen}
        onClose={() => setIsVaultOpen(false)}
        onSelectResult={handleSelectVaultItem}
        onRecallPrompt={(recalledPrompt) => {
          setPrompt(recalledPrompt);
          setIsVaultOpen(false);
        }}
        onOpenComparator={handleLaunchComparator}
        onVaultCountChange={setVaultCount}
      />

      {/* Dual Crucible Comparator Modal */}
      <DualComparatorModal
        isOpen={comparatorItems.isOpen}
        onClose={() => setComparatorItems((prev) => ({ ...prev, isOpen: false }))}
        itemA={comparatorItems.itemA}
        itemB={comparatorItems.itemB}
      />

      {/* Settings Modal (BYOK & Provider selection) */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        activeProviderId={activeProviderId}
        onProviderChange={setActiveProviderId}
      />
    </div>
  );
}
