export interface ProjectImpactMetric {
  value: string;
  label: string;
  direction: "up" | "down";
  positive: boolean;
}

export interface ProjectCaseStudy {
  slug: "devpilot" | "loomera" | "enterprise-flow";
  name: string;
  cardEyebrow: string;
  cardSummary: string;
  statusLabel: "Deployed & Open Source" | "Architecture Specification";
  isDeployed: boolean;
  githubUrl: string;
  liveUrl?: string;
  liveUrlNote?: string;
  heroImage?: string;
  secondaryImage?: string;
  phoneImage?: string;
  roleScope: string;
  timeline: string;
  coreStack: string[];
  overview: string;
  impactMetrics?: ProjectImpactMetric[];
  problemAndObjective: string[];
  technicalApproach: string[];
  implementationDetails: {
    title: string;
    detail: string;
    isPlanned?: boolean;
  }[];
  challengesAndLearnings: string[];
}

export const PROFILE = {
  name: "Gopal Krishna",
  monogram: "GK",
  email: "gopal.krishna10845445@gmail.com",
  github: "https://github.com/Gopalkrishna10845445",
  linkedin: "https://linkedin.com/in/gopal-krishna",
  resumeUrl: "/Dasari_Gopal_Krishna_Resume_Revised.pdf",
  heroSubtitle:
    "A B.Tech Computer Science student & Full-Stack Developer building practical web applications, clean APIs, and resilient software systems.",
  aboutContext: [
    "I am a B.Tech Computer Science and Engineering student at Sri Vasavi Engineering College (Class of 2027), building on a Diploma in CSE from Sri C R Reddy Polytechnic College.",
    "I focus on full-stack engineering fundamentals: designing relational schemas in PostgreSQL, building type-safe React and Next.js interfaces, implementing FastAPI backends, and shipping well-tested code.",
  ],
  education: [
    {
      period: "2024 – 2027",
      degree: "B.Tech in CSE",
      institution: "Sri Vasavi Engineering College",
    },
    {
      period: "2021 – 2024",
      degree: "Diploma in CSE (88%)",
      institution: "Sri C R Reddy Polytechnic",
    },
  ],
  milestones: [
    {
      period: "2025",
      title: "Agentforce Specialist",
      org: "Salesforce Certified",
    },
    {
      period: "2025 – 2026",
      title: "ML & Quantum Computing",
      org: "NPTEL (12-Week)",
    },
    {
      period: "In Progress",
      title: "ABAP Cloud & Oracle",
      org: "SAP / Oracle Track",
    },
  ],
  // Retained for reference/reuse after updating About Row 3 to personal reading & AI exploration
  coreStack: [
    { name: "Python", category: "Backend" },
    { name: "Java", category: "Core" },
    { name: "TypeScript", category: "Language" },
    { name: "Next.js / React", category: "Frontend" },
    { name: "FastAPI", category: "APIs" },
    { name: "PostgreSQL", category: "Database" },
    { name: "Docker", category: "Containers" },
    { name: "Git & GitHub", category: "Workflow" },
    { name: "SAP ABAP", category: "Enterprise" },
  ],
  reading: {
    eyebrow: "OFF THE CLOCK",
    heading: "I love reading novels and manhwa",
    lines: [
      "Long-running fantasy novels and vertical-scroll manhwa are how I switch off late at night. Getting lost in a slow-burn story gives my mind a quiet break from the screen.",
    ],
    panels: [
      {
        src: "/about/reading-1.webp",
        width: 900,
        height: 1200,
        alt: "Original webtoon illustration of a lone reader seated by a dark window lit softly by a smartphone",
      },
      {
        src: "/about/reading-2.webp",
        width: 900,
        height: 1200,
        alt: "Original manhwa illustration of a cloaked figure standing on a rainy rooftop overlooking a dark night city",
      },
      {
        src: "/about/reading-3.webp",
        width: 900,
        height: 1200,
        alt: "Original fantasy manhwa illustration of a swordsman inside an obsidian hall with a subtle crimson blade glow",
      },
      {
        src: "/about/reading-4.webp",
        width: 900,
        height: 1200,
        alt: "Original webtoon illustration of a dark arched library with blank open pages drifting above a crimson lantern",
      },
    ],
  },
  aiExploration: {
    eyebrow: "CURIOSITY",
    heading: "Exploring the new AI technologies",
    lines: [
      "I enjoy keeping up with new AI tools and models as they release, mostly by testing what they handle well and where they fall short. Trying things out firsthand keeps me grounded in what software can do next.",
    ],
    pillars: [
      {
        title: "New model releases",
        detail: "Testing how newer releases reason and respond",
      },
      {
        title: "Visual & writing tools",
        detail: "Trying creative and reading workflows firsthand",
      },
      {
        title: "Edge cases & limits",
        detail: "Seeing where human judgment still matters most",
      },
      {
        title: "Everyday habits",
        detail: "Bringing genuinely useful ideas into daily study",
      },
    ],
  },
} as const;

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "devpilot",
    name: "DevPilot",
    cardEyebrow: "FULL-STACK & AI · 2025",
    cardSummary:
      "Repository intelligence platform for AST symbol graphs, commit-aware pgvector RAG, 6-layer security diagnostics, and human-gated code fixes.",
    statusLabel: "Deployed & Open Source",
    isDeployed: true,
    githubUrl: "https://github.com/Gopalkrishna10845445/devpulse-ai",
    liveUrl: "https://devpulse-ai-xq7u.onrender.com/",
    liveUrlNote:
      "Deployed live under its repository title \"DevPulse AI\" on Render (GitHub homepage URL).",
    heroImage: "/projects/devpilot-hero.webp",
    secondaryImage: "/projects/devpilot-features.webp",
    phoneImage: "/projects/devpilot-phone.webp",
    roleScope:
      "Full-Stack Architecture, AST Parser Pipeline, RAG Retrieval, Security Diagnostics & Deployment",
    timeline: "2025 – 2026",
    coreStack: [
      "Next.js 14 (App Router)",
      "React 18",
      "TypeScript 5.6",
      "PostgreSQL + pgvector",
      "Redis / BullMQ",
      "Vitest",
      "Docker",
    ],
    overview:
      "DevPilot (repository: devpulse-ai; live workspace titled DevPulse AI) is a full-stack developer intelligence platform that ingests GitHub repositories, extracts multi-language AST symbol graphs, indexes commit-aware pgvector embeddings for cited Q&A, runs static engineering and security audits, and gates every AI-suggested code patch behind explicit developer diff verification.",
    // Verified counts strictly from implementationDetails below;
    // TODO: replace/supplement with measured production telemetry (e.g. scan latency / user adoption) if captured later.
    impactMetrics: [
      {
        value: "615",
        label: "Passing Vitest tests across 88 suites",
        direction: "up",
        positive: true,
      },
      {
        value: "6",
        label: "Static security scan layers",
        direction: "up",
        positive: true,
      },
      {
        value: "7",
        label: "Bounded SHA-256 diff-gated modes",
        direction: "up",
        positive: true,
      },
    ],
    problemAndObjective: [
      "Engineering teams onboarding onto unfamiliar repositories struggle to trace cross-module import cycles, locate hidden security anti-patterns, and evaluate the blast radius of pull requests without manual file-by-file reading.",
      "The objective was to build a deterministic codebase analysis engine first—capable of AST symbol extraction and cycle detection without relying on external LLM availability—and layer grounded vector Q&A and bounded agent tooling on top.",
    ],
    technicalApproach: [
      "Built a multi-language AST parser covering TypeScript, JavaScript, Python, and Go to extract functions, classes, interfaces, and import edges with bounded ingestion (2,000 files, 256 KB per file).",
      "Implemented Tarjan's strongly connected components algorithm to detect circular import cycles and compute fan-in/fan-out coupling deterministically.",
      "Paired PostgreSQL pgvector embeddings with BM25 lexical reranking so repository Q&A returns verified file:start-end line citations.",
      "Added BullMQ + Redis queuing for GitHub HMAC-SHA256 webhook processing with delivery GUID deduplication, alongside an in-memory fallback when external DB/Redis services are unset.",
    ],
    implementationDetails: [
      {
        title: "Deterministic AST & Engineering Baseline",
        detail:
          "Implemented in Next.js 14 + TypeScript 5.6; symbol graphs, maintainability metrics, and 6-layer static security scans execute locally even if third-party LLM keys are absent.",
      },
      {
        title: "Human-in-the-Loop SHA-256 Diff Gate",
        detail:
          "Write actions from the 7-mode bounded developer agent require explicit developer approval validated against a SHA-256 hash of the proposed unified diff.",
      },
      {
        title: "Automated Verification & Containerization",
        detail:
          "Configured Vitest 2.1 (88 suites / 615 passing tests documented in repository README), multi-stage Node 20 Alpine Dockerfile, and Render Web Service deployment.",
      },
    ],
    challengesAndLearnings: [
      "Balancing LLM latency and API rate limits led to designing a deterministic AST baseline so core architectural maps always render immediately.",
      "Prompt-injection defense required wrapping all ingested source files, READMEs, and PR bodies as untrusted data boundaries and redacting secrets across logs via centralized masking.",
      "Render free-tier instances introduce a brief cold-start delay on initial wake-up after inactivity.",
    ],
  },
  {
    slug: "loomera",
    name: "Loomera",
    cardEyebrow: "COMMERCE & BI · 2026",
    cardSummary:
      "Artisan men's & boys' fashion storefront paired with server-authoritative checkout, TTL stock locks, and a statistical BI command center.",
    statusLabel: "Deployed & Open Source",
    isDeployed: true,
    githubUrl: "https://github.com/Gopalkrishna10845445/loomera",
    liveUrl: "https://loomera-roan.vercel.app",
    liveUrlNote: "Verified live Vercel deployment from repository homepage.",
    heroImage: "/projects/loomera-hero.webp",
    secondaryImage: "/projects/loomera-catalog.webp",
    phoneImage: "/projects/loomera-phone.webp",
    roleScope:
      "Full-Stack Engineering, Drizzle PostgreSQL Schema, Checkout Security & BI Forecasting Modules",
    timeline: "2026",
    coreStack: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Drizzle ORM",
      "PostgreSQL 17",
      "Argon2",
      "Razorpay",
    ],
    overview:
      "Loomera is a full-stack luxury menswear and handloom commerce platform built inside a modular Next.js 16 + React 19 + Drizzle ORM workspace. It pairs an editorial storefront with server-authoritative pricing, Argon2 session authentication, temporary checkout stock reservation locks, and an administrative business intelligence console.",
    // Verified counts strictly from implementationDetails below;
    // TODO: add verified production order/conversion metrics when analytics are instrumented.
    impactMetrics: [
      {
        value: "825",
        label: "Passing assertions across verification scripts",
        direction: "up",
        positive: true,
      },
      {
        value: "12",
        label: "Automated tsx test & BI scripts",
        direction: "up",
        positive: true,
      },
      {
        value: "15m",
        label: "Checkout TTL stock reservation hold",
        direction: "up",
        positive: true,
      },
    ],
    problemAndObjective: [
      "Standard storefront templates frequently rely on client-calculated totals and lack concurrency protection when multiple shoppers check out limited-stock inventory.",
      "The goal was to enforce server-authoritative pricing and atomic 15-minute stock reservation locks alongside statistical demand forecasting and unit-economics tracking.",
    ],
    technicalApproach: [
      "Modeled the relational catalog, cart, checkout reservations, promotions, loyalty, and BI reporting schemas in PostgreSQL using Drizzle ORM (48 tables and 75 App Router endpoints documented in the repository).",
      "Implemented Argon2 password hashing via @node-rs/argon2 with HttpOnly, SameSite=Lax session cookies and role-based access control.",
      "Built statistical time-series forecasting (SMA-7, SMA-30, EWMA velocity run-rates), RFM customer segmentation, and Razorpay webhook signature verification.",
    ],
    implementationDetails: [
      {
        title: "Server-Authoritative Cart & Checkout Locks",
        detail:
          "Pricing, INR formatting, coupon thresholds, and 15-minute temporary inventory holds are enforced strictly server-side to prevent price tampering and double-selling.",
      },
      {
        title: "Executive BI & Anomaly Modules",
        detail:
          "Includes demand replenishment radar (physical minus active reserved stock), churn scoring, CSV export, and read-only natural-language query tools.",
      },
      {
        title: "Modular Automated Test Scripts",
        detail:
          "12 automated tsx verification scripts in frontend/scripts/ (covering pricing, auth, checkout, admin, growth, and BI—825 assertions documented in README).",
      },
    ],
    challengesAndLearnings: [
      "Separating effective available stock from physically stocked units required tracking active checkout TTL locks cleanly across cart merges and expired sessions.",
      "Keeping the AI shopping assistant and BI analyst strictly read-only prevented automated actions from mutating inventory or financial records without admin approval.",
    ],
  },
  {
    slug: "enterprise-flow",
    name: "EnterpriseFlow",
    cardEyebrow: "SYSTEM SPECIFICATION · 2026",
    cardSummary:
      "EnterpriseFlow — Architecture & System Specification: Multi-tenant FastAPI, PostgreSQL 16, Celery/Redis, and pgvector RAG platform blueprint.",
    statusLabel: "Architecture Specification",
    isDeployed: false,
    githubUrl: "https://github.com/Gopalkrishna10845445/enterprise-flow",
    phoneImage: "/projects/enterpriseflow-phone.webp",
    roleScope: "System Architecture & Technical Specification (Planned Build)",
    timeline: "Specification Phase (2026)",
    coreStack: [
      "Python / FastAPI (Planned)",
      "React + TypeScript (Planned)",
      "PostgreSQL 16 + pgvector (Planned)",
      "Redis + Celery (Planned)",
      "Docker Compose (Planned)",
    ],
    overview:
      "EnterpriseFlow is a documented multi-tenant enterprise operations platform blueprint. Inspection of the GitHub repository confirms it currently holds the system specification (README.md) and .gitignore—with application source modules planned across a 6-phase roadmap rather than yet implemented or deployed.",
    // Verified specification counts from implementationDetails below;
    // TODO: replace with measured delivery/runtime KPIs once Phase 1-6 implementation ships.
    impactMetrics: [
      {
        value: "16",
        label: "Core platform modules specified",
        direction: "up",
        positive: true,
      },
      {
        value: "7",
        label: "RBAC roles in access control matrix",
        direction: "up",
        positive: true,
      },
      {
        value: "6",
        label: "Planned delivery roadmap phases",
        direction: "up",
        positive: true,
      },
    ],
    problemAndObjective: [
      "Organizations frequently split employee directories, project tasks, IT service tickets, approvals, and internal policy documents across disconnected tools.",
      "The specification defines a unified multi-tenant SaaS architecture isolating organization data while supporting async background jobs and RAG-grounded internal Q&A.",
    ],
    technicalApproach: [
      "Documented a React + TypeScript + Tailwind frontend communicating over HTTPS with a FastAPI + Pydantic + SQLAlchemy backend.",
      "Specified organization-scoped multi-tenancy in PostgreSQL alongside Redis caching, Celery worker pools, and pgvector similarity search.",
      "Defined 7 RBAC personas (Super Admin, Org Admin, HR, Manager, Project Manager, Employee, IT Support) and OWASP-aligned security controls.",
    ],
    implementationDetails: [
      {
        title: "Repository Documentation Baseline (Implemented Artifact)",
        detail:
          "Published complete README system architecture, 16 core module definitions, 7-role RBAC matrix, multi-tenant data partitioning model, and 6-phase development roadmap.",
        isPlanned: false,
      },
      {
        title: "FastAPI Backend, RBAC & Multi-Tenant Persistence (Planned)",
        detail:
          "Phase 1–2 roadmap specifies JWT auth, organization isolation, employee/department CRUD, and project/ticket workflows (not yet committed to repository).",
        isPlanned: true,
      },
      {
        title: "Celery Workers, WebSockets & RAG Assistant (Planned)",
        detail:
          "Phase 4–6 roadmap specifies async ticket classification, policy knowledge-base RAG, Pytest/Playwright suites, and Docker Compose orchestration (not yet committed).",
        isPlanned: true,
      },
    ],
    challengesAndLearnings: [
      "Auditing the specification upfront clarified strict boundaries between tenant organizations before writing database migrations.",
      "Separating planned deliverables from implemented code ensures transparent engineering documentation while preparing Phase 1–2 implementation.",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
