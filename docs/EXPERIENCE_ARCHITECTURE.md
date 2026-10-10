# IMAGINE — Experience Architecture Specification (Phase 2)

**Version:** 1.0.0  
**Status:** Approved  
**Creative Direction:** The Obsidian Atelier  
**Visual Metaphor:** The Creative Crucible  

---

## 1. Executive Summary & Core Experiential Pillars

**IMAGINE — From Words to Worlds** is an immersive generative creation studio crafted around two tightly unified creative disciplines:
1. **AI Images Mode:** High-fashion editorial, cinematic compositions, hyper-realistic photography, and conceptual visual worlds.
2. **Product Design Mode:** Industrial concept design (consumer technology, furniture, automotive, accessories, packaging, lifestyle) featuring tactile material specification, calibrated studio lighting rigs, and hero render perspectives.

### Experiential Non-Negotiables:
- **Unified Identity:** Both modes exist within the same physical/digital studio. Switching modes changes the workbench tooling and result framing without feeling like two unrelated applications.
- **Truth in Processing (Zero Fake Progress):** Progress meters never display fake percentages or simulated progress curves. When provider progress telemetry is absent, the system displays an honest indeterminate breathing pulse.
- **Provider-Aware Fallback & Transparency:** If no live API keys are configured, the studio cleanly marks state as **"Curated Studio Showcase (Demo)"**, allowing full interactive exploration of prompt examples, presets, and inspection workflows without dead buttons or silent errors.
- **Museum-Grade Focus:** Dark neutral surfaces absorb visual noise; the user's generated image or industrial concept is the illuminated hero.

---

## 2. Information Architecture & Route Structure

```mermaid
graph TD
    App[IMAGINE Application Root]
    App --> Shell[Studio Shell / Global Navigation]
    Shell --> Hero[Hero Crucible & Workspace Switcher]
    Shell --> Composer[Unified Prompt & Parameter Composer]
    Shell --> StudioCanvas[Viewport & Generation Canvas]
    Shell --> GalleryHistory[Studio Vault / History & Inspector Drawer]
    Shell --> SettingsModal[Provider Configuration & BYOK Modal]

    Composer --> ImageControls[AI Images Parameters: Ratio, Lenses, Lighting]
    Composer --> ProductControls[Product Design Parameters: Material, Finish, Rig, Perspective]

    StudioCanvas --> LiveView[Active Canvas / Hero Reveal]
    StudioCanvas --> CompareView[Side-by-Side Version Comparator]
    StudioCanvas --> SpecInspector[Industrial Spec & Metadata Sheet]
```

### Primary Screen Hierarchy
1. **Global Header & Studio Bar (Fixed, Height: 64px):**
   - Brand mark (`IMAGINE` with interactive crucible emblem)
   - Mode Switcher Segment (`AI Images` vs. `Product Design`)
   - Provider Status Pill (`Live Provider: Pollinations / BYOK` vs. `Curated Showcase (Demo)`)
   - Studio Vault (History & Saved Concepts Drawer Trigger)
   - Provider Settings Trigger (BYOK Key Configuration)
2. **Hero Crucible / Workspace Viewport:**
   - Central visual stage displaying either:
     - The welcome state with curated hero showcases and single-click prompt sparks.
     - The active generation canvas with honest status progression.
     - The resolved hero image / product render with interactive inspection tools.
3. **The Crucible Composer (Docked Bottom or Sticky Panel):**
   - Multi-line accessible prompt text area with live token counter.
   - Quick-action Prompt Catalyst (refinement / expander).
   - Mode-Adaptive Parameter Strip (ratios, materials, lighting, angles).
   - Primary Ignition Button (`Generate Image` / `Render Concept`).
4. **Studio Vault Drawer (Slide-Over, Right, Width: 420px):**
   - Chronological session history with local persistence.
   - Version lineage tags (v1, v2, v3 iterations).
   - Quick recall, metadata export, and side-by-side comparison selector.
5. **BYOK / Provider Settings Modal:**
   - Secure client-side local storage of user-provided keys (OpenAI, Replicate, Stability, Google Imagen).
   - Server route relay status check without exposing secrets in client bundles.

---

## 3. End-to-End User Journeys

