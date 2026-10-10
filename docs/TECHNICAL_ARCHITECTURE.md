# IMAGINE — Technical Architecture & Provider Contract Specification (Phase 3)

**Version:** 1.0.0  
**Status:** Approved for Implementation  
**Creative Direction:** The Obsidian Atelier  
**Visual Metaphor:** The Creative Crucible  

---

## 1. Executive Summary & Repository Audit

### 1.1 Repository Audit Findings
A full audit of `C:\Users\gopal\Downloads\3d website` was conducted prior to making architectural commitments:
- **Existing Framework / Application:** None. Clean greenfield workspace.
- **Existing Dependencies:** None (`package.json` not yet initialized).
- **Existing Assets & Docs:** `IMAGINE_Antigravity_README.md`, `docs/PROJECT_AUDIT.md`, `docs/CREATIVE_RESEARCH.md`, `docs/CONCEPT_DECISION.md`, `docs/EXPERIENCE_ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`, `docs/MOTION_SYSTEM.md`.
- **Node.js & npm Runtimes:** Node.js `v24.16.0`, npm `11.16.0`, Git `2.55.0.windows.2`.
- **Existing Code Debt:** Zero. Greenfield status eliminates migration friction and permits clean alignment with modern architectural patterns.

### 1.2 Stack Selection Justification
In alignment with the master specification:
- **Framework:** **Next.js (App Router, React 19, TypeScript)**
  - *Justification:* Next.js App Router provides native React Server Components (RSC) to strictly enforce server-only provider execution and secret isolation (`process.env`), while client components deliver low-latency interactive canvas manipulation.
- **Styling:** **Tailwind CSS + Vanilla CSS Tokens**
  - *Justification:* Tailwind CSS provides rapid utility layouts while custom CSS variables (`--surface-void`, `--accent-image`, `--accent-product`) preserve the exact design system tokens specified in `docs/DESIGN_SYSTEM.md`.
- **Motion & Graphics:** **Three.js (modular lightweight dynamic import) + Tailwind CSS Transitions**
  - *Justification:* Direct Three.js canvas isolation guarantees strict performance budgets (≤ 100 particles, ≤ 2 draw calls) without bloated component wrappers.

---

## 2. Frontend Architecture & Folder Structure

### 2.1 Proposed Application Directory Layout
```
3d website/
├── .env.example                     # Canonical environment template (no real secrets)
├── .env.local                       # Local developer secrets (git-ignored)
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── public/
│   ├── fonts/                       # Local self-hosted font fallbacks
│   └── showcase/                    # Curated high-resolution studio demo assets
│       ├── images/                  # Editorial showcase images
│       └── products/                # Industrial design concept showcases
├── docs/                            # Phase 0–8 specifications
└── src/
    ├── app/
    │   ├── layout.tsx               # Global root layout, font loaders, metadata
    │   ├── page.tsx                 # Main studio crucible workspace (page entry)
    │   ├── globals.css              # Obsidian Atelier CSS tokens and reset
    │   └── api/
    │       ├── generate/route.ts    # Universal generation server boundary
    │       └── providers/route.ts   # Provider capability & health discovery
    ├── components/
    │   ├── studio/
    │   │   ├── StudioHeader.tsx     # Mode switcher, provider pill, vault trigger
    │   │   ├── CrucibleCanvas.tsx   # Central viewport, status halo, hero reveal
    │   │   ├── PromptComposer.tsx   # Master textarea, catalyst button, counter
    │   │   ├── ParameterStrip.tsx   # Adaptive controls (Ratios / Materials / Rigs)
    │   │   ├── SpecSheetDrawer.tsx  # Industrial design spec breakdown
    │   │   ├── VaultDrawer.tsx      # Slide-over history and version lineage
    │   │   └── SettingsModal.tsx    # BYOK provider credentials modal
    │   ├── background/
    │   │   ├── ParticleCanvas.tsx   # Lightweight WebGL constellation
    │   │   └── FallbackGradient.tsx # CSS radial gradient fallback
    │   └── ui/                      # Shared atomic design system components
    │       ├── Button.tsx
    │       ├── Chip.tsx
    │       ├── Select.tsx
    │       ├── Modal.tsx
    │       ├── Toast.tsx
    │       └── Tooltip.tsx
    ├── lib/
    │   ├── providers/               # Universal provider adapter framework
    │   │   ├── types.ts             # Normalized interfaces & schemas
    │   │   ├── registry.ts          # Provider registration & capability registry
    │   │   ├── pollinations.ts      # Zero-key direct provider adapter
    │   │   ├── huggingface.ts       # Hugging Face inference adapter
    │   │   ├── openai.ts            # OpenAI DALL-E 3 adapter
    │   │   ├── replicate.ts         # Replicate Flux/SDXL adapter
    │   │   ├── stability.ts         # Stability AI Ultra/Core adapter
    │   │   ├── google.ts            # Google Imagen 3 adapter
    │   │   └── showcase.ts          # Studio showcase preset provider
    │   ├── storage/                 # Local persistence & IndexedDB vault
    │   │   ├── db.ts                # IndexedDB schema & CRUD operations
    │   │   └── pruner.ts            # LRU asset pruner (50MB storage ceiling)
    │   └── utils/
    │       ├── prompt-synthesis.ts  # Industrial product prompt synthesizer
    │       └── webgl-check.ts       # WebGL availability detector
    └── hooks/
        ├── useStudioState.ts        # Primary generation workflow state hook
        ├── useVault.ts              # Local history management hook
        └── useMediaQuery.ts         # Breakpoint & reduced-motion hook
```

