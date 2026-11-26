# Component Implementation Report: PixelCanvas & ScrollBasedVelocity

**Project:** Gopal Krishna — Personal Developer Portfolio  
**Date:** 2026-11-20  
**Engineer:** Senior Next.js, React 19, TypeScript & Framer Motion Integration Engineer  
**Framework:** Next.js 15.5.27 (App Router), React 19.0.0, TypeScript 5.7.2, Tailwind CSS 3.4.17  
**Design Direction:** Apple Minimalist Dark Canvas (`#000000`, `#1D1D1F`, `#2997FF`, `#0066CC`)

---

## 1. Executive Summary & Verdict

### Final Verdict: **IMPLEMENTATION COMPLETE**

All three required tasks have been successfully engineered, verified, and integrated into the live application without duplicating existing components, modifying design tokens, or replacing any working 3D or section components.

| Component / Task | Source File | Status | Verification Result |
|---|---|---|---|
| **PixelCanvas Hydration Fix** | `src/components/hero/HeroSection.tsx` | **RESOLVED** | Server and client render identical trees; reduced-motion applies safely on client mount with 0 hydration errors |
| **ScrollBasedVelocity Implementation** | `src/components/ui/scroll-based-velocity.tsx` | **IMPLEMENTED** | Type-safe Framer Motion velocity component with smooth scroll physics and wrap looping |
| **Editorial Ticker Integration** | `src/components/ticker/EditorialTicker.tsx` & `src/app/page.tsx` | **INTEGRATED** | Rendered in Contact/Footer transition area with verified GitHub and LinkedIn destinations |

---

## 2. Files Created & Modified

### Created Files
1. **`src/components/ui/scroll-based-velocity.tsx`** (154 lines)
   - Official Componentry / shadcn-compatible implementation of `ScrollBasedVelocity`.
   - Uses `framer-motion` hooks: `useScroll`, `useVelocity`, `useSpring`, `useTransform`, `useAnimationFrame`, `useMotionValue`, and `useReducedMotion`.
   - Supports expected API: `<ScrollBasedVelocity text="..." default_velocity={5} />`, as well as custom children arrays for multi-row staggered velocity tickers.
2. **`src/components/ticker/EditorialTicker.tsx`** (127 lines)
   - Apple-minimalist editorial marquee bridging Contact and Footer.
   - Dual-row velocity ticker featuring verified identities and live clickable links:
     - GitHub: `https://github.com/Gopalkrishna10845445`
     - LinkedIn: `https://linkedin.com/in/gopal-krishna`
   - Styled with subtle white/gray typography (`text-white/25` / `text-white/50`), Sky-Blue (`#2997FF`) accent nodes, and linear edge vignette masks.

### Modified Files
1. **`src/components/hero/HeroSection.tsx`**
   - Introduced a hydration-safe client-mounted guard for `useReducedMotion()`.
   - Prevented SSR vs client markup divergence while keeping PixelCanvas animations active for users with standard motion preferences.
2. **`src/app/page.tsx`**
   - Imported and integrated `<EditorialTicker />` between `<ContactSection />` and `<Footer />` in the main experience stream.

---

## 3. Hydration Bug Analysis & Resolution

### The Issue
In `src/components/hero/HeroSection.tsx`, the component previously branched directly on `useReducedMotion()` during render:
```tsx
const reduceMotion = useReducedMotion();
return (
  <section id="home" ...>
    {reduceMotion ? (
      <div className="... bg-[radial-gradient...] ..." />
    ) : (
      <div ...><PixelCanvas ... /></div>
    )}
  </section>
);
```
During Next.js Server-Side Rendering (SSR), `window.matchMedia` is absent on Node.js, so `useReducedMotion()` returned `null`/`false`, outputting the `<PixelCanvas>` markup. However, when a user with OS-level `prefers-reduced-motion: reduce` visited the application, the client immediately evaluated `useReducedMotion()` as `true` on its initial render pass. React detected mismatched DOM attributes and child nodes, triggering `Error: Hydration failed because the server rendered HTML didn't match the client.`

### The Resolution
A client-mounted guard was introduced in `src/components/hero/HeroSection.tsx`:
```tsx
const [mounted, setMounted] = React.useState(false);
const reduceMotion = useReducedMotion();

React.useEffect(() => {
  setMounted(true);
}, []);

// Hydration-safe guard: defer reduced-motion branch until client mounts
const showReducedMotion = mounted && Boolean(reduceMotion);
```
1. **SSR & Initial Client Render:** `mounted` is `false`, so `showReducedMotion` is `false`. Both server and client render identical `<PixelCanvas>` markup with zero mismatch.
2. **Client Post-Mount:** `useEffect` executes after initial hydration. If the user has reduced motion enabled, `showReducedMotion` becomes `true`, gracefully rendering the static CSS gradient fallback.
3. **Standard Users:** `reduceMotion` is `false`, so `PixelCanvas` remains mounted and animated continuously with full interactive tracking.

