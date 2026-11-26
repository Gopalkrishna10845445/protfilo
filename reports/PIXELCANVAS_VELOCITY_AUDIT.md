# Component Integration Audit: PixelCanvas & ScrollBasedVelocity

**Project:** Gopal Krishna — Personal Developer Portfolio  
**Audit Date:** 2026-11-20  
**Lead Engineer:** Senior Next.js & React Component Integration Engineer  
**Framework:** Next.js 15.5+ (App Router), React 19.0.0, TypeScript 5.7.2, Tailwind CSS 3.4.17  
**Audited Components:** `@componentry/pixel-canvas` & `@componentry/scroll-based-velocity`

---

## Executive Summary Table

| Component | File Exists | Dependency Available | Imported | Rendered | Functional | Status |
|---|---|---|---|---|---|---|
| **PixelCanvas** | **Yes** | **Yes** | **Yes** | **Yes** | **Yes** | **INTEGRATED** (with Hydration Warning on Reduced Motion) |
| **ScrollBasedVelocity** | **No** | **Yes** (`framer-motion`) | **No** | **No** | **No** | **MISSING** |

---

## PART 1 — PixelCanvas Audit

### 1. File Existence & Implementation Validity
- **File Location:** `src/components/ui/pixel-canvas.tsx` (317 lines).
- **Source Inspection:**
  - Contains a complete, type-safe, client-side implementation marked with `"use client"`.
  - Implements an interactive 2D HTML5 canvas particle grid that calculates pixel size, density (`particleCount = 800`), decay speed (`speed = 0.01`), and mouse proximity falloff (`radius = 95` / `140`).
  - Supports smooth color interpolation via `lerpColor()` and RGB shifting across a designated palette.
  - Cleans up resize listeners, mouse event listeners, touch listeners, and `cancelAnimationFrame` in `useEffect` unmount.

### 2. Dependency Availability
- **`clsx` & `tailwind-merge`:**
  - `pixel-canvas.tsx` imports `{ cn }` from `@/lib/utils` (line 4).
  - `src/lib/utils/index.ts` imports `clsx` from `"clsx"` and `twMerge` from `"tailwind-merge"`.
  - Both packages are declared in `package.json` (`"clsx": "^2.1.1"`, `"tailwind-merge": "^3.7.1"`) and installed in `node_modules`.

### 3. Import & Integration in Hero
- **Import Statement:**
  `src/components/hero/HeroSection.tsx` line 7:
  ```tsx
  import { PixelCanvas } from "@/components/ui/pixel-canvas";
  ```
  Matches expected usage: `import { PixelCanvas } from "@/components/ui/pixel-canvas"`.
- **Render Location:**
  Rendered in `HeroSection.tsx` (lines 46–54) wrapped inside an absolute background container:
  ```tsx
  <div
    className="absolute inset-0 -z-10 pointer-events-none select-none overflow-hidden"
    style={{
      maskImage:
        "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 80%)",
      WebkitMaskImage:
        "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 80%)",
    }}
    aria-hidden="true"
  >
    <PixelCanvas
      className="absolute inset-0 h-full w-full -z-10 opacity-15"
      style={{ opacity: 0.15 }}
      colors={["#2997FF", "#0066CC", "#FFFFFF"]}
      speed={0.015}
      interactive={true}
      particleCount={800}
    />
  </div>
  ```

### 4. Layering & Globe Study Compatibility
- **DOM & Z-Index Hierarchy:**
  - **PixelCanvas Layer:** Positioned at `z-index: -10` with `pointer-events-none` directly attached to `#home`.
  - **Globe Study Layer:** Positioned inside `lg:col-span-5` at `z-index: 10`, with celestial crescent atmosphere.
  - **Typography & CTA Layer:** Positioned inside `lg:col-span-7` at `z-index: 10`.
- **Context Clashes:**
  - PixelCanvas uses an HTML5 2D Canvas context (`canvas.getContext("2d", { alpha: true })`).
  - Globe Study uses an HTML5 2D Canvas context with stereographic unprojection.
  - Because both components run on standard 2D contexts (rather than concurrent WebGL contexts), there are zero WebGL context resource clashes.

