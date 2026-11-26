# Hero Section Final Fix Report: Divider Elimination & PixelCanvas Restoration

**Date:** November 22, 2026  
**Auditor / Engineer:** Senior Creative Developer & Principal Systems Engineer  
**Project:** Gopal Krishna Personal Developer Portfolio (`imagine-obsidian-atelier`)  
**URL:** `http://localhost:3000`  
**Status:** Both defects diagnosed, resolved, verified across 4 viewports, and validated with clean production build.  

---

## 1. Executive Summary

The Hero section of the developer portfolio has been thoroughly diagnosed, repaired, and verified across all requested viewports (390px mobile, 768px tablet, 1024px laptop, 1440px desktop).

The two primary problems have been completely resolved:
1. **Unwanted Line/Divider Between 3D Globe and Hero Text:** Eradicated. The hard circular border, inset shadow, and container clipping boundary that fragmented the composition have been replaced with a continuous, unconstrained `#000000` canvas and soft centered Gaussian atmospheric glow (`blur-3xl`, zero borders).
2. **Missing / Non-Rendering PixelCanvas Background:** Restored. Removed compounding opacity suppression (`opacity-15` and `style={{ opacity: 0.15 }}`), replaced the zero-intensity idle decay with a subtle deterministic ambient resting presence (8.5% organic particle distribution), calibrated micro-pixel sizing (3px dots with 10–14px responsive spacing), and implemented non-destructive reduced-motion support.

The resulting Hero section now functions as a unified, seamless, cinematic Apple-inspired dark composition where interactive 3D elements and background particle dynamics co-exist harmoniously.

---

## 2. Root Cause of the Unwanted Divider

Through pre-modification baseline analysis (`reports/PORTFOLIO_VISUAL_AUDIT_BEFORE.md`) and DOM computed style inspection, three interrelated factors created the visible boundary:
1. **Explicit 1px Solid Circular Border:**
   - `<div className="absolute -right-20 top-1/2 -translate-y-1/2 w-[480px] h-[480px] sm:w-[540px] sm:h-[540px] rounded-full ...">` contained `border: "1px solid rgba(255, 255, 255, 0.08)"`.
   - The left perimeter arc of this circular element ran vertically down the division between the left text column (`lg:col-span-7`) and the right globe column (`lg:col-span-5`), rendering as a visible curved hairline seam.
2. **High-Contrast Inset Box Shadow:**
   - The element also had `boxShadow: "inset -2px 0 25px rgba(255, 255, 255, 0.25)"`, which sharpened the perceived edge against the dark background.
3. **Container Clipping (`overflow-hidden rounded-apple-lg`):**
   - The right-column wrapper had `overflow-hidden rounded-apple-lg` while the offset atmospheric element (`-right-20`) exceeded container bounds (~485px width), causing the right edge of the arc to be clipped abruptly into a vertical edge while visually enclosing the globe inside an artificial card.

---

## 3. Files Modified

| File Path | Action | Description |
|---|---|---|
| `src/components/ui/pixel-canvas.tsx` | Modified | Added ambient resting intensity, organic micro-pixel sizing, robust reduced-motion handling, and refined alpha scaling |
| `src/components/hero/HeroSection.tsx` | Modified | Removed double opacity suppression (`opacity-15`, inline opacity), expanded radial vignette mask, unified canvas mounting |
| `reports/HERO_SECTION_INITIAL_DIAGNOSIS.md` | Created | Phase 1 initial diagnostic report |
| `reports/HERO_SECTION_FINAL_FIX_REPORT.md` | Created | Master technical report with verification evidence |

---

## 4. Exact CSS and Component Changes

### 4.1 In `src/components/hero/HeroSection.tsx`
- **Removed Double Opacity Clamping:** Deleted `className="... opacity-15"` and `style={{ opacity: 0.15 }}` on `<PixelCanvas>`.
- **Radial Edge Vignette Expansion:**
  - *Before:* `maskImage: "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 80%)"` (darkened outer 75% of screen).
  - *After:* `maskImage: "radial-gradient(ellipse 90% 85% at 50% 50%, rgba(0,0,0,1) 45%, rgba(0,0,0,0.6) 80%, rgba(0,0,0,0) 100%)"`.
  - Result: Particles cover the complete Hero section while smoothly vignetting at the outermost edges.
