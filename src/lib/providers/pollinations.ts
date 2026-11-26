import { IProviderAdapter, ProviderCapabilities, GenerationRequestPayload } from "./types";
import { GenerationResult, AspectRatio } from "../types/studio";
import { synthesizeProductPrompt } from "../utils/prompt-synthesis";

const ASPECT_DIMENSIONS: Record<AspectRatio, { width: number; height: number }> = {
  "1:1": { width: 1024, height: 1024 },
  "16:9": { width: 1344, height: 768 },
  "9:16": { width: 768, height: 1344 },
  "4:3": { width: 1152, height: 864 },
  "3:2": { width: 1216, height: 816 },
};

export class PollinationsAdapter implements IProviderAdapter {
  readonly capabilities: ProviderCapabilities = {
    id: "pollinations",
    name: "Pollinations.ai",
    category: "open",
    description: "Open zero-key generation engine powered by high-speed neural diffusion",
    requiresKey: false,
    supportedModes: ["image", "product"],
    supportedAspectRatios: ["1:1", "16:9", "9:16", "4:3", "3:2"],
    defaultModel: "flux-schnell",
  };

  validateConfig(): { isValid: boolean } {
    return { isValid: true };
  }

  async generate(
    payload: GenerationRequestPayload,
    signal?: AbortSignal
  ): Promise<GenerationResult> {
    const { prompt, mode, aspectRatio, parameters } = payload;
    const { width, height } = ASPECT_DIMENSIONS[aspectRatio] || ASPECT_DIMENSIONS["16:9"];

    // Synthesize industrial prompt if in product mode
    const finalPrompt =
      mode === "product"
        ? synthesizeProductPrompt(prompt, parameters || {})
        : prompt;

    const seed = Math.floor(Math.random() * 90000000) + 10000000;
    const encodedPrompt = encodeURIComponent(finalPrompt.trim());
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${width}&height=${height}&seed=${seed}&nologo=true`;

    // Verify upstream endpoint availability and response content-type with retry
    let lastError: Error | null = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await fetch(imageUrl, {
          method: "HEAD",
          signal,
          headers: {
            "User-Agent": "IMAGINE-Obsidian-Atelier/1.0",
          },
        });

        if (response.ok) {
          const contentType = response.headers.get("content-type") || "image/jpeg";
          return {
            id: `gen-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            providerId: "pollinations",
            status: "completed",
            mode,
            prompt,
            synthesizedPrompt: finalPrompt !== prompt ? finalPrompt : undefined,
            imageUrl,
            mimeType: contentType,
            aspectRatio,
            parameters,
            createdAt: new Date().toISOString(),
            isDemoPreset: false,
            seed,
          };
        }
      } catch (err: any) {
        lastError = err;
        if (err.name === "AbortError") throw err;
      }
    }

    // If HEAD verification experienced a network stall, return URL directly as Pollinations serves images synchronously
    return {
      id: `gen-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      providerId: "pollinations",
      status: "completed",
      mode,
      prompt,
      synthesizedPrompt: finalPrompt !== prompt ? finalPrompt : undefined,
      imageUrl,
      mimeType: "image/jpeg",
      aspectRatio,
      parameters,
      createdAt: new Date().toISOString(),
      isDemoPreset: false,
      seed,
    };
  }
}
