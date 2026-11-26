import { NextRequest, NextResponse } from "next/server";
import { providerRegistry } from "@/lib/providers/registry";
import { GenerationRequestPayload } from "@/lib/providers/types";
import { ProviderId, CreationMode, AspectRatio } from "@/lib/types/studio";

const VALID_MODES: CreationMode[] = ["image", "product"];
const VALID_RATIOS: AspectRatio[] = ["1:1", "16:9", "9:16", "4:3", "3:2"];
const VALID_PROVIDERS: ProviderId[] = ["pollinations", "showcase", "openai", "replicate", "stability", "google", "huggingface"];

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { prompt, mode, providerId, aspectRatio, parameters, clientApiKey } = body;

    // 1. Validation & Input Sanitization
    if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
      return NextResponse.json(
        {
          status: "failed",
          code: "INVALID_REQUEST",
          message: "Prompt cannot be empty.",
          isRetryable: false,
        },
        { status: 400 }
      );
    }

    if (prompt.length > 1500) {
      return NextResponse.json(
        {
          status: "failed",
          code: "PROMPT_TOO_LONG",
          message: "Prompt exceeds the maximum allowed length of 1,500 characters.",
          isRetryable: false,
        },
        { status: 400 }
      );
    }

    if (!VALID_MODES.includes(mode)) {
      return NextResponse.json(
        {
          status: "failed",
          code: "INVALID_MODE",
          message: "Mode must be either 'image' or 'product'.",
          isRetryable: false,
        },
        { status: 400 }
      );
    }

    const safeRatio: AspectRatio = VALID_RATIOS.includes(aspectRatio) ? aspectRatio : "16:9";
    const safeProvider: ProviderId = VALID_PROVIDERS.includes(providerId) ? providerId : "pollinations";

    // 2. Resolve Provider Adapter
    const adapter = providerRegistry.getAdapter(safeProvider);

    // 3. Validate Configuration (keys)
    const configCheck = adapter.validateConfig(clientApiKey);
    if (!configCheck.isValid) {
      return NextResponse.json(
        {
          status: "failed",
          code: "AUTH_ERROR",
          message: configCheck.message || "Provider credentials missing or invalid.",
          isRetryable: false,
          suggestedAction: "CHECK_KEY",
        },
        { status: 401 }
      );
    }

    // 4. Execute Generation with Server Timeout (60 seconds)
    const timeoutSignal = AbortSignal.timeout(60000);
    const payload: GenerationRequestPayload = {
      prompt: prompt.trim(),
      mode,
      providerId: safeProvider,
      aspectRatio: safeRatio,
      parameters,
      clientApiKey,
    };

    const result = await adapter.generate(payload, timeoutSignal);
    return NextResponse.json(result, { status: 200 });
  } catch (err: any) {
    const isTimeout = err.name === "TimeoutError";
    const isAbort = err.name === "AbortError";

    return NextResponse.json(
      {
        status: "failed",
        code: isTimeout ? "TIMEOUT" : isAbort ? "CANCELLED" : "PROVIDER_ERROR",
        message: isTimeout
          ? "The generation request timed out after 60 seconds."
          : err.message || "An unexpected upstream provider error occurred.",
        isRetryable: true,
      },
      { status: isTimeout ? 504 : 500 }
    );
  }
}
