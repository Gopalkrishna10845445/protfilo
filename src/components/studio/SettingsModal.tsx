"use client";

import React, { useState, useEffect } from "react";
import { ProviderId } from "@/lib/types/studio";
import { X, SlidersHorizontal, Key, Check, ShieldCheck, Trash2 } from "lucide-react";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeProviderId: ProviderId;
  onProviderChange: (id: ProviderId) => void;
}

export function SettingsModal({
  isOpen,
  onClose,
  activeProviderId,
  onProviderChange,
}: SettingsModalProps) {
  const [openaiKey, setOpenaiKey] = useState<string>("");
  const [replicateToken, setReplicateToken] = useState<string>("");
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  // Load saved keys from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedOpenAI = localStorage.getItem("imagine_byok_openai") || "";
      const savedReplicate = localStorage.getItem("imagine_byok_replicate") || "";
      setOpenaiKey(savedOpenAI);
      setReplicateToken(savedReplicate);
    }
  }, [isOpen]);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleSaveKeys = () => {
    if (typeof window !== "undefined") {
      if (openaiKey.trim()) {
        localStorage.setItem("imagine_byok_openai", openaiKey.trim());
      } else {
        localStorage.removeItem("imagine_byok_openai");
      }

      if (replicateToken.trim()) {
        localStorage.setItem("imagine_byok_replicate", replicateToken.trim());
      } else {
        localStorage.removeItem("imagine_byok_replicate");
      }

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    }
  };

  const handleClearKey = (provider: "openai" | "replicate") => {
    if (typeof window !== "undefined") {
      if (provider === "openai") {
        setOpenaiKey("");
        localStorage.removeItem("imagine_byok_openai");
      } else {
        setReplicateToken("");
        localStorage.removeItem("imagine_byok_replicate");
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-surface-void/80 p-4 backdrop-blur-md">
      <div className="relative w-full max-w-lg rounded-3xl border border-border-medium bg-surface-panel p-6 shadow-modal">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border-subtle pb-4">
          <div className="flex items-center space-x-2">
            <SlidersHorizontal className="h-5 w-5 text-accent-image" />
            <h2 className="font-serif text-xl italic font-semibold text-atelier-primary">
              Studio & Provider Settings
            </h2>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle text-atelier-muted hover:border-border-medium hover:text-atelier-primary"
            aria-label="Close Settings"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Security & Local Credential Transparency Notice */}
        <div className="mt-4 flex items-start space-x-3 rounded-xl border border-border-subtle bg-surface-input p-3 text-xs text-atelier-secondary">
          <ShieldCheck className="h-5 w-5 text-status-success shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong className="text-atelier-primary block mb-0.5">Local Secret Isolation</strong>
            Custom keys are saved strictly to your device&apos;s local storage and used only to authorize
            server requests. They are never logged, tracked, or bundled in public code.
          </div>
        </div>

        {/* Provider Selection */}
        <div className="mt-5 space-y-4">
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-atelier-muted block mb-2">
              Active Generation Engine
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onProviderChange("pollinations")}
                className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                  activeProviderId === "pollinations"
                    ? "border-accent-image bg-accent-image/10 text-atelier-primary font-semibold shadow-sm"
                    : "border-border-subtle bg-surface-input text-atelier-secondary hover:border-border-medium"
                }`}
              >
                <div className="flex items-center space-x-1.5 text-xs font-semibold">
                  <span className="h-2 w-2 rounded-full bg-accent-image" />
                  <span>Pollinations (Open)</span>
                </div>
                <span className="mt-1 text-[11px] text-atelier-muted font-normal">
                  Zero setup, instant AI generation
                </span>
              </button>

              <button
                type="button"
                onClick={() => onProviderChange("showcase")}
                className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                  activeProviderId === "showcase"
                    ? "border-status-demo bg-status-demo/10 text-atelier-primary font-semibold shadow-sm"
                    : "border-border-subtle bg-surface-input text-atelier-secondary hover:border-border-medium"
                }`}
              >
                <div className="flex items-center space-x-1.5 text-xs font-semibold">
                  <span className="h-2 w-2 rounded-full bg-status-demo" />
                  <span>Studio Showcase</span>
                </div>
                <span className="mt-1 text-[11px] text-atelier-muted font-normal">
                  Offline curated presets & demos
                </span>
              </button>

              <button
                type="button"
                onClick={() => onProviderChange("openai")}
                className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                  activeProviderId === "openai"
                    ? "border-accent-image bg-accent-image/10 text-atelier-primary font-semibold shadow-sm"
                    : "border-border-subtle bg-surface-input text-atelier-secondary hover:border-border-medium"
                }`}
              >
                <div className="flex items-center space-x-1.5 text-xs font-semibold">
                  <span className="h-2 w-2 rounded-full bg-atelier-muted" />
                  <span>OpenAI (BYOK)</span>
                </div>
                <span className="mt-1 text-[11px] text-atelier-muted font-normal">
                  DALL-E 3 commercial synthesis
                </span>
              </button>

              <button
                type="button"
                onClick={() => onProviderChange("replicate")}
                className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                  activeProviderId === "replicate"
                    ? "border-accent-product bg-accent-product/10 text-atelier-primary font-semibold shadow-sm"
                    : "border-border-subtle bg-surface-input text-atelier-secondary hover:border-border-medium"
                }`}
              >
                <div className="flex items-center space-x-1.5 text-xs font-semibold">
                  <span className="h-2 w-2 rounded-full bg-atelier-muted" />
                  <span>Replicate (BYOK)</span>
                </div>
                <span className="mt-1 text-[11px] text-atelier-muted font-normal">
                  FLUX.1-schnell / SDXL models
                </span>
              </button>
            </div>
          </div>

          {/* BYOK Key Credentials Input Fields */}
          <div className="space-y-3 pt-2 border-t border-border-subtle">
            <span className="text-xs font-mono uppercase tracking-wider text-atelier-muted block">
              Bring-Your-Own-Key Credentials (Optional)
            </span>

            {/* OpenAI API Key */}
            <div className="space-y-1">
              <label htmlFor="openai-key" className="text-xs text-atelier-secondary flex justify-between">
                <span>OpenAI API Key</span>
                {openaiKey && (
                  <button
                    type="button"
                    onClick={() => handleClearKey("openai")}
                    className="text-status-error text-[11px] hover:underline flex items-center space-x-1"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Clear</span>
                  </button>
                )}
              </label>
              <div className="relative">
                <input
                  id="openai-key"
                  type="password"
                  value={openaiKey}
                  onChange={(e) => setOpenaiKey(e.target.value)}
                  placeholder="sk-proj-..."
                  className="w-full rounded-xl border border-border-subtle bg-surface-input px-3.5 py-2 text-xs font-mono text-atelier-primary placeholder:text-atelier-muted focus:border-accent-image focus:outline-none"
                />
              </div>
            </div>

            {/* Replicate API Token */}
            <div className="space-y-1">
              <label htmlFor="replicate-token" className="text-xs text-atelier-secondary flex justify-between">
                <span>Replicate API Token</span>
                {replicateToken && (
                  <button
                    type="button"
                    onClick={() => handleClearKey("replicate")}
                    className="text-status-error text-[11px] hover:underline flex items-center space-x-1"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Clear</span>
                  </button>
                )}
              </label>
              <div className="relative">
                <input
                  id="replicate-token"
                  type="password"
                  value={replicateToken}
                  onChange={(e) => setReplicateToken(e.target.value)}
                  placeholder="r8_..."
                  className="w-full rounded-xl border border-border-subtle bg-surface-input px-3.5 py-2 text-xs font-mono text-atelier-primary placeholder:text-atelier-muted focus:border-accent-product focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
          <span className="text-xs text-status-success font-mono">
            {saveSuccess && "Credentials saved locally!"}
          </span>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-border-subtle px-4 py-2 text-xs font-medium text-atelier-secondary hover:text-atelier-primary"
            >
              Done
            </button>
            <button
              type="button"
              onClick={handleSaveKeys}
              className="flex items-center space-x-1.5 rounded-xl bg-accent-image px-4 py-2 text-xs font-semibold text-surface-void shadow-glow-image hover:opacity-90"
            >
              <Key className="h-3.5 w-3.5" />
              <span>Save Keys</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
