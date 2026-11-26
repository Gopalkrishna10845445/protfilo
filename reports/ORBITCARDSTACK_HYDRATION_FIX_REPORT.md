# OrbitCardStack React Hydration Fix Report

**Status:** Implementation Complete & Production Verified  
**Date:** November 20, 2026  
**Auditor / Engineer:** Senior Next.js App Router, React 19, & Framer Motion Integration Engineer  
**Component:** `OrbitCardStack` (`src/components/originkit/ui/orbit-card-stack.tsx`)  
**Parent Section:** `ProjectsSection` (`src/components/projects/ProjectsSection.tsx`)  

---

## 1. Executive Summary

A React hydration mismatch error (`"A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up."`) occurred on `<article>` elements within `OrbitCardStack`. 

The root cause was isolated to Framer Motion's `useReducedMotion()` hook evaluating synchronously during the initial client hydration pass. When the client environment had `prefers-reduced-motion: reduce` enabled (or emulated), `useReducedMotion()` returned `true` immediately on the client while having returned `false` during Node.js server-side rendering (SSR). This caused the `<article>` inline `style.transition` property to diverge between server and client.

In React 19, when any style attribute mismatches, React diffs the DOM-normalized properties of the server node (such as `max-width: calc(-40px + 100vw)`, `background-color: rgb(29, 29, 31)`, `opacity: "1"`) against the client JSX style object (`maxWidth: "calc(100vw - 40px)"`, `backgroundColor: "#1D1D1F"`, `opacity: 1`), creating the illusion of wide-ranging style discrepancies across `opacity`, `maxWidth`, `backgroundColor`, and `boxShadow`.

By introducing client mount gating (`isReducedMotion = mounted && Boolean(reduceMotion)`) and removing conflicting Tailwind `transition-all` classes, the server and client initial render trees are guaranteed to be 100% byte-for-byte identical. Post-hydration, reduced-motion preferences apply smoothly without triggering hydration mismatch warnings.

---

## 2. Root Cause Analysis

### 2.1 The Hydration Divergence
In `src/components/originkit/ui/orbit-card-stack.tsx`:
```tsx
// Before
const reduceMotion = useReducedMotion() ?? false;
```
Framer Motion's `useReducedMotion` initializes its state synchronously:
- **Server (Node.js SSR):** `typeof window === "undefined"`. Framer Motion initializes to `false`.
  - Generated `<article>` style:
    ```css
    transition: transform 420ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease, background-color 300ms ease, border-color 300ms ease, box-shadow 300ms ease
    ```
- **Client (Initial Render Pass):** If OS/browser settings or media emulation (`prefers-reduced-motion: reduce`) are active, Framer Motion reads `window.matchMedia` during lazy state initialization and returns `true` on the **first render pass before `useEffect` fires**.
  - Generated `<article>` style:
    ```css
    transition: opacity 200ms ease
    ```

### 2.2 Why React 19 Reported Multiple Property Differences
When React 19 detects a style mismatch on `transition`, it formats a full diff comparing the existing SSR DOM node's computed styles against the client JSX `style` object:
1. `opacity: "1"` (DOM computed string) vs `opacity: 1` (JSX number)
2. `max-width: calc(-40px + 100vw)` (Browser normalized CSS) vs `maxWidth: "calc(100vw - 40px)"` (JSX)
3. `background-color: rgb(29, 29, 31)` (Browser parsed RGB) vs `backgroundColor: "#1D1D1F"` (JSX Hex)
4. `box-shadow: rgba(0, 0, 0, 0.9) 0px 28px 60px -15px...` (Browser serialized) vs `boxShadow: "0 28px 60px..."`
5. `transition: opacity 200ms ease` vs SSR multi-property transition.

None of properties 1–4 actually had differing logic; they appeared in the error console solely because React 19 was diffing the DOM node against the client virtual DOM triggered by the `transition` mismatch.

### 2.3 Tailwind Class Conflict
`<article>` had `className="... transition-all ..."` while also defining an explicit inline `style.transition`. This created redundant CSS declarations and potential race conditions between Tailwind's 150ms transition and the card's 420ms cubic-bezier transition.

---

## 3. Implementation Details

### File Modified: `src/components/originkit/ui/orbit-card-stack.tsx`