### 2.2 Client / Server Responsibilities & Security Boundary

```
[ BROWSER / CLIENT COMPONENTS ]
  • Prompt Input, Parameter Selection, Sliders
  • LocalStorage / IndexedDB (Local Vault & BYOK Keys)
  • Three.js Particle Viewport & UI Animation
  • Client-side AbortController (User Cancellation)
       │
       │ HTTP POST /api/generate
       │ (Payload: { prompt, mode, parameters, providerId, byokKey? })
       ▼
[ NEXT.JS SERVER ROUTE HANDLERS (/api/generate) ]
  • Request Validation & Sanitization (Zod)
  • Secret Resolution (Server process.env > Client BYOK Key)
  • Universal Provider Adapter Execution
  • Timeout Enforcement (Server AbortController)
  • Response Normalization & Error Redaction
       │
       │ Upstream Secure HTTPS Request (Server-to-Server)
       ▼
[ AI PROVIDER APIS (OpenAI, Replicate, Pollinations, Stability, Google) ]
```

---

## 3. Universal Provider Adapter Contract

### 3.1 Core TypeScript Interfaces (`src/lib/providers/types.ts`)

```ts
export type CreationMode = 'image' | 'product';

export type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:2';

export type ProviderId = 
  | 'pollinations'
  | 'huggingface'
  | 'openai'
  | 'replicate'
  | 'stability'
  | 'google'
  | 'showcase';

export type GenerationStatus = 
  | 'idle'
  | 'submitting'
  | 'queued'
  | 'processing'
  | 'completed'
  | 'failed'
  | 'cancelled';

export interface ProviderCapabilities {
  id: ProviderId;
  name: string;
  category: 'open' | 'byok' | 'showcase';
  description: string;
  requiresKey: boolean;
  supportedModes: CreationMode[];
  supportedAspectRatios: AspectRatio[];
  supportsNegativePrompt: boolean;
  supportsSeed: boolean;
  supportsCancellation: boolean;
  supportsProgressTelemetry: boolean;
  defaultModel: string;
  rateLimitNotes: string;
  pricingNotes: string;
}

export interface GenerationRequest {
  id: string;
  prompt: string;
  mode: CreationMode;
  providerId: ProviderId;
  aspectRatio: AspectRatio;
  parameters?: {
    material?: string;
    lighting?: string;
    perspective?: string;
    aesthetic?: string;
    seed?: number;
    negativePrompt?: string;
  };
  clientApiKey?: string; // Optional client-supplied BYOK key
  signal?: AbortSignal;
}

export interface NormalizedGenerationResult {
  id: string;
  providerId: ProviderId;
  status: 'completed';
  mode: CreationMode;
  prompt: string;
  synthesizedPrompt?: string; // Full industrial prompt if modified
  imageUrl: string;          // Verified accessible image URL or Base64 data URI
  mimeType: string;          // e.g. 'image/png' | 'image/webp' | 'image/jpeg'
  width?: number;
  height?: number;
  seed?: number;
  aspectRatio: AspectRatio;
  parameters?: Record<string, unknown>;
  createdAt: string;         // ISO 8601 string
  isDemoPreset: boolean;
}

export interface ProviderError {
  providerId: ProviderId;
  status: 'failed';
  code: 'TIMEOUT' | 'RATE_LIMIT' | 'AUTH_ERROR' | 'SAFETY_FLAG' | 'PROVIDER_ERROR' | 'NETWORK_ERROR' | 'UNSUPPORTED';
  message: string;           // Sanitized user-facing message
  technicalDetails?: string; // Server logs only, never leaked to client
  isRetryable: boolean;
  suggestedAction?: 'RETRY' | 'CHECK_KEY' | 'SWITCH_PROVIDER' | 'USE_SHOWCASE';
}

export interface IProviderAdapter {
  readonly capabilities: ProviderCapabilities;
  validateConfig(apiKey?: string): { isValid: boolean; message?: string };
  generate(request: GenerationRequest): Promise<NormalizedGenerationResult>;
}
```