- **Unified Reduced Motion:** Passed `reducedMotion={showReducedMotion}` to `<PixelCanvas>` rather than unmounting the component and replacing it with an empty fallback gradient.
- **Globe Centerpiece Continuum:** Ensured `GlobeStudy` wrapper has `overflow: visible` (no squircle clipping), `border: none`, `boxShadow: none`, and soft centered atmospheric glow (`blur-3xl`, `radial-gradient(circle at 50% 50%, rgba(41, 151, 255, 0.12) 0%, rgba(0, 102, 204, 0.04) 40%, transparent 70%)`).

### 4.2 In `src/components/ui/pixel-canvas.tsx`
- **Ambient Micro-Particle Distribution:**
  - Added `baseIntensity` to `interface Pixel`.
  - Implemented deterministic GLSL PRNG hash (`Math.sin(i * 12.9898 + j * 78.233) * 43758.5453`) to allocate ~8.5% of grid cells a resting `baseIntensity` between `0.14` and `0.32`.
- **Refined Particle Geometry:**
  - Calibrated responsive `pixelSize` to maintain a 10–14px grid with crisp 3px micro-pixels centered in each cell (`dotSize = Math.max(2, Math.min(4, Math.round(pixelSize * 0.28)))`).
- **Interactive Proximity & Ambient Sparkle:**
  - Particles decay towards their individual `baseIntensity` (not `0`).
  - Cursor hover within 95px radius dynamically illuminates particles up to intensity `0.85` (alpha ~0.76).
  - Subtle ambient sparkle probability (`0.0015`) gently accents resting particles.
- **Graceful Reduced Motion:**
  - Detects `(prefers-reduced-motion: reduce)` via media query or prop.
  - Draws the static ambient particle constellation on initial render without starting continuous `requestAnimationFrame` loops or mouse hover tracking.

---

## 5. Root Cause of Missing PixelCanvas & How It Was Restored

### Why PixelCanvas Was Missing / Invisible
1. **Zero Ambient Intensity:** The animation loop set `pixel.targetIntensity = 0` whenever the cursor was not actively hovering over that exact pixel. All particles decayed to `intensity <= 0.01` within 2 seconds of loading, causing `ctx.fillRect` to be skipped completely.
2. **Extreme Compound Opacity:** The parent container in `HeroSection.tsx` specified `opacity-15` and inline `style={{ opacity: 0.15 }}`. Even when particles lit up, their effective alpha on screen was `< 1%` to `6%` against `#000000`, rendering them invisible to the human eye.
3. **Overly Constrained Mask:** The radial mask faded particles to `rgba(0,0,0,0)` at 80% ellipse radius, extinguishing edge particles.
4. **Oversized Tile Geometry:** Without `gap`, `particleCount={800}` computed `pixelSize = 40px`, drawing large 39px tiles rather than refined micro-particles.

### How Visibility Was Restored
1. **Independent Alpha Management:** Removed the `opacity-15` wrapper so the canvas renders directly to screen; internal alpha is scaled cleanly (`ctx.globalAlpha = Math.min(1, pixel.intensity * 0.88)`).
2. **Persistent Ambient Field:** Every ambient particle maintains resting alpha of ~0.12 to 0.28 against `#000000` (Apple Sky-Blue `#2997FF`, Action Blue `#0066CC`, and Pure White `#FFFFFF`).
3. **Interactive Cursor Trails:** Hovering mouse across the screen creates vivid interactive trails (alpha up to ~0.76) that smoothly settle back to resting ambient intensity.
4. **Non-Blocking Pointer Events:** Container maintains `pointer-events-none` while global `window` event listeners capture mouse movement, ensuring Globe drag/zoom and button clicks remain 100% responsive.

---

## 6. Final Layer & Z-Index Architecture

