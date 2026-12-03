export const profile = {
  name: "Sandesh",
  fullName: "Sandesh Singh",
  role: "Software Engineer",
  headline: "I build web products, desktop apps, and AI systems.",
  subline:
    "Full-stack TypeScript for the product. Electron for local-first Mac and Windows apps. Agents when the product needs one.",
  github: "https://github.com/sandeshsingh1",
  linkedin: "https://www.linkedin.com/in/sandesh-singh-58605a378",
  email: "sandeshsingh201106@gmail.com",
  emailHref: "mailto:sandeshsingh201106@gmail.com",
};

export const experience = {
  company: "TrueGradient",
  role: "Software Engineering Intern",
  period: "Jun 2026 – Present",
  stack: "React / TypeScript · Node.js · LangGraph",
  impact:
    "Shipped product surfaces, backend services, and agent workflows end to end. Company code is private, so that work is shown as architecture case studies.",
};

export type CaseSection = {
  owned: string[];
  decisions: string[];
  outcome: string[];
};

export type FeaturedProject = {
  id: string;
  title: string;
  summary: string;
  stack: string;
  diagram: "pfda" | "query" | "none";
  sections: CaseSection;
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: "pfda",
    title: "Planning Floater Deep Agent",
    summary:
      "LangGraph deep agent for planning, tool use, HITL approvals, and explainable forecasts.",
    stack: "LangGraph / DuckDB / WebSockets / HITL / Eval harness",
    diagram: "pfda",
    sections: {
      owned: [
        "End-to-end agent graph: planning, DuckDB tools, dataset cache, subagents, and LTM.",
        "WebSocket streaming of live traces into the product surface.",
        "HITL approval gates and forecast explainability UI.",
        "Eval harness for regression checks on agent behaviour.",
      ],
      decisions: [
        "Stream tool traces over WebSockets so operators can interrupt mid-run.",
        "Gate high-impact actions behind explicit human approval before execution.",
        "Cache datasets in-process to keep analysis loops responsive (target {{latency_ms}} ms tool round-trip).",
      ],
      outcome: [
        "Operators can inspect plans, approve tool use, and read forecast rationale in one flow.",
        "Eval harness catches plan/tool regressions before they hit production ({{eval_cases}} cases).",
      ],
    },
  },
  {
    id: "query-agent",
    title: "Global Report / Query Agent",
    summary: "Plan vs run modes for multi-file analytical queries with model switching.",
    stack: "LangGraph / React / Model switching",
    diagram: "query",
    sections: {
      owned: [
        "Agent modes that separate planning from execution.",
        "Multi-file query operations and model-switch controls.",
        "React query panel UX for iterative exploration.",
      ],
      decisions: [
        "Require a visible plan before run mode so intent is reviewable.",
        "Expose model switching to trade cost vs quality per query.",
      ],
      outcome: [
        "Users inspect intent before spend; runs stay transparent step by step.",
        "Query panel supports iterative refinement without opaque one-shot answers.",
      ],
    },
  },
  {
    id: "dataset-recommender",
    title: "Dataset Recommender",
    summary: "Tiered multi-file recommendations with confidence scoring and fuzzy matching.",
    stack: "Python / Fuzzy matching / Ranking",
    diagram: "none",
    sections: {
      owned: [
        "Tiered recommendation pipeline across multiple files and schemas.",
        "Confidence scores paired with fuzzy matching for likely-relevant datasets.",
      ],
      decisions: [
        "Rank in tiers so high-confidence matches surface before exploratory suggestions.",
      ],
      outcome: [
        "Analysts reach relevant datasets faster with explicit confidence signals ({{precision_at_k}} placeholder).",
      ],
    },
  },
  {
    id: "payment-status",
    title: "Payment Status System",
    summary: "Access control and billing-state messaging across product surfaces.",
    stack: "Node · TypeScript / Microservice / React",
    diagram: "none",
    sections: {
      owned: [
        "Access control tied to payment state.",
        "Invoice and due banners in product UI.",
        "Payment-status microservice for consistent enforcement.",
      ],
      decisions: [
        "Centralise payment state in a dedicated service so UI and gates stay consistent.",
      ],
      outcome: [
        "Billing state is enforced and communicated in one place across surfaces.",
      ],
    },
  },
  {
    id: "ops-signals",
    title: "Ops Signals & Voice Input",
    summary:
      "Health monitoring, activity tracking, Shopify review prompts, and Whisper STT.",
    stack: "Task manager / Shopify / Whisper STT",
    diagram: "none",
    sections: {
      owned: [
        "Task manager health and inconsistency monitoring.",
        "User-activity tracking for operational visibility.",
        "Shopify review prompts and Whisper STT for chat and comments.",
      ],
      decisions: [
        "Surface inconsistency signals early so operators can intervene before backlog drift.",
      ],
      outcome: [
        "Ops visibility improved; voice input shortened comment and chat capture paths.",
      ],
    },
  },
];

