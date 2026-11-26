export type CreationMode = "image" | "product";

export type AspectRatio = "1:1" | "16:9" | "9:16" | "4:3" | "3:2";

export type ImageAesthetic =
  | "Cinematic"
  | "Editorial Noir"
  | "Hyper-Realistic"
  | "Bauhaus Minimalism"
  | "Dark Fantasy";

export type ProductMaterial =
  | "Brushed Titanium"
  | "Matte Ceramic"
  | "Smoked Obsidian Glass"
  | "Anodized Aerospace Aluminum"
  | "Organic Bio-Composite"
  | "Walnut & Brass";

export type ProductLighting =
  | "Rim Noir"
  | "Studio Softbox"
  | "Dramatic Horizon Rim"
  | "Cyber Neon Glow"
  | "Dusk Ambient";

export type ProductPerspective =
  | "Hero Front 3/4"
  | "Isometric Overhead"
  | "Macro Detail"
  | "Profile Silhouette";

export type ProviderId =
  | "pollinations"
  | "showcase"
  | "openai"
  | "replicate"
  | "stability"
  | "google"
  | "huggingface";

export type GenerationStatus =
  | "idle"
  | "submitting"
  | "queued"
  | "processing"
  | "completed"
  | "failed"
  | "cancelled";

export interface ProductParameters {
  material: ProductMaterial;
  lighting: ProductLighting;
  perspective: ProductPerspective;
}

export interface GenerationResult {
  id: string;
  providerId: ProviderId;
  status: "completed";
  mode: CreationMode;
  prompt: string;
  synthesizedPrompt?: string;
  imageUrl: string;
  mimeType: string;
  aspectRatio: AspectRatio;
  parameters?: Record<string, unknown>;
  createdAt: string;
  isDemoPreset: boolean;
  seed?: number;
}

export interface ProviderErrorPayload {
  providerId: ProviderId;
  code: string;
  message: string;
  isRetryable: boolean;
  suggestedAction?: string;
}

export interface StudioVaultItem extends GenerationResult {
  parentId?: string;
  version: number;
}
