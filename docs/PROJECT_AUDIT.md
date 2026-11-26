# Comprehensive Project Audit & Discovery Report

**Project:** Gopal Krishna — Personal Developer Portfolio  
**Audit Date:** 2026-11-19  
**Lead Engineer:** Senior Creative Developer & Principal Frontend Engineer  
**Live Deployed Reference:** https://cinematic-motion-portfilo.vercel.app/  
**Design Reference:** Apple Minimalist Design System (`apple.design.md`), Delta Cafés Footer Reference, and UI Mockups

---

## 1. Project Architecture & Framework State

- **Framework:** Next.js 15.1.0 (App Router), React 19.0.0, TypeScript 5.7.2.
- **Styling Pipeline:** Tailwind CSS 3.4.17 with PostCSS and custom CSS design tokens.
- **3D Graphics Engine:** Three.js (`three` 0.170+) installed and integrated with React Canvas lifecycle; WebGL 2.0 with graceful Canvas 2D / CSS fallbacks and `prefers-reduced-motion` compliance.
- **Assets:** Verified resume `Dasari_Gopal_Krishna_Resume_Revised.pdf` (55,485 bytes) verified and preserved in `/public/Dasari_Gopal_Krishna_Resume_Revised.pdf`.
- **Target Audience:** Technical recruiters, engineering managers, and senior developers looking for clean, authentic full-stack capabilities.

---

## 2. Inventory & Audit of Existing Codebase

| Area | Current State in Repository | Required Action & Strategy |
| :--- | :--- | :--- |
| **Routes** | Single App Router (`src/app/page.tsx`, `layout.tsx`) currently hosting template studio | Redesign root page into the complete Apple Minimalist + Cinematic 3D Portfolio containing Hero, About, Skills, Projects, Contact, and 4-Column Footer. |
| **3D & WebGL Graphics** | Deployed portfolio utilized a custom procedural deformed mesh with orbital rings, glass spheres, and star field; current repo had a 2D particle canvas and liquid-gl wrapper | Preserve, elevate, and integrate the full 3D `HeroScene` Three.js canvas on the right side of the Hero as requested in design mockups. Support mouse parallax, touch interaction, and reduced motion. |
| **Images & Assets** | Legacy SVG mockups in `public/showcase/` | Remove all AI-generated raster/mockup imagery. Retain procedural 3D geometries, authentic SVG tech icons, and typography/CSS-driven UI previews for projects. |
| **Typography & Fonts** | `Instrument_Serif` / `Plus_Jakarta_Sans` in layout | Update to Apple's typography system: `SF Pro Display` / `SF Pro Text` / `system-ui` / `-apple-system` with `Inter` fallback. Negative letter-spacing on headlines, 17px body copy. |
| **Color System** | Cyan/Tangerine studio variables | Align to Apple design tokens: `#000000` (void), `#1D1D1F` (dark surface 1), `#272729` (dark surface 2), Action Blue `#0066CC`, Sky Link Blue `#2997FF` on dark, `#FFFFFF` text. |
| **Personal Profile & Skills** | Previously contained ungrounded ML/DL claims | Correct profile strictly to Gopal Krishna's real skills: Python, Java, FastAPI, React, TypeScript, PostgreSQL, REST APIs, Git/GitHub, Docker fundamentals, AI API integration, RAG fundamentals. Remove ML/DL claims. |
| **Footer** | Generic or absent in current root | Re-engineer according to Delta Cafés 4-column layout + Apple typography and restraint. |

---

## 3. Preserved Assets & Functionalities

1. **Procedural 3D Objects:** Mathematical vertex deformation, orbital torus rings, satellite spheres, physical refractive materials, and mouse parallax.
2. **Resume Asset:** Verified PDF `Dasari_Gopal_Krishna_Resume_Revised.pdf` linked from navigation and hero.
3. **Verified Contact Details:**
   - Email: `gopal.krishna10845445@gmail.com`
   - GitHub: `https://github.com/Gopalkrishna10845445`
   - LinkedIn: `https://linkedin.com/in/gopal-krishna`
4. **Authentic Project Repositories:** EnterpriseFlow, DevPilot, and CodeSync.