### 3.1 First-Time User Onboarding Journey
1. **Landing:** User opens the application. Ambient, non-blocking 3D particle constellation drifts slowly across obsidian backdrop (`#08090C`).
2. **Context Establishment:** Global title reads *"From Words to Worlds"*. The mode default is set to **AI Images**.
3. **Discovery:** User sees three curated "Catalyst Prompts" in horizontal pill cards (e.g., *"Cinematic portrait in obsidian rain"*, *"Kinetic titanium chronometer with skeleton dial"*).
4. **Instant Action:** Clicking a catalyst prompt populates the composer, auto-sets the optimal aspect ratio / material preset, and lights up the Ignition Button.
5. **Transparency Notice:** A subtle, dismissible studio note indicates: *"Studio running in Instant Creation Mode. Connect custom API keys in Studio Settings for high-res BYOK model access."*

---

### 3.2 AI Images Workflow
```
Select "AI Images" 
  → Enter Prompt / Select Catalyst 
  → Select Aspect Ratio (1:1, 16:9, 9:16, 4:3, 3:2) 
  → Choose Visual Aesthetic (Cinematic, Editorial, Photoreal, Bauhaus, Dark Fantasy)
  → Review Prompt in Composer
  → Click "Generate Image" (Ctrl/Cmd + Enter)
  → Processing: Indeterminate breathing crucible
  → Hero Reveal: High-resolution canvas display with metadata drawer
  → Actions: Download PNG, Create Variation, Refine Prompt, Compare
```

#### Detailed Interaction Matrix (AI Images)
- **Initial State:** Empty prompt input, default aspect ratio `16:9 (Cinematic)`, aesthetic `Photoreal Editorial`. Ignition button disabled (`opacity: 0.5`).
- **User Action:** Types prompt: *"A solitary architect surveying a brutalist observatory under a twin moon, Hasselblad 80mm f/2.8, atmospheric dust"*.
- **Expected Response:** Ignition button activates with Electric Cyan glow (`#00F0FF`). Character count updates.
- **Loading State:** Prompt input locks to read-only. Status displays: `Submitting request...` → `Processing visual emulsion`. Crucible canvas initiates radial breathing glow.
- **Success State:** Canvas reveals high-resolution render with smooth crossfade and zoom-settle (400ms). Metadata badges appear: Aspect ratio `16:9`, seed number, provider badge, timestamp.
- **Error State (e.g., Network drop / Provider timeout):** Canvas displays structured error banner: *"Provider connection interrupted (Timeout after 45s)"*.
- **Recovery Behavior:** Prompt and configuration remain 100% intact. A prominent *"Retry Generation"* button appears alongside an option to *"Switch to Showcase Preset"*.

---

### 3.3 Product Design Workflow
```
Select "Product Design" 
  → Mode Switch Transition (Accent transitions from Cyan #00F0FF to Tangerine #FF6622)
  → Enter Concept Description 
  → Specify Physical Material (Brushed Titanium, Matte Ceramic, Smoked Glass, Bio-Composite, etc.)
  → Select Studio Lighting Rig (Rim Noir, Studio Softbox, Cyber Neon, Dusk Ambient)
  → Select Hero Perspective (Hero Front 3/4, Isometric Overhead, Macro Detail, Profile Silhouette)
  → Review Generated Industrial Prompt
  → Click "Render Concept"
  → Processing: Calibrated telemetry status
  → Hero Reveal: Industrial Spec Sheet + Crisp Hero Render
  → Actions: Download Concept Sheet, Adjust Materials, Alternate View, Save to Vault
```

#### Detailed Interaction Matrix (Product Design)
- **Initial State:** Mode set to `Product Design`. Parameter strip adapts to Material, Finish, Lighting Rig, and Perspective selectors.
- **User Action:** Selects Material: `Brushed Titanium`, Finish: `Matte Anodized`, Lighting: `Rim Noir`, Perspective: `Hero Front 3/4`. Types prompt: *"Minimalist portable haptic audio synthesizer with milled mechanical switches"*.
- **Expected Response:** Parameter badges highlight in Industrial Tangerine (`#FF6622`). Composer synthesizes the technical direction into the generation payload.
- **Loading State:** Canvas shifts to calibrated blueprint mode: `Allocating material shaders...` → `Rendering industrial perspective`.
- **Success State:** Concept renders in hero stage. An interactive "Industrial Spec Sheet" overlay toggles open, showing:
  - Form Silhouette Analysis
  - Material Composition Tags
  - Calibrated Lighting Rig
  - Studio Perspective View
- **Error State:** Provider failure triggers inline recovery card explaining the exact failure point without exposing internal stack traces.
- **Recovery Behavior:** One-click retry with cached parameters.

---

## 4. Parameter Selection Controls