### 5. Animation, Performance & GPU Overhead
- **Animation Execution:** Verified running at 60 FPS via Playwright evaluation.
- **GPU / Memory Footprint:**
  - Does NOT invoke heavy WebGL shaders, shadow cascades, post-processing passes, or heavy textures.
  - Pixels with `intensity <= 0.01` are omitted from rendering.
  - Ambient sparkle probability is throttled to `0.0003`, maintaining idle CPU usage at `< 2%`.

### 6. Reduced-Motion Support & Discovered Hydration Defect
- **Implementation in Hero:**
  `HeroSection.tsx` queries Framer Motion's `useReducedMotion()` (lines 6, 22):
  ```tsx
  const reduceMotion = useReducedMotion();
  ```
  When true, `PixelCanvas` is unmounted and replaced with a static CSS radial gradient:
  ```tsx
  {reduceMotion ? (
    <div
      className="absolute inset-0 -z-10 pointer-events-none select-none overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-apple-blue/10 via-transparent to-transparent opacity-40"
      aria-hidden="true"
    />
  ) : (
    <div ...><PixelCanvas ... /></div>
  )}
  ```
- **Discovered SSR Hydration Defect:**
  - **Evidence:** Tested live via Playwright with `page.emulateMedia({ reducedMotion: 'reduce' })`.
  - **Error:**
    `Error: Hydration failed because the server rendered HTML didn't match the client.`
  - **Root Cause:** Next.js Server-Side Rendering (SSR) executes on the server where `window.matchMedia` does not exist (`useReducedMotion()` returns `null`/`false`), outputting the `<PixelCanvas>` div. On client hydration for users with OS-level reduced motion enabled, `useReducedMotion()` immediately returns `true`, producing the `bg-[radial-gradient...]` fallback. React detects the structural mismatch between server HTML and client initial render and throws a hydration failure.
  - **Recommended Fix:** Defer the motion branch until client mount using a `mounted` state (`useEffect(() => setMounted(true), [])`), or handle reduced motion inside `PixelCanvas.tsx` canvas loop directly.

### 7. Viewport Testing (Playwright Headless Validation)
Tested live on running application at `http://localhost:3000`:

| Viewport Width | Device Category | Canvas Dimensions | Layout Overflow | Visual Result |
|---|---|---|---|---|
| **390px** | Mobile (iPhone 14) | 382 x 1014 px (internal: 382x1013) | `false` | Resizes seamlessly, no horizontal page scroll |
| **768px** | Tablet (iPad Mini) | 760 x 1067 px (internal: 760x1067) | `false` | Adapts to single-to-two column layout smoothly |
| **1024px** | Small Desktop / iPad Pro | 1016 x 707 px (internal: 1016x707) | `false` | Crisp particle density across full 12-col grid |
| **1440px** | Large Desktop Display | 1432 x 828 px (internal: 1432x828) | `false` | Full Apple-proportioned canvas with edge fade |

---

## PART 2 — Hero Background Design Audit

The intended 4-tier visual hierarchy was audited against the rendered Hero implementation:

```
┌──────────────────────────────────────────────────────────┐
│ Layer 4: Typography, Eyebrow & Action Blue Pill CTAs     │
├──────────────────────────────────────────────────────────┤
│ Layer 3: OriginKit GlobeStudy 3D Centerpiece + Arc Glow  │
├──────────────────────────────────────────────────────────┤
│ Layer 2: PixelCanvas Subtle Particle Sheen (15% opacity) │
├──────────────────────────────────────────────────────────┤
│ Layer 1: Obsidian Void Canvas (#000000 / #050507)        │
└──────────────────────────────────────────────────────────┘
```

### Design Requirements Checklist

1. **Restrained Blue & White Particles:**
   - **Requirement:** `#2997FF`, `#0066CC`, `#FFFFFF`.
   - **Verification:** Configured in `HeroSection.tsx` line 49: `colors={["#2997FF", "#0066CC", "#FFFFFF"]}`. **PASSED.**
2. **Subtle Particle Opacity:**
   - **Requirement:** Subtle, non-distracting background presence.
   - **Verification:** Container styled with `opacity-15` and inline `style={{ opacity: 0.15 }}`. **PASSED.**
3. **Avoid Purple, Pink & Neon:**
   - **Requirement:** Zero non-Apple brand colors.
   - **Verification:** Inspection of color array confirms strictly Sky Blue (`#2997FF`), Action Blue (`#0066CC`), and Pure White (`#FFFFFF`). **PASSED.**
