# IMAGINE — Motion & 3D Atmosphere System Specification (Phase 2)

**Version:** 1.0.0  
**Status:** Approved  
**Creative Direction:** The Obsidian Atelier  
**Visual Metaphor:** The Creative Crucible  

---

## 1. Core Motion Philosophy

Motion in **IMAGINE** is an instrument of clarity, tactile feedback, and emotional resonance—never ornamental distraction.
- **The Golden Rule:** *Animation must never obstruct or delay creation.* 
- Controls respond immediately to user input. Visual reveals celebrate the moment an idea takes form without forcing the user through unskippable theatrics.
- **Strict Anti-Deception Mandate:** Progress animations reflect actual state transitions. Never simulate artificial progression steps (e.g. 0% to 100% fake counters).

---

## 2. Motion Timing & Easing Curves

### 2.1 Duration Tokens
```css
:root {
  --motion-duration-instant: 100ms;     /* Micro-toggles, active state presses */
  --motion-duration-swift: 200ms;       /* Hover states, chip selection, focus rings */
  --motion-duration-deliberate: 350ms;  /* Mode switching, drawer slide-overs, modals */
  --motion-duration-cinematic: 600ms;   /* Hero image reveals, canvas zoom-settles */
  --motion-duration-ambient: 2400ms;    /* Indeterminate crucible breathing cycle */
}
```

### 2.2 Easing Curve Tokens
```css
:root {
  /* Sharp deceleration for entering elements (crisp & responsive) */
  --motion-ease-out-quint: cubic-bezier(0.22, 1, 0.36, 1);

  /* Symmetrical smooth transition for morphing states and mode switching */
  --motion-ease-in-out-cubic: cubic-bezier(0.65, 0, 0.35, 1);

  /* Tactile spring for chip selections and button bounce */
  --motion-ease-spring: cubic-bezier(0.34, 1.4, 0.64, 1);

  /* Ambient sinusoidal curve for indeterminate generation pulse */
  --motion-ease-sine-in-out: cubic-bezier(0.37, 0, 0.63, 1);
}
```

---

## 3. Transition Choreography Specifications

### 3.1 Mode-Switching Transition (Image Mode ↔ Product Mode)
Switching between **AI Images** and **Product Design** is a seamless mechanical metamorphosis, not a route reload.
- **Duration:** `300ms`
- **Choreography:**
  1. **Accent Shift:** Global accent transitions from Electric Cyan (`#00F0FF`) to Industrial Tangerine (`#FF6622`) using `--motion-ease-in-out-cubic`.
  2. **Parameter Strip Cross-Morph:**
     - Outgoing parameter strip (e.g., Aspect Ratio chips) fades out with `-8px` vertical translateY (`120ms`).
     - Incoming parameter strip (e.g., Material & Lighting chips) fades in with `+8px` vertical settle (`180ms`, staggered `20ms` per chip).
  3. **Crucible Stage Accent:** Canvas border halo shifts hue smoothly without flashing.

---

### 3.2 Crucible Generation Loading Animation (Honest Status)
- **Visual State:** Indeterminate concentric halo breathing around the generation canvas.
- **Keyframe Sequence:**
  ```css
  @keyframes crucible-breathe {
    0%, 100% {
      opacity: 0.15;
      transform: scale(0.995);
      filter: blur(8px);
    }
    50% {
      opacity: 0.45;
      transform: scale(1.005);
      filter: blur(14px);
    }
  }
  ```
- **Cycle Time:** `2400ms` infinite loop with `--motion-ease-sine-in-out`.
- **Telemetry Text:** Smooth cross-fade (`150ms`) whenever backend status shifts (e.g., `Submitting` → `Processing`).

---

### 3.3 The Hero Image & Product Reveal
When generation completes, the canvas reveals the resulting visual concept:
- **Duration:** `500ms`
- **Keyframe Behavior:**
  - Opacity: `0` to `1` via `--motion-ease-out-quint`.
  - Scale: `1.03` settling to `1.00` (creating a subtle camera focus settle effect).
  - Exposure / Brightness: Starts at `120%` exposure and settles to `100%` in the first `250ms`, mimicking photographic emulsion exposure.