export type ProjectLink = {
  href: string;
  label: string;
};

export type OpenProject = {
  name: string;
  description: string;
  stack: string;
  links: ProjectLink[];
};

export type PracticeExample = {
  label: string;
  href?: string;
};

export type Practice = {
  index: string;
  title: string;
  body: string;
  note: string;
  examples: PracticeExample[];
};

export const practices: Practice[] = [
  {
    index: "01",
    title: "Full stack",
    body: "Product sites and services, from the interface through the database and the deploy.",
    note: "Next.js · React · Node · Postgres",
    examples: [
      { label: "Shala", href: "https://github.com/sandeshsingh1/school-website" },
      { label: "Billing-Meter", href: "https://github.com/sandeshsingh1/Billing-Meter" },
    ],
  },
  {
    index: "02",
    title: "Desktop apps",
    body: "Local-first Mac and Windows apps. Files and history stay on the machine.",
    note: "Electron · SQLite · .dmg / .exe",
    examples: [
      { label: "ShrinkBox", href: "https://github.com/sandeshsingh1/shrinkbox" },
      { label: "Vault", href: "https://github.com/sandeshsingh1/vault" },
    ],
  },
  {
    index: "03",
    title: "AI systems",
    body: "Agents, evals, and speech when a product needs them. One part of the work, not the whole job.",
    note: "LangGraph · HITL · Whisper",
    examples: [{ label: "Planning agent" }, { label: "Query agent" }],
  },
];

export const openProjects: OpenProject[] = [
  {
    name: "ShrinkBox",
    description:
      "Local-first desktop app that compresses, resizes, and converts images offline. Drag in files or folders, cap width and height without enlarging, export WebP, AVIF, JPEG, or PNG, and strip EXIF and GPS. Nothing is uploaded. Proprietary.",
    stack: "Electron / Node.js / TypeScript",
    links: [{ href: "https://github.com/sandeshsingh1/shrinkbox", label: "GitHub" }],
  },
  {
    name: "Vault",
    description:
      "Local clipboard and snippet manager for macOS and Windows. Text and image history, snippets, screenshot OCR search, pins, and optional AES-256-GCM for sensitive text. No account, no telemetry, no cloud sync. Proprietary.",
    stack: "Electron / SQLite / TypeScript / Vite",
    links: [{ href: "https://github.com/sandeshsingh1/vault", label: "GitHub" }],
  },
  {
    name: "Shala — School Website",
    description:
      "End-to-end school marketing site and admin: Next.js, Payload CMS, Postgres, role-based portals.",
    stack: "Next.js / Payload CMS / PostgreSQL / TypeScript / Tailwind",
    links: [
      { href: "https://github.com/sandeshsingh1/school-website", label: "GitHub" },
      { href: "https://shala-school-website.vercel.app", label: "Live site" },
    ],
  },
  {
    name: "Billing-Meter",
    description:
      "Multi-tenant usage metering for storage, API calls, and bandwidth — C++, Node, React, ML forecasts.",
    stack: "C++ / Node.js / React / MongoDB / Python ML / Docker",
    links: [{ href: "https://github.com/sandeshsingh1/Billing-Meter", label: "GitHub" }],
  },
];

export const skills = [
  { group: "Frontend", items: "React / Next.js / TypeScript / Vite" },
  { group: "Desktop", items: "Electron / SQLite / macOS & Windows packaging" },
  { group: "Backend", items: "Node.js / TypeScript / Python / PostgreSQL" },
  { group: "AI", items: "LangGraph / HITL / evals / Whisper STT" },
  { group: "Data", items: "DuckDB / MongoDB / Docker" },
];

export const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];
