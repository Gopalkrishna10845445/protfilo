import React from "react";
import type { ProjectCaseStudy } from "@/data/portfolio";

interface DiagramProps {
  slug: ProjectCaseStudy["slug"];
  compact?: boolean;
}

/**
 * Genuine architecture diagrams derived directly from each repository's README.md & source layout.
 * Never fabricates telemetry, latency numbers, or SLA percentages.
 */
export function ProjectArchitectureDiagram({ slug, compact = false }: DiagramProps) {
  if (slug === "enterprise-flow") {
    return (
      <svg
        viewBox="0 0 760 400"
        className="w-full h-auto"
        role="img"
        aria-label="EnterpriseFlow multi-tenant system architecture blueprint from README specification"
      >
        <rect width="760" height="400" rx="24" fill="#0B0B0C" stroke="rgba(255,255,255,0.08)" />
        {/* Top Client Layer */}
        <rect x="260" y="28" width="240" height="58" rx="14" fill="#141414" stroke="rgba(255,255,255,0.16)" />
        <text x="380" y="53" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="600" fontFamily="var(--font-inter), sans-serif">
          React + TypeScript Client
        </text>
        <text x="380" y="73" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="11" fontFamily="var(--font-mono), monospace">
          Tailwind · React Query · Zustand
        </text>

        {/* HTTPS Arrow */}
        <line x1="380" y1="86" x2="380" y2="128" stroke="#DD0E45" strokeWidth="1.5" strokeDasharray="4 4" />
        <text x="392" y="112" fill="rgba(255,255,255,0.45)" fontSize="10" fontFamily="var(--font-mono), monospace">
          HTTPS / RBAC JWT
        </text>

        {/* FastAPI Layer */}
        <rect x="235" y="130" width="290" height="62" rx="14" fill="#141414" stroke="#DD0E45" strokeOpacity="0.65" />
        <text x="380" y="156" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="600" fontFamily="var(--font-inter), sans-serif">
          FastAPI Backend (Planned)
        </text>
        <text x="380" y="177" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="var(--font-mono), monospace">
          Pydantic · SQLAlchemy · Org Isolation
        </text>

        {/* Connector Lines */}
        <path d="M290 192 V222 H130 V248 M380 192 V248 M470 192 V222 H630 V248" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />

        {/* 3 Bottom Services */}
        <rect x="40" y="250" width="180" height="114" rx="16" fill="#141414" stroke="rgba(255,255,255,0.12)" />
        <text x="130" y="278" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="var(--font-inter), sans-serif">
          PostgreSQL 16
        </text>
        <text x="130" y="300" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="var(--font-mono), monospace">
          Tenant Partitioning
        </text>
        <text x="130" y="319" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="var(--font-mono), monospace">
          Org A | Org B | Org C
        </text>
        <text x="130" y="346" textAnchor="middle" fill="#DD0E45" fontSize="10" fontFamily="var(--font-mono), monospace">
          PLANNED SCHEMA
        </text>

        <rect x="290" y="250" width="180" height="114" rx="16" fill="#141414" stroke="rgba(255,255,255,0.12)" />
        <text x="380" y="278" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="var(--font-inter), sans-serif">
          Redis + Celery
        </text>
        <text x="380" y="300" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="var(--font-mono), monospace">
          Cache &amp; Task Queues
        </text>
        <text x="380" y="319" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="var(--font-mono), monospace">
          WebSockets · Audits
        </text>
        <text x="380" y="346" textAnchor="middle" fill="#DD0E45" fontSize="10" fontFamily="var(--font-mono), monospace">
          ASYNC WORKERS
        </text>

        <rect x="540" y="250" width="180" height="114" rx="16" fill="#141414" stroke="rgba(255,255,255,0.12)" />
        <text x="630" y="278" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="var(--font-inter), sans-serif">
          AI / RAG Service
        </text>
        <text x="630" y="300" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="var(--font-mono), monospace">
          pgvector Embeddings
        </text>
        <text x="630" y="319" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="var(--font-mono), monospace">
          Ticket Triage · Docs
        </text>
        <text x="630" y="346" textAnchor="middle" fill="#DD0E45" fontSize="10" fontFamily="var(--font-mono), monospace">
          SPECIFIED PIPELINE
        </text>

        {!compact && (
          <text x="380" y="388" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="var(--font-mono), monospace">
            Source: Gopalkrishna10845445/enterprise-flow/README.md (Architecture Blueprint)
          </text>
        )}
      </svg>
    );
  }

  if (slug === "devpilot") {
    return (
      <svg
        viewBox="0 0 760 360"
        className="w-full h-auto"
        role="img"
        aria-label="DevPilot intelligence data flow from GitHub ingestion through AST parser, pgvector RAG, and human diff approval gate"
      >
        <rect width="760" height="360" rx="24" fill="#0B0B0C" stroke="rgba(255,255,255,0.08)" />
        {/* Pipeline Nodes */}
        <rect x="34" y="42" width="146" height="74" rx="14" fill="#141414" stroke="rgba(255,255,255,0.14)" />
        <text x="107" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">GitHub API</text>
        <text x="107" y="94" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="var(--font-mono), monospace">HMAC Webhooks</text>

        <line x1="180" y1="79" x2="216" y2="79" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />

        <rect x="218" y="42" width="166" height="74" rx="14" fill="#141414" stroke="#DD0E45" strokeOpacity="0.65" />
        <text x="301" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">AST Symbol Graph</text>
        <text x="301" y="94" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="var(--font-mono), monospace">TS · JS · Py · Go</text>

        <line x1="384" y1="79" x2="420" y2="79" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />

        <rect x="422" y="42" width="150" height="74" rx="14" fill="#141414" stroke="rgba(255,255,255,0.14)" />
        <text x="497" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">pgvector + BM25</text>
        <text x="497" y="94" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="var(--font-mono), monospace">Cited Code RAG</text>

        <line x1="572" y1="79" x2="606" y2="79" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />

        <rect x="608" y="42" width="122" height="74" rx="14" fill="#141414" stroke="rgba(255,255,255,0.14)" />
        <text x="669" y="72" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">7-Mode Agent</text>
        <text x="669" y="94" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="10" fontFamily="var(--font-mono), monospace">8-Step Budget</text>

        {/* Lower Analysis & Gate Row */}
        <path d="M301 116 V174 H145 V198 M301 116 V198 M669 116 V174 H545 V198" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />

        <rect x="44" y="200" width="202" height="106" rx="16" fill="#141414" stroke="rgba(255,255,255,0.12)" />
        <text x="145" y="232" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">Deterministic Health</text>
        <text x="145" y="255" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="var(--font-mono), monospace">Tarjan Cycle Detection</text>
        <text x="145" y="278" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="var(--font-mono), monospace">Maintainability Index</text>

        <rect x="266" y="200" width="202" height="106" rx="16" fill="#141414" stroke="rgba(255,255,255,0.12)" />
        <text x="367" y="232" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">6-Layer Security</text>
        <text x="367" y="255" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="var(--font-mono), monospace">Entropy · SQLi · SSRF</text>
        <text x="367" y="278" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="var(--font-mono), monospace">PR Blast Radius</text>

        <rect x="488" y="200" width="234" height="106" rx="16" fill="#141414" stroke="#DD0E45" strokeOpacity="0.65" />
        <text x="605" y="232" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600">SHA-256 Human Gate</text>
        <text x="605" y="255" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="var(--font-mono), monospace">Explicit Diff Hash Sign-Off</text>
        <text x="605" y="278" textAnchor="middle" fill="#DD0E45" fontSize="10" fontFamily="var(--font-mono), monospace">ZERO UNATTENDED MUTATIONS</text>

        <text x="380" y="340" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="var(--font-mono), monospace">
          Source: Gopalkrishna10845445/devpulse-ai (Next.js 14 · PostgreSQL 16 + pgvector · BullMQ)
        </text>
      </svg>
    );
  }

  // Loomera architecture diagram
  return (
    <svg
      viewBox="0 0 760 360"
      className="w-full h-auto"
      role="img"
      aria-label="Loomera e-commerce storefront, server-authoritative checkout, and BI command center architecture"
    >
      <rect width="760" height="360" rx="24" fill="#0B0B0C" stroke="rgba(255,255,255,0.08)" />

      <rect x="42" y="42" width="212" height="110" rx="16" fill="#141414" stroke="rgba(255,255,255,0.14)" />
      <text x="148" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="600">Editorial Storefront</text>
      <text x="148" y="98" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="var(--font-mono), monospace">Next.js 16 · React 19</text>
      <text x="148" y="118" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="var(--font-mono), monospace">Catalog · Cart · Wishlist</text>

      <rect x="274" y="42" width="212" height="110" rx="16" fill="#141414" stroke="#DD0E45" strokeOpacity="0.65" />
      <text x="380" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="600">Checkout &amp; Auth</text>
      <text x="380" y="98" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="var(--font-mono), monospace">Argon2 · 15-Min TTL Lock</text>
      <text x="380" y="118" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="var(--font-mono), monospace">Razorpay Webhook Verify</text>

      <rect x="506" y="42" width="212" height="110" rx="16" fill="#141414" stroke="rgba(255,255,255,0.14)" />
      <text x="612" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="600">BI Command Center</text>
      <text x="612" y="98" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="var(--font-mono), monospace">SMA / EWMA Forecasting</text>
      <text x="612" y="118" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="10" fontFamily="var(--font-mono), monospace">RFM · Churn · Anomalies</text>

      <path d="M148 152 V190 H380 M380 152 V214 M612 152 V190 H380" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />

      <rect x="130" y="216" width="500" height="90" rx="18" fill="#141414" stroke="rgba(255,255,255,0.16)" />
      <text x="380" y="248" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="600">PostgreSQL 17 + Drizzle ORM</text>
      <text x="380" y="272" textAnchor="middle" fill="rgba(255,255,255,0.55)" fontSize="11" fontFamily="var(--font-mono), monospace">
        Server-Authoritative Pricing · Inventory Locks · RBAC · Attribution
      </text>
      <text x="380" y="292" textAnchor="middle" fill="#DD0E45" fontSize="10" fontFamily="var(--font-mono), monospace">
        12 TEST SCRIPTS IN FRONTEND/SCRIPTS/
      </text>

      <text x="380" y="340" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="10" fontFamily="var(--font-mono), monospace">
        Source: Gopalkrishna10845445/loomera (Next.js 16 · Tailwind v4 · Drizzle ORM)
      </text>
    </svg>
  );
}
