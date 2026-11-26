import {
  CreationMode,
  AspectRatio,
  ProviderId,
  GenerationResult,
  ProviderErrorPayload,
} from "../types/studio";

export interface ProviderCapabilities {
  id: ProviderId;
  name: string;
  category: "open" | "byok" | "showcase";
  description: string;
  requiresKey: boolean;
  supportedModes: CreationMode[];
  supportedAspectRatios: AspectRatio[];
  defaultModel: string;
}

export interface GenerationRequestPayload {
  prompt: string;
  mode: CreationMode;
  providerId: ProviderId;
  aspectRatio: AspectRatio;
  parameters?: Record<string, unknown>;
  clientApiKey?: string;
}

export interface IProviderAdapter {
  readonly capabilities: ProviderCapabilities;
  validateConfig(apiKey?: string): { isValid: boolean; message?: string };
  generate(
    payload: GenerationRequestPayload,
    signal?: AbortSignal
  ): Promise<GenerationResult>;
}
