"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { StudioVaultItem } from "@/lib/types/studio";
import { getVaultItems, deleteFromVault, clearVault } from "@/lib/storage/vault-db";
import {
  X,
  Archive,
  Trash2,
  Columns,
  RotateCcw,
  Sparkles,
  Layers,
  ArrowUpRight,
} from "lucide-react";

interface VaultDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (item: StudioVaultItem) => void;
  onRecallPrompt: (prompt: string) => void;
  onOpenComparator: (itemA: StudioVaultItem, itemB: StudioVaultItem) => void;
  onVaultCountChange: (count: number) => void;
}

export function VaultDrawer({
  isOpen,
  onClose,
  onSelectResult,
  onRecallPrompt,
  onOpenComparator,
  onVaultCountChange,
}: VaultDrawerProps) {
  const [items, setItems] = useState<StudioVaultItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedForCompare, setSelectedForCompare] = useState<string[]>([]);

  // Load items from IndexedDB
  const refreshItems = async () => {
    setLoading(true);
    const stored = await getVaultItems();
    setItems(stored);
    onVaultCountChange(stored.length);
    setLoading(false);
  };

  useEffect(() => {
    if (isOpen) {
      refreshItems();
    }
  }, [isOpen]);

  // Keyboard escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await deleteFromVault(id);
    setSelectedForCompare((prev) => prev.filter((itemId) => itemId !== id));
    await refreshItems();
  };

  const handleClearAll = async () => {
    if (window.confirm("Are you sure you want to clear your entire Studio Vault history?")) {
      await clearVault();
      setSelectedForCompare([]);
      await refreshItems();
    }
  };

  const toggleCompareSelect = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedForCompare((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 2) {
        return [prev[1], id];
      }
      return [...prev, id];
    });
  };

  const handleLaunchComparator = () => {
    if (selectedForCompare.length !== 2) return;
    const a = items.find((i) => i.id === selectedForCompare[0]);
    const b = items.find((i) => i.id === selectedForCompare[1]);
    if (a && b) {
      onOpenComparator(a, b);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-surface-void/70 backdrop-blur-sm transition-opacity duration-300">
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Studio Vault History"
        className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-border-medium bg-surface-panel p-6 shadow-modal overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border-subtle pb-4">
          <div className="flex items-center space-x-2">
            <Archive className="h-5 w-5 text-accent-image" />
            <h2 className="font-serif text-xl italic font-semibold text-atelier-primary">
              Studio Vault
            </h2>
            <span className="rounded-full bg-surface-input px-2 py-0.5 text-xs font-mono text-atelier-muted border border-border-subtle">
              {items.length} items
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="text-xs font-mono text-status-error/80 hover:text-status-error transition-colors px-2 py-1"
                title="Clear all saved history"
              >
                Clear
              </button>
            )}
            <button
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle text-atelier-muted hover:border-border-medium hover:text-atelier-primary"
              aria-label="Close Vault"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Compare Toolbar Banner when items selected */}
        {selectedForCompare.length > 0 && (
          <div className="mt-4 flex items-center justify-between rounded-xl border border-accent-image/40 bg-accent-image/10 p-3 text-xs">
            <span className="font-mono text-accent-image">
              {selectedForCompare.length} of 2 selected for comparison
            </span>
            {selectedForCompare.length === 2 && (
              <button
                type="button"
                onClick={handleLaunchComparator}
                className="flex items-center space-x-1.5 rounded-lg bg-accent-image px-3 py-1.5 font-semibold text-surface-void shadow-glow-image hover:opacity-90"
              >
                <Columns className="h-3.5 w-3.5" />
                <span>Launch Compare</span>
              </button>
            )}
          </div>
        )}

        {/* Vault Item List */}
        <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
          {loading ? (
            <div className="flex h-40 items-center justify-center text-xs font-mono text-atelier-muted">
              Loading local Vault...
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center p-6 border border-dashed border-border-subtle rounded-2xl">
              <Archive className="h-10 w-10 text-atelier-muted mb-3" />
              <p className="font-serif text-lg italic text-atelier-primary">The Vault is Quiet</p>
              <p className="text-xs text-atelier-secondary mt-1 max-w-xs leading-relaxed">
                Generations you create in AI Images and Product Design will automatically persist here.
              </p>
            </div>
          ) : (
            items.map((item) => {
              const isSelected = selectedForCompare.includes(item.id);
              const isImage = item.mode === "image";

              return (
                <div
                  key={item.id}
                  onClick={() => onSelectResult(item)}
                  className={`group relative flex gap-3 rounded-2xl border p-3 transition-all cursor-pointer ${
                    isSelected
                      ? "border-accent-image bg-accent-image/5"
                      : "border-border-subtle bg-surface-input/80 hover:border-border-medium hover:bg-surface-input"
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-border-subtle bg-surface-workbench">
                    <Image
                      src={item.imageUrl}
                      alt={item.prompt}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* Metadata and Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span
                          className={`rounded px-1.5 py-0.5 text-[9px] font-mono uppercase tracking-wider ${
                            isImage
                              ? "bg-accent-image/10 text-accent-image border border-accent-image/30"
                              : "bg-accent-product/10 text-accent-product border border-accent-product/30"
                          }`}
                        >
                          {isImage ? "Image" : "Product"}
                        </span>
                        <span className="rounded bg-surface-panel px-1.5 py-0.5 text-[9px] font-mono text-atelier-muted border border-border-subtle">
                          v{item.version || 1}
                        </span>
                        <span className="text-[10px] font-mono text-atelier-muted">
                          {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs font-sans text-atelier-primary leading-snug">
                        {item.prompt}
                      </p>
                    </div>

                    {/* Item Toolbar */}
                    <div className="mt-2 flex items-center justify-between pt-1 border-t border-border-subtle/50 text-[11px]">
                      <button
                        type="button"
                        onClick={(e) => toggleCompareSelect(item.id, e)}
                        className={`font-mono text-[10px] px-2 py-0.5 rounded border transition-colors ${
                          isSelected
                            ? "border-accent-image text-accent-image bg-accent-image/10 font-semibold"
                            : "border-border-subtle text-atelier-secondary hover:text-atelier-primary hover:border-border-medium"
                        }`}
                      >
                        {isSelected ? "Selected" : "Compare"}
                      </button>

                      <div className="flex items-center space-x-1">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onRecallPrompt(item.prompt);
                          }}
                          className="p-1 text-atelier-muted hover:text-atelier-primary rounded transition-colors"
                          title="Recall prompt into composer"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleDelete(item.id, e)}
                          className="p-1 text-atelier-muted hover:text-status-error rounded transition-colors"
                          title="Delete from Vault"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
}
