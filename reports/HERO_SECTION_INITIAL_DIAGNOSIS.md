# Hero Section Initial Diagnosis Report

**Date:** November 22, 2026  
**Auditor / Engineer:** Senior Creative Developer & Principal Systems Engineer  
**Project:** Gopal Krishna Personal Developer Portfolio (`imagine-obsidian-atelier`)  
**Target:** Hero Section (`src/components/hero/HeroSection.tsx`, `src/components/ui/pixel-canvas.tsx`, `src/components/originkit/ui/globe-study.tsx`)  
**Phase:** Phase 1 — Comprehensive Inspection & Initial Diagnosis  

---

## 1. Executive Summary

A comprehensive inspection of the portfolio Hero section was conducted using live browser instrumentation, DOM style computation, canvas pixel data extraction, and component source analysis. 

The two targeted problems were analyzed in detail:
1. **Unwanted Line/Divider Separating 3D Globe from Hero Text:** Traced to container clipping, explicit circular hairline borders, and inset box shadows on the celestial atmospheric halo element in the right column, as well as layout boundaries that can fragment the composition.
2. **Missing / Invisibly Rendering PixelCanvas:** Traced to mathematical particle lifecycle decay (target intensity collapsing to zero ambiently), compound container opacity attenuation (`opacity-15` + inline `style={{ opacity: 0.15 }}`), and radial mask falloff, resulting in an effective rendered alpha of `< 1%` against `#000000` (max measured alpha: 17/255 internally, reduced to ~2.5/255 on-screen).

---

## 2. Component Inspection Findings

### 2.1 HeroSection Component (`src/components/hero/HeroSection.tsx`)
- **Structure:**
  - Root: `<section id="home" className="relative isolate min-h-[92vh] flex items-center justify-center pt-24 pb-12 overflow-hidden bg-apple-black select-none">`
  - Background Layer: Absolute container with `-z-10`, `pointer-events-none`, and `maskImage` radial gradient. Contains `<PixelCanvas />` with `className="absolute inset-0 h-full w-full -z-10 opacity-15"` and `style={{ opacity: 0.15 }}`.
  - Foreground Container: `<div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">`
  - Left Column (`lg:col-span-7`): Professional label, master headline, description, CTAs, and key metrics (`Domain`, `Core Stack`, `Graduation`) with `border-t border-apple-hairline`.
  - Right Column (`lg:col-span-5`): Celestial atmosphere container and dynamically imported `<GlobeStudy background="transparent" />`.

### 2.2 GlobeStudy Component (`src/components/originkit/ui/globe-study.tsx`)
- **Structure:**
  - Root container: `minWidth: 1200`, `minHeight: 800`, `overflow: "hidden"`, `background = "#0B0C0E"`. Overridden by props to `background: "transparent"` and `minWidth: 0, minHeight: 0, width: "100%", height: "100%"`.
  - Canvas: 2D context stereographic projection with dynamic DPR scaling (max 2). Renders landmass and ASCII phrase particles.
  - Event Listeners: Pointer tracking, drag physics, wheel zoom, and click pin dropping.

### 2.3 PixelCanvas Component (`src/components/ui/pixel-canvas.tsx`)
- **Structure:**
  - 2D Canvas grid evaluating columns and rows based on container dimensions and `particleCount` / `gap`.
  - **Decay Loop:** When mouse is not within `radius` (95px), `targetIntensity` is unconditionally set to `0`. `lerpSpeed` decays `pixel.intensity` towards `0` at rate `0.015`.
  - **Ambient Sparkle:** Only `Math.random() < 0.0003` triggers a temporary sparkle to intensity `0.35`, which decays to zero within frames.
  - **Drawing:** `ctx.globalAlpha = pixel.intensity * 0.9`. Without active mouse tracking, internal canvas alpha is `< 0.01` for >99% of pixels.
  - **Parent Container Opacity:** `opacity: 0.15` further attenuates whatever the canvas draws by 85%.

---

## 3. Core Questions Addressed

### Q1: Which exact element or CSS rule creates the unwanted line?
- **Primary Culprit:** In the original atmospheric halo element within `HeroSection.tsx`:
  ```tsx
  <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-[480px] h-[480px] sm:w-[540px] sm:h-[540px] rounded-full ...">
  ```
  The element had:
  1. `border: "1px solid rgba(255, 255, 255, 0.08)"` — the left perimeter arc of this 540px circle ran directly down the vertical division between the typography column and the globe column.
  2. `boxShadow: "inset -2px 0 25px rgba(255, 255, 255, 0.25)"` — created a high-contrast inner rim accentuating the boundary.
  3. `overflow-hidden rounded-apple-lg` on the right-column wrapper — clipped the right edge of the circle while creating a visible squircle card boundary.