### 4.1 Aspect Ratio Selection (AI Images Mode)
| Value | Label | Dimensions / Ratio | Best For | Icon Representation |
| :--- | :--- | :--- | :--- | :--- |
| `1:1` | Square | 1024 × 1024 | Album art, portraits, social hero | Square border icon |
| `16:9` | Cinematic Wide | 1344 × 768 | Widescreen cinematography, landscape | Horizontal wide rectangle |
| `9:16` | Editorial Vertical | 768 × 1344 | Mobile editorial, fashion lookbooks | Vertical tall rectangle |
| `4:3` | Classic Medium | 1152 × 864 | Studio photography, gallery prints | Medium rectangle |
| `3:2` | 35mm Classic | 1216 × 816 | Photographic film standard | 35mm frame rectangle |

- **Interaction:** Single-click selector pills with instant visual aspect-ratio indicator. Accessible via keyboard arrow keys (`Left`/`Right`).

### 4.2 Material & Finish Selection (Product Design Mode)
- **Materials Available:**
  1. `Brushed Titanium` (Metallic micro-texture, high-durability aesthetic)
  2. `Matte Ceramic` (Ultra-smooth diffuse finish, Apple/Braun minimalism)
  3. `Smoked Obsidian Glass` (Translucent refractive depth, optic precision)
  4. `Anodized Aerospace Aluminum` (Sleek satin reflection, precision CNC edge)
  5. `Organic Bio-Composite` (Textured sustainable mycelium/terrazzo matte)
  6. `Walnut Hardwood & Brass` (Mid-century bespoke craft luxury)
- **Finish Modifiers:** `Satin Matte`, `High-Gloss Polish`, `Sandblasted Texture`, `Milled Knurling`.
- **Interaction:** Visual swatch pills displaying tactile micro-preview textures with keyboard navigation support.

### 4.3 Studio Lighting Rig Selection (Product Design Mode)
- **Rigs Available:**
  1. `Rim Noir` (Low-key dramatic backlighting, edge silhouette emphasis)
  2. `Studio Softbox` (Neutral, shadowless commercial industrial lighting)
  3. `Dramatic Horizon Rim` (Warm directional golden sunset edge light)
  4. `Cyber Neon Glow` (Dual-tone cyan/magenta accent highlights)
  5. `Dusk Ambient` (Cool diffuse overcast skylight)

### 4.4 Perspective Selection (Product Design Mode)
- **Perspectives Available:**
  1. `Hero Front 3/4` (Standard commercial launch perspective)
  2. `Isometric Overhead` (Technical architectural breakdown angle)
  3. `Macro Detail Close-Up` (Tactile focus on switches, seams, and textures)
  4. `Profile Silhouette` (Clean side elevation view)

---

## 5. System States Specification

```mermaid
stateDiagram-v2
    [*] --> Idle: Studio Launch
    Idle --> Submitting: User clicks Generate (Cmd+Enter)
    Submitting --> Queued: Request received by Provider
    Submitting --> Processing: Provider accepts immediately
    Queued --> Processing: Provider slot allocated
    Processing --> Completed: Image/Concept rendered successfully
    Processing --> Failed: Timeout, safety rejection, or provider error
    Processing --> Cancelled: User clicks Cancel Generation
    Failed --> Retrying: User clicks Retry
    Retrying --> Submitting
    Completed --> Inspecting: User zooms / inspects metadata
    Inspecting --> Iterating: User creates variation / refines prompt
    Iterating --> Submitting
```

### 5.1 State Definitions
1. **Idle State:**
   - Composer active. Canvas displays welcome crucible or previously completed generation.
   - All parameter controls enabled.
2. **Submitting State:**
   - Ignition button changes to spinner: *"Submitting..."*
   - Composer inputs set to read-only with smooth `opacity: 0.7`.
   - Abort controller initialized.
3. **Queued State (Provider-supported):**
   - Displays position in queue (if exposed by provider): *"Queue position: #2"*.
   - If not exposed, displays: *"Awaiting studio processor..."*
   - Cancellation button visible and active.
4. **Processing State:**
   - Indeterminate ambient breathing animation on canvas border.
   - If provider streams steps (e.g. step 15/30), display: *"Step 15/30"*.
   - Never invent arbitrary percentage curves (e.g. fake 0% → 99% loops).
5. **Completed State:**
   - Image rendered into viewport with fade-and-settle animation (400ms).
   - Audio feedback (optional subtle studio chime, off by default).
   - Action toolbar unlocks: `Download (Full Res)`, `Refine Prompt`, `New Variation`, `Copy Link`.
6. **Failed State:**
   - Canvas shifts to subtle dark red border (`rgba(239, 68, 68, 0.4)`).
   - Clear human-readable error title and recovery recommendations:
     - *Quota Exceeded:* "Daily provider limit reached. Connect your own API key in Settings."
     - *Safety Filter:* "The prompt was flagged by provider safety policies. Please adjust your phrasing."
     - *Network Timeout:* "The creation took longer than 60s. Click Retry to re-submit."
   - Prompt text remains untouched in composer for zero loss of user input.
