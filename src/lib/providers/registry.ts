import { IProviderAdapter, ProviderCapabilities } from "./types";
import { ProviderId } from "../types/studio";
import { PollinationsAdapter } from "./pollinations";
import { ShowcaseAdapter } from "./showcase";
import { OpenAIAdapter } from "./openai";
import { ReplicateAdapter } from "./replicate";

class ProviderRegistry {
  private adapters: Map<ProviderId, IProviderAdapter> = new Map();

  constructor() {
    this.register(new PollinationsAdapter());
    this.register(new ShowcaseAdapter());
    this.register(new OpenAIAdapter());
    this.register(new ReplicateAdapter());
  }

  register(adapter: IProviderAdapter) {
    this.adapters.set(adapter.capabilities.id, adapter);
  }

  getAdapter(providerId: ProviderId): IProviderAdapter {
    const adapter = this.adapters.get(providerId);
    if (!adapter) {
      // Fallback gracefully to default open provider
      return this.adapters.get("pollinations")!;
    }
    return adapter;
  }

  listCapabilities(): ProviderCapabilities[] {
    return Array.from(this.adapters.values()).map((a) => a.capabilities);
  }
}

export const providerRegistry = new ProviderRegistry();
