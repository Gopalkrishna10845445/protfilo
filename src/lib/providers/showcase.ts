import { IProviderAdapter, ProviderCapabilities, GenerationRequestPayload } from "./types";
import { GenerationResult } from "../types/studio";
import fs from "fs";
import path from "path";

export class ShowcaseAdapter implements IProviderAdapter {
  readonly capabilities: ProviderCapabilities = {
    id: "showcase",
    name: "Studio Showcase",
    category: "showcase",
    description: "Curated high-fidelity offline presets with zero external network dependency",
    requiresKey: false,
    supportedModes: ["image", "product"],
    supportedAspectRatios: ["1:1", "16:9", "9:16", "4:3", "3:2"],
    defaultModel: "studio-showcase-v1",
  };

  validateConfig(): { isValid: boolean } {
    return { isValid: true };
  }

  async generate(payload: GenerationRequestPayload): Promise<GenerationResult> {
    const { prompt, mode, aspectRatio, parameters } = payload;

    // Load manifest from public directory
    let manifestItems: any[] = [];
    try {
      const manifestPath = path.join(process.cwd(), "public", "showcase", "showcase_manifest.json");
      if (fs.existsSync(manifestPath)) {
        const content = fs.readFileSync(manifestPath, "utf-8");
        manifestItems = JSON.parse(content).items || [];
      }
    } catch {
      // Fallback in case of disk read issue
    }

    // Filter items matching mode
    const modeItems = manifestItems.filter((i) => i.mode === mode);
    const chosen =
      modeItems.find((i) => i.aspectRatio === aspectRatio) ||
      modeItems[0] || {
        imageUrl:
          mode === "image"
            ? "/showcase/images/cinematic_brutalist_observatory.svg"
            : "/showcase/products/titanium_haptic_synthesizer.svg",
        seed: 84920412,
      };

    return {
      id: `showcase-${Date.now()}`,
      providerId: "showcase",
      status: "completed",
      mode,
      prompt: prompt || chosen.prompt,
      imageUrl: chosen.imageUrl,
      mimeType: "image/svg+xml",
      aspectRatio,
      parameters: parameters || chosen.parameters,
      createdAt: new Date().toISOString(),
      isDemoPreset: true,
      seed: chosen.seed,
    };
  }
}
