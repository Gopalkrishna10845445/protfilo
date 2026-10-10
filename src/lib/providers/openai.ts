import { IProviderAdapter, ProviderCapabilities, GenerationRequestPayload } from "./types";
import { GenerationResult, AspectRatio } from "../types/studio";
import { synthesizeProductPrompt } from "../utils/prompt-synthesis";

export class OpenAIAdapter implements IProviderAdapter {
  readonly capabilities: ProviderCapabilities = {
    id: "openai",
    name: "OpenAI (DALL-E 3)",
    category: "byok",
    description: "Photorealistic and surreal creative generation with DALL-E 3",
    requiresKey: true,
    supportedModes: ["image", "product"],
    supportedAspectRatios: ["1:1", "16:9", "9:16"],
    defaultModel: "dall-e-3",
  };

  validateConfig(apiKey?: string): { isValid: boolean; message?: string } {
    const key = apiKey || process.env.OPENAI_API_KEY;
    if (!key) {
      return { isValid: false, message: "OpenAI API Key is missing. Configure it in Studio Settings." };
    }
    return { isValid: true };
  }

  async generate(
    payload: GenerationRequestPayload,
    signal?: AbortSignal
  ): Promise<GenerationResult> {
    const key = payload.clientApiKey || process.env.OPENAI_API_KEY;
    if (!key) {
      throw new Error("Missing OpenAI API Key. Please provide one in Settings.");
    }

    const { prompt, mode, aspectRatio, parameters } = payload;
    const finalPrompt =
      mode === "product"
        ? synthesizeProductPrompt(prompt, parameters || {})
        : prompt;

    // DALL-E 3 supported resolutions
    let size: "1024x1024" | "1792x1024" | "1024x1792" = "1024x1024";
    if (aspectRatio === "16:9" || aspectRatio === "3:2" || aspectRatio === "4:3") {
      size = "1792x1024";
    } else if (aspectRatio === "9:16") {
      size = "1024x1792";
    }

    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${key.trim()}`,
      },
      body: JSON.stringify({
        model: "dall-e-3",
        prompt: finalPrompt,
        n: 1,
        size,
        quality: "standard",
        response_format: "url",
      }),
      signal,
    });

    const data = await response.json();

    if (!response.ok) {
      const errMessage = data.error?.message || `OpenAI error ${response.status}`;
      throw new Error(`OpenAI: ${errMessage}`);
    }

    const imageUrl = data.data?.[0]?.url;
    if (!imageUrl) {
      throw new Error("OpenAI response did not contain an image URL.");
    }

    return {
      id: `openai-${Date.now()}`,
      providerId: "openai",
      status: "completed",
      mode,
      prompt,
      synthesizedPrompt: finalPrompt !== prompt ? finalPrompt : undefined,
      imageUrl,
      mimeType: "image/png",
      aspectRatio,
      parameters,
      createdAt: new Date().toISOString(),
      isDemoPreset: false,
    };
  }
}
