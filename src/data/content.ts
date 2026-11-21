export const profile = {
  name: "Sandesh",
  fullName: "Sandesh Singh",
  role: "Systems & Agent Platform Engineer",
  headline: "I build AI agents that explain their forecasts and ask before they act.",
  subline: "React product surfaces, LangGraph agents, Node/TypeScript services.",
  github: "https://github.com/sandeshsingh1",
  linkedin: "https://www.linkedin.com/in/sandesh-singh-58605a378",
  email: "sandeshsingh201106@gmail.com",
  emailHref: "mailto:sandeshsingh201106@gmail.com",
};

export const experience = {
  company: "TrueGradient",
  role: "Software Engineering Intern",
  period: "Jun 2026 – Present",
  stack: "React / Python · LangGraph / Node.js · TypeScript",
  impact:
    "Shipped agent workflows, product UX, and supporting services end to end; company code is private, so work is shown as architecture case studies.",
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

export type OpenProject = {
  name: string;
  description: string;
  stack: string;
  href: string;
  linkLabel: string;
};

export const openProjects: OpenProject[] = [
  {
    name: "Shala — School Website",
    description:
      "End-to-end school marketing site and admin: Next.js, Payload CMS, Postgres, role-based portals.",
    stack: "Next.js / Payload CMS / PostgreSQL / TypeScript / Tailwind",
    href: "https://shala-school-website.vercel.app",
    linkLabel: "Live site",
  },
  {
    name: "Billing-Meter",
    description:
      "Multi-tenant usage metering for storage, API calls, and bandwidth — C++, Node, React, ML forecasts.",
    stack: "C++ / Node.js / React / MongoDB / Python ML / Docker",
    href: "https://github.com/sandeshsingh1/Billing-Meter",
    linkLabel: "GitHub",
  },
];

export const skills = [
  { group: "Frontend", items: "React / TypeScript / Vite / Realtime UX" },
  { group: "Agents & ML", items: "LangGraph / Tooling · HITL / Eval harnesses / Whisper STT" },
  { group: "Backend", items: "Node.js / TypeScript services / Python / WebSockets" },
  { group: "Data & Infra", items: "DuckDB / MongoDB / Docker / Metering systems" },
];

export const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];
