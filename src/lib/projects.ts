type ProjectId =
  | "epic-agent"
  | "secure-doc-ai"
  | "llm-forge"
  | "agent-flow"
  | "stream-search"
  | "ml-sentinel"
  | "scale-rec";

export interface Project {
  id: ProjectId;
  number: string;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  github: string;
  logo: string;
  cover: string;
  liveUrl?: string;
  featured: boolean;
  languages: { name: string; pct: number }[];
  caseStudy: {
    problem: string;
    solution: string;
    features: string[];
    tech: string[];
    architecture: string;
    development: string;
    challenges: string;
    result: string;
  };
}

const projectCatalog: Project[] = [
  {
    id: "epic-agent",
    number: "01",
    name: "Epic Agent",
    tagline: "Personal AI agent with a face, a voice, and a private chat workspace",
    description:
      "Epic Agent starts on a setup screen where the agent has a face and a name. After that it is a personal AI workspace: email or Google sign-in, voice in English, Hindi, or Hinglish, encrypted provider keys, and a chat that can rotate keys when one fails.",
    tags: ["TypeScript", "React", "Node.js", "HTML"],
    github: "https://github.com/rriyansh/EpicAgent",
    logo: "/projects/epic-agent.svg",
    cover: "/projects/epic-agent.jpg",
    featured: true,
    languages: [
      { name: "HTML", pct: 57 },
      { name: "TypeScript", pct: 29 },
      { name: "CSS", pct: 11 },
      { name: "JavaScript", pct: 3 },
    ],
    caseStudy: {
      problem:
        "A personal agent is usually a blank chat box. The name, face, voice, and API keys live in different places, keys sit in the browser, and one failed key stops the whole conversation.",
      solution:
        "Epic Agent opens on a setup screen: give the agent a name and a face, then choose voice, personality, and look. Sign-in is email and password or Google. Chat runs through a Node server that keeps provider keys encrypted and rotates them when one fails.",
      features: [
        "Starting setup screen with an agent avatar, name, and a five-step wizard",
        "Email and password sign-in, plus Google sign-in",
        "Voice output in English, Hindi, and Hinglish, with speed, pitch, and volume",
        "Personality controls: length, tone, traits, and a wake word",
        "Appearance controls: accent, light or dark mode, wallpaper, density, and font size",
        "Chat workspace with sessions, search, and chat export",
        "Provider keys for Gemini, OpenAI, DeepSeek, and Anthropic Claude",
        "Encrypted key storage, enable or disable, cooldown, and automatic rotation",
        "Desktop terminal limited to an allowlist of safe commands",
        "Device-aware layout, rate limits, and JWT access plus refresh sessions",
      ],
      tech: [
        "HTML",
        "CSS",
        "TypeScript",
        "React",
        "Vite",
        "Node.js",
        "Express",
        "SQLite",
        "JWT",
      ],
      architecture:
        "The face of the product is a single-page client. The first view is the setup wizard. After setup, the same client opens the chat workspace and talks to an Express API. Accounts, profiles, messages, and encrypted API keys live in SQLite. Access and refresh tokens keep the session. The model call stays on the server: it picks an enabled key for the chosen provider, cools a key down after a failure, and tries the next one. A React and TypeScript frontend covers the same sign-in, onboarding, voice, and dashboard flow.",
      development:
        "The setup wizard is the first screen on purpose, so the agent has a face before the chat opens. Voice uses the device speech engine. Keys are encrypted before they are stored and are never rendered back in full. The terminal only accepts a small allowlist, with a timeout and a size cap. Auth routes are rate limited. A health check tells the client whether the server and its keys are ready.",
      challenges:
        "Showing a real starting interface instead of dropping people into an empty chat. Rotating keys without losing the message that was just sent. Keeping a terminal useful while refusing anything outside the allowlist. Supporting both the single-file client and the React app against one backend.",
      result:
        "A personal agent whose first screen shows the face, the name, and the setup steps, then opens a chat workspace with voice, encrypted keys, and automatic rotation. The source is public on GitHub.",
    },
  },
];

