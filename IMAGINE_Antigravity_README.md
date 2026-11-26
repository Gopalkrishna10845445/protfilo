# IMAGINE --- From Words to Worlds

> **An immersive AI creation experience where ideas transform into
> images, product concepts, and cinematic visual worlds.**

This README is the project brief and execution contract for
**Antigravity**. Treat it as the source of truth, inspect the existing
workspace first, and take the project from discovery through
implementation, verification, and production readiness.

## 1. Product Vision

**Core principle:** *An idea is invisible until the moment you give it
form.*

The user enters a natural-language prompt and chooses what to create.
The experience guides them through:

**Prompt → Interpretation → Direction → Generation → Reveal →
Refinement**

The application must make creation feel tangible without pretending that
simulated animations are real AI processing. When a generation API is
connected, progress and status must reflect the actual job state. If no
provider is configured, clearly label the experience as a demo or setup
state.

### Supported creation modes

**AI Images** - Editorial, cinematic, artistic, photographic,
illustrative, and conceptual images. - Aspect ratio and quality options
when supported by the selected provider. - Variations and prompt
refinement when supported.

**Product Design** - Industrial-design concepts such as electronics,
furniture, vehicles, accessories, packaging, and lifestyle products. -
Product mood, material, color, lighting, and environment direction. -
Hero renders and alternate views when supported by the provider. -
Outputs are visual concepts, not manufacturing-ready CAD or engineering
specifications.

Both modes belong to one coherent product. The selected mode should
adapt the controls and result presentation without making the
application feel like two unrelated websites.

## 2. Creative Direction

### Desired feeling

-   Cinematic, tactile, precise, intelligent, and editorial.
-   A high-end creative studio combined with an experimental design
    laboratory.
-   Strong hierarchy, deliberate negative space, sophisticated
    typography, and restrained motion.
-   The generated creation is the hero; the interface supports it rather
    than competing with it.

### Avoid

-   Generic AI dashboards and template-like SaaS layouts.
-   Default purple gradients, excessive glassmorphism, random particles,
    and glow everywhere.
-   Decorative animations that do not communicate state or respond
    meaningfully.
-   Fake AI progress, fake provider status, dead buttons, and
    placeholder links presented as real.
-   Using 3D merely because it is available.

### Initial visual system

Treat these as starting hypotheses to validate during discovery: -
**Base:** ink / charcoal, warm off-white, and subtle neutral surfaces. -
**Accent:** one restrained electric or mineral accent for active states
and key actions. - **Typography:** expressive editorial display type
paired with a legible modern sans-serif; monospace only for technical
metadata. - **Layout:** generous spacing, strong alignment, intentional
asymmetry, and a responsive grid. - **Motion:** controlled easing,
purposeful reveals, and optional cinematic transitions. -
**Components:** consistent tokens for color, type, spacing, radii,
borders, focus rings, and interaction states.

Document design tokens before building many screens.

## 3. Experience Architecture

### A. Welcome / Creative Studio

-   Clear product identity and a compelling first visual.
-   Primary prompt composer visible early.
-   Image and Product modes are immediately understandable.
-   Useful example prompts insert with one action.

### B. Prompt Composer

-   Accessible multi-line prompt input.
-   Mode selector: **Image** or **Product**.
-   Context-aware controls based on actual provider capabilities.
-   Optional guidance for subject, style, materials, environment,
    lighting, and aspect ratio.
-   Clear validation, loading, error, and disabled states.
-   Keyboard support; do not force users to fill every optional field.

### C. Creative Interpretation

-   Summarize or organize the user's direction into understandable
    attributes.
-   Let users review and edit the prompt before generating.
-   If an LLM improves prompts, show the transformation and preserve the
    original.
-   Never silently change the user's intent.

### D. Generation State

-   Show meaningful states such as queued, submitting, processing,
    completed, failed, or cancelled when supported.
-   Show numerical progress only if the provider exposes it; otherwise
    use an honest indeterminate state.
-   Allow cancellation only when actually supported.

### E. Result Reveal

-   Display the best practical available resolution.
-   Show the prompt and relevant metadata.
-   Offer supported actions such as download, regenerate, variation, or
    prompt refinement.
-   Product mode should emphasize silhouette, materials, details, and
    alternate views only when those assets exist.
-   Include empty, loading, success, and error states.

### F. Iteration and History

-   Let users refine prompts and create new versions.
-   Preserve the prompt associated with each result.
-   Distinguish versions and do not silently overwrite earlier work.
-   If history is persistent, explain how it is stored; never imply
    permanent saving if persistence is not configured.

### G. Provider Status

-   Explain available capabilities and missing configuration.
-   Keep API keys and secrets on the server; never expose them in
    browser code.

## 4. User Journey

1.  Open the experience.
2.  Select **Image** or **Product**.
3.  Enter a prompt or choose an example.
4.  Optionally refine the creative direction.
5.  Review the final prompt.
6.  Start generation.
7.  Submit a real request to the configured provider.
8.  Report the actual job status honestly.
9.  Inspect the result and metadata.
10. Download, create a variation, or refine the prompt.
11. Save to history if persistence is enabled.