- **Secondary Consideration:** The horizontal rule `border-t border-apple-hairline max-w-lg` at line 106 separates CTAs from metrics; on mobile/stacked viewports, it sits directly between the hero text content and the globe below it.
- **Container Backgrounds:** If the GlobeStudy root container or any intermediate wrapper has a non-transparent background (such as the default `#0B0C0E`), it creates a visible rectangular boundary against the dark background.

### Q2: Why is PixelCanvas not visible?
- **Compound Opacity Attenuation:** 
  - `HeroSection.tsx` sets `className="... opacity-15"` and inline `style={{ opacity: 0.15 }}` on `<PixelCanvas>`.
  - The parent div applies a radial mask: `radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 80%)`.
- **Decay to Zero Intensity:**
  - `PixelCanvas.tsx` has no sustained baseline ambient intensity. When the user is not actively moving the mouse across that exact coordinate, `pixel.targetIntensity = 0`.
  - Within 1–2 seconds of loading, all particles decay to `intensity <= 0.01` and are skipped during rendering (`if (pixel.intensity > 0.01)`).
  - Ambient sparkle chance is throttled to `0.0003` (less than 1 particle flashing per frame across the entire screen), and its peak intensity is capped at `0.35`.
- **Calculated Alpha Output:**
  - Direct canvas pixel inspection (`getImageData`) revealed a maximum alpha of `17` out of `255` on the raw canvas (6.6%).
  - Multiplied by container opacity `0.15`, the on-screen alpha is `17 * 0.15 ≈ 2.5` out of `255` (~0.98% opacity).
  - Against pure black `#000000`, this is completely invisible to the human eye.
- **Particle Sizing:**
  - With `particleCount = 800` and no `gap`, `pixelSize` computes to ~40px on desktop (`Math.sqrt(1440 * 900 / 800)`), drawing huge 39px blocks instead of subtle, refined micro-particles.
- **Reduced Motion:**
  - `showReducedMotion` unmounts `<PixelCanvas>` entirely for users with OS-level `prefers-reduced-motion: reduce`.

### Q3: Do both problems originate from the same layout or stacking issue?
- **Distinct Root Causes:**
  - The divider line originated from geometric borders, inset shadows, and container clipping in the Globe atmospheric wrapper.
  - The PixelCanvas invisibility originates from particle animation math (lack of ambient baseline intensity) and excessive compound opacity clamping.
- **Architectural Intersection:**
  - Both problems converge on the unified visual continuum of the Hero section:
    - Layer 1: Dark obsidian canvas (`#000000` / `#08090C`).
    - Layer 2: `PixelCanvas` subtle, clearly visible particle field with soft radial edge falloff.
    - Layer 3: Interactive 3D `GlobeStudy` floating seamlessly with transparent background and soft Gaussian atmospheric glow (`blur-3xl`, zero hard borders).
    - Layer 4: Foreground editorial typography, CTAs, and metrics.
  - If GlobeStudy or its wrappers have opaque backgrounds or clipping borders, they cut a rectangular hole in the PixelCanvas particle layer, creating a seam. Therefore, both components must share a transparent, seamless stacking structure.

---

## 4. Planned Fix Strategy

1. **Divider Elimination:**
   - Ensure the right column and GlobeStudy wrappers have `border: none`, `boxShadow: none`, `background: "transparent"`, and non-clipping overflow so the Globe floats naturally.
   - Maintain the soft Gaussian glow (`blur-3xl`, zero borders).
   - Preserve intentional typography, metrics, and CTA layout.
2. **PixelCanvas Restoration:**
   - Remove the double `opacity-15` / `style={{ opacity: 0.15 }}` container suppression; let `PixelCanvas` manage its own subtle, balanced alpha levels directly.
   - Introduce an ambient baseline intensity (subtle idle glow, e.g., 0.12–0.22) so particles are consistently and elegantly visible across the canvas even when the mouse is stationary.
   - Tune particle sizing (using an appropriate `gap` or adjusted density) so particles look like crisp Apple micro-pixels rather than oversized 40px tiles.
   - Preserve the blue-and-white color palette: `#2997FF` (Primary), `#0066CC` (Secondary), `#FFFFFF` (Highlights).
   - Ensure `pointer-events-none` on the canvas container so it never blocks Globe drag interactions or button clicks, while global mouse tracking continues to illuminate interactive trails.
   - Support `prefers-reduced-motion` gracefully by keeping particles static or smoothly rendered without abrupt unmounting.