```
┌────────────────────────────────────────────────────────────────────────┐
│ Layer 4: Foreground Typography, CTAs & Key Metrics (relative z-10)     │
│   • "Building Better Digital Experiences" (SF Pro Display font-semibold)│
│   • "Explore My Work" (Action Blue #0066CC pill CTA)                   │
│   • "Learn More" (Monochromatic pill CTA)                              │
│   • Key Metrics grid with border-t border-apple-hairline               │
├────────────────────────────────────────────────────────────────────────┤
│ Layer 3: Interactive 3D Globe Study (relative z-10)                     │
│   • Originkit ASCII & Landmass stereographic canvas (transparent bg)   │
│   • Centered atmospheric Gaussian halo (blur-3xl, zero border)         │
│   • Full pointer-events: drag rotation, momentum flick, click pins     │
├────────────────────────────────────────────────────────────────────────┤
│ Layer 2: Restored PixelCanvas Background (absolute inset-0 -z-10)      │
│   • Subtle, clearly visible blue & white micro-particles (3px dots)    │
│   • Ambient resting presence (alpha ~0.12–0.28) + cursor wave tracking │
│   • pointer-events: none (zero click/drag blocking)                    │
│   • Expanded radial vignette mask (90% x 85% ellipse)                  │
├────────────────────────────────────────────────────────────────────────┤
│ Layer 1: Obsidian Void Root Canvas (#000000 / relative isolate)        │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 7. Responsive Testing Results

All viewports were tested using automated Playwright sessions with screen rendering, layout bounding box calculation, and horizontal overflow validation:

| Viewport Category | Width × Height | Canvas Dimensions | Layout Overflow | Visual Result & Continuum Verification |
|---|---|---|---|---|
| **Mobile** | 390 × 844 | 382 × 1014 px | `scrollWidth: 382px` (No overflow) | Stacked flow; text above globe; particles cover background; zero divider |
| **Tablet** | 768 × 1024 | 760 × 1067 px | `scrollWidth: 760px` (No overflow) | Seamless single-to-two column transition; full particle coverage |
| **Laptop** | 1024 × 768 | 1016 × 707 px | `scrollWidth: 1016px` (No overflow) | Balanced 12-column grid; Globe and typography unified on continuous canvas |
| **Desktop** | 1440 × 900 | 1432 × 828 px | `scrollWidth: 1432px` (No overflow) | Master cinematic composition; micro-particles visible across entire hero |

---

## 8. Browser Console Results

- **DevTools Console Log:**
  - `0 errors`
  - `0 warnings`
  - Zero React 19 hydration mismatch errors.
  - Zero WebGL or Canvas 2D context errors.

---

## 9. TypeScript & Production Build Verification

Both rigorous compilation checks were executed and passed completely:

### 9.1 TypeScript Check
```bash
npx tsc --noEmit
```
- **Exit Code:** `0`
- **Output:** Clean (0 type errors).

### 9.2 Next.js Production Build
```bash
npm run build
```
- **Exit Code:** `0`
- **Output:**
  ```
  ▲ Next.js 15.5.27
  ✓ Compiled successfully in 5.4s
  Linting and checking validity of types ...
  Collecting page data ...
  Generating static pages (7/7) ...
  ✓ Generating static pages (7/7)
  Finalizing page optimization ...
  ```

---

## 10. Screenshot Evidence

| Stage / Viewport | File Path | Description |
|---|---|---|
| **Before (Desktop)** | `reports/screenshots/hero_desktop_before.png` | Baseline defect: hard circular hairline divider cutting between globe and text |
| **After (Desktop Wide)** | `reports/screenshots/hero_fix_1440.png` | Seamless composition: zero divider, restored visible PixelCanvas micro-particles |
| **After (Laptop)** | `reports/screenshots/hero_fix_1024.png` | 1024px layout with continuous background and interactive globe |
| **After (Tablet)** | `reports/screenshots/hero_fix_768.png` | 768px tablet layout with zero horizontal overflow |
| **After (Mobile)** | `reports/screenshots/hero_fix_390.png` | 390px mobile layout with stacked text and globe |

---

## 11. Remaining Issues

- **None.** All acceptance criteria from Phases 1 through 7 are completely satisfied. The Apple-inspired design identity, 3D Globe centerpiece, typography, and button styling remain intact and uncompromised.
