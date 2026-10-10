import { NextRequest, NextResponse } from "next/server";

const ALLOWED_HOSTS = [
  "image.pollinations.ai",
  "replicate.delivery",
  "images.unsplash.com",
];

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const targetUrl = searchParams.get("url");

    if (!targetUrl) {
      return new NextResponse("Missing url parameter", { status: 400 });
    }

    // Local assets can be served directly
    if (targetUrl.startsWith("/")) {
      return NextResponse.redirect(new URL(targetUrl, req.url));
    }

    const parsed = new URL(targetUrl);
    const hostname = parsed.hostname;

    // Validate hostname against whitelist and wildcard subdomains
    const isAllowed =
      ALLOWED_HOSTS.includes(hostname) ||
      hostname.endsWith(".blob.core.windows.net") ||
      hostname.endsWith(".replicate.delivery");

    if (!isAllowed) {
      return new NextResponse("Destination host is not authorized for proxying", { status: 403 });
    }

    const response = await fetch(targetUrl, {
      signal: AbortSignal.timeout(15000),
      headers: {
        "User-Agent": "IMAGINE-Image-Proxy/1.0",
      },
    });

    if (!response.ok) {
      return new NextResponse(`Upstream returned ${response.status}`, { status: response.status });
    }

    const contentType = response.headers.get("content-type") || "image/jpeg";
    const buffer = await response.arrayBuffer();

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": 'attachment; filename="imagine-download.jpg"',
        "Cache-Control": "public, max-age=86400, immutable",
      },
    });
  } catch (err: any) {
    return new NextResponse(err.message || "Proxy error", { status: 500 });
  }
}
