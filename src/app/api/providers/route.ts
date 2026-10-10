import { NextResponse } from "next/server";
import { providerRegistry } from "@/lib/providers/registry";

export async function GET() {
  const capabilities = providerRegistry.listCapabilities().map((cap) => {
    let hasServerKey = false;
    if (cap.id === "openai") hasServerKey = Boolean(process.env.OPENAI_API_KEY);
    if (cap.id === "replicate") hasServerKey = Boolean(process.env.REPLICATE_API_TOKEN);
    if (cap.id === "pollinations" || cap.id === "showcase") hasServerKey = true;

    return {
      ...cap,
      hasServerKey,
    };
  });

  return NextResponse.json({ providers: capabilities });
}