---

## 4. Provider Capability & Verification Matrix

| Provider | Category | Auth Method | Supported Ratios | Output Format | Max Timeout | Verified Endpoint / Model | Cost / Licensing Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Pollinations.ai** | Open / Free | Zero Key | `1:1`, `16:9`, `9:16`, `4:3`, `3:2` | WebP / JPEG | 45s | `https://image.pollinations.ai/prompt/{prompt}` (FLUX/Turbo) | Free, public tier, no key required. Commercial use permitted. |
| **Hugging Face** | Free / BYOK | Bearer Token (`HF_TOKEN`) | `1:1`, `16:9`, `4:3` | PNG / JPEG | 60s | `https://api-inference.huggingface.co/models/black-forest-labs/FLUX.1-schnell` | Free tier subject to cold starts & queue limits. Requires token for heavy load. |
| **OpenAI** | Commercial BYOK | Bearer Token (`OPENAI_API_KEY`) | `1:1`, `16:9` (`1792x1024`), `9:16` (`1024x1792`) | WebP / URL | 60s | `https://api.openai.com/v1/images/generations` (`dall-e-3`) | Paid per-image ($0.040–$0.080/image). Strict safety filters. |
| **Replicate** | Commercial BYOK | Token (`REPLICATE_API_TOKEN`) | `1:1`, `16:9`, `9:16`, `4:3`, `3:2` | WebP / PNG | 90s | `https://api.replicate.com/v1/predictions` (`black-forest-labs/flux-schnell`) | Pay per second of GPU inference (~$0.003/run). Polling prediction URL. |
| **Stability AI** | Commercial BYOK | API Key (`STABILITY_API_KEY`) | `1:1`, `16:9`, `9:16`, `4:3`, `3:2` | PNG / WebP | 60s | `https://api.stability.ai/v2beta/stable-image/generate/core` | Credit-based. High quality photorealism. |
| **Google Imagen** | Commercial BYOK | API Key (`GOOGLE_API_KEY`) | `1:1`, `16:9`, `9:16`, `4:3`, `3:2` | JPEG / PNG | 60s | `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict` | Paid per image via Google Cloud / AI Studio. |
| **Studio Showcase** | Local Preset | None (Built-in) | `1:1`, `16:9`, `9:16`, `4:3`, `3:2` | WebP (Local) | Instant (< 50ms) | `/public/showcase/...` | Free, zero network dependence, offline capable. |

---

## 5. Provider Selection, Fallback, & Truthful State Engine

### 5.1 Provider Resolution Strategy
1. **Priority 1 (Active User Preference):** If user explicitly selected a provider in Settings, attempt that provider.
2. **Priority 2 (Configured Server Key):** If environment variables contain keys (`OPENAI_API_KEY`, `REPLICATE_API_TOKEN`, etc.), make them available as active live providers.
3. **Priority 3 (Default Open Live Provider):** Default to **Pollinations.ai** for immediate, out-of-the-box creation with zero user friction.
4. **Studio Showcase Mode:** Available as an explicit toggle in navigation or as a one-click fallback when offline or when providers fail.

### 5.2 Honest State Machine (Zero Fake Progress)
The application state machine guarantees absolute truth in processing:

