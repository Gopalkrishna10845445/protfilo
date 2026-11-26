# Portfolio Visual Audit (Pre-Modification Baseline)

**Audit Date:** November 21, 2026  
**Auditor:** Senior Frontend Engineer & UI/UX Specialist  
**Project:** Gopal Krishna Portfolio (`imagine-obsidian-atelier`)  
**URL:** `http://localhost:3000`  
**Framework:** Next.js 15.5.27 (App Router), React 19.0.0, Tailwind CSS 3.4.17, Framer Motion 14.14.0, Three.js 0.187.0  

---

## 1. Executive Summary

This pre-modification audit captures the baseline visual state, component architecture, and existing UX/UI defects of the portfolio prior to executing the master task. The audit specifically focuses on:
1. The Hero section visual divider and clipping boundary between the typography column and the 3D Globe Study centerpiece.
2. The Footer section material, structure, and scrolling ticker behavior.
3. The broader portfolio sections (Navigation, About, Skills, Projects, Contact) in preparation for the Unslop design audit.

---

## 2. Visual Defects & Issues Diagnosed

### 2.1 Hero Section Visual Divider & Container Seam
- **Observed Defect:** A noticeable, sharp curved hairline boundary and grey background discrepancy cuts down between the editorial text column (left) and the 3D globe (right). On desktop viewports, the right side of the globe atmospheric halo is also vertically clipped.
- **Root Cause Analysis:**
  - Located in `src/components/hero/HeroSection.tsx`:
    - Line 123: The right column container specifies `overflow-hidden rounded-apple-lg` on an element with computed width ~485px.
    - Line 126–132: An atmospheric element `<div className="absolute -right-20 top-1/2 -translate-y-1/2 w-[480px] h-[480px] sm:w-[540px] sm:h-[540px] rounded-full ...">` defines:
      - `border: "1px solid rgba(255, 255, 255, 0.08)"` (Hairline border that traces a visible crescent line right between the typography and the globe).
      - `boxShadow: "inset -2px 0 25px rgba(255, 255, 255, 0.25)"` (High-contrast inner glow creating a hard edge).
      - Negative offset `-right-20` exceeding container bounds, causing the right edge of the arc to be abruptly clipped by the container's `overflow-hidden`.
- **Impact:** Breaks the intended cinematic continuum of the hero canvas, making the 3D globe look trapped inside an isolated rounded box rather than floating freely in the unified `#000000` space.

### 2.2 Footer Material & Glass Depth
- **Observed Defect:** The existing footer uses standard Tailwind border/background styling (`bg-apple-tile-1/40 backdrop-blur-xl border-t border-apple-hairline`). While clean, it lacks true physical optical refraction, chromatic dispersion, dynamic specular highlights, and natural depth characteristic of premium Apple/macOS liquid glass materials.
- **Preserved Elements:**
  - Marquee scrolling ticker currently displays exactly 3 items: LinkedIn profile ID, GitHub profile ID, and Email address.
  - "Gopal" brand name is wrapped in a semantic `mailto:` hyperlink.
  - Zero project names or technology stacks present in footer ticker.

### 2.3 Navigation & Section Transitions
- **Navbar:** Clean pinned glass bar, but active section indicator and CTA button styling have subtle spacing and contrast opportunities.
- **Section Headers:** ScrambleText and TextMorph interactions are functional, but typography scale and vertical rhythm between sections can be tighter and more intentional.

---

## 3. Visual Baseline Records

| Viewport | Capture Target | File Path | Baseline Assessment |
|---|---|---|---|
| Desktop (1440×900) | Hero Section | `reports/screenshots/hero_desktop_before.png` | Visible circular border line and right-side container clipping |
| Mobile (390×844) | Hero Section | `reports/screenshots/hero_mobile_before.png` | Stacked column layout; circular border line visible above/around globe |
| Desktop (1440×900) | Footer Section | `reports/screenshots/footer_desktop_before.png` | Flat dark background, functional marquee, standard CSS blur |

---

## 4. Next Actions
1. **Phase 2:** Implement permanent fix in `HeroSection.tsx` removing the circular border, inset shadow, and container clipping while introducing an organic, seamless ambient glow. Validate across 390px, 768px, 1024px, 1440px.
2. **Phase 3:** Integrate `liquid-glass-js` into `Footer.tsx` for real-time physical glass refraction with client-side WebGL fallback and zero hydration errors.
3. **Phase 4:** Install and execute the `unslop` skill, audit all sections, and refine portfolio aesthetics.
