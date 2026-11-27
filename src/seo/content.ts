export interface InsightSection {
  heading: string;
  paragraphs: string[];
  items?: string[];
}

export interface InsightPage {
  slug: string;
  title: string;
  description: string;
  answer: string;
  pillar?: string;
  sections: InsightSection[];
  sources: { label: string; url: string }[];
}

const commonSources = {
  mcp: { label: "Model Context Protocol documentation", url: "https://modelcontextprotocol.io/docs" },
  ollama: { label: "Ollama documentation", url: "https://docs.ollama.com/" },
  langchain: { label: "LangChain retrieval documentation", url: "https://python.langchain.com/docs/concepts/retrieval/" },
  n8n: { label: "n8n workflow documentation", url: "https://docs.n8n.io/" },
  openapi: { label: "OpenAPI specification", url: "https://spec.openapis.org/oas/latest.html" },
};

export const insightPages: InsightPage[] = [
  {
    slug: "local-first-ai",
    title: "Local-First AI Engineering Guide",
    description: "A practical guide to local-first AI systems, private inference, deployment boundaries, and maintainable application architecture.",
    answer: "Local-first AI keeps documents, indexes, and inference close to the user or organization. It is useful when privacy, predictable operation, or offline access matters. A reliable implementation still needs explicit model limits, secure local storage, observable retrieval, reproducible configuration, and a documented path for updates and backups.",
    sections: [
      { heading: "What belongs on the local boundary?", paragraphs: ["The local boundary should contain the data and processing that must remain private. A common design keeps original documents, parsed chunks, embeddings, and the vector index on the same controlled machine. External services receive information only when the owner has deliberately enabled them."] },
      { heading: "Architecture checklist", paragraphs: ["A maintainable local AI application separates ingestion, retrieval, model execution, and interface code. This makes each stage testable and allows a model or vector store to be replaced without rewriting the full product."], items: ["Record model and embedding versions", "Keep document and index backups together", "Expose retrieved evidence alongside answers", "Apply resource and request limits", "Provide a clear data deletion path"] },
      { heading: "When local inference is a good fit", paragraphs: ["Local inference is strongest for private document search, internal drafting, offline tools, and controlled prototypes. Cloud models can remain an optional route when the user needs a capability that the local model cannot provide."] },
    ],
    sources: [commonSources.ollama],
  },
  {
    slug: "local-first-ai/ollama-architecture",
    pillar: "local-first-ai",
    title: "Ollama Architecture for a Local AI Application",
    description: "How to separate an Ollama runtime, application API, retrieval layer, and browser interface.",
    answer: "A clean Ollama application treats the model runtime as one service behind an application API. The API owns authentication, prompt construction, retrieval, timeouts, and logging. The browser talks to the application API rather than the model runtime directly, which keeps policy and data controls in one testable place.",
    sections: [{ heading: "Recommended boundaries", paragraphs: ["Run Ollama on a private interface, keep model selection in configuration, and let a small application service validate requests. Retrieval should return both text and source metadata so the UI can show why an answer was produced."], items: ["Browser interface", "Application API", "Retrieval and index service", "Ollama model runtime", "Local storage and backups"] }, { heading: "Operational constraints", paragraphs: ["Hardware capacity, model size, context length, and concurrent requests determine latency. Measure these with the actual workload rather than choosing a model from benchmark scores alone."] }],
    sources: [commonSources.ollama],
  },
  {
    slug: "local-first-ai/local-vs-cloud-ai",
    pillar: "local-first-ai",
    title: "Local AI vs Cloud AI for Private Applications",
    description: "A practical comparison of privacy, capability, operations, cost, and deployment trade-offs.",
    answer: "Local AI gives the owner direct control over data flow and availability, while cloud AI usually offers broader model capability and managed scaling. The correct choice depends on the sensitivity of the data, required model quality, available hardware, maintenance capacity, and whether the application must work without an internet connection.",
    sections: [{ heading: "Decision table", paragraphs: ["Choose local execution when data control and offline operation dominate. Choose managed cloud inference when model capability, elastic concurrency, and reduced infrastructure work dominate. A hybrid route can keep retrieval local while sending only approved context to an external model."] }, { heading: "Evaluation questions", paragraphs: ["Document where raw data, retrieved context, prompts, logs, and generated answers are stored. Then test representative workloads for quality, latency, failure recovery, and total operating cost."] }],
    sources: [commonSources.ollama],
  },
  {
    slug: "local-first-ai/ollama-troubleshooting",
    pillar: "local-first-ai",
    title: "Troubleshooting Ollama Connection and Memory Errors",
    description: "A repeatable diagnostic sequence for connection, model loading, context, and memory failures.",
    answer: "Start by confirming that the Ollama service is running and reachable from the application host. Then isolate model loading from application logic, reduce context and concurrency, inspect available memory, and reproduce the failing request directly against the local API. Record the model tag, runtime version, request size, and error output.",
    sections: [{ heading: "Diagnostic order", paragraphs: ["Test one boundary at a time so a frontend error is not mistaken for a model runtime problem."], items: ["Check the service process and listening address", "List installed model tags", "Send a minimal direct request", "Measure RAM or VRAM during model load", "Reduce context length and concurrent requests", "Re-enable application layers one by one"] }, { heading: "Verification", paragraphs: ["A fix is verified when the minimal request and the real application request both succeed repeatedly under the expected resource limit."] }],
    sources: [commonSources.ollama],
  },
  {
    slug: "rag-pipelines",
    title: "RAG Pipeline Engineering Guide",
    description: "A grounded guide to ingestion, chunking, embeddings, retrieval, citations, evaluation, and privacy in RAG systems.",
    answer: "A retrieval-augmented generation pipeline indexes approved source material, retrieves the passages most relevant to a question, and gives those passages to a language model with source metadata. Reliable RAG depends on document parsing, chunk boundaries, embedding consistency, retrieval evaluation, citation rendering, access controls, and an explicit fallback when evidence is insufficient.",
    sections: [{ heading: "The pipeline stages", paragraphs: ["Treat ingestion, indexing, retrieval, and answer generation as separate stages with stored metadata and tests."], items: ["Parse documents and preserve page or section metadata", "Create coherent chunks with controlled overlap", "Embed and index with a recorded model version", "Retrieve and optionally rerank candidates", "Generate only from approved evidence", "Return citations and an insufficient-evidence response"] }, { heading: "Evaluation", paragraphs: ["Build a small question set from the real documents. Evaluate whether the correct evidence appears before evaluating answer style. This separates retrieval failures from generation failures."] }, { heading: "Privacy", paragraphs: ["Per-tenant namespaces, authorization checks before retrieval, deletion workflows, and audit logs are application requirements. A vector database does not provide tenant isolation automatically."] }],
    sources: [commonSources.langchain],
  },
  {
    slug: "rag-pipelines/chunking-strategies",
    pillar: "rag-pipelines",
    title: "RAG Chunking Strategies for PDFs and Knowledge Bases",
    description: "How fixed, recursive, semantic, and structure-aware chunking affect retrieval quality.",
    answer: "Chunking should preserve the smallest passage that answers a likely question without losing necessary context. Structure-aware splitting works well for headings, clauses, tables, and pages. Fixed or recursive splitting is simpler and reproducible. Semantic splitting can help irregular prose, but it adds model dependence and needs evaluation against real retrieval questions.",
    sections: [{ heading: "Choose with evidence", paragraphs: ["Start with headings and paragraph boundaries, store page metadata, and compare candidate strategies on a fixed question set. Overlap should recover context at boundaries without duplicating most of the index."] }, { heading: "Tables and scanned PDFs", paragraphs: ["Tables often need a dedicated representation that repeats headers. Scanned PDFs require OCR quality checks before any chunking strategy can retrieve reliable text."] }],
    sources: [commonSources.langchain],
  },
  {
    slug: "rag-pipelines/vector-vs-hybrid-search",
    pillar: "rag-pipelines",
    title: "Vector Search vs Hybrid Search for RAG",
    description: "Compare semantic vector retrieval with combined lexical and semantic retrieval.",
    answer: "Vector search retrieves passages with similar meaning, while lexical search is strong for exact names, identifiers, and uncommon terms. Hybrid retrieval combines both result sets and usually needs a consistent fusion or reranking method. The best approach is the one that retrieves the correct evidence for the application’s real questions.",
    sections: [{ heading: "When hybrid retrieval helps", paragraphs: ["Product codes, policy numbers, names, and exact error messages often benefit from lexical matching. Natural-language questions and paraphrases benefit from semantic embeddings."] }, { heading: "Measure retrieval first", paragraphs: ["Track recall at a small candidate count, the rank of the first correct passage, and the proportion of queries with no sufficient evidence."] }],
    sources: [commonSources.langchain],
  },
  {
    slug: "rag-pipelines/citation-troubleshooting",
    pillar: "rag-pipelines",
    title: "Fixing Incorrect Page Citations in a RAG Pipeline",
    description: "A diagnostic guide for broken page metadata, chunk provenance, and citation rendering.",
    answer: "Incorrect page citations usually begin during parsing or chunk creation. Preserve a stable document ID and page number on every chunk, never reconstruct provenance from generated text, and return citation metadata directly with retrieved passages. Test multi-page documents, repeated headers, empty pages, and OCR output before changing the language-model prompt.",
    sections: [{ heading: "Trace one chunk", paragraphs: ["Select a retrieved chunk and follow its document ID and page metadata from parser output through the vector record, retrieval response, API serialization, and interface rendering."] }, { heading: "Regression cases", paragraphs: ["Keep fixtures for a text PDF, scanned PDF, repeated header, table, and a passage that crosses a page boundary."] }],
    sources: [commonSources.langchain],
  },
  {
    slug: "model-context-protocol",
    title: "Model Context Protocol Implementation Guide",
    description: "A practical guide to MCP servers, tools, resources, transports, validation, secrets, and testing.",
    answer: "Model Context Protocol gives AI applications a standard way to discover and call external tools and read contextual resources. A production MCP server needs narrow tool contracts, validated inputs, bounded outputs, environment-based secrets, clear errors, transport configuration, and tests that exercise both discovery and real tool execution.",
    sections: [{ heading: "Design the contract", paragraphs: ["A tool name and description should identify one concrete action. Its input schema should reject ambiguous values before an external API is called."], items: ["Use narrow, verb-led tool names", "Validate types and required fields", "Apply timeouts and response-size limits", "Keep secrets outside generated source", "Return errors that help the caller recover"] }, { heading: "Test discovery and execution", paragraphs: ["Verify that the client can list the server’s capabilities, validate an expected call, handle an invalid call, and recover from an upstream timeout."] }],
    sources: [commonSources.mcp],
  },
  {
    slug: "model-context-protocol/openapi-to-mcp",
    pillar: "model-context-protocol",
    title: "Converting an OpenAPI Operation into an MCP Tool",
    description: "Map OpenAPI operations, parameters, authentication, and responses into safe MCP contracts.",
    answer: "Convert one OpenAPI operation at a time. Use the operation identifier or a normalized verb-and-resource name, map path, query, header, and body parameters into a validated schema, keep authentication in environment configuration, and bound the upstream response before returning it to the model client.",
    sections: [{ heading: "Mapping sequence", paragraphs: ["Resolve referenced schemas before generating code and preserve required fields, enums, formats, and descriptions."], items: ["Select an operation", "Resolve request schemas", "Separate public inputs from secret configuration", "Generate the tool contract", "Add timeout and response limits", "Test expected and invalid calls"] }, { heading: "Security boundary", paragraphs: ["Generated code must not contain copied API keys. Restrict hostnames and operations when the server will run with privileged credentials."] }],
    sources: [commonSources.openapi, commonSources.mcp],
  },
  {
    slug: "model-context-protocol/mcp-vs-functions",
    pillar: "model-context-protocol",
    title: "MCP Tools vs Provider Function Calling",
    description: "Compare portable MCP servers with provider-specific function or tool calling.",
    answer: "Provider function calling defines tools inside one model API request. MCP exposes tools and resources through a reusable client-server protocol. Function calling can be simpler inside a single provider integration, while MCP is useful when the same capability should be discovered and used by multiple compatible clients.",
    sections: [{ heading: "Portability and ownership", paragraphs: ["MCP places the capability contract at a server boundary. Provider tools place it inside application code that calls a specific model API. Both still require authentication, validation, authorization, and audit decisions."] }, { heading: "Selection questions", paragraphs: ["Choose based on supported clients, transport requirements, deployment ownership, latency, and whether resources or prompts need to be exposed alongside tools."] }],
    sources: [commonSources.mcp],
  },
  {
    slug: "model-context-protocol/mcp-debugging",
    pillar: "model-context-protocol",
    title: "Debugging MCP Tool Discovery and Execution",
    description: "Diagnose startup, transport, schema, environment, and upstream API failures in MCP servers.",
    answer: "Separate discovery failures from execution failures. First run the server directly and inspect its standard error output. Then confirm the client command, working directory, environment variables, and transport. After tools appear, call one minimal tool input and trace validation, network access, timeout behavior, and response serialization.",
    sections: [{ heading: "Discovery checklist", paragraphs: ["A client cannot discover tools when the server exits, writes protocol data to the wrong stream, starts from the wrong directory, or lacks its runtime dependencies."] }, { heading: "Execution checklist", paragraphs: ["Once discovery works, use a known-safe request. Log structured errors without logging secrets and cap upstream response size."] }],
    sources: [commonSources.mcp],
  },
  {
    slug: "workflow-automation",
    title: "Workflow Automation Engineering Guide",
    description: "How to design observable, retry-safe automations with APIs, webhooks, queues, and human review.",
    answer: "Reliable workflow automation starts with a defined trigger, validated inputs, explicit state transitions, idempotent side effects, bounded retries, and an owner for failures. Visual workflow tools can orchestrate the process, while small services handle domain logic that needs testing, versioning, or stronger security controls.",
    sections: [{ heading: "Design for retries", paragraphs: ["Network calls and webhooks can be delivered more than once. Use idempotency keys or stored operation IDs before creating records, charging payments, or sending irreversible messages."] }, { heading: "Operational visibility", paragraphs: ["Record a run ID, trigger time, current stage, external operation IDs, final result, and a safe error summary. Sensitive payloads should be minimized or redacted."], items: ["Input validation", "Idempotency", "Timeouts", "Bounded retries", "Dead-letter handling", "Human escalation"] }, { heading: "Human review", paragraphs: ["Place approval before high-impact actions such as publishing, deleting, committing code, or contacting a customer. The interface should show the exact proposed action and data."] }],
    sources: [commonSources.n8n],
  },
  {
    slug: "workflow-automation/n8n-vs-custom-code",
    pillar: "workflow-automation",
    title: "n8n vs Custom Code for Workflow Automation",
    description: "Compare a visual workflow orchestrator with a custom service for automation projects.",
    answer: "n8n is useful for visible orchestration, connectors, scheduled jobs, and rapid operational changes. Custom code is useful for complex domain rules, reusable libraries, strict tests, and specialized performance. A maintainable system often uses n8n for orchestration and a versioned API for logic that should not live inside workflow nodes.",
    sections: [{ heading: "Decision criteria", paragraphs: ["Consider who maintains the workflow, how frequently it changes, whether it handles secrets or regulated data, and how failures are tested and replayed."] }, { heading: "Hybrid architecture", paragraphs: ["Keep the workflow readable. Move complicated transformations and authorization decisions into a small service with tests and a stable API contract."] }],
    sources: [commonSources.n8n],
  },
  {
    slug: "workflow-automation/webhook-reliability",
    pillar: "workflow-automation",
    title: "Reliable Webhook Processing for Automations",
    description: "Design webhook receivers that verify senders, acknowledge quickly, deduplicate events, and retry safely.",
    answer: "A reliable webhook endpoint verifies the sender, validates the event, stores or queues it, and acknowledges quickly. Processing happens with an idempotency key so retries do not repeat side effects. Failures use bounded retries and a dead-letter path, while logs preserve event IDs without exposing secret payloads.",
    sections: [{ heading: "Receiver sequence", paragraphs: ["Validate signatures against the raw request body where the provider requires it. Reject stale timestamps, record the event ID, and enqueue accepted work before returning a success response."] }, { heading: "Replay and recovery", paragraphs: ["Operators need a safe way to inspect failed events and replay them after the underlying problem is fixed."] }],
    sources: [commonSources.n8n],
  },
  {
    slug: "workflow-automation/retry-troubleshooting",
    pillar: "workflow-automation",
    title: "Troubleshooting Duplicate Actions in Automated Workflows",
    description: "Find and fix duplicate records, messages, or API actions caused by retries and concurrent runs.",
    answer: "Duplicate automation actions usually occur when a trigger is delivered more than once, a timed-out request actually succeeded, or concurrent workers process the same item. Use the provider’s event ID or a deterministic idempotency key, store it before the side effect, and make the state change atomic where possible.",
    sections: [{ heading: "Trace the duplicate", paragraphs: ["Compare trigger IDs, timestamps, run IDs, retry counters, and upstream response status. A client timeout does not prove the upstream operation failed."] }, { heading: "Verification", paragraphs: ["Replay the same event concurrently and confirm that only one side effect is recorded while every handler returns a safe result."] }],
    sources: [commonSources.n8n],
  },
];

export const insightBySlug = new Map(insightPages.map((page) => [page.slug, page]));

export const pillarPages = insightPages.filter((page) => !page.pillar);

export function relatedInsights(page: InsightPage) {
  const pillar = page.pillar ?? page.slug;
  return insightPages.filter((candidate) => candidate.slug !== page.slug && (candidate.slug === pillar || candidate.pillar === pillar));
}