Every stage needs a clear next action and a recoverable path when
something fails.

## 5. Technical Direction

First inspect the existing repository and preserve its working stack
where reasonable. Do not replace the framework merely to match this
recommendation.

Preferred starting point for a new application: - **Framework:**
Next.js, React, TypeScript. - **Styling:** CSS and/or Tailwind CSS with
shared design tokens. - **Motion:** GSAP for complex sequences; CSS
transitions for ordinary feedback. - **3D:** Three.js / React Three
Fiber only when it improves the experience. - **Generation:**
server-side provider adapter chosen based on credentials, capabilities,
cost, and licensing. - **Backend:** Next.js server routes for a
straightforward app, or FastAPI if a separate Python service is
justified. - **Persistence:** database and object storage only when
required for accounts, history, or saved outputs. - **Testing:**
unit/component tests, provider-adapter integration tests, and browser
smoke tests.

### Architecture principles

-   Separate UI components, business logic, provider integrations, and
    persistence.
-   Use typed interfaces for requests, results, capabilities, and job
    states.
-   Avoid tight coupling to one provider.
-   Keep secrets in server-side environment variables.
-   Validate prompt length, mode, options, uploads, and provider
    responses.
-   Handle rate limits, timeouts, network errors, and malformed
    responses.
-   Do not log secrets or unnecessary personal data.
-   Never invent provider capabilities; check its actual API contract.
-   Do not claim generation works until a real provider request has been
    verified.

### Conceptual data model

``` ts
type CreationMode = "image" | "product";

type GenerationStatus =
  | "idle"
  | "submitting"
  | "queued"
  | "processing"
  | "completed"
  | "failed"
  | "cancelled";

interface GenerationRequest {
  prompt: string;
  mode: CreationMode;
  options?: Record<string, unknown>;
}

interface GenerationResult {
  id: string;
  status: GenerationStatus;
  prompt: string;
  mode: CreationMode;
  imageUrl?: string;
  thumbnailUrl?: string;
  errorMessage?: string;
  createdAt: string;
  metadata?: Record<string, unknown>;
}
```

Adapt these interfaces to the real provider and repository rather than
copying them blindly.

## 6. Motion and Visual Storytelling

Motion should reinforce creation and never obstruct it: - Make the
prompt composer feel responsive and tactile. - Let mode switching update
controls smoothly. - Reveal prompt interpretation in a deliberate
sequence. - Use truthful generation feedback. - Make the final reveal
art-directed but do not delay access to the result. - Make variation
comparison easy. - Respect reduced-motion preferences and avoid scroll
hijacking. - Do not hide critical information inside animation.

If using Three.js, dynamically load it, provide a static fallback, and
dispose of GPU resources correctly.

## 7. Accessibility, Responsiveness, and Performance

### Accessibility

-   Semantic HTML and a logical heading hierarchy.
-   Keyboard navigation and visible focus states.
-   Labels for controls and accessible announcements for status changes.
-   Readable contrast and adequate target sizes.
-   Useful alt text for meaningful images.
-   Respect `prefers-reduced-motion`.
-   Do not communicate status using color alone.
-   Ensure dialogs and menus work with keyboard and assistive
    technology.

### Responsive design

Verify at approximately 320--375 px, 390--430 px, 768 px, 1366 px, and
1440 px or wider. Avoid horizontal overflow, clipped prompts, tiny
controls, and desktop-only layouts.

### Performance

-   Optimize images and use modern formats where appropriate.
-   Lazy-load nonessential media and dynamically import expensive 3D
    modules.
-   Avoid oversized client bundles, layout shifts, and expensive
    continuous animation.
-   Test on a mid-range device and throttled network when possible.
-   Record actual measurements rather than claiming targets without
    evidence.
-   Aim for strong Core Web Vitals: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤
    0.1, measured appropriately.

## 8. Security and Reliability

-   Keep provider credentials on the server.
-   Validate requests and apply suitable rate limits.
-   Set prompt and payload limits.
-   Never render user input as trusted HTML.
-   Validate external URLs and generated asset references.
-   Handle provider errors without leaking internal traces or secrets.
-   Consider provider terms, content rules, retention, and image usage
    rights.
-   Validate uploaded file type and size if uploads exist.
-   Document security limitations before deployment.

## 9. Antigravity Execution Protocol

**Do not jump straight into coding.** Work through these phases, update
documentation, and keep the project runnable.

### Phase 0 --- Discovery and Audit

1.  Inspect files, folders, scripts, dependencies, environment examples,
    routes, tests, and Git status.
2.  Identify the framework, reusable components, current behavior, and
    constraints.
3.  Run the app and existing tests when possible.
4.  Identify broken features and incomplete areas.
5.  Preserve working features; do not delete user work without a clear
    reason.
6.  Create `docs/PROJECT_AUDIT.md` with verified findings and open
    questions.

