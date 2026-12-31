export interface CaseStudySection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  items?: readonly string[];
  table?: {
    headers: readonly string[];
    rows: readonly (readonly string[])[];
  };
}

export interface CaseStudyFigure {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectCaseStudy {
  slug: "assistant-finetune" | "mcp-lens" | "stationpulse" | "shopgrade";
  path: string;
  name: string;
  summary: string;
  repoUrl: string;
  seoTitle: string;
  seoDescription: string;
  lead: string;
  architectureImage: CaseStudyFigure;
  gallery?: readonly CaseStudyFigure[];
  sections: readonly CaseStudySection[];
  modified: string;
}

export const projectCaseStudies: readonly ProjectCaseStudy[] = [
  {
    slug: "assistant-finetune",
    path: "/case-studies/assistant-finetune",
    name: "Keye — Assistant Fine-Tuning",
    summary:
      "A local framework for fine-tuning, evaluating, and running multilingual AI assistants with LoRA and QLoRA.",
    repoUrl: "https://github.com/ReyanshDixit/assistant-finetune",
    seoTitle: "Keye Fine-Tuning Case Study | Reyansh Dixit",
    seoDescription:
      "Architecture and evaluation notes for Keye, a local Python framework for LoRA and QLoRA fine-tuning, holdout testing, and local inference.",
    lead:
      "A reproducible, local-first framework for building and evaluating small multilingual AI assistants using supervised LoRA and QLoRA adaptation, strict data provenance, and isolated loopback inference.",
    architectureImage: {
      src: "/media/case-studies/keye-architecture.svg",
      alt: "Assistant Fine-Tune system architecture showing data cleaning and frozen holdout separation, assistant-only loss masking, LoRA and QLoRA adaptation, base-versus-tuned evaluation, and loopback inference with opt-in retrieval.",
      caption:
        "End-to-end pipeline separating licensed data preparation, LoRA/QLoRA adaptation, frozen holdout evaluation, and local inference.",
    },
    gallery: [
      {
        src: "/media/case-studies/assistant-finetune-results.svg",
        alt: "Measured CPU LoRA experiment results comparing base and LoRA-tuned SmolLM2-135M-Instruct and Qwen2.5-Coder-0.5B-Instruct across validation cross-entropy and heuristic checks.",
        caption:
          "Measured CPU Docker comparisons from the repository README. Small test sets highlight formatting and loss gains without claiming general production readiness.",
      },
    ],
    sections: [
      {
        id: "what-it-is",
        heading: "What it is",
        paragraphs: [
          "Keye brings together curated multilingual instruction data, reproducible LoRA and QLoRA training pipelines, held-out evaluation, and local serving in a single Python and Docker workspace. It adapts existing pretrained open-weight models rather than training a foundation model from scratch.",
          "The repository also hosts Rey, an experimental assistant interface with explicit skill guidance for chat, coding, learning, writing, planning, and research. Skills adjust response instructions without granting tool or network access.",
        ],
      },
      {
        id: "how-it-works",
        heading: "How it works",
        paragraphs: [
          "Every stage is separated by explicit artifacts and checksum manifests so training runs never overwrite the runtime default or leak holdout data into preprocessing.",
        ],
        items: [
          "Data preparation ingests licensed sources (Aya, OpenAssistant OASST1 and OASST2, 35 engineering docs, and reusable CC BY arXiv papers) alongside authored QA pairs, then runs privacy screening and exact/near-duplicate removal.",
          "Versioned splits isolate 25,267 training records and 764 validation records across 71 language labels (all fitting a 2,048-token context) from a 756-record frozen holdout that is never tokenized during preparation.",
          "Canonical system prompts are injected consistently, and supervised loss masks keep system and user tokens out of the gradient so only assistant answers and closing tokens contribute to loss.",
          "CPU LoRA runs execute inside non-root, memory-limited Docker containers with network disabled after hash-verified checkpoint downloads. A separate CUDA NF4 QLoRA path prepares Qwen3-4B-Instruct-2507.",
          "Base and tuned checkpoints are evaluated side by side with cross-entropy, functional Python checks, heuristic pass suites, and latency measurements before any adapter can be considered by release gates.",
        ],
      },
      {
        id: "models-and-status",
        heading: "Models and measured status",
        paragraphs: [
          "Both small-model CPU experiments have completed offline evaluation. The larger Qwen3-4B multilingual candidate has passed schema, tokenizer, and real PyTorch CPU collator batch checks ([1, 260] input shape, 25 supervised tokens, zero schema errors), while GPU fine-tuning and independent quality evaluation remain pending.",
        ],
        table: {
          headers: ["Model", "Adaptation", "Role", "Status"],
          rows: [
            ["SmolLM2-135M-Instruct", "CPU LoRA", "General assistant", "Completed (val CE 3.56 → 2.86)"],
            ["Qwen2.5-Coder-0.5B-Instruct", "CPU LoRA", "Coding & repair", "Completed (format 3/8 → 8/8)"],
            ["Qwen3-4B-Instruct-2507", "CUDA QLoRA", "Multilingual multi-turn", "Preflight passed; GPU run pending"],
          ],
        },
      },
      {
        id: "inference-and-security",
        heading: "Local inference and security boundaries",
        paragraphs: [
          "Inference runs through an interactive terminal, VS Code tasks, Ollama for local Qwen3-4B baselines, or a bounded loopback HTTP API (/healthz and /v1/chat/completions) authenticated with a bearer token. Payloads, prompts, and output lengths are strictly capped with a single active generation at a time.",
          "Public web and Wikipedia retrieval (36 selectable editions) is disabled by default. When explicitly enabled, retrieved excerpts are treated as untrusted evidence with clear source attribution.",
        ],
        items: [
          "Pinned Hugging Face revisions, safetensors weights, SHA-256 verification, and disabled remote code execution.",
          "Non-root containers with no elevated privileges and network disabled during training and evaluation.",
          "No automatic adapter promotion; src/release_gate.py blocks promotion until semantic, safety, coding, and latency gates pass.",
        ],
      },
    ],
    modified: "2026-12-24",
  },
  {
    slug: "mcp-lens",
    path: "/case-studies/mcp-lens",
    name: "MCP Lens",
    summary:
      "Self-hosted Rust MCP gateway for tracing tool calls, attributing costs, and monitoring multiple servers with OpenTelemetry, SQLite, and Prometheus.",
    repoUrl: "https://github.com/ReyanshDixit/mcp-lens",
    seoTitle: "MCP Lens Case Study | Reyansh Dixit",
    seoDescription:
      "Architecture and observability design for MCP Lens, a self-hosted Rust gateway for Model Context Protocol tracing, SQLite cost tracking, and live metrics.",
    lead:
      "A single-binary Rust gateway that accepts Streamable HTTP Model Context Protocol sessions, routes each session to stdio or HTTP downstreams, and emits correlated OpenTelemetry traces, integer micro-cent cost events, and Prometheus metrics.",
    architectureImage: {
      src: "/media/case-studies/mcp-lens-architecture.svg",
      alt: "MCP Lens gateway architecture diagram showing Streamable HTTP client traffic entering an Axum listener, per-server rmcp routing to stdio or HTTP downstreams, tracing and checked integer cost calculation, and export to OTLP, SQLite, and Prometheus.",
      caption:
        "Request, tracing, and cost-attribution flow inside the four-crate Rust gateway workspace.",
    },
    gallery: [
      {
        src: "/media/case-studies/mcp-lens-summary.png",
        alt: "MCP Lens server-rendered Summary dashboard showing total calls, total cost, p95 latency, failures, timeouts, and 5-minute calls and cost SVG charts.",
        caption:
          "Summary dashboard rendered server-side with zero JavaScript: KPIs and 5-minute bucket SVG charts.",
      },
      {
        src: "/media/case-studies/mcp-lens-calls.png",
        alt: "MCP Lens Calls explorer with filters for server, tool, trace ID, status, and epoch-millisecond time bounds.",
        caption:
          "Filterable tool-call log linking each invocation to its trace hierarchy and pricing breakdown.",
      },
      {
        src: "/media/case-studies/mcp-lens-cost.png",
        alt: "MCP Lens Cost breakdown view grouped by server with total USD cost rounded using checked integer arithmetic.",
        caption:
          "Time-bounded cost attribution grouped by server, tool, and caller identity.",
      },
    ],
    sections: [
      {
        id: "what-it-is",
        heading: "What it is",
        paragraphs: [
          "When AI agents invoke tools over the Model Context Protocol (MCP), standard application logs rarely capture caller metadata, routed downstream server, tool outcome, latency, and cost together. MCP Lens sits transparently between MCP clients and one or more downstream servers so platform, AI, and SRE teams can observe tool traffic without a hosted control plane.",
          "The workspace enforces safe Rust (#[forbid(unsafe_code)]) across four focused crates: mcp-lens-core, mcp-lens-gateway, mcp-lens-storage-sqlite, and mcp-lens-ui. Everything serves from one listener alongside /healthz, /readyz, and /metrics.",
        ],
      },
      {
        id: "how-it-works",
        heading: "How it works",
        paragraphs: [
          "Clients connect via Streamable HTTP to /mcp/{server_name} (or bare /mcp when a single server is enabled). Unknown or disabled routes return 404 and unavailable servers return 503 before creating a session.",
        ],
        items: [
          "Session routing uses independent rmcp StreamableHttpService managers per downstream server, supporting both managed stdio child processes and Streamable HTTP endpoints.",
          "On each tools/call, the gateway extracts asserted caller identity and W3C traceparent/tracestate/baggage context, starts a child OpenTelemetry span with a unique invocation UUID (mcp.tool.call.id), and injects updated context into downstream requests.",
          "When the call finishes (success, tool error, JSON-RPC error, or timeout), the original response is returned unchanged while spans export asynchronously to an OTLP collector and SQLite.",
          "An asynchronous cost engine applies explicit downstream _meta.cost annotations first, then configured Token, Fixed, or Duration pricing models, and persists CostEvent rows alongside Prometheus counters.",
          "The server-rendered Maud dashboard (/, /calls, /calls/{id}, /servers, /cost) serves pure HTML and inline SVG charts with a strict default-src 'none' Content Security Policy and zero JavaScript.",
        ],
      },
      {
        id: "exact-cost-math",
        heading: "Exact integer cost arithmetic",
        paragraphs: [
          "Floating-point drift is avoided entirely. Every persisted per-event cost is stored as a signed 64-bit integer in micro-cents where 1 USD = 100,000,000 (10⁸) micro-cents. Intermediate multiplications and aggregate sums use checked i128 arithmetic with round-half-up rounding so totals never silently overflow or clamp.",
        ],
        table: {
          headers: ["Pricing model", "Basis", "Example rate"],
          rows: [
            ["Annotation", "Downstream _meta.cost", "Takes precedence over configured rates"],
            ["Token", "Prompt & completion tokens", "$3/M prompt + $15/M completion"],
            ["Fixed", "Per completed tool call", "100,000 µ¢ ($0.001) per call"],
            ["Duration", "Elapsed milliseconds", "$0.05 / second"],
          ],
        },
      },
      {
        id: "architecture-crates",
        heading: "Workspace structure and boundaries",
        paragraphs: [
          "The gateway is built for self-hosted operation behind an operator-managed TLS reverse proxy. It explicitly scopes itself to observability and cost attribution rather than authentication, authorization, or invoice-grade accounting.",
        ],
        table: {
          headers: ["Crate", "Responsibility"],
          rows: [
            ["mcp-lens-core", "MCP protocol & transports, W3C propagation, checked pricing math, storage traits"],
            ["mcp-lens-gateway", "Axum listener, strict TOML config validation, routing, probes, lifecycle"],
            ["mcp-lens-storage-sqlite", "Embedded migrations, transactions, pricing cache, retention, aggregations"],
            ["mcp-lens-ui", "Zero-JS Maud SSR dashboard, filtering, formatting, trace hierarchy"],
          ],
        },
      },
    ],
    modified: "2026-12-23",
  },
  {
    slug: "stationpulse",
    path: "/case-studies/stationpulse",
    name: "StationPulse",
    summary: "Simulation-only EV battery allocation, custody, and station-fault recovery software with audited, bounded agent actions.",
    repoUrl: "https://github.com/ReyanshDixit/StationPulse",
    seoTitle: "StationPulse Case Study | Reyansh Dixit",
    seoDescription: "Case study of StationPulse, a simulation-only EV battery allocation and custody system with bounded recovery actions, HMAC provenance, and 339 offline tests.",
    lead: "A local, simulation-only prototype for EV battery allocation and custody at charging stations, where every recovery action is bounded, audited, and verified before it can take effect. It does not control real equipment.",
    architectureImage: {
      src: "/media/case-studies/stationpulse-architecture.svg",
      alt: "StationPulse architecture showing simulated station telemetry, battery allocation and custody, a bounded recovery agent, and an HMAC-signed audit trail.",
      caption: "Simulated station state flows through allocation and custody checks, bounded recovery actions, and keyed audit provenance.",
    },
    sections: [
      {
        id: "what-it-is",
        heading: "What it is",
        paragraphs: [
          "StationPulse models how an EV battery-swap station allocates charged batteries, tracks custody of each unit, and recovers from station faults. It is deliberately simulation-only: no real chargers, batteries, or station hardware are connected or controlled.",
          "The interesting engineering problem is trust. Automated recovery is only useful if every action is bounded by policy, recorded in an audit trail, and provable after the fact.",
        ],
      },
      {
        id: "how-it-works",
        heading: "How it works",
        paragraphs: ["Fault-injection presets and forced verification actions are gated behind an explicit demo mode that is off by default, enforced at both the handler and database-trigger level, with audited rejections."],
        items: [
          "Keyed HMAC-SHA256 provenance signs custody records, with an external anchor hook so tampering is detectable outside the database.",
          "OIDC authorization-code flow with PKCE (S256), zero-dependency implementation, session rotation, and Secure cookies; tenant registry validated at startup.",
          "Read-only equipment adapter with no actuation method, plus a hardware-in-the-loop simulator, keeping the simulation boundary explicit in code.",
          "Structured adapter-failure events and a metrics endpoint for observability; deployed mode requires a recorded, host-bound approval and loopback-only binding behind a same-host TLS proxy.",
        ],
      },
      {
        id: "verification",
        heading: "Verification",
        paragraphs: ["The full offline suite passes 339 of 339 tests, including mock hosted-provider and mock IdP harnesses, an axe-core accessibility scan with zero violations, and disaster-recovery chaos tests. Live hosted inference, physical equipment certification, and production deployment remain explicitly unverified and are tracked in an audit gate document rather than claimed."],
        table: {
          headers: ["Area", "Evidence", "Status"],
          rows: [
            ["Offline test suite", "339/339 tests", "Passing"],
            ["Accessibility", "axe-core scan, 0 violations", "Verified locally"],
            ["Equipment control", "Read-only adapter, HIL simulator", "Simulation only"],
            ["Public deployment", "Approval contract, loopback bind", "Blocked on host/approver"],
          ],
        },
      },
    ],
    modified: "2026-12-31",
  },
  {
    slug: "shopgrade",
    path: "/case-studies/shopgrade",
    name: "ShopGrade",
    summary: "Full-stack e-commerce storefront with a 7,200-product catalog, hybrid search, and Grade, a tool-using AI concierge.",
    repoUrl: "https://github.com/ReyanshDixit/shopGrade",
    seoTitle: "ShopGrade Case Study | Reyansh Dixit",
    seoDescription: "Case study of ShopGrade: Next.js and Prisma storefront, 7,200 products, hybrid tsvector and pgvector search, and the Grade AI concierge with order tools.",
    lead: "A production-shaped e-commerce platform where a 7,200-product catalog, hybrid lexical-plus-vector search, and a strict-scope AI concierge named Grade work over the same Postgres data, so answers, prices, and orders never drift apart.",
    architectureImage: {
      src: "/media/case-studies/shopgrade-architecture.svg",
      alt: "ShopGrade architecture showing the Next.js storefront, a 7,200-product catalog, hybrid tsvector and pgvector search, and the Grade agent with order tools.",
      caption: "Storefront, catalog, hybrid search, and the Grade concierge share one Postgres source of truth.",
    },
    sections: [
      {
        id: "what-it-is",
        heading: "What it is",
        paragraphs: [
          "ShopGrade is a Next.js 15 and React 19 storefront backed by PostgreSQL with pgvector, Prisma, Redis/BullMQ workers, and Meilisearch. The catalog holds 7,200 products across Fashion, Electronics, Furniture, and Home, each with variants for color, size, or storage and type-matched product imagery.",
          "Grade, the ShopGrade Concierge, is a tool-using agent with a strict shopping scope: it searches the catalog, reads product details, estimates shipping, places orders, and reports order status, and it refuses off-topic requests such as writing code or general trivia.",
        ],
      },
      {
        id: "how-it-works",
        heading: "How it works",
        paragraphs: ["Search combines Postgres full-text ranking with pgvector cosine similarity, fused with reciprocal rank fusion, so exact model names and natural-language queries both land on the right category."],
        items: [
          "Provider abstraction runs Grade on Ollama locally or OpenRouter/NVIDIA NIM in hosted mode, selected by environment, with deterministic tool-call fallback when no model is configured.",
          "Orders are real database rows with a status machine from placed to delivered, streamed to the account page over server-sent events with a live tracking timeline.",
          "Auth.js Google sign-in plus email/password with Argon2id, role-based access control, and order queries scoped strictly by session user.",
          "A 50-query search evaluation harness measures Recall@10, MRR, and NDCG against category expectations, currently at 1.000 on offline category routing.",
        ],
      },
      {
        id: "verification",
        heading: "Verification",
        paragraphs: ["The Vitest suite passes 237 of 237 tests across agent tools, provider fallback, RBAC, catalog validation, and search. Live seeding on a local Docker stack synced all 7,200 products into Postgres and Meilisearch with health checks green."],
        table: {
          headers: ["Area", "Evidence", "Status"],
          rows: [
            ["Catalog", "7,200 products, 36 categories", "Seeded and indexed"],
            ["Search eval", "Recall@10 / MRR / NDCG 1.000 offline", "Category routing"],
            ["Agent", "6 tools, strict scope protocol", "Mocked + deterministic tests"],
            ["Test suite", "237/237 Vitest", "Passing"],
          ],
        },
      },
    ],
    modified: "2026-12-31",
  },
];

export function caseStudyByPath(path: string): ProjectCaseStudy | undefined {
  const clean = path.replace(/\/+$/, "");
  return projectCaseStudies.find((item) => item.path === clean);
}