```
[IDLE] 
  ── User clicks Ignition ──> [SUBMITTING] (Payload validation & network dispatch)
                                  │
                                  ├─ Provider returns immediate queued status ──> [QUEUED]
                                  │                                                  │
                                  ▼                                                  ▼
                             [PROCESSING] <──────────────────────────────────────────┘
                      (Indeterminate breathing crucible halo)
                                  │
            ┌─────────────────────┼─────────────────────┐
            ▼                     ▼                     ▼
       [COMPLETED]             [FAILED]            [CANCELLED]
   (Hero image revealed)   (Preserve prompt,    (Reset to Idle in
                            show retry card)         < 100ms)
```

**Anti-Deception Rules:**
- Never display fake progress percentages (e.g. `12% → 45% → 89%`).
- Display progress percentages **only** if the provider exposes genuine numeric steps in its streaming or polling API.
- Never silently swap a failed generation for a showcase preset.

---

## 6. API Security, Server Boundaries, & Environment Variables

### 6.1 Server Route Boundary (`/api/generate`)
- All requests containing API keys or external AI calls execute inside Next.js Server Route Handlers.
- Keys configured in `process.env` are never passed to the browser and are never prefixed with `NEXT_PUBLIC_`.
- When users supply their own BYOK key in the client UI:
  - The key is saved in browser `localStorage` under `imagine_byok_{provider}`.
  - The key is sent over HTTPS in the `Authorization` header of the `/api/generate` request.
  - The server uses the key for that single request and immediately drops it without logging or caching.

### 6.2 Safe `.env.example` Specification
The `.env.example` file is created with placeholders only:
```bash
# ==============================================================================
# IMAGINE — Studio Configuration Template
# All server keys are optional; the studio defaults to open zero-key generation
# (Pollinations) and local showcase presets if no commercial keys are provided.
# ==============================================================================

# Server Port & Host
PORT=3000

# OpenAI Image Generation (DALL-E 3)
OPENAI_API_KEY=

# Replicate API (FLUX.1-schnell / SDXL)
REPLICATE_API_TOKEN=

# Stability AI (Stable Image Core / Ultra)
STABILITY_API_KEY=

# Hugging Face Inference API
HF_TOKEN=

# Google AI Studio / Gemini Imagen 3
GOOGLE_API_KEY=
```

### 6.3 Request Sanitization & Abuse Prevention
- **Prompt Length Ceiling:** Max `1,500 characters` enforced via Zod schema on server boundary.
- **Rate Limiting:** In-memory sliding window rate limiter (max 10 requests per minute per IP for the open provider endpoint).
- **Error Sanitization:** Provider HTTP errors (e.g. `401 Unauthorized`, `429 Too Many Requests`, raw JSON stack traces) are caught on the server and converted into user-friendly `ProviderError` objects. Internal provider secrets and tokens are stripped from all outbound client messages.

---

## 7. Product Design Mode Transformation Engine

### 7.1 Architecture Limitation Disclosure
> **Crucial Reality Check:** Generative 2D diffusion models (DALL-E 3, Flux, Imagen, SDXL) generate **photorealistic 2D raster visual concepts**, not parametric CAD geometries, STEP files, or textured 3D glTF models. 
> 
> IMAGINE truthfully represents **Product Design Mode** as **"Industrial Concept Design & Visual Prototyping"**, delivering hero commercial launch visuals and design spec breakdowns rather than claiming to generate manufacturing-ready CAD files.

### 7.2 Prompt Expansion & Parameter Synthesis Algorithm
When the user submits a product concept, the server's `PromptSynthesizer` enhances the raw prompt by structuring the technical attributes:

```ts
export function synthesizeProductPrompt(
  rawPrompt: string, 
  params: {
    material?: string;
    lighting?: string;
    perspective?: string;
  }
): string {
  const materialDirectives: Record<string, string> = {
    'Brushed Titanium': 'crafted from precision-milled grade 5 brushed titanium with fine anisotropic specular highlights and chamfered edges',
    'Matte Ceramic': 'constructed with seamless matte-finished technical ceramic, ultra-smooth non-reflective tactile surface',
    'Smoked Obsidian Glass': 'featuring optical smoked obsidian glass with dark semi-translucent refraction and polished dark bevels',
    'Anodized Aerospace Aluminum': 'engineered from bead-blasted satin anodized aerospace-grade aluminum with precise CNC tolerance seams',
    'Organic Bio-Composite': 'formed using sustainable bio-composite molded resin with subtle organic speckled micro-textures',
    'Walnut Hardwood': 'accented with oiled black walnut hardwood grain paired with satin brushed brass hardware',
  };

  const lightingDirectives: Record<string, string> = {
    'Rim Noir': 'commercial studio lighting with high-contrast rim lighting, deep obsidian shadows, and dramatic silhouette edge glow',
    'Studio Softbox': 'clean shadowless commercial product photography lighting with diffused dual overhead softbox illumination',
    'Dramatic Horizon Rim': 'directional golden horizon rim lighting casting warm architectural linear shadows',
    'Cyber Neon Glow': 'dual-tone chromatic cyber accent lighting with precision cyan and amber ambient reflections',
    'Dusk Ambient': 'cool diffuse overcast daylight studio environment with soft neutral gradient reflections',
  };

  const perspectiveDirectives: Record<string, string> = {
    'Hero Front 3/4': 'hero front 3/4 commercial product perspective, centered framing, 85mm prime lens depth of field',
    'Isometric Overhead': 'technical isometric elevated overhead perspective, 45-degree angle, architectural studio staging',
    'Macro Detail': 'extreme macro close-up detail showcasing tactile material texture, parting lines, and precision mechanical switches',
    'Profile Silhouette': 'clean side profile elevation perspective against a deep matte obsidian studio cyclorama',
  };

  const matText = params.material ? materialDirectives[params.material] || params.material : '';
  const lightText = params.lighting ? lightingDirectives[params.lighting] || params.lighting : '';
  const persText = params.perspective ? perspectiveDirectives[params.perspective] || params.perspective : '';

  return `${rawPrompt}, industrial design concept, ${matText}, ${persText}, ${lightText}, ultra-clean studio cyclorama, 8k resolution, octane render aesthetic, award-winning industrial design showcase.`.replace(/,\s+,/g, ',');
}
```

---

## 8. Local Studio Vault & IndexedDB Storage System

### 8.1 Database Schema & Store Specification
- **Store Name:** `imagine_vault_v1`
- **Primary Key:** `id` (UUIDv4)
- **Indexes:** `createdAt`, `mode`, `providerId`, `parentId`
- **Item Schema:**
  ```ts
  interface VaultRecord {
    id: string;
    parentId?: string;
    version: number;
    mode: 'image' | 'product';
    prompt: string;
    synthesizedPrompt?: string;
    parameters: Record<string, unknown>;
    imageBlob?: Blob;         // Stored binary asset (if saved locally)
    imageUrl: string;         // Remote URL or object URL
    mimeType: string;
    sizeBytes: number;
    createdAt: string;
    providerId: ProviderId;
    isDemoPreset: boolean;
  }
  ```

### 8.2 Safe Pruning Policy (50 MB Ceiling & 100 Item Limit)
To prevent browser quota exhaustion:
1. **Target Budget:** Maximum `100 items` and `≤ 50 MB` binary payload.
2. **Quota Monitoring:** Evaluates `navigator.storage.estimate()` prior to saving binary blobs.
3. **Pruning Algorithm:**
   - Active generation records are **never** pruned.
   - Preserves all prompt text, parameter tags, and metadata forever.
   - When total blob size exceeds `50 MB`, the pruner extracts the oldest records (`createdAt` ascending) and clears `imageBlob`, replacing it with the cached remote URL reference or lightweight thumbnail.
4. **Manual Vault Control:** Users can clear all cached assets with a single click in the Vault Drawer.

---

## 9. Performance Budgets & Accessibility Guardrails

### 9.1 Performance Budgets
- **Initial JavaScript Bundle:** `< 160 KB gzipped` for the core studio shell.
- **First Contentful Paint (FCP):** `< 1.2s` on standard broadband.
- **Largest Contentful Paint (LCP):** `< 2.2s`.
- **Cumulative Layout Shift (CLS):** `0.00` (All generation viewports use locked aspect ratio containers).
- **Background WebGL Budget:**
  - Max particles: `100` (Desktop), `40` (Mobile).
  - Max draw calls: `≤ 2 draw calls per frame`.
  - Inactive tab throttle: Pauses rendering when `document.hidden === true`.
  - Memory cleanup: Strict WebGL resource disposal on component unmount.