---

## 4. ScrollBasedVelocity Component Architecture

The component in `src/components/ui/scroll-based-velocity.tsx` satisfies the expected API:

```tsx
<ScrollBasedVelocity text="Velocity Scroll" default_velocity={5} />
```

### Technical Features
- **Scroll Velocity Tracking:** Uses `useScroll().scrollY` and `useVelocity(scrollY)` to track real-time scroll speed.
- **Physics Damping:** Uses `useSpring(scrollVelocity, { damping: 50, stiffness: 400 })` to ensure natural acceleration and deceleration without abrupt jerky motion.
- **Seamless Wrap Logic:** Uses mathematical modulo wrapping (`wrap(-25, 0, v)`) over 4 clone sets so the marquee loops infinitely without stutter or visible seams.
- **Dynamic Direction Detection:** Evaluates velocity sign (`velocityFactor.get() < 0 ? -1 : 1`) to flip marquee travel direction when scrolling upwards vs downwards.
- **Reduced Motion Support:** When `prefers-reduced-motion: reduce` is detected, rapid velocity spikes are suppressed, and the ticker drifts at a slow, constant linear speed (`baseVelocity * 0.15`).
- **Hydration Safe:** All browser measurements and animation frames initialize inside client hooks.

---

## 5. Contact & Footer Integration Details

The ticker was placed in `src/components/ticker/EditorialTicker.tsx` and mounted in `src/app/page.tsx` directly between `<ContactSection />` and `<Footer />`.

### Design Implementation
- **Obsidian Background:** Matches Apple void canvas (`bg-apple-black`).
- **Edge Vignette Masks:** Uses CSS `linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)` for smooth entry and exit at viewport edges.
- **Typography:** Responsive `text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight uppercase` in muted Apple gray (`text-white/25` / `text-white/30`).
- **Verified Link Integrations:**
  - GitHub: `<a href="https://github.com/Gopalkrishna10845445" target="_blank" rel="noopener noreferrer">`
  - LinkedIn: `<a href="https://linkedin.com/in/gopal-krishna" target="_blank" rel="noopener noreferrer">`
  - Clickable links highlight on hover with sky-blue accents (`hover:text-apple-blue-dark`) and upward-right navigation arrows.
- **Section Spacing:** Dedicated `py-10 sm:py-16` padding prevents visual overlap with the Contact form above and leads naturally into the Delta Cafés glassmorphism footer below.

---

## 6. Technical Validation & QA Results

### 1. TypeScript Validation
- **Command:** `npx tsc --noEmit`
- **Result:** **PASSED (Exit code 0)** — Clean compilation across all modules.

### 2. Next.js Production Build
- **Command:** `npm run build` (`next build`)
- **Result:** **PASSED (Exit code 0)**
- **Build Output:**
  ```
     ▲ Next.js 15.5.27
     Creating an optimized production build ...
   ✓ Compiled successfully in 4.1s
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
  ```

### 3. Browser Runtime & Viewport Testing (Playwright)
Tested live at `http://localhost:3000`:

| Viewport Width | Screen Category | `scrollWidth == clientWidth`? | Ticker Height | Console Errors |
|---|---|---|---|---|
| **390px** | Mobile (iPhone 14) | **Yes** (382px == 382px) | 201px | 0 |
| **768px** | Tablet (iPad Mini) | **Yes** (760px == 760px) | 281px | 0 |
| **1024px** | Small Desktop / iPad Pro | **Yes** (1016px == 1016px) | 297px | 0 |
| **1440px** | Large Desktop Display | **Yes** (1432px == 1432px) | 297px | 0 |

### 4. Scroll Velocity Verification
- **Idle Velocity:** Measured continuous baseline drift.
- **Scroll Surge:** Simulated window scroll to `scrollY = 1500px`.
- **Result:** Matrix translation delta increased from `-465.88px` to `-1704.22px` (`delta: 1238.34px`), confirming real-time scroll velocity acceleration.

### 5. Reduced-Motion & Hydration Verification
- Tested with `page.emulateMedia({ reducedMotion: 'reduce' })`.
- **Result:** HeroSection hydrated with **0 errors**. PixelCanvas safely transitioned to its reduced-motion radial gradient after mount without DOM divergence warnings.

---

## 7. Remaining Items (Outside Current Scope)

For future roadmap considerations:
- In `src/components/originkit/ui/swipe-stack.tsx`, separate the `onCardChange` callback from the `setCards` pure state updater to resolve the known React 19 warning during About card cycling.
- In `src/components/projects/ProjectsSection.tsx`, optionally expand the EnterpriseFlow preview card with the explicit `Client → FastAPI → PostgreSQL` node flow visual diagram.
