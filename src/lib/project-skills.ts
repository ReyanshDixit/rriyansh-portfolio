const SKILL_INFO: Record<string, string> = {
  TypeScript: "Type-safe UI and API code.",
  React: "Component interface for the product.",
  "Node.js": "Server runtime for the app API.",
  HTML: "Semantic structure for the interface.",
  RAG: "Retrieval-augmented answers over private documents.",
  Qdrant: "Vector store for semantic search.",
  BM25: "Keyword ranking beside vector search.",
  "NeMo Guardrails": "Safety checks on model outputs.",
  RAGAS: "Evaluation for retrieval and answer quality.",
  QLoRA: "Fine-tuning large models on modest GPUs.",
  bitsandbytes: "Quantized training to cut memory use.",
  vLLM: "High-throughput model serving.",
  PagedAttention: "Memory-efficient attention for long prompts.",
  LLM: "Instruction-tuned language model at the core.",
  LangGraph: "Graph of agent steps and handoffs.",
  "Multi-Agent": "Specialized agents sharing one task.",
  Redis: "Short-lived state and queues.",
  SQLite: "Local durable state for the workflow.",
  Orchestration: "Coordinates tools, memory, and replies.",
  CLIP: "Joint embeddings for frames and text.",
  Kafka: "Stream of video events into search.",
  TensorRT: "Optimized inference on GPU.",
  "Video Search": "Find moments from natural language.",
  Multimodal: "Search across image, video, and text.",
  MLOps: "Train, deploy, and watch models in production.",
  Feast: "Feature store for consistent model inputs.",
  "Evidently AI": "Detects data and prediction drift.",
  Kubeflow: "Pipelines for repeatable training runs.",
  "Drift Monitoring": "Alerts when live data leaves training.",
  "Two-Tower": "Separate embeddings for users and items.",
  FAISS: "Fast nearest-neighbor retrieval.",
  XGBoost: "Ranking model on retrieved candidates.",
  Recommendation: "Personalized items from behavior.",
  ML: "Learning layer behind the ranking.",
};

export const PROJECT_ACCENTS = ["#9ec1ff", "#7d8cff", "#5ec8c0", "#e3a15a", "#e08bb5", "#8fd0a0", "#c4b5fd"];

export function skillsForTags(tags: string[]) {
  return tags.slice(0, 4).map((name) => ({
    name,
    detail: SKILL_INFO[name] ?? "Applied in this project.",
  }));
}