#### Change 1: Hydration-Safe Mount Gating
```tsx
const [mounted, setMounted] = useState<boolean>(false);
const [isMobile, setIsMobile] = useState<boolean>(false);
const reduceMotion = useReducedMotion() ?? false;
const isReducedMotion = mounted && Boolean(reduceMotion);

useEffect(() => {
  setMounted(true);
  const checkMobile = () => {
    setIsMobile(window.innerWidth < 640);
  };
  checkMobile();
  window.addEventListener("resize", checkMobile);
  return () => window.removeEventListener("resize", checkMobile);
}, []);
```

#### Change 2: Removal of `transition-all` & Using `isReducedMotion`
```tsx
// Before
className="absolute rounded-2xl transition-all p-6 sm:p-7 flex flex-col justify-between overflow-hidden cursor-pointer"
style={{
  ...
  transition: reduceMotion
    ? "opacity 200ms ease"
    : "transform 420ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease, background-color 300ms ease, border-color 300ms ease, box-shadow 300ms ease",
}}

// After
className="absolute rounded-2xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden cursor-pointer"
style={{
  ...
  transition: isReducedMotion
    ? "opacity 200ms ease"
    : "transform 420ms cubic-bezier(0.16, 1, 0.3, 1), opacity 300ms ease, background-color 300ms ease, border-color 300ms ease, box-shadow 300ms ease",
}}
```

---

## 4. Verification and Quality Assurance

### 4.1 TypeScript Verification (`npx tsc --noEmit`)
```bash
npx tsc --noEmit
# Exit code: 0 (Zero errors)
```

### 4.2 Next.js Production Build (`npm run build`)
```bash
> next build
   ▲ Next.js 15.5.27
   Creating an optimized production build ...
 ✓ Compiled successfully in 3.5s
   Linting and checking validity of types ...
   Collecting page data ...
 ✓ Generating static pages (7/7)
   Finalizing page optimization ...
   Collecting build traces ...

Route (app)                                 Size  First Load JS
┌ ○ /                                    92.3 kB         195 kB
├ ○ /_not-found                            993 B         104 kB
├ ƒ /api/generate                          129 B         103 kB
├ ƒ /api/providers                         129 B         103 kB
└ ƒ /api/proxy-image                       129 B         103 kB
+ First Load JS shared by all             103 kB

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand
# Exit code: 0 (Zero errors)
```

### 4.3 Browser Hydration QA (Playwright Headless Execution)

| Test Condition | Media Feature | Result | Console Errors / Warnings |
|---|---|---|---|
| Initial Page Load | `reducedMotion: 'reduce'` | **PASS** | 0 Errors, 0 Hydration Mismatches |
| Standard Page Load | `reducedMotion: 'no-preference'` | **PASS** | 0 Errors, 0 Hydration Mismatches |
| Card Click Navigation | Active card switch to DevPilot | **PASS** | 0 Errors |
| Architecture Drawer | Click "Architecture Notes" CTA | **PASS** | Drawer opened with title "DevPilot", 0 Errors |
| Drawer Close | Click close button | **PASS** | Drawer closed, focus restored, 0 Errors |

### 4.4 Viewport & Responsive Layout Verification

| Viewport | Dimensions | `scrollWidth` vs `innerWidth` | Horizontal Overflow | Active Card Dimensions |
|---|---|---|---|---|
| **Mobile** | 390px × 844px | 382px / 390px | **No** (false) | 320px × 430px |
| **Tablet** | 768px × 1024px | 760px / 768px | **No** (false) | 430px × 440px |
| **Desktop** | 1024px × 768px | 1016px / 1024px | **No** (false) | 430px × 440px |
| **Wide Desktop**| 1440px × 900px | 1432px / 1440px | **No** (false) | 430px × 440px |

---

## 5. Architectural Invariants Maintained

1. **Zero `suppressHydrationWarning`:** No bypass attributes or hacks were used.
2. **Zero SSR Disabling:** The Projects section remains 100% server-side rendered for SEO and initial paint performance.
3. **Preserved Visual Hierarchy & Aesthetics:**
   - Active card surface: `#1D1D1F` with `rgba(255, 255, 255, 0.16)` border and deep shadow.
   - Flanking card surface: `#121214` with `0.65` opacity.
   - Rotations, transforms, spread, lift, telemetry previews, and typography remain completely intact.
4. **Accessible Keyboard & Drawer Navigation:** Arrow keys, click events, and the `ArchitectureDrawer` modal operate seamlessly.

---

## 6. Final Verdict

**IMPLEMENTATION COMPLETE** — The React 19 hydration mismatch has been completely resolved. The portfolio builds cleanly, hydrates with zero warnings across all motion settings, and delivers responsive, accessible project card orbiting.