- **Metadata Badges:** Slide in from bottom (`translateY(12px) → 0`) with a `150ms` delay.

---

### 3.4 Product Design Spec Sheet Drawer Transition
- **Trigger:** Toggling the "Spec Sheet" button on a rendered product concept.
- **Duration:** `350ms` using `--motion-ease-out-quint`.
- **Behavior:** Slides up from bottom of viewport (`translateY(100%) → translateY(0)`), revealing material parameters, lighting rig breakdown, and model telemetry.

---

### 3.5 Interactive Button & Chip Micro-Interactions
- **Hover Lift:** `transform: translateY(-1px)` over `180ms`.
- **Active Press:** `transform: scale(0.98)` over `80ms`.
- **Focus-Visible Ring:** Ring opacity animates `0` to `1` over `120ms` with zero layout shift.

---

## 4. 3D & WebGL Canvas Atmosphere (The Particle Constellation)

To provide atmospheric immersion without degrading performance, a lightweight background WebGL canvas runs behind the studio UI.

### 4.1 Visual Metaphor & Behavior
- A restrained constellation of delicate, drifting particulate nodes (`60–100` particles) suspended in deep obsidian space.
- Subtle mouse / cursor parallax: Particles drift gently away from mouse position (`damping: 0.05`).
- In **AI Images Mode:** Particulates emit subtle cyan luminance highlights (`#00F0FF`).
- In **Product Design Mode:** Particulates emit warm industrial amber highlights (`#FF6622`).

### 4.2 WebGL Performance Budget & Guardrails
- **Target Frame Rate:** Stable `60 FPS` on mid-range laptops and mobile devices.
- **Particle Count Ceiling:** Max `100` particles on desktop; reduced to `40` particles on mobile (`viewport < 768px`).
- **Draw Call Budget:** Strictly `≤ 2 draw calls per frame` (single batched BufferGeometry).
- **GPU Throttling & Lifecycle Management:**
  1. **Tab Inactivity Detection:** Pauses `requestAnimationFrame` loop immediately when `document.hidden === true`.
  2. **Scroll Viewport Culling:** Pauses animation when scrolled out of view.
  3. **Clean Teardown:** Explicitly calls `renderer.dispose()`, `geometry.dispose()`, and `material.dispose()` on component unmount to prevent GPU memory leaks.

---

## 5. WebGL Fallback & Non-Supported Environments

If the client browser does not support WebGL, or if hardware acceleration is disabled:
- **Detection:**
  ```ts
  function isWebGLAvailable(): boolean {
    try {
      const canvas = document.createElement("canvas");
      return !!(window.WebGLRenderingContext && 
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl")));
    } catch {
      return false;
    }
  }
  ```
- **Fallback Implementation:**
  - Canvas gracefully unmounts.
  - Background defaults to an optimized, pure CSS radial luminance gradient:
    ```css
    .studio-void-fallback {
      background: radial-gradient(
        circle at 50% 20%, 
        rgba(22, 24, 31, 0.8) 0%, 
        #08090C 75%
      );
    }
    ```
  - Zero loss of UI functionality, zero console errors, zero broken layouts.

---

## 6. Reduced-Motion Compliance (`prefers-reduced-motion`)

To ensure accessibility for users sensitive to vestibular motion:
```css
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }

  /* Completely disable WebGL particle rendering */
  .webgl-constellation-canvas {
    display: none !important;
  }

  /* Replace crucible breathing animation with a steady subtle border */
  .crucible-processing-halo {
    animation: none !important;
    opacity: 0.35 !important;
    transform: none !important;
  }
}
```

---

## 7. Motion System Verification Checklist

- [x] Clear animation philosophy prioritizing user creation speed and zero fake progress.
- [x] Duration tokens (`100ms` to `2400ms`) and mathematical easing curves defined.
- [x] Seamless dual-mode morphing transition specified without page reloads.
- [x] Hero image and product render reveal choreography mapped out.
- [x] Lightweight WebGL background guardrails (≤ 100 particles, ≤ 2 draw calls, tab visibility pause).
- [x] Automatic WebGL fallback to static CSS radial gradient.
- [x] Full `@media (prefers-reduced-motion: reduce)` compliance.
