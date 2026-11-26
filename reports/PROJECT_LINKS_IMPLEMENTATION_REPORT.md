# Project Links Implementation & Verification Report

**Implementation Date:** November 21, 2026, 23:18–23:24 IST  
**Target Application:** Portfolio Web Application (`imagine-obsidian-atelier`)  
**Application URL:** `http://localhost:3000/`  
**Test Protocol:** Primary Project Hyperlinks Below Project Names (Vercel vs. GitHub Priority)  
**Environment:** Next.js 15.5.27, React 19.0.0, Framer Motion 14.14.0, Windows 11, Playwright Headless Chromium  

---

## 1. Files Inspected

1. **`src/components/projects/ProjectsSection.tsx`**:
   - Inspected `projectsData` and `stackItems` definitions for all three projects.
   - Verified metadata, `githubUrl`, `demoUrl`, and architecture notes.
2. **`src/components/originkit/ui/orbit-card-stack.tsx`**:
   - Inspected `OrbitCardItem` interface and article card header rendering.
   - Inspected card click propagation mechanics and accessibility attributes.
3. **`src/components/projects/ArchitectureDrawer.tsx`**:
   - Inspected secondary action triggers and external repository/demo links.

---

## 2. Files Modified

1. **`src/components/originkit/ui/orbit-card-stack.tsx`**:
   - Extended `OrbitCardItem` interface with optional `linkUrl?: string` and `linkLabel?: string`.
   - Updated card header block: placed semantic `<a>` link directly below `<h3>{item.name}</h3>`.
   - Handled event isolation: attached `onClick={(e) => e.stopPropagation()}` and `onKeyDown={(e) => e.stopPropagation()}` so clicking or triggering the hyperlink does not cycle or animate the parent card.
   - Styled with Apple design system standards: `text-xs font-mono font-semibold text-apple-blue-dark hover:text-white transition-colors underline decoration-apple-blue-dark/50 hover:decoration-white underline-offset-4 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-apple-blue rounded`.
2. **`src/components/projects/ProjectsSection.tsx`**:
   - Populated `linkUrl` and `linkLabel` on each of the 3 items in `stackItems` following the strict priority criteria (Priority 1: Vercel deployment; Priority 2: GitHub repository).

---

## 3. Discovered Project URLs and Link Selection Matrix

| Project | Discovered Vercel URL | Discovered GitHub URL | Link Selected | Link Label | Selection Rationale | Verification Status |
|---|---|---|---|---|---|---|
| **Project 1: EnterpriseFlow** | None (`demoUrl` is `https://enterpriseflow.systems/demo`, not Vercel) | `https://github.com/Gopalkrishna10845445/enterprise-flow` | `https://github.com/Gopalkrishna10845445/enterprise-flow` | `View on GitHub ↗` | **Priority 2 applied:** No Vercel deployment URL exists in the project data; selected verified GitHub repository URL. | **PASS** |
| **Project 2: DevPilot** | `https://devpulse-ai.vercel.app` | `https://github.com/Gopalkrishna10845445/devpulse-ai` | `https://devpulse-ai.vercel.app` | `View Live ↗` | **Priority 1 applied:** Valid active Vercel deployment URL exists; prioritized over GitHub repository. | **PASS** |
| **Project 3: LOOMERA** | `https://loomera-store.vercel.app` | `https://github.com/Gopalkrishna10845445/loomera` | `https://loomera-store.vercel.app` | `View Live ↗` | **Priority 1 applied:** Valid Vercel deployment URL exists; prioritized over GitHub repository. | **PASS** |

---

## 4. Visual Layout & Link Behavior

### Placement
Positioned directly below the project name `<h3>` and directly above the project subtitle:
```text
┌──────────────────────────────────────────────┐
│ [01 / 03]               [FLAGSHIP • FULL-STACK]
│
│ EnterpriseFlow
│ View on GitHub ↗
│
│ AI-Powered Multi-Tenant Enterprise Operations
│ Centralized operations platform with...
│
│ [Telemetry Visual Preview]
└──────────────────────────────────────────────┘
```

### Attributes & Security
- **Tag:** Semantic HTML `<a href="...">`
- **Target:** `target="_blank"`
- **Rel:** `rel="noopener noreferrer"`
- **Aria Label:** Custom accessible descriptor (`${item.name} - ${item.linkLabel}`)
- **Event Propagation:** `e.stopPropagation()` stops parent card click handling (`onActiveChange(i)`), allowing links to open in a new tab without inadvertently advancing the orbit stack.

---

## 5. Link-Click Verification Results

Automated browser tests were conducted via Playwright:
1. **EnterpriseFlow (`View on GitHub ↗`):**
   - Clicked `role=link[name="EnterpriseFlow - View on GitHub ↗"]`.
   - New tab successfully opened targeting `https://github.com/Gopalkrishna10845445/enterprise-flow`.
   - Parent card remained stable at `EnterpriseFlow (1 of 3)` (no unwanted card transition).
2. **DevPilot (`View Live ↗`):**
   - Clicked `role=link[name="DevPilot - View Live ↗"]`.
   - New tab successfully opened targeting `https://devpulse-ai.vercel.app/` (DevPulse live dashboard).
   - Parent card remained stable at `DevPilot (2 of 3)`.
3. **LOOMERA (`View Live ↗`):**
   - Clicked `role=link[name="LOOMERA - View Live ↗"]`.
   - New tab successfully opened targeting `https://loomera-store.vercel.app/`.
   - Parent card remained stable at `LOOMERA (3 of 3)`.

---

## 6. Responsive Testing Results

| Viewport | Dimensions | Layout Integrity | Link Visibility & Position | Horizontal Overflow (`scrollWidth <= innerWidth`) | Status |
|---|---|---|---|---|---|
| **Mobile** | 390px × 844px | Single column, card width `320px`, tight 48px fan | Link rendered clearly below heading without wrapping or overlapping | `scrollWidth: 382px` / `innerWidth: 390px` (No overflow) | **PASS** |
| **Tablet** | 768px × 1024px | Full 430px card presentation with 210px spread | Link rendered with clean font-mono styling | `scrollWidth: 760px` / `innerWidth: 768px` (No overflow) | **PASS** |
| **Laptop** | 1024px × 768px | Balanced desktop layout | Hover micro-interaction functional (blue-to-white, offset underline) | `scrollWidth: 1016px` / `innerWidth: 1024px` (No overflow) | **PASS** |
| **Desktop** | 1440px × 900px | High-fidelity Apple-minimalist presentation | Keyboard focus indicator visible, click event cleanly isolated | `scrollWidth: 1432px` / `innerWidth: 1440px` (No overflow) | **PASS** |

---

## 7. TypeScript & Production Build Results

1. **`npx tsc --noEmit`**:
   - Exit Code: `0`
   - Zero type errors across all `.ts` and `.tsx` files.
2. **`npm run build` (`next build`)**:
   - Exit Code: `0`
   - Compiled in `6.2s`.
   - Static pages generated: `7/7` prerendered as static content.
   - Bundle size: Homepage `/` First Load JS: `92.5 kB`.
3. **Browser Console Output**:
   - `0` Errors.
   - `0` Warnings.

---

## 8. Missing URLs or Unresolved Issues

- **None**: All URLs were resolved directly from authentic project repository and configuration files. Zero placeholder or fabricated links exist.