**Gate:** summarize the current state, assumptions, risks, and plan
before major changes.

### Phase 1 --- Research and Creative Direction

1.  Research relevant patterns and references if browsing is available.
2.  Seek an original art direction rather than copying a product.
3.  Define the visual metaphor and interaction principles.
4.  Compare at least three directions for originality, usability,
    feasibility, accessibility, and performance.
5.  Select one and explain why.
6.  Create `docs/CREATIVE_RESEARCH.md` and `docs/CONCEPT_DECISION.md`.

**Gate:** the direction must be specific enough to guide screens,
motion, typography, and imagery.

### Phase 2 --- UX and Design System

1.  Map the user journey and all important states.
2.  Define page structure, navigation, responsive behavior, and
    component hierarchy.
3.  Specify color, typography, spacing, grid, borders, elevation, and
    motion tokens.
4.  Define hover, focus, active, disabled, loading, empty, error, and
    success states.
5.  Create a component inventory and screen specifications.
6.  Create `docs/EXPERIENCE_ARCHITECTURE.md`, `docs/DESIGN_SYSTEM.md`,
    and `docs/MOTION_SYSTEM.md`.

**Gate:** the app remains useful when no provider is configured.

### Phase 3 --- Technical Architecture

1.  Choose architecture based on the actual repository.
2.  Define provider interfaces and truthful job-state handling.
3.  Plan secrets, validation, errors, persistence, and tests.
4.  Confirm the selected provider's actual capabilities.
5.  Create `docs/TECHNICAL_ARCHITECTURE.md` and a safe `.env.example`
    with placeholders only.

**Gate:** no secrets in source control and no unsupported features
presented as available.

### Phase 4 --- Implementation

Implement in small, testable increments: 1. Design tokens and app shell.
2. Navigation and responsive layout. 3. Prompt composer and mode
selector. 4. Context-aware image/product controls. 5. Prompt review and
refinement. 6. Provider adapter and server integration. 7. Loading,
progress, success, failure, retry, and supported cancellation. 8. Result
reveal and supported actions. 9. Variations and comparison. 10.
History/persistence if in scope. 11. Provider settings and setup
guidance.

Keep the app runnable after each meaningful increment. No dead buttons
or placeholder links.

### Phase 5 --- Motion and Visual Polish

1.  Implement the selected creative direction.
2.  Add motion progressively, prioritizing clarity.
3.  Add 3D only where justified.
4.  Add reduced-motion behavior and non-WebGL fallbacks.
5.  Verify that animation never blocks creation.

### Phase 6 --- Verification and QA

Run the checks supported by the repository: - Production build,
TypeScript, and lint. - Unit/component tests. - Provider-adapter tests
using mocks. - Real provider smoke test only when valid credentials are
configured and the request is authorized. - Browser smoke test of the
main journey. - Mobile and desktop layout checks. - Keyboard and
reduced-motion checks. - Console/network review. - Failure-path tests
for missing credentials, timeouts, rate limits, and invalid responses.

Create `docs/QA_REPORT.md` with the test, exact command/procedure,
PASS/FAIL/BLOCKED, evidence, and remaining issues. Never claim a test
passed if it was not run.

### Phase 7 --- Optimization and Production Readiness

1.  Measure bundle size and loading behavior.
2.  Optimize media and defer nonessential work.
3.  Review accessibility, metadata, errors, and security.
4.  Verify environment documentation and production startup.
5.  Document deployment steps and limitations.
6.  Create `docs/PERFORMANCE.md`, `docs/ACCESSIBILITY.md`, and
    `docs/PRODUCTION_CHECKLIST.md`.

Do not deploy publicly or incur paid generation costs without clear
authorization.

### Phase 8 --- Final Handoff

Report: - What was implemented and the main routes. - Technology and
architecture decisions. - Verification commands and evidence. - Test
results. - Required environment variables. - How to run locally and
configure a real provider. - Known limitations and next steps. - Whether
deployment was completed or remains pending.

## 10. Definition of Done

The project is complete only when: - The creative direction is
documented and consistently implemented. - Image and product modes are
clear and usable. - The configured prompt workflow works end to end. -
Provider capabilities and generation status are represented honestly. -
Results can be inspected and visible actions work. - Errors have
recovery paths. - Mobile and desktop layouts are verified. - Keyboard
and reduced-motion behavior are checked. - Tests and production build
are run and recorded. - Secrets are not exposed. - Setup, provider
configuration, and deployment instructions are documented. - Known
limitations are clearly stated.

A beautiful homepage alone is not completion.

## 11. First Action for Antigravity

Start with **Phase 0 --- Discovery and Audit**. Do not replace the
current design, install many libraries, or generate a generic dashboard
before inspecting the workspace. Produce a verified audit and
implementation plan, then proceed through the phase gates while keeping
the project runnable and testing each meaningful increment.

**Success means a distinctive, polished creative experience backed by a
real and reliable workflow---not just a beautiful mockup.**
