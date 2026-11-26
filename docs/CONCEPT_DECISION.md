# IMAGINE — Concept Decision & Art Direction Specification (Phase 1)

**Date:** 2026-10-10  
**Status:** Approved & Finalized  
**Author/Agent:** Antigravity  

---

## 1. Executive Decision: "The Obsidian Atelier"

Following the comparative research across three distinct aesthetic candidates in [`docs/CREATIVE_RESEARCH.md`](file:///c:/Users/gopal/Downloads/3d%20website/docs/CREATIVE_RESEARCH.md), **The Obsidian Atelier** is formally selected as the unified art direction for **IMAGINE**.

### Why This Concept Won:
1. **Harmonious Dual-Mode Union:** Effortlessly spans both creative modes. **AI Images Mode** thrives on the gallery-grade editorial elegance, while **Product Design Mode** leverages tactile hardware calibration dials, material swatches, and lighting rigs.
2. **Distinctive & Memorable Identity:** Breaks free from generic SaaS AI templates and purple neon blobs, delivering a bespoke, high-luxury creative sanctuary.
3. **Engineered for Content Dominance:** Dark, neutral obsidian surfaces absorb background noise, allowing vibrant generated visuals and product renders to command 100% of the visual attention.
4. **Accessibility & Usability by Design:** High contrast (WCAG AAA compliant off-white on obsidian), crisp monospaced metadata, and clear tactile hit targets.

---

## 2. Core Visual Metaphor: "The Creative Crucible"

> *"An idea is invisible until the moment you give it form."*

The application behaves like an ultra-calibrated physical/digital crucible. 
- Words typed into the prompt composer act as **atomic catalysts**.
- Choosing **AI Images** configures the photographic emulsion, focal length, and atmospheric lighting.
- Choosing **Product Design** configures the physical tooling, raw material compositions (brushed titanium, matte ceramic, smoked glass), and industrial softbox lighting rigs.
- The generation phase simulates the crystallization of form out of darkness, culminating in an art-directed **Hero Reveal**.

---

## 3. Four Core Interaction Principles

### Principle 1: The Generated Artifact is the Hero
The UI never competes with the user's creative output. Control bars, panels, and drawer menus employ disciplined negative space, subtle hairline borders (`1px solid rgba(255,255,255,0.08)`), and muted surfaces so that images and product renders pop with maximum dynamic range.

### Principle 2: Tactile Certainty & Zero Fake Progress
- Buttons and toggles feature micro-elevation shifts, soft haptic feedback styling, and stateful transitions.
- **Strict Anti-Deception Rule:** If an API provider is processing, show a living, indeterminate breathing indicator. Progress percentages (e.g., `42%`) are only displayed if the provider provides genuine step telemetry.
- Honest provider badges: clearly distinguish **"BYOK Live"**, **"Direct Open AI"**, and **"Curated Studio Demo"**.

### Principle 3: Fluid Dual-Mode Metamorphosis
Mode switching is not a page reload; it is a seamless mechanical transformation.
- Switching to **AI Images Mode** activates photographic framing (1:1, 16:9, 9:16, 4:3), stylistic lenses (Cinematic, Editorial, Hyper-Realistic, Bauhaus, Dark Fantasy), and camera lighting.
- Switching to **Product Design Mode** seamlessly transforms the secondary controls into Material Selectors (Anodized Metal, Matte Ceramic, Smoked Glass, Bio-Composite), Surface Finishes, Lighting Rigs (Rim Noir, Studio Softbox, Cyber Neon), and Perspective Angles.

### Principle 4: Graceful Multi-Device Performance
- Visual depth is achieved via performant layered CSS, subtle backdrop blurs, and an optional, non-blocking WebGL canvas backdrop (gyro/mouse responsive particle constellation and light caustics).
- When WebGL is unavailable or when `prefers-reduced-motion` is active, the experience falls back seamlessly to an ultra-crisp CSS radial luminance gradient without losing aesthetic gravitas.

---

## 4. Typography Hierarchy

| Role | Font Family | Fallback | Characteristics | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Editorial Hero** | `Instrument Serif` / `Cinzel` | `Georgia, serif` | Italicized elegance, tight tracking, literary gravitas | Main titles, hero quotes, mode identifiers |
| **Interface & Body** | `Plus Jakarta Sans` | `system-ui, sans-serif` | Clean geometric grotesque, high legibility at micro sizes | Navigation, labels, prompts, tooltips, buttons |
| **Technical & Specs** | `JetBrains Mono` | `ui-monospace, monospace` | Tabular figures, distinct glyphs | Aspect ratios, model tags, dimensions, seeds, timestamps |

---

## 5. Master Color & Surface Token System

```css
:root {
  /* Surface Layers */
  --surface-void: #08090C;        /* Deepest obsidian foundation */
  --surface-base: #0E1015;        /* Studio workspace base */
  --surface-elevated: #16181F;    /* Cards, modal drawers, input containers */
  --surface-overlay: #1F222B;     /* Dropdowns, hovering tooltips, active states */

  /* Borders & Dividers */
  --border-subtle: rgba(255, 255, 255, 0.07);
  --border-medium: rgba(255, 255, 255, 0.14);
  --border-highlight: rgba(255, 255, 255, 0.28);

  /* Typography Colors */
  --text-primary: #F3F4F6;        /* High-contrast off-white (15.8:1 ratio) */
  --text-secondary: #9FA4B2;      /* Informative labels, descriptive subtext */
  --text-tertiary: #5E6373;       /* Disabled, placeholders, minor metadata */

  /* Accents & Modes */
  --accent-cyan: #00F0FF;         /* Electric Cyan — Primary AI Image Action */
  --accent-amber: #FF6622;        /* Industrial Tangerine — Product Design Mode */
  --accent-violet: #A855F7;       /* Creative Catalyst / Prompt Enhancement */

  /* Status Semantics */
  --status-success: #10B981;      /* Generation Complete */
  --status-warning: #F59E0B;      /* Queue Wait / Reconnect */
  --status-error: #EF4444;        /* Provider Error / Validation Error */
  --status-demo: #6366F1;         /* Curated Showcase / Demo Mode Badge */
}
```

---

## 6. Phase 1 Gate Validation

- [x] Researched 3 original creative directions against 5 rigorous design criteria.
- [x] Defined core metaphor: **"The Obsidian Atelier & The Creative Crucible"**.
- [x] Established non-negotiable interaction principles (zero fake progress, content is hero, fluid dual-mode metamorphosis).
- [x] Formalized typographic hierarchy (Editorial Serif + Clean Modern Sans + Tech Monospace).
- [x] Mapped color tokens, surface elevations, and semantic accents.

**Status:** Phase 1 complete and fully documented. Ready to proceed to **Phase 2: UX and Design System Specifications**.