### 9.2 Accessibility & Contrast Guardrails
- **WCAG 2.1 AAA Contrast:** All primary text (`#F3F4F6` on `#08090C`) exceeds `15:1`.
- **Visible Focus States:** Dual-ring focus outlines (`2px #00F0FF` with `2px #08090C` gap).
- **Reduced Motion:** When `@media (prefers-reduced-motion: reduce)` is detected, all CSS animations collapse to `0.01ms`, the WebGL particle canvas is completely disabled, and the studio renders an elegant static CSS radial gradient.

---

## 10. Testing & Acceptance Criteria

| Test Category | Target Procedure | Expected Result |
| :--- | :--- | :--- |
| **Provider Validation** | Call `/api/generate` without keys | Defaults to Pollinations open provider; returns valid WebP image. |
| **Missing BYOK Key** | Call `/api/generate` with provider `openai` and no key | Returns structured 401 `ProviderError` with action `CHECK_KEY`. |
| **Network Timeout** | Simulate 45s provider stall | Request aborts gracefully; returns structured timeout card with retry button. |
| **Truthful State** | Observe UI during generation | Displays breathing halo and honest state text; zero fake percentage increments. |
| **Cancellation** | Click Cancel 2s into request | Client fires AbortSignal; status immediately returns to Idle within 100ms. |
| **Storage Pruning** | Populate vault with > 50 MB of mock data | Pruner safely discards oldest binary blobs while preserving prompt metadata. |
| **WebGL Fallback** | Disable WebGL in browser flags | App silently mounts static CSS radial gradient without throwing console errors. |
| **Secret Isolation** | Inspect client JS bundles and network logs | Zero provider secrets, API tokens, or server-only env vars visible. |

---

## 11. Unresolved Technical Decisions & Trade-Offs

1. **Direct Browser vs. Server Relay for Pollinations.ai:**
   - *Decision:* Route Pollinations through the Next.js server route `/api/generate` rather than direct client-side fetch.
   - *Rationale:* Ensures unified CORS handling, uniform error mapping, server-side caching, and identical response formats across all providers.
2. **Local Image Proxying:**
   - *Decision:* For external image URLs returned by providers, provide an optional server proxy endpoint (`/api/proxy-image`) to avoid cross-origin canvas tainting during user downloads.

---

## 12. Recommended Phase 4 Implementation Plan

Phase 4 will execute the code implementation in structured, testable increments:
1. **Increment 1: Core Shell & Design Tokens:** Next.js setup, Tailwind theme, CSS tokens, global layout.
2. **Increment 2: Studio Crucible UI:** Hero viewport, prompt composer, mode switcher, parameter controls.
3. **Increment 3: Universal Provider Adapter Framework:** Server routes `/api/generate`, `/api/providers`, Pollinations adapter, and showcase preset loader.
4. **Increment 4: Generation State Engine & Crucible Feedback:** Honest status handling, abort controller, error banners.
5. **Increment 5: Hero Reveal & Industrial Spec Breakdown:** Result inspection, aspect ratio rendering, spec sheet drawer.
6. **Increment 6: Local Studio Vault & IndexedDB:** History drawer, version lineage, LRU storage pruning.
7. **Increment 7: Settings Modal & BYOK Keys:** Client-side key configuration and status validation.
8. **Increment 8: WebGL Particle Atmosphere & Fallback:** Three.js constellation canvas with reduced-motion support.

---

## 13. Phase 3 Gate Validation Checklist

- [x] Full repository audit conducted (clean greenfield state confirmed).
- [x] Frontend architecture and directory structure formalized.
- [x] Universal TypeScript provider contract (`IProviderAdapter`) designed.
- [x] Provider capability matrix created with verified endpoints for 7 provider categories.
- [x] Safe `.env.example` created with zero hardcoded secrets.
- [x] Server security boundaries defined (no secrets in browser JavaScript).
- [x] Honest state engine (zero fake progress) formalized.
- [x] 2D Industrial Concept Design mode truthfully specified with prompt expansion engine.
- [x] IndexedDB storage with 100 item / 50MB LRU pruning policy documented.
- [x] Performance budgets and testing acceptance criteria established.
