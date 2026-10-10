"use client";

import { useState, useRef, useCallback, useEffect } from "react";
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
import { saveToVault } from "@/lib/storage/vault-db";

export function useStudioState() {
  const [mode, setMode] = useState<CreationMode>("image");
  const [prompt, setPrompt] = useState<string>("");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("16:9");
  const [aesthetic, setAesthetic] = useState<ImageAesthetic>("Cinematic");
  const [material, setMaterial] = useState<ProductMaterial>("Brushed Titanium");
  const [lighting, setLighting] = useState<ProductLighting>("Rim Noir");
  const [perspective, setPerspective] = useState<ProductPerspective>("Hero Front 3/4");

  const [status, setStatus] = useState<GenerationStatus>("idle");
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<ProviderErrorPayload | null>(null);
  const [activeProviderId, setActiveProviderId] = useState<ProviderId>("pollinations");

  const abortControllerRef = useRef<AbortController | null>(null);
  const activeRequestIdRef = useRef<number>(0);

  // Sync data-mode on HTML document for CSS variable mapping
  useEffect(() => {
    document.documentElement.setAttribute("data-mode", mode);
  }, [mode]);

  const handleModeChange = useCallback((newMode: CreationMode) => {
    setMode(newMode);
    if (newMode === "product" && aspectRatio === "9:16") {
      setAspectRatio("16:9");
    }
  }, [aspectRatio]);

  const handleSubmit = useCallback(async (overridePrompt?: string) => {
    const textToSubmit = (overridePrompt ?? prompt).trim();
    if (!textToSubmit) return;

    // Prevent duplicate simultaneous submissions
    if (status === "submitting" || status === "processing") return;

    const currentRequestId = ++activeRequestIdRef.current;
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setStatus("submitting");
    setError(null);

    try {
      setStatus("processing");

      // Retrieve optional BYOK key from localStorage
      let clientApiKey: string | undefined;
      try {
        const storedKey = localStorage.getItem(`imagine_byok_${activeProviderId}`);
        if (storedKey) clientApiKey = storedKey;
      } catch {
        // LocalStorage may be restricted in private mode
      }

      const payload = {
        prompt: textToSubmit,
        mode,
        providerId: activeProviderId,
        aspectRatio,
        parameters:
          mode === "product"
            ? { material, lighting, perspective }
            : { aesthetic },
        clientApiKey,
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

      // Guard: Ignore response if a newer request was dispatched
      if (currentRequestId !== activeRequestIdRef.current) {
        return;
      }

      if (!response.ok || data.status === "failed") {
        throw new Error(data.message || `Request failed with status ${response.status}`);
      }

      setResult(data);
      setStatus("completed");
      saveToVault(data).catch(() => {});
    } catch (err: any) {
      if (currentRequestId !== activeRequestIdRef.current) return;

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
      if (currentRequestId === activeRequestIdRef.current) {
        abortControllerRef.current = null;
      }
    }
  }, [prompt, mode, activeProviderId, aspectRatio, material, lighting, perspective, aesthetic, status]);

  const handleCancel = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }, []);

  const handleRetry = useCallback(() => {
    handleSubmit();
  }, [handleSubmit]);

  return {
    mode,
    setMode: handleModeChange,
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
  };
}
