# Hero Section Visual Boundary Diagnosis

**Date:** November 25, 2026  
**Auditor / Engineer:** Senior UI/UX Designer, Creative Director & Senior Next.js Frontend Engineer  
**Project:** Gopal Krishna Personal Developer Portfolio (`imagine-obsidian-atelier`)  
**Status:** Root Causes Diagnosed & Documented with Forensic Code Evidence  

---

## 1. Problem Description

A perceived vertical boundary separates the LEFT Hero text composition from the RIGHT 3D Globe component. The user explicitly clarified:
- This is NOT the horizontal divider above `Domain / Core Stack / Graduation`.
- This is NOT the orbital rings inside the Globe.
- It is a perceived vertical separation between the left text composition and the right Globe, making the Hero feel like two separate side-by-side modules rather than one continuous cinematic composition.

---

## 2. Forensic Investigation & Identified Causes

Through code inspection across `src/components/hero/HeroSection.tsx`, `src/components/originkit/ui/globe-study.tsx`, `src/components/ui/pixel-canvas.tsx`, and computed layout styles, four distinct contributing factors were identified that collectively create the visual boundary.

### Cause 1: Asymmetric Radial Mask on the PixelCanvas Background
**Location:** `src/components/hero/HeroSection.tsx`, Lines 42–46:
```tsx
maskImage:
  "radial-gradient(circle 950px at 70% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0.45) 75%, rgba(0,0,0,0.18) 100%)",
WebkitMaskImage:
  "radial-gradient(circle 950px at 70% 50%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 45%, rgba(0,0,0,0.45) 75%, rgba(0,0,0,0.18) 100%)",
```
**Mechanism:**
- The radial mask was positioned at `70% 50%` (directly over the right column).
- Because opacity radiates circularly from this point, the opacity drops steeply from `85%` down to `45%` and `18%` right along the vertical division between the two columns ($x \approx 55\% - 60\%$).
- As a result, the right half of the screen has a dense, bright starry particle field, while the left half is suppressed into an empty dark void.
- The human visual cortex detects this steep density transition as an apparent vertical edge or split panel.

### Cause 2: Isolated Atmospheric Blue Glow Inside `lg:col-span-5`
**Location:** `src/components/hero/HeroSection.tsx`, Lines 174–192:
```tsx
<div className="lg:col-span-5 relative z-10 w-full h-[420px] sm:h-[500px] lg:h-[600px] flex items-center justify-center select-none">
  {/* Multi-layered Ethereal Atmospheric Glow */}
  <div className="absolute inset-0 pointer-events-none -z-10 flex items-center justify-center">
    <div className="w-[380px] ... lg:w-[540px] lg:h-[540px] rounded-full opacity-40 blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle at 50% 50%, rgba(41, 151, 255, 0.20) 0%, rgba(0, 102, 204, 0.06) 45%, transparent 70%)" }} />
    <div className="w-[280px] ... lg:w-[420px] lg:h-[420px] rounded-full opacity-25 blur-2xl pointer-events-none" style={{ background: "radial-gradient(circle at 50% 50%, rgba(112, 180, 255, 0.28) 0%, transparent 60%)" }} />
  </div>
```
**Mechanism:**
- The atmospheric blue glow is strictly encapsulated inside the right column element (`lg:col-span-5`).
- Column 5 begins at the 8th column track of the grid.
- Consequently, the right column possesses a rich cosmic blue luminance, while the left column (`lg:col-span-7`) is pure unilluminated `#000000`.
- The luminance and color temperature difference between the two adjacent column backgrounds produces a clear vertical seam down the middle.

### Cause 3: Hard Clipping Boundary (`overflow: "hidden"`) on `GlobeStudy` Root
**Location:** `src/components/originkit/ui/globe-study.tsx`, Line 684:
```tsx
return (
  <div
    style={{
      position: "relative",
      overflow: "hidden",
      background,
      minWidth: 0,
      minHeight: 0,
      width: typeof width === "number" && width > 0 ? width : "100%",
      height: typeof height === "number" && height > 0 ? height : "100%",
      ...style,
    }}
  >
```
**Mechanism:**
- The root div of `GlobeStudy` has `overflow: "hidden"`.
- At 1440px desktop, `lg:col-span-5` has a width of approximately 488px.
- The 3D orbital rings have an outer radius of $R \times 1.45 \approx 311\text{px}$, which corresponds to a total horizontal span of $\approx 622\text{px}$.
- Because the container is only 488px wide and has `overflow: "hidden"`, the orbital rings are clipped at the left edge of the container ($x = 0$ of `col-span-5`).
- This hard clipping of animated 3D orbital particles creates a physical, visible vertical cutoff line right at the grid boundary!

### Cause 4: Disconnected Column Gutter & Visual Dead Zone
**Location:** `src/components/hero/HeroSection.tsx`, Line 59:
```tsx
<div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
```
**Mechanism:**
- The text column width is constrained by `max-w-2xl` (~672px), while `lg:col-span-7` provides ~710px.
- Combined with `gap-8` (32px) and the centered positioning of the globe within `col-span-5`, an unpopulated band of ~150px–180px exists between the rightmost edge of the text lines and the globe.
- Because this zone lacked continuous particles and atmospheric glow, it appeared as an empty dark vertical gutter that severed the two halves.

---

## 3. Systematic Elimination Strategy

To eliminate the vertical boundary while preserving the two-column layout and the identity of the portfolio:

1. **Remove Container Clipping in GlobeStudy:**
   - Change `overflow: "hidden"` to `overflow: "visible"` on `GlobeStudy`'s root div and ensure the canvas handles rendering bounds smoothly without hard rectangular edge clipping.
2. **Globalize the Atmospheric Glow to the Entire Hero:**
   - Move the atmospheric glow out of the localized `lg:col-span-5` child container and into the shared Hero section background layer (alongside `PixelCanvas`).
   - Use an elliptical Gaussian glow that naturally bridges the left and right halves, gently warming the space between the text and Globe without overwhelming either.
3. **Harmonize PixelCanvas Masking into a Unified Field:**
   - Replace the lopsided `radial-gradient(circle at 70% 50%)` with a unified full-screen vignette mask (`radial-gradient(ellipse 90% 85% at 50% 50%)`) combined with a gentle linear density attenuation so particles extend seamlessly across the entire width of the Hero.
4. **Natural Visual Continuity:**
   - Allow the orbital rings and ambient micro-particles to drift smoothly through the space between the text and Globe, knitting the two sides into a single, cohesive cinematic scene.
