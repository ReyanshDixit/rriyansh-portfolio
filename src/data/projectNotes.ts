export interface ProjectNote {
  slug: string;
  name: string;
  summary: string;
  repository: string;
  problem: string;
  process: string;
  result: string;
}

export const projectNotes: ProjectNote[] = [
  {
    slug: "resoagent",
    name: "ResoAgent",
    summary: "Ask private PDFs questions and inspect cited pages.",
    repository: "https://github.com/rriyansh/RAG-Assistant",
    problem: "Finding the original passage behind an answer is difficult when information is spread across PDFs. ResoAgent gives the reader a conversation and a way back to the supporting page.",
    process: "The Next.js workspace sends the question to a Python API. The retrieval step searches indexed document passages and gives the selected context to the language model. The response carries references that the reader can open and check.",
    result: "A reader can ask a follow-up question in the same conversation. Chat handles model conversations, while Agent mode can use connected tools with an explicit consent step.",
  },
  {
    slug: "api-to-mcp-generator",
    name: "API to MCP Generator",
    summary: "Turn REST endpoints into callable MCP tools.",
    repository: "https://github.com/rriyansh/api-to-mcp-generator",
    problem: "An assistant needs a description of a tool and its inputs before it can work with a REST endpoint. Writing those definitions separately repeats information already present in an API schema.",
    process: "The portfolio workflow starts with an API specification, identifies an endpoint and its parameters, and maps those inputs to an MCP tool definition.",
    result: "The preview follows a sample input through validation to a structured response. It shows the contract an assistant would use to call the generated tool.",
  },
  {
    slug: "llm-cost-router",
    name: "LLM Cost Router",
    summary: "Match prompts to models by cost and complexity.",
    repository: "https://github.com/rriyansh/llm-cost-router",
    problem: "Repeated questions can trigger the same paid model call, and a simple question rarely needs the same reasoning capacity as a difficult one.",
    process: "The Python service checks a local semantic cache first. On a cache miss, it classifies the prompt and selects a model route. A Streamlit dashboard exposes routing choices and cache settings.",
    result: "The chat view explains why the router chose a model. The dashboard records routing statistics so the user can inspect how each choice affects usage.",
  },
  {
    slug: "local-rag-pipeline-visualizer",
    name: "Local RAG Pipeline Visualizer",
    summary: "Trace documents through a local retrieval pipeline.",
    repository: "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer",
    problem: "A generated answer hides the intermediate stages that selected the evidence. This starter makes those stages visible before connecting a model provider.",
    process: "A dependency-free TypeScript module converts a document list into a pipeline model spanning ingestion, chunking, embeddings, retrieval and generation.",
    result: "The preview illustrates the proposed interface. The starter can supply data for a React, SVG or canvas implementation.",
  },
  {
    slug: "hybrid-rag-with-reranking",
    name: "Hybrid RAG with Reranking",
    summary: "Combine keyword and semantic matches before answering.",
    repository: "https://github.com/rriyansh/hybrid-rag-with-reranking",
    problem: "A question can use different words from the source, or it can depend on an exact identifier. A single search method can miss one of those matches.",
    process: "FastAPI extracts page text and splits it into overlapping passages. Qdrant supplies semantic candidates, BM25 supplies keyword candidates, and FlashRank reranks the merged passages.",
    result: "The workbench shows the retrieval stages and returns an answer with filename and page references. Readers can inspect the passages used to generate it.",
  },
  {
    slug: "slm-invoice-json-extractor",
    name: "SLM Invoice JSON Extractor",
    summary: "Explore converting invoice fields into structured JSON.",
    repository: "https://github.com/rriyansh/slm-invoice-json-extractor-lora",
    problem: "Invoice layouts differ, even when they carry the same information. This concept explores representing their fields in a common JSON structure.",
    process: "The proposed workflow identifies values such as vendor, invoice number and total, then uses a small language model to organize them into fields.",
    result: "The animation illustrates a target output for the concept. The repository currently describes the project by title and does not report extraction benchmarks.",
  },
];