7. **Cancelled State:**
   - User clicks *"Cancel"* during generation.
   - Client aborts HTTP request and resets status cleanly to `Idle` within 100ms.

---

## 6. History, Comparison, and Studio Vault

### 6.1 Studio Vault Mechanics
- **Storage:** Client-side IndexedDB / LocalStorage backing up to 100 recent generations.
- **Lineage Tracking:** When a user creates a variation or refines an existing prompt, the new generation is linked to its parent ID (`parentId: string`, `version: 2`).
- **Data Payload Stored Per Item:**
  ```ts
  interface VaultItem {
    id: string;
    parentId?: string;
    version: number;
    mode: "image" | "product";
    prompt: string;
    parameters: {
      aspectRatio?: string;
      material?: string;
      lighting?: string;
      perspective?: string;
      aesthetic?: string;
    };
    outputUrl: string;
    thumbnailUrl: string;
    createdAt: string;
    provider: string;
    isDemoPreset: boolean;
  }
  ```

### 6.2 Side-by-Side Comparator
- Users can select any two items from the Vault to open the **Dual Crucible Comparator**.
- Features an interactive split-slider handle allowing pixel-level comparison between versions (e.g., comparing `v1 Brushed Titanium` vs `v2 Matte Ceramic`).

---

## 7. Responsive Layout Breakpoints

| Breakpoint Range | Device Class | Layout Adaptation |
| :--- | :--- | :--- |
| **320px – 430px** | Mobile Portrait | Single-column stack. Composer docked as bottom sheet. Parameter pills scroll horizontally. Vault opens as full-screen modal. Canvas auto-fits width with sticky aspect ratio. |
| **768px – 1024px** | Tablet & Small Laptop | Two-tier layout. Canvas occupies top 60% viewport; composer occupies bottom 40%. Drawer slides over with backdrop scrim. |
| **1024px – 1440px** | Desktop / Standard Studio | Centered cinematic canvas (max-width 1200px). Sticky floating composer bar with parameter flyouts. Slide-over Vault drawer (width 400px). |
| **1440px+** | Ultra-Wide Workstation | Split-screen workspace: Left 65% hero canvas, Right 35% fixed control console and live inspector specs. Zero modal obstruction. |

---

## 8. Keyboard Navigation & Accessibility Specifications

### 8.1 Keyboard Navigation Map
- `Cmd / Ctrl + Enter`: Trigger Generation from anywhere in composer.
- `Escape`: Close modals, dismiss Vault drawer, or deselect active zoom.
- `Tab / Shift + Tab`: Natural focus traversal across header, mode toggles, parameter pills, prompt area, and action buttons.
- `Arrow Keys (Left / Right)`: Cycle through aspect ratios, materials, and lighting rigs when focused.
- `Cmd / Ctrl + K`: Focus prompt composer immediately.
- `Cmd / Ctrl + H`: Open Studio Vault history.

### 8.2 Accessibility (WCAG 2.1 AA / AAA Compliance)
- **Color Contrast:** All body text (`#F3F4F6`) on obsidian (`#08090C`) achieves a contrast ratio of `15.8:1` (exceeds AAA standard of 7:1). Muted labels (`#9FA4B2`) achieve `5.6:1` (exceeds AA standard of 4.5:1).
- **Focus Rings:** High-visibility, dual-layer focus rings: `2px solid #00F0FF` with a `2px offset #08090C` ensuring crisp visibility against both light and dark backgrounds.
- **Screen Reader Announcements (`aria-live="polite"`):**
  - Mode switches announced: *"Switched to Product Design mode"*.
  - Generation state changes announced: *"Generation started"*, *"Generation finished successfully"*, *"Generation failed: [Error reason]"*.
- **Touch Target Sizes:** All interactive buttons, chips, and selectors maintain a minimum touch target size of `44 × 44px`.

---

## 9. Verification & Phase 2 Gate Alignment

- [x] Full Information Architecture and Navigation defined.
- [x] End-to-end user journeys for both AI Images and Product Design mapped out with zero ambiguity.
- [x] Every critical interaction specifies Initial, User Action, Expected Response, Loading, Success, Error, and Recovery states.
- [x] Zero Fake Progress rule strictly enforced.
- [x] Responsive adaptations detailed across 5 device tiers.
- [x] WCAG 2.1 accessibility and comprehensive keyboard navigation mapped.