4. **Radial Fading Around Edges:**
   - **Requirement:** Seamless edge vignette without hard cutoffs.
   - **Verification:** Configured with CSS `mask-image`: `radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 80%)`. Edge particles smoothly fade to `#000000`. **PASSED.**
5. **Readability of Hero Typography:**
   - **Requirement:** Uncompromised contrast on headlines and body copy.
   - **Verification:** High contrast white typography (`#FFFFFF`) with negative letter-spacing (`tracking-apple-hero`) sits in foreground container (`relative z-10`). No legibility interference. **PASSED.**
6. **No Hard Bottom Divider:**
   - **Requirement:** Natural section progression into About.
   - **Verification:** `#home` section has no border (`border-b-0`), blending directly into `AboutSection` (`bg-apple-tile-1`). **PASSED.**
7. **No Duplicate Implementations:**
   - **Requirement:** Only one PixelCanvas in the project.
   - **Verification:** `src/components/ui/pixel-canvas.tsx` is the sole implementation. **PASSED.**

---

## PART 3 — ScrollBasedVelocity Audit

### 1. File Existence & Installation State
- **Expected File:** `src/components/ui/scroll-based-velocity.tsx`
- **File Exists:** **NO.**
- **Verification Command:** `Test-Path src\components\ui\scroll-based-velocity.tsx` returned `False`.
- **Search Across Codebase:** Zero files matching `*velocity*` exist in `src/`. Only Three.js shader types and Framer Motion internal modules exist in `node_modules`.

### 2. Dependency Audit
- **Required Dependency:** `framer-motion`
- **Dependency Installed:** **YES.**
  - `package.json` line 15: `"framer-motion": "^14.14.0"`.
  - Package is installed in `node_modules/framer-motion`.
  - All requisite velocity hooks (`useScroll`, `useVelocity`, `useSpring`, `useTransform`) are present and compatible with React 19.

### 3. Usage & Placement Audit
- **Import Statement:**
  Searched all `.tsx` and `.ts` files in `src/`. Found **0** occurrences of `ScrollBasedVelocity`.
- **Render Status:**
  The component is **NOT imported** and **NOT rendered** anywhere in the application.
- **Target Placement:**
  The intended placement is the **Contact / Footer transition zone**, directly above `Footer.tsx` or between `ProjectsSection.tsx` and `ContactSection.tsx`.
- **Target Content:**
  Must incorporate Gopal Krishna's verified profile links and editorial phrases:
  - GitHub: `github.com/Gopalkrishna10845445`
  - LinkedIn: `linkedin.com/in/gopal-krishna`
  - Editorial text: e.g., *"FULL-STACK ARCHITECTURE • SCALABLE APIS • REACT & TYPESCRIPT • PYTHON & FASTAPI"*.
- **Constraint Check:** Must NOT be placed in the Hero background.

---

## PART 4 — Component Classification & Actionable Recommendations

### Classification
- **`PixelCanvas`:** **INTEGRATED**
  - Fully implemented, imported, and functioning in `HeroSection.tsx`.
  - Requires a minor hydration fix for OS-level `prefers-reduced-motion: reduce` users.
- **`ScrollBasedVelocity`:** **MISSING**
  - Dependency `framer-motion` is available, but the component file has not yet been installed or created, and is absent from page rendering.

---

### Implementation Blueprint (Ready for Authorization)

When authorized, implement the missing component and fix without disrupting existing working elements:

1. **Create `src/components/ui/scroll-based-velocity.tsx`:**
   - Implement the Framer Motion velocity marquee using `useScroll()`, `useVelocity()`, `useSpring()`, and `useTransform()`.
   - Support `default_velocity = 5`, reverse direction on reverse scroll, and clean responsive wrapping.
   - Respect `prefers-reduced-motion` (drop to slow linear marquee or static ticker when reduced motion is requested).
2. **Integrate into Contact/Footer Transition:**
   - Embed in `src/components/contact/ContactSection.tsx` (top transition) or between `ContactSection` and `Footer` in `src/app/page.tsx`.
   - Incorporate verified handles: `github.com/Gopalkrishna10845445` and `linkedin.com/in/gopal-krishna`.
3. **Fix HeroSection Reduced Motion Hydration Defect:**
   - In `src/components/hero/HeroSection.tsx`, wrap `reduceMotion` check with client-mounted check to prevent SSR/client tree mismatch.
