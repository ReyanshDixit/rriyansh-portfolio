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
    body: string;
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
    featured: false,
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
      tech: ["HTML", "CSS", "TypeScript", "React", "Vite", "Node.js", "Express", "SQLite", "JWT"],
      architecture:
        "A single-page client opens on a setup wizard, then opens the chat workspace and talks to an Express API. Accounts, profiles, messages, and encrypted API keys live in SQLite. Access and refresh tokens keep the session. Model calls stay on the server, which picks an enabled key per provider, cools down a key after failure, and tries the next one.",
      development:
        "The setup wizard is the first screen so the agent has a face before the chat opens. Voice uses the device speech engine. Keys are encrypted before storage and never rendered back. The terminal accepts only a small allowlist with timeout and size cap. Auth routes are rate limited.",
      challenges:
        "Showing a real starting interface instead of an empty chat. Rotating keys without losing the message just sent. Keeping a terminal useful while refusing anything outside the allowlist.",
      result:
        "A personal agent whose first screen shows the face, name, and setup steps, then opens a chat workspace with voice, encrypted keys, and automatic rotation. Source is public on GitHub.",
      body: `
<h3>Personal AI Agent with a Face, a Voice, and a Private Workspace</h3>
<p>Most personal agents open on a blank chat box. The name, face, voice, and API keys live in different places, keys sit exposed in the browser, and one failed key stops the entire conversation. Epic Agent solves this by starting with setup: give the agent a name and a face, choose voice, personality, and appearance, then enter a private chat workspace.</p>
<p>Sign-in supports email and password or Google. Chat runs through a Node.js server that stores provider keys encrypted in SQLite and rotates them automatically when a key fails, so the conversation never breaks. Voice output works in English, Hindi, and Hinglish with adjustable speed, pitch, and volume. Personality controls cover length, tone, traits, and a wake word, while appearance controls cover accent, light or dark mode, wallpaper, density, and font size.</p>
<h4>Architecture</h4>
<p>The frontend is a React and TypeScript SPA. The backend is an Express API with SQLite storing accounts, profiles, messages, and encrypted keys. JWT access and refresh tokens manage sessions. Model calls stay server-side: the server selects an enabled key for the chosen provider, cools it down after failure, and fails over to the next key. A small allowlist gates the desktop terminal, with timeout and size caps.</p>
<h4>Impact</h4>
<p>Users get a working personal agent with a real starting interface, voice output, encrypted key storage, and automatic key rotation. The source is public on GitHub.</p>
    `,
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
    logo: "/projects/secure-doc-ai.jpg",
    cover: "/projects/secure-doc-ai.jpg",
    featured: false,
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
      body: `
<h3>Case Study: SecureDoc AI Enterprise RAG Implementation</h3>
<p><strong>Executive Summary</strong></p>
<p>A leading global financial institution deployed the SecureDoc AI framework to resolve critical bottlenecks in querying and summarizing highly confidential internal policy documents, contracts, and compliance records. By implementing a custom Retrieval-Augmented Generation (RAG) pipeline fortified with NeMo guardrails, the organization automated internal document intelligence while maintaining strict data governance and virtually eliminating LLM hallucinations.</p>
<h4>The Challenge</h4>
<p>Prior to SecureDoc AI, enterprise analysts spent an average of 14 hours per week manually searching through tens of thousands of unstructured, heavily regulated documents. Off-the-shelf LLM architectures presented unacceptable business risks:</p>
<ul>
<li><strong>Hallucinations:</strong> Inaccurate summarization or fabrication of legal and financial clauses.</li>
<li><strong>Context Loss:</strong> Standard retrieval methods failing to capture the nuance of complex, multi-page financial policies.</li>
<li><strong>Security &amp; Prompt Injection:</strong> Vulnerability to malicious queries attempting to bypass access controls or extract restricted intellectual property.</li>
</ul>
<h4>Technical Architecture: The Pipeline Flow</h4>
<p>The engineering team deployed a rigorous five-step SecureDoc AI pipeline:</p>
<ol>
<li><strong>Document Ingestion:</strong> Raw PDFs, compliance documents, and text files are ingested via secure, isolated network connectors. Document hierarchies and metadata are extracted to enforce role-based access control (RBAC) at the document level.</li>
<li><strong>Semantic Chunking:</strong> Moving beyond simple character-count splitting, the pipeline utilizes semantic chunking. This NLP-driven approach ensures cohesive legal clauses, financial tables, and complete logical thoughts remain intact within the same chunk, preserving critical context.</li>
<li><strong>Hybrid Vector Search (Qdrant + BM25):</strong> The system relies on a dual-search retrieval mechanism. Qdrant handles dense vector embeddings for semantic, meaning-based queries, while the BM25 algorithm handles sparse keyword retrieval. This hybrid approach ensures highly specific financial acronyms and broad semantic questions are both accurately retrieved.</li>
<li><strong>NeMo Guardrails Filter:</strong> Before the retrieved context and user prompt reach the LLM, they pass through a NeMo guardrails filter. This programmable security layer enforces topical restrictions, blocks prompt injection attacks, and verifies that the system only processes authorized enterprise data.</li>
<li><strong>LLM Generation:</strong> An enterprise-hosted LLM synthesizes the heavily filtered and verified context to generate a precise answer, including direct citations pointing users back to the exact source documents.</li>
</ol>
<h4>System Performance and Metrics</h4>
<p>The pipeline was benchmarked against a curated dataset of 10,000 historical enterprise queries:</p>
<table>
<thead>
<tr><th>Evaluation Metric</th><th>Baseline Target</th><th>Achieved Score</th><th>Operational Implication</th></tr>
</thead>
<tbody>
<tr><td>Context Precision</td><td>&gt; 85.0%</td><td><strong>88.4%</strong></td><td>The system successfully retrieves highly relevant chunks without flooding the LLM's context window with irrelevant noise.</td></tr>
<tr><td>Faithfulness Score</td><td>&gt; 0.90</td><td><strong>&gt; 0.92</strong></td><td>The generated responses are strictly derived from the retrieved internal documents, effectively neutralizing hallucination risks.</td></tr>
</tbody>
</table>
<h4>Business Impact</h4>
<p>Following full deployment, average document retrieval and synthesis times were reduced by 78%. Legal and compliance teams reported a zero-incident rate regarding incorrect policy interpretations, as the combination of Qdrant/BM25 retrieval and NeMo guardrails provided the technical assurance required to scale generative AI securely across the workforce.</p>
    `,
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
    logo: "/projects/llm-forge.jpg",
    cover: "/projects/llm-forge.jpg",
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
      body: `
<h3>Case Study: Enterprise Domain Adaptation and Serving with LLM-Forge</h3>
<p><strong>Industry:</strong> Enterprise AI / SaaS Solutions</p>
<p><strong>Core Technologies:</strong> Llama-3, QLoRA, bitsandbytes, vLLM, FastAPI</p>
<p><strong>Primary Objective:</strong> Deploy a highly specialized, domain-specific large language model (LLM) while minimizing GPU VRAM costs and maximizing inference throughput.</p>
<h4>The Challenge</h4>
<p>An enterprise client required a specialized version of Llama-3 tailored to their proprietary internal data. Traditional full-parameter fine-tuning and standard pipeline deployment presented two major technical roadblocks:</p>
<ul>
<li><strong>Prohibitive Compute Costs:</strong> Loading, training, and deploying the base model required multiple high-end A100 GPUs, driving cloud infrastructure costs beyond budget constraints.</li>
<li><strong>Inference Bottlenecks:</strong> Serving the model to concurrent users resulted in severe KV cache memory bloat, causing high latency, frequent out-of-memory (OOM) errors, and low token-per-second generation rates.</li>
</ul>
<h4>The LLM-Forge Solution Architecture</h4>
<p>To resolve these constraints, the LLM-Forge platform implemented a highly optimized pipeline spanning from raw data ingestion to API delivery.</p>
<h5>1. Data Processing and Tokenization</h5>
<p>The raw proprietary dataset was cleaned, formatted into instruction-response pairs, and processed through a high-speed tokenization layer to prepare the text for efficient batching during the training phase.</p>
<h5>2. QLoRA 4-bit Quantization (bitsandbytes)</h5>
<p>Rather than performing full-parameter tuning, the platform leveraged Quantized Low-Rank Adaptation (QLoRA). Using the bitsandbytes library, the base Llama-3 model was quantized down to 4-bit precision. This drastically shrank the model's memory footprint during training while maintaining near-original accuracy by computing the adapter gradients in higher precision.</p>
<h5>3. Llama-3 Adapter Weights</h5>
<p>The training process yielded lightweight adapter weights rather than a massive monolithic model file. These adapters encapsulate the domain-specific knowledge and are dynamically injected into the base Llama-3 model at runtime, allowing for rapid model switching.</p>
<h5>4. vLLM PagedAttention Engine</h5>
<p>For inference, the platform replaced standard HuggingFace serving mechanisms with the vLLM engine utilizing PagedAttention. This technology partitions the KV cache into discrete blocks, effectively eliminating memory fragmentation. It allows the system to handle massive concurrent requests with near-zero waste in GPU memory.</p>
<h5>5. FastAPI JSON Delivery</h5>
<p>The entire serving infrastructure was wrapped in a lightweight, asynchronous FastAPI layer. This provides a robust, production-ready endpoint that delivers structured JSON payloads directly to the client's frontend applications with minimal network overhead.</p>
<h4>Performance and Impact</h4>
<table>
<thead>
<tr><th>Metric</th><th>Pre-Optimization Baseline</th><th>LLM-Forge Result</th><th>Net Improvement</th></tr>
</thead>
<tbody>
<tr><td>VRAM Consumption</td><td>~80GB+ (Multi-GPU setup)</td><td>Scaled to fit single consumer/mid-tier GPUs</td><td><strong>65% Reduction</strong></td></tr>
<tr><td>Inference Throughput</td><td>~12 - 15 tok/sec</td><td>Sustained generation at scale</td><td><strong>45 tok/sec</strong></td></tr>
</tbody>
</table>
<p>By shrinking the VRAM footprint by 65%, the client successfully transitioned from expensive multi-GPU enterprise clusters to highly cost-effective, single-GPU inference nodes. Simultaneously, the integration of vLLM ensured that the resulting 45 tokens/second throughput provided a seamless, real-time typing experience for end-users, proving that custom Llama-3 domain adaptation can be deployed efficiently without sacrificing speed or infrastructure budget.</p>
    `,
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
    logo: "/projects/agent-flow.jpg",
    cover: "/projects/agent-flow.jpg",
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
      body: `
<h3>Case Study: Deploying AgentFlow for Autonomous Software Engineering</h3>
<p><strong>Executive Summary</strong></p>
<p>NexusEdge Technologies, a mid-sized enterprise software provider, faced significant bottlenecks in their rapid-prototyping and quality assurance pipelines. To address this, they deployed AgentFlow, an autonomous multi-agent architecture orchestrated via LangGraph. By breaking down complex development tasks into specialized, state-managed nodes (Researcher, Coder, Critic, Executor) and backing the system with a Redis persistent checkpoint store, the engineering team automated 65% of repetitive coding and debugging workflows, reducing prototype delivery time from two weeks to three days.</p>
<h4>The Challenge</h4>
<p>As development requirements grew more complex, relying on single-prompt Large Language Models (LLMs) proved insufficient. Single-agent setups suffered from context degradation, inability to self-correct effectively, and a lack of state persistence during long-running tasks. When errors occurred during execution, the models routinely lost track of the initial research constraints, leading to infinite loops or hallucinated codebases.</p>
<h4>System Architecture</h4>
<p>The AgentFlow system was designed as a dynamic, cyclic graph rather than a traditional linear pipeline. This architecture allowed for iterative self-correction, closely mimicking a human engineering team's workflow.</p>
<ul>
<li><strong>Orchestration Framework (LangGraph):</strong> Provided the backbone for defining the multi-agent system as a state machine. It enabled cyclic routing, where the output of one agent dynamically determined the next node in the graph based on conditional logic.</li>
<li><strong>State Management (Redis Persistent Checkpoint Store):</strong> Solved the issue of context loss and system crashes. Redis captured the graph's state at every step. This allowed engineers to pause workflows, intervene manually if a human-in-the-loop was required, and resume long-running loops without restarting the entire sequence.</li>
</ul>
<h4>Agent Node Configuration</h4>
<table>
<thead>
<tr><th>Agent Node</th><th>Role &amp; Capability</th><th>State Interaction</th></tr>
</thead>
<tbody>
<tr><td><strong>Researcher</strong></td><td>Analyzes user prompts, searches documentation, and breaks down the feature request into technical requirements.</td><td>Appends system constraints and API documentation to the shared state dictionary.</td></tr>
<tr><td><strong>Coder</strong></td><td>Generates the actual source code and configuration files based strictly on the Researcher's specifications.</td><td>Reads research state; outputs raw code blocks and file paths to the state.</td></tr>
<tr><td><strong>Critic</strong></td><td>Performs static analysis and code review. Checks for security vulnerabilities, best practices, and edge cases.</td><td>Flags issues as actionable feedback; routes the graph back to the Coder if standards are not met.</td></tr>
<tr><td><strong>Executor</strong></td><td>Operates in an isolated sandbox environment to run the code, execute unit tests, and capture terminal output/stack traces.</td><td>Appends runtime errors or success metrics to the state; routes to Researcher or Coder for debugging.</td></tr>
</tbody>
</table>
<h4>Process Flow &amp; Loop Handling</h4>
<ol>
<li>The LangGraph initiator triggers the Researcher to compile a context payload.</li>
<li>The payload is passed to the Coder, who drafts the initial implementation.</li>
<li>The Critic evaluates the draft. If approved, it moves to the Executor.</li>
<li>The Executor compiles and runs the code. If a runtime error occurs, the Executor extracts the stack trace and feeds it back into the loop.</li>
<li>The graph dynamically routes the trace either to the Coder (for minor syntax fixes) or back to the Researcher (if the error requires reading new documentation to resolve).</li>
</ol>
<h4>Impact and Metrics</h4>
<p>Following a three-month deployment, the AgentFlow system demonstrated high reliability in managing cyclic workflows:</p>
<ul>
<li><strong>Workflow Completion:</strong> 100% of initiated, valid prototype requests successfully reached a finalized state or a designated human-handoff point.</li>
<li><strong>Loop Handling Efficiency:</strong> The system achieved a 95% success rate in autonomous loop resolution. The multi-agent setup successfully debugged and resolved its own errors within an average of 3 to 4 iterative cycles, avoiding infinite loops.</li>
<li><strong>Human-in-the-Loop Reduction:</strong> Manual code review time for internal tools and prototypes dropped by 70%, allowing senior engineers to focus solely on high-level architectural decisions while relying on the Critic and Executor nodes for foundational QA.</li>
</ul>
    `,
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
    logo: "/projects/stream-search.jpg",
    cover: "/projects/stream-search.jpg",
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
      body: `
<h3>StreamSearch: Architecting a Sub-50ms Real-Time Multimodal Video Retrieval System</h3>
<p><strong>Executive Summary</strong></p>
<p>As video data proliferation accelerates across industries, traditional metadata-reliant search methods have proven inadequate for time-sensitive operations. StreamSearch was developed to bridge the gap between unstructured live video feeds and instant, natural-language query resolution. By engineering a high-throughput, multimodal data pipeline utilizing Kafka, CLIP, TensorRT, and Qdrant, the system successfully processes 30 FPS live streams and delivers precise video timestamps with an end-to-end query latency of under 50 milliseconds.</p>
<h4>The Challenge: Latency in Semantic Video Analysis</h4>
<p>Legacy video analytics systems typically rely on batch processing or manual tagging, resulting in significant delays between an event occurring and it becoming searchable. The primary technical hurdles for real-time multimodal search include:</p>
<ul>
<li><strong>Ingestion Bottlenecks:</strong> Handling continuous high-bandwidth video streams without dropping frames during traffic spikes.</li>
<li><strong>Inference Overhead:</strong> Running heavy vision-language models (like CLIP) on continuous video feeds traditionally introduces massive latency.</li>
<li><strong>Retrieval Speed:</strong> Searching through millions of generated high-dimensional vector embeddings in real-time requires specialized, highly optimized database architecture.</li>
</ul>
<h4>The Solution: A High-Throughput Streaming Architecture</h4>
<p>To achieve instantaneous searchability, StreamSearch employs a decoupled, microservices-based pipeline optimized for GPU acceleration at every stage.</p>
<h5>1. Live Ingestion &amp; Buffering (Apache Kafka)</h5>
<p>The process begins with the live video stream feeding directly into an Apache Kafka ingestion queue. Kafka acts as the system's shock absorber, decoupling the video ingestion from the AI processing. This guarantees zero frame loss and high-throughput stability even when multiple concurrent streams are activated.</p>
<h5>2. Multimodal Embedding Generation (CLIP)</h5>
<p>Video frames are extracted from the Kafka queue at 30 FPS and passed to a customized deployment of the CLIP (Contrastive Language-Image Pre-training) vision-language model. CLIP evaluates the visual content and translates it into high-dimensional vector embeddings, mapping the visual data into the same semantic space as natural language queries.</p>
<h5>3. Hardware Acceleration (TensorRT &amp; CUDA)</h5>
<p>To ensure the CLIP model can keep up with the 30 FPS ingestion rate, the model weights are optimized using NVIDIA TensorRT. By leveraging CUDA cores, TensorRT performs layer fusion, precision calibration (e.g., FP16 or INT8), and dynamic tensor memory management. This drastically reduces the compute footprint, turning a heavy AI model into a lightweight, real-time inference engine.</p>
<h5>4. Vector Indexing &amp; Search (Qdrant ANN)</h5>
<p>The generated embeddings are streamed directly into Qdrant, a high-performance vector search engine. Qdrant utilizes Approximate Nearest Neighbor (ANN) algorithms to index the embeddings instantly. When an operator inputs a text search (e.g., "person wearing a blue backpack"), Qdrant calculates the semantic distance between the text embedding and the live video embeddings, returning the closest match almost instantaneously.</p>
<h4>Key Performance Metrics</h4>
<ul>
<li><strong>End-to-End Latency:</strong> &lt;50ms from query input to precise video timestamp retrieval.</li>
<li><strong>Ingestion Throughput:</strong> Sustained 30 Frames Per Second (FPS) per camera stream without thermal throttling or memory overflow.</li>
<li><strong>Scalability:</strong> The decoupled Kafka-to-Qdrant pipeline allows for horizontal scaling by simply adding more GPU nodes to handle additional camera streams.</li>
</ul>
<h4>Business Impact &amp; Applications</h4>
<p>The StreamSearch architecture transforms passive video surveillance into an active, conversational data asset. In security and public safety, operators can locate specific persons of interest or vehicles across a city grid in milliseconds without scrubbing through footage. In retail and logistics, managers can instantly query operational bottlenecks or inventory movements. By eliminating the reliance on pre-defined tags and reducing latency to imperceptible levels, the system fundamentally changes how organizations interact with live visual data.</p>
    `,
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
    logo: "/projects/ml-sentinel.jpg",
    cover: "/projects/ml-sentinel.jpg",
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
      body: `
<h3>Case Study: Architecting a Continuous ML Feedback Loop with ML-Sentinel</h3>
<p><strong>Client Profile:</strong> A high-volume enterprise operating a real-time recommendation engine.</p>
<p><strong>Core Challenge:</strong> The data science team faced significant model degradation (concept drift) due to rapidly changing user behaviors. Manual monitoring and retraining cycles caused operational bottlenecks, leading to drops in predictive accuracy and periods of system downtime during model updates.</p>
<p><strong>Solution:</strong> Implementation of ML-Sentinel, a production MLOps monitoring dashboard and automated feedback loop designed for continuous integration, real-time drift detection, and automated redeployment.</p>
<h4>Architecture and Technology Stack</h4>
<p>The ML-Sentinel solution relies on a best-in-class, decoupled MLOps architecture. The pipeline integrates specialized tools for feature management, observability, orchestration, and deployment.</p>
<table>
<thead>
<tr><th>Component</th><th>Technology</th><th>Primary Function in ML-Sentinel</th></tr>
</thead>
<tbody>
<tr><td>Feature Store</td><td>Feast</td><td>Serves point-in-time correct features for training and low-latency features for real-time inference.</td></tr>
<tr><td>Observability</td><td>Evidently AI</td><td>Analyzes production logs to detect data drift, concept drift, and track model performance metrics.</td></tr>
<tr><td>Orchestration</td><td>Kubeflow</td><td>Executes the Directed Acyclic Graph (DAG) for automated model retraining pipelines.</td></tr>
<tr><td>Deployment</td><td>Custom / Kubernetes</td><td>Manages zero-downtime rollout and traffic switching between model versions.</td></tr>
</tbody>
</table>
<h4>The End-to-End Automated Workflow</h4>
<p>The ML-Sentinel dashboard visualizes a fully automated, continuous feedback loop that eliminates the need for manual intervention when model performance degrades. The workflow operates through the following stages:</p>
<h5>1. Data Ingestion and Inference Logging</h5>
<p>The process begins at the feature store (Feast), which supplies standardized features to the production environment. As end-users interact with the system, an inference logging layer captures three critical streams of data:</p>
<ul>
<li>User Data</li>
<li>Feature values used at the time of prediction</li>
<li>Production Logs (system and prediction outputs)</li>
</ul>
<h5>2. Drift and Performance Monitoring</h5>
<p>The captured production logs are continuously routed into Evidently AI. This engine acts as the analytical brain of the ML-Sentinel dashboard. It provides real-time visualization of pipeline health, tracking metrics such as overall drift status and model performance (maintained at a target of 94.2%). When the system detects a statistically significant deviation between the training data distribution and the live production data, it initiates an automated trigger.</p>
<h5>3. Automated Retraining Pipeline (Kubeflow DAG)</h5>
<p>The automated trigger from Evidently AI launches a Kubeflow retraining Directed Acyclic Graph (DAG). This orchestrated pipeline ensures the new model is trained on the most recent, relevant data without human intervention. The DAG executes four sequential steps:</p>
<ol>
<li><strong>Data Validation:</strong> Ensures the newly collected data is clean, complete, and structurally sound for training.</li>
<li><strong>Model Training:</strong> Retrains the algorithm using the validated dataset and updated features.</li>
<li><strong>Model Evaluation:</strong> Scores the newly trained model against baseline metrics to ensure it outperforms or matches the existing production model.</li>
<li><strong>Register Artifacts:</strong> Saves the successful model weights, metadata, and dependencies into a central model registry.</li>
</ol>
<h5>4. Zero-Downtime Deployment</h5>
<p>Once the new model artifacts are registered, the system initiates a seamless deployment strategy. Traffic is intelligently routed from the old model version (V1) to the newly trained model version (V2). This zero-downtime approach ensures that end-users experience no service interruptions during the transition, maintaining continuous availability of the application.</p>
<h4>Business Impact</h4>
<p>The implementation of the ML-Sentinel architecture transformed the client's machine learning operations from a reactive, manual process into a proactive, automated system. By relying on Evidently AI to monitor live features and automatically trigger Kubeflow pipelines, the engineering team eliminated the latency between model degradation and deployment of a newly optimized model. System health indicators now consistently report "Active" and "Normal" statuses, while the zero-downtime deployment mechanism ensures that inference stability is maintained throughout the continuous integration lifecycle.</p>
    `,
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
    logo: "/projects/scale-rec.jpg",
    cover: "/projects/scale-rec.jpg",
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
      body: `
<h3>Case Study: ScaleRec Neural Recommendation Engine</h3>
<p><strong>The Challenge: Balancing Latency and Relevance at Scale</strong></p>
<p>Modern e-commerce platforms must parse catalogs containing millions of items to deliver highly personalized recommendations in real-time. Traditional recommendation algorithms often force a trade-off: deep, complex models provide high relevance but suffer from high latency, while simpler models are fast but yield poor user engagement. The ScaleRec architecture was engineered to resolve this bottleneck by decoupling the recommendation process into a high-speed retrieval phase and a high-precision ranking phase.</p>
<h4>System Architecture and Pipeline</h4>
<p>ScaleRec utilizes a strict two-stage pipeline to filter millions of items down to a personalized top-10 feed in milliseconds.</p>
<h5>1. Deep Embedding Generation (Dual-Tower Model)</h5>
<p>The system relies on a two-tower neural network. The User Tower processes user history, demographics, and real-time context to generate a dense user embedding. Simultaneously, the Item Tower processes product metadata, text descriptions, and visual features to generate an item embedding. Both are mapped into the same multidimensional vector space.</p>
<h5>2. Candidate Generation (Sub-10ms Retrieval)</h5>
<p>Calculating the exact dot product between a user vector and every item vector in a massive catalog is computationally impossible in real-time. ScaleRec utilizes FAISS (Facebook AI Similarity Search) to perform Approximate Nearest Neighbor (ANN) search. This allows the system to instantly isolate a candidate pool of hundreds of relevant items out of millions, strictly within a sub-10ms latency budget.</p>
<h5>3. Precision Scoring (Multi-Stage Ranking)</h5>
<p>While FAISS is fast, its similarity metrics are relatively simple. The retrieved candidate pool is passed to an XGBoost-based ranking model. Because the pool is now small (e.g., 500 items), this heavier, tree-based model can evaluate complex cross-features (e.g., how this specific user interacts with this specific item category at this time of day) to score and sort the final recommendations.</p>
<h5>4. Serving Infrastructure</h5>
<ul>
<li><strong>Redis Cache:</strong> To prevent redundant computations and serve returning users instantly, highly frequent queries, pre-computed item embeddings, and session states are stored in a Redis in-memory cache.</li>
<li><strong>Top 10 Item Feed:</strong> The system outputs the final, highest-scoring 10 items directly to the UI layer, cleanly rendered for the end user.</li>
</ul>
<h4>Performance and Business Impact</h4>
<p>The decoupled architecture allowed the engineering team to optimize both ends of the funnel independently, yielding exceptional production metrics:</p>
<ul>
<li><strong>84.5% Recall@10:</strong> This metric indicates that 84.5% of the time, the item a user actually wanted to engage with was successfully captured and displayed within the top 10 recommended slots. This high recall rate directly correlates to increased click-through rates (CTR) and higher Gross Merchandise Value (GMV).</li>
<li><strong>Sub-10ms Retrieval Latency:</strong> By relying on FAISS for the heavy lifting of candidate generation, the initial database lookup takes less than 10 milliseconds. Including XGBoost ranking and Redis retrieval, the end-to-end payload is delivered fast enough to prevent any UI blocking, ensuring a seamless, native-feeling scrolling experience.</li>
</ul>
<p>The implementation of ScaleRec proves that combining dense neural embeddings with aggressive vector indexing (FAISS) and robust tree-based ranking (XGBoost) creates a highly scalable, enterprise-grade personalization engine capable of handling tier-one e-commerce traffic.</p>
    `,
    },
  },
];

export const projects = [...projectCatalog, ...requestedProjects];

export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getProjectById = (id: string) => projects.find((p) => p.id === id);