const requestedProjects: Project[] = [
  {
    id: "secure-doc-ai",
    number: "02",
    name: "SecureDoc AI",
    tagline: "Guardrailed enterprise RAG pipeline",
    description:
      "Guardrailed enterprise RAG pipeline utilizing semantic boundary chunking, hybrid vector/lexical retrieval (Qdrant + BM25), NeMo guardrails, and automated RAGAS evaluation.",
    tags: ["RAG", "Qdrant", "BM25", "NeMo Guardrails", "RAGAS"],
    github: "https://github.com/rriyansh/SecureDoc-AI.git",
    logo: "/projects/secure-doc-ai.png",
    cover: "/projects/secure-doc-ai.png",
    featured: true,
    languages: [],
    caseStudy: {
      problem:
        "Enterprise document assistants must retrieve useful evidence while limiting prompt-injection risks, unsupported answers, and data leakage across privileged documents.",
      solution:
        "SecureDoc AI is a guardrailed RAG pipeline that chunks documents with semantic boundary chunking, retrieves through hybrid Qdrant vector search plus BM25 lexical search, applies NeMo Guardrails on prompts and answers, and evaluates every response automatically with RAGAS.",
      features: [
        "Semantic boundary chunking for retrieval-ready document passages",
        "Hybrid vector and lexical retrieval with Qdrant and BM25",
        "NeMo Guardrails for prompt-injection and data-leakage protection",
        "Automated RAGAS evaluation for faithfulness, context precision, and answer relevance",
        "Grounded answers with citations back to source documents",
      ],
      tech: ["Qdrant", "BM25", "NeMo Guardrails", "RAGAS", "Semantic chunking", "Python"],
      architecture:
        "Documents are split into semantic boundary chunks, indexed in Qdrant for vector search and in a BM25 index for lexical search. Queries run hybrid retrieval across both indexes, results are reranked, and generation passes through NeMo Guardrails before delivery. RAGAS scores faithfulness, context precision, and relevance on every answer.",
      development:
        "The pipeline combines semantic and hierarchical chunking, hybrid retrieval, NeMo Guardrails, and automated RAGAS evaluation into a single query path guarded at both input and output.",
      challenges:
        "Balancing retrieval recall with grounded, citation-backed answers while preventing unsafe instructions and measuring answer quality consistently across document types.",
      result:
        "An enterprise document-querying system built around hybrid retrieval, guarded generation, and measurable answer quality. Source code is available on GitHub.",
    },
  },
  {
    id: "llm-forge",
    number: "03",
    name: "LLM-Forge",
    tagline: "QLoRA fine-tuning and vLLM inference serving",
    description:
      "Parameter-efficient fine-tuning (QLoRA) and high-throughput inference serving infrastructure using foundation LLMs, bitsandbytes 4-bit quantization, and vLLM with PagedAttention.",
    tags: ["QLoRA", "bitsandbytes", "vLLM", "PagedAttention", "LLM"],
    github: "https://github.com/rriyansh/LLM-Forge.git",
    logo: "/projects/llm-forge.png",
    cover: "/projects/llm-forge.png",
    featured: true,
    languages: [],
    caseStudy: {
      problem:
        "Fine-tuning and serving large foundation models is expensive in GPU memory and compute, making domain adaptation and high-throughput inference impractical on limited infrastructure.",
      solution:
        "LLM-Forge is a parameter-efficient fine-tuning and inference-serving platform. It adapts foundation LLMs with QLoRA using bitsandbytes 4-bit quantization, and serves them at high throughput through vLLM with PagedAttention memory management.",
      features: [
        "Parameter-efficient fine-tuning with QLoRA",
        "bitsandbytes 4-bit quantization for reduced memory footprint",
        "High-throughput inference serving with vLLM",
        "PagedAttention for efficient KV cache memory usage",
        "Foundation LLM adaptation for domain-specific tasks",
      ],
      tech: ["QLoRA", "bitsandbytes", "vLLM", "PagedAttention", "PyTorch", "CUDA"],
      architecture:
        "Training runs QLoRA adapters on quantized foundation models with bitsandbytes 4-bit weights. The adapted model is served by vLLM, which uses PagedAttention to manage KV cache blocks non-contiguously, maximizing throughput and reducing bubble overhead during inference.",
      development:
        "The infrastructure covers quantized parameter-efficient training, adapter checkpointing, and an optimized serving layer with continuous batching for concurrent requests.",
      challenges:
        "Maintaining model quality under 4-bit quantization, stabilizing QLoRA convergence on limited GPU memory, and saturating inference throughput without increasing latency.",
      result:
        "A fine-tuning and inference-serving stack for foundation LLMs that combines QLoRA efficiency with vLLM throughput. Source code is available on GitHub.",
    },
  },
  {
    id: "agent-flow",
    number: "04",
    name: "AgentFlow",
    tagline: "State-driven multi-agent orchestration engine",
    description:
      "State-driven multi-agent orchestration engine built on LangGraph, featuring specialized role delegation, error-recovery state graph loops, and persistent Redis/SQLite checkpointing.",
    tags: ["LangGraph", "Multi-Agent", "Redis", "SQLite", "Orchestration"],
    github: "https://github.com/rriyansh/AgentFlow.git",
    logo: "/projects/agent-flow.png",
    cover: "/projects/agent-flow.png",
    featured: true,
    languages: [],
    caseStudy: {
      problem:
        "Multi-agent systems are hard to coordinate reliably — agents step on each other, failures cascade through graph runs, and state is lost when orchestration restarts.",
      solution:
        "AgentFlow is a state-driven multi-agent orchestration engine built on LangGraph. It delegates work to specialized role-based agents, wraps execution in error-recovery state graph loops, and checkpoints every run persistently in Redis and SQLite.",
      features: [
        "LangGraph state-driven agent orchestration",
        "Specialized role-based agent delegation",
        "Error-recovery state graph loops for failed steps",
        "Persistent checkpointing with Redis and SQLite",
        "Multi-agent workflow automation with resume after failure",
      ],
      tech: ["LangGraph", "LangChain", "Redis", "SQLite", "Python"],
      architecture:
        "Workflows are defined as LangGraph state graphs where nodes are role-specialized agents and edges route control based on shared state. Each transition is checkpointed to Redis (fast) with SQLite as durable backup, so interrupted runs resume exactly where they failed.",
      development:
        "The engine couples LangGraph's graph-based control flow with redundant checkpoint storage and supervised retry loops so agent teams can self-heal from individual failures.",
      challenges:
        "Preventing cascading failures across agent handoffs, keeping checkpoints consistent between Redis and SQLite, and resuming long-running multi-agent runs without duplicating work.",
      result:
        "A resilient multi-agent orchestration engine with role delegation, self-healing graph loops, and durable checkpointing. Source code is available on GitHub.",
    },
  },
  {
    id: "stream-search",
    number: "05",
    name: "StreamSearch",
    tagline: "Low-latency multimodal video search",
    description:
      "Low-latency multimodal video search system mapping live video frames and text queries into a shared CLIP vector space using Apache Kafka streaming and NVIDIA TensorRT acceleration.",
    tags: ["CLIP", "Kafka", "TensorRT", "Video Search", "Multimodal"],
    github: "https://github.com/rriyansh/StreamSearch.git",
    logo: "/projects/stream-search.png",
    cover: "/projects/stream-search.png",
    featured: true,
    languages: [],
    caseStudy: {
      problem:
        "Finding a specific moment in live or recorded video is slow and imprecise when feeds cannot be searched with ordinary language queries.",
      solution:
        "StreamSearch maps live video frames and text queries into a shared CLIP vector space. Apache Kafka streams frames through the pipeline, NVIDIA TensorRT accelerates vision inference, and nearest-neighbor lookup returns matching timestamps at low latency.",
      features: [
        "CLIP joint embedding space for video frames and text queries",
        "Live video frame ingestion and streaming with Apache Kafka",
        "NVIDIA TensorRT-accelerated vision inference",
        "Semantic text-to-video search with timestamp-level results",
        "Low-latency retrieval over streaming video feeds",
      ],
      tech: ["CLIP", "Apache Kafka", "TensorRT", "PyTorch", "Python"],
      architecture:
        "A Kafka topic carries live video frames to a TensorRT-optimized CLIP encoder, which produces frame embeddings stored in a vector index. Text queries are embedded with the same CLIP text encoder and matched against frame embeddings to surface relevant video timestamps.",
      development:
        "The system combines multimodal embedding generation, Kafka streaming infrastructure, TensorRT inference optimization, and vector search into one low-latency pipeline.",
      challenges:
        "Keeping frame ingestion, encoding, and retrieval under sub-second latency while handling continuous high-frame-rate video streams.",
      result:
        "A multimodal video-search system that locates relevant moments in live feeds from natural-language queries. Source code is available on GitHub.",
    },
  },
  {
    id: "ml-sentinel",
    number: "06",
    name: "ML-Sentinel",
    tagline: "Automated MLOps with drift monitoring",
    description:
      "Automated MLOps infrastructure featuring Feast feature store integration, real-time Evidently AI statistical drift monitoring, and trigger-based Kubeflow retraining pipelines.",
    tags: ["MLOps", "Feast", "Evidently AI", "Kubeflow", "Drift Monitoring"],
    github: "https://github.com/rriyansh/ML-Sentinel.git",
    logo: "/projects/ml-sentinel.png",
    cover: "/projects/ml-sentinel.png",
    featured: true,
    languages: [],
    caseStudy: {
      problem:
        "Production ML models degrade silently as data distributions shift, and manual drift detection plus retraining delays the response long after performance has dropped.",
      solution:
        "ML-Sentinel automates MLOps with Feast serving a consistent feature store, Evidently AI monitoring real-time statistical and concept drift, and Kubeflow pipelines that trigger retraining and redeployment the moment performance degrades.",
      features: [
        "Feast feature store for consistent training and inference features",
        "Real-time statistical drift monitoring with Evidently AI",
        "Trigger-based Kubeflow retraining pipelines",
        "Automated model redeployment on drift or performance thresholds",
        "End-to-end model lifecycle and performance tracking",
      ],
      tech: ["Feast", "Evidently AI", "Kubeflow", "Python", "Kubernetes"],
      architecture:
        "Feast supplies identical features to training and inference jobs. Evidently AI continuously profiles production data and model outputs for statistical and concept drift. When drift or degradation crosses a threshold, a Kubeflow pipeline triggers retraining and redeploys the updated model.",
      development:
        "The infrastructure connects feature management, drift evaluation, workflow orchestration, and model lifecycle operations into one automated loop.",
      challenges:
        "Detecting meaningful drift without triggering unnecessary retraining, aligning training/serving feature definitions, and coordinating safe model updates in production.",
      result:
        "An automated MLOps workflow that watches production models and retrains them automatically when data or performance shifts. Source code is available on GitHub.",
    },
  },
  {
    id: "scale-rec",
    number: "07",
    name: "ScaleRec",
    tagline: "Two-tower deep learning recommendation system",
    description:
      "Two-tower deep learning recommendation system combining FAISS approximate nearest neighbor candidate retrieval with multi-stage XGBoost ranking for sub-10ms query execution.",
    tags: ["Two-Tower", "FAISS", "XGBoost", "Recommendation", "ML"],
    github: "https://github.com/rriyansh/ScaleRec.git",
    logo: "/projects/scale-rec.png",
    cover: "/projects/scale-rec.png",
    featured: true,
    languages: [],
    caseStudy: {
      problem:
        "Large catalogs need relevant recommendations instantly — pure neural retrieval lacks ranking precision, while pure ranking models are too slow to score an entire catalog per query.",
      solution:
        "ScaleRec is a two-stage recommender. Two-tower neural networks embed users and items, FAISS approximate nearest neighbor search retrieves a candidate set, and multi-stage XGBoost re-ranks candidates for sub-10ms query execution.",
      features: [
        "Two-tower user and item embedding models",
        "FAISS approximate nearest neighbor candidate retrieval",
        "Multi-stage XGBoost click-through-rate re-ranking",
        "Sub-10ms query execution over large catalogs",
        "High-throughput recommendation serving",
      ],
      tech: ["Two-Tower neural networks", "FAISS", "XGBoost", "PyTorch", "Python"],
      architecture:
        "A retrieval stage embeds users and items in shared vector space and searches a FAISS index for top candidates. A ranking stage scores those candidates with staged XGBoost models to return the final ranked list within the latency budget.",
      development:
        "The design separates high-recall candidate generation from secondary ranking to balance throughput and relevance for real-time recommendation traffic.",
      challenges:
        "Scaling nearest-neighbor retrieval and staged ranking while keeping end-to-end query latency under 10 milliseconds at catalog scale.",
      result:
        "A scalable two-tower recommendation system combining FAISS retrieval with XGBoost ranking for sub-10ms query execution. Source code is available on GitHub.",
    },
  },
];

export const projects = [...projectCatalog, ...requestedProjects];

export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getProjectById = (id: string) => projects.find((p) => p.id === id);
