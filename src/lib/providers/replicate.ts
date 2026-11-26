import { IProviderAdapter, ProviderCapabilities, GenerationRequestPayload } from "./types";
import { GenerationResult, AspectRatio } from "../types/studio";
import { synthesizeProductPrompt } from "../utils/prompt-synthesis";

export class ReplicateAdapter implements IProviderAdapter {
  readonly capabilities: ProviderCapabilities = {
    id: "replicate",
    name: "Replicate (FLUX.1)",
    category: "byok",
    description: "State-of-the-art open weights diffusion models (FLUX.1-schnell / dev)",
    requiresKey: true,
    supportedModes: ["image", "product"],
    supportedAspectRatios: ["1:1", "16:9", "9:16", "4:3", "3:2"],
    defaultModel: "black-forest-labs/flux-schnell",
  };

  validateConfig(apiKey?: string): { isValid: boolean; message?: string } {
    const key = apiKey || process.env.REPLICATE_API_TOKEN;
    if (!key) {
      return { isValid: false, message: "Replicate API Token is missing. Configure it in Settings." };
    }
    return { isValid: true };
  }

  async generate(
    payload: GenerationRequestPayload,
    signal?: AbortSignal
  ): Promise<GenerationResult> {
    const key = payload.clientApiKey || process.env.REPLICATE_API_TOKEN;
    if (!key) {
      throw new Error("Missing Replicate API Token. Please provide one in Settings.");
    }

    const { prompt, mode, aspectRatio, parameters } = payload;
    const finalPrompt =
      mode === "product"
        ? synthesizeProductPrompt(prompt, parameters || {})
        : prompt;

    // Dispatch synchronous prediction request to Replicate HTTP API
    const response = await fetch("https://api.replicate.com/v1/models/black-forest-labs/flux-schnell/predictions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key.trim()}`,
        Prefer: "wait=60",
      },
      body: JSON.stringify({
        input: {
          prompt: finalPrompt,
          aspect_ratio: aspectRatio,
          output_format: "webp",
          output_quality: 90,
        },
      }),
      signal,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || `Replicate error ${response.status}`);
    }

    // Output can be an array of image URLs or a single URL string
    const outputUrl = Array.isArray(data.output) ? data.output[0] : data.output;
    if (!outputUrl) {
      throw new Error("Replicate prediction did not return an output URL.");
    }

    return {
      id: `replicate-${Date.now()}`,
      providerId: "replicate",
      status: "completed",
      mode,
      prompt,
      synthesizedPrompt: finalPrompt !== prompt ? finalPrompt : undefined,
      imageUrl: outputUrl,
      mimeType: "image/webp",
      aspectRatio,
      parameters,
      createdAt: new Date().toISOString(),
      isDemoPreset: false,
    };
  }
}
