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
  evidence?: readonly { label: string; href: string }[];
  gallery?: readonly CaseStudyFigure[];
  sections: readonly CaseStudySection[];
  modified: string;
}

export const projectCaseStudies: readonly ProjectCaseStudy[] = [
  {
    slug: "assistant-finetune",
    path: "/case-studies/assistant-finetune",
    name: "KeyE 0.1 — Fine-tuning Gemma",
    summary: "I trained a multilingual coding assistant for a 16 GB Mac. Its loss fell by 56%, but it still missed the same three prompts.",
    repoUrl: "https://github.com/ReyanshDixit/Finetune-KEYE",
    seoTitle: "KeyE 0.1 | Fine-tuning Gemma 4 E2B | Reyansh Dixit",
    seoDescription: "How I fine-tuned Gemma 4 E2B on 2,070 examples for a local coding assistant and tested whether lower validation loss translated into better generated answers.",
    lead: "Could a small model explain code in several languages on my Intel Mac? I trained KeyE on a free GPU and tested two things separately. How well did it predict the reference answers, and could it solve the tasks on its own?",
    architectureImage: {
      src: "/media/case-studies/keye-architecture.svg",
      alt: "A rank-8 LoRA adapter trains on 2,070 examples. The base and tuned models then face the same 20 held-out examples and five generation prompts.",
      caption: "Both comparisons use the same inputs before and after training. Only the generation test asks the model to write a complete answer.",
    },
    evidence: [
      { label: "Training and evaluation report", href: "https://github.com/ReyanshDixit/Finetune-KEYE/blob/cc0f290a929f9721b9cda2ab8621ea644d4fe2ad/REPORT.md" },
      { label: "Local runtime and model files", href: "https://github.com/ReyanshDixit/Finetune-KEYE/blob/cc0f290a929f9721b9cda2ab8621ea644d4fe2ad/README.md" },
    ],
    sections: [
      {
        id: "what-it-is",
        heading: "A training run that fit on one T4",
        paragraphs: [
          "I wanted to run the assistant locally without paying for each reply. The Mac had 16 GB of memory and six CPU cores, so I split the work between a Tesla T4 for training and the Mac for inference.",
          "I kept the 4-bit Gemma 4 E2B base fixed and trained a small set of extra weights with LoRA. The rank-8 adapter took 259 optimizer steps over 2,070 reviewed examples. Peak GPU memory use was 11.23 GiB.",
        ],
      },
      {
        id: "how-it-works",
        heading: "Two ways to test the same model",
        paragraphs: [
          "For 20 examples I had kept out of training, I gave the model each reference answer one token at a time and scored its predictions for the next token. A lower loss means the expected words became more likely.",
          "Then I gave both versions the same five prompts without showing them the answers. Both handled the identity and Python tasks. Both missed the arithmetic question and the required labels for a poll and a flowchart.",
        ],
        table: {
          headers: ["Test", "Base model", "With LoRA"],
          rows: [
            ["Assistant-token loss on 20 examples", "6.96589", "3.05519"],
            ["Generated answers that passed", "2 of 5", "2 of 5"],
          ],
        },
      },
      {
        id: "models-and-status",
        heading: "Why KeyE stayed a prototype",
        paragraphs: [
          "Loss fell by 56.1%. The five generated answers gave me no evidence that more tasks passed. That sample was too small to estimate general accuracy, so I kept generation quality as a separate release requirement.",
        ],
      },
      {
        id: "inference-and-security",
        heading: "What ran on the Mac",
        paragraphs: [
          "I loaded a Q4 model and a separate per-layer embedding file in llama.cpp with a 2,048-token context. The original export manifest was lost when the free session expired. I could verify the recovered files by hash, but I could not trace every export step back to the checkpoint.",
        ],
      },
    ],
    modified: "2026-12-31",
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
    summary: "An EV battery-swap simulator that keeps a bay offline until a reviewer confirms the latest repair. I tested what happens when the same request arrives 256 times.",
    repoUrl: "https://github.com/ReyanshDixit/StationPulse",
    seoTitle: "StationPulse | EV swap station recovery | Reyansh Dixit",
    seoDescription: "How StationPulse verifies EV battery-swap repairs, rejects stale checks and handles repeated requests in a local simulator with a human reviewer and audit log.",
    lead: "A technician repairs a swap bay twice. The dashboard still shows a passing check from the first repair. Should Operations reopen it? In StationPulse, the second repair needs its own evidence.",
    architectureImage: {
      src: "/media/case-studies/stationpulse-architecture.svg",
      alt: "A fresh check for the current repair goes to a human reviewer and then to Operations. A stale check keeps the simulated bay locked.",
      caption: "A new repair invalidates the previous check. The reviewer must confirm the exact result that Operations uses to close the incident.",
    },
    evidence: [
      { label: "Recovery workflow and simulation limits", href: "https://github.com/ReyanshDixit/StationPulse/blob/f017f7cb8a7b75985cbe305c6cd1391e737ab2f3/README.md" },
      { label: "Closure checks", href: "https://github.com/ReyanshDixit/StationPulse/blob/f017f7cb8a7b75985cbe305c6cd1391e737ab2f3/src/domain/closure-gate.js" },
      { label: "Local HTTP test results", href: "https://github.com/ReyanshDixit/StationPulse/blob/f017f7cb8a7b75985cbe305c6cd1391e737ab2f3/docs/capacity-evidence.json" },
    ],
    sections: [
      {
        id: "what-it-is",
        heading: "What counts as a verified repair?",
        paragraphs: [
          "I built a local simulator for operators and technicians to rehearse fault recovery without connecting to physical equipment. An advisory model can suggest a cause. The application decides which actions are available by checking the incident state and the operator’s role.",
          "The assigned technician records the repair and requests a new check. An authorized reviewer confirms that specific result. If another repair arrives before closure, the earlier confirmation no longer qualifies.",
        ],
      },
      {
        id: "how-it-works",
        heading: "Closing an incident once",
        paragraphs: [
          "Operations can close the incident only after all seven conditions pass. SQLite records the closure and restores bay availability in one transaction. If the write fails, neither change takes effect.",
          "A lost response creates another problem. An operator might click again even though the first request succeeded. A retry with the same request key can return the saved result without writing a second event.",
        ],
      },
      {
        id: "verification",
        heading: "One change from 256 requests",
        paragraphs: [
          "I sent a burst of 256 local HTTP requests with up to 24 in flight. Of the 30 successful responses, only one represented a new change. The audit log gained exactly one event and passed its integrity check.",
        ],
        table: {
          headers: ["Outcome", "Requests", "Effect"],
          rows: [
            ["First write", "1", "One change committed"],
            ["Replay", "29", "Returned the saved result"],
            ["Rate limited", "226", "HTTP 429, no write"],
          ],
        },
      },
      {
        id: "limits",
        heading: "What the test establishes",
        paragraphs: [
          "This run tested duplicate handling on one machine. It did not measure a fleet of stations under load. StationPulse has no control path to a physical charger or battery, and the simulation cannot certify a repair.",
        ],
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
