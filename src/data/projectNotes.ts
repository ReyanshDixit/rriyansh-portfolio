export interface ProjectNote {
  slug: string;
  name: string;
  summary: string;
  repository: string;
  repositoryAvailable?: boolean;
  problem: string;
  process: string;
  result: string;
  flow: { label: string; detail: string }[];
  verification: string;
  source?: { commit: string; files: string[]; check?: string };
}

export const projectNotes: ProjectNote[] = [
  {
    "slug": "motionweb",
    "name": "MotionWeb",
    "repository": "https://github.com/rriyansh/MotionWeb",
    "summary": "A local motion-graphics editor that turns a brief or imported reference clip into an editable scene. Released timeline work shares frame timing between preview and export using TypeScript and Rust/WebAssembly. The v1.0.1 release candidate adds generation recovery and an editable demo.",
    "problem": "A preview that looks good at normal speed still needs controllable frame stepping and deterministic exports.",
    "process": "Start from an offline preset, a locally analyzed clip or a brief, then edit the scene in the browser. The typed frame clock coordinates preview stepping and export timestamps. The Rust/WebAssembly kernel has a fallback. Chromium renders the frames and FFmpeg encodes media formats where required. The timeline upgrade does not prove faster video encoding.",
    "result": "The v1.0.1-rc.1 prerelease adds cutoff recovery and adjustable model output limits, with an editable 12-second MCP API Bridge demo and portrait and landscape MP4s at 60 fps. The merged timeline is verified. Real online reference search, 4K photo import, editable CSS 3D shapes, plain-text chat progress and the fading export gradient are tested in a follow-up patch and are not available on the public default branch.",
    "flow": [
      {
        "label": "Build or edit a scene",
        "detail": "Start from an offline preset, a locally analyzed clip or a brief, then edit the scene in the browser."
      },
      {
        "label": "Inspect timeline timing",
        "detail": "The typed frame clock coordinates preview stepping and export timestamps. The Rust/WebAssembly kernel has a fallback."
      },
      {
        "label": "Export frames into a deliverable",
        "detail": "Chromium renders the frames and FFmpeg encodes media formats where required. The timeline upgrade does not prove faster video encoding."
      }
    ],
    "verification": "TypeScript and Rust/WebAssembly timing is merged and verified. The media tools, reference search, chat refresh and export gradient are not published.",
    "source": {
      "commit": "6acf29626bd7dc9ad158c37a60ec0abb89fd11b5",
      "files": [
        "src/timeline.mts",
        "native/timeline/lib.rs",
        "lib/exporter.mjs",
        "public/index.html"
      ],
      "check": "https://github.com/rriyansh/MotionWeb/actions/runs/49050908478"
    }
  },
  {
    "slug": "macagent",
    "name": "Mac Agent",
    "repository": "https://github.com/rriyansh/macagent",
    "summary": "A Mac-local assistant with a tested iPhone companion branch. Pair over private HTTPS to launch approved Mac apps, preview dedicated workspace text files and save edits only after approval.",
    "problem": "Remote access is useful only if the phone cannot inherit unrestricted desktop permissions or execute arbitrary commands.",
    "process": "A separate companion listens on Mac loopback; expose only that port through a private HTTPS connection and use the pairing token. The phone can request exact Mac bundle IDs in the owner’s allowlist. There is no remote shell or in-app control. Preview small existing text files from a single dedicated folder, review the change and approve the save. Stale previews are rejected. Ollama runs locally by default; NVIDIA is opt-in via server environment settings. Chat does not gain access to workspace files or Mac tools.",
    "result": "The companion was verified in a mobile-size Chromium smoke test with a mocked provider. Native app launches, physical iPhone Safari and live Ollama or NVIDIA calls have not been verified.",
    "flow": [
      {
        "label": "Pair a trusted phone",
        "detail": "A separate companion listens on Mac loopback; expose only that port through a private HTTPS connection and use the pairing token."
      },
      {
        "label": "Launch registered apps",
        "detail": "The phone can request exact Mac bundle IDs in the owner’s allowlist. There is no remote shell or in-app control."
      },
      {
        "label": "Approve a workspace edit",
        "detail": "Preview small existing text files from a single dedicated folder, review the change and approve the save. Stale previews are rejected."
      },
      {
        "label": "Stream text replies",
        "detail": "Ollama runs locally by default; NVIDIA is opt-in via server environment settings. Chat does not gain access to workspace files or Mac tools."
      }
    ],
    "verification": "iPhone companion PR #1 passed CI; not merged. Browser smoke test only; no physical iPhone, native macOS app launch, or live models verified.",
    "source": {
      "commit": "803e91139b941e510d9068b721b9bd6092888078",
      "files": [
        "app/phone.py",
        "app/llm.py",
        "run.sh",
        "web/phone/index.html",
        "tests/test_phone.py"
      ],
      "check": "https://github.com/rriyansh/macagent/actions/runs/49054661136"
    }
  },
  {
    "slug": "resoagent",
    "name": "ResoAgent",
    "repository": "https://github.com/rriyansh/RAG-Assistant",
    "summary": "A document assistant that answers questions from indexed sources and lets readers inspect the evidence. Its separate company mode gives teams access to a shared document corpus through verified membership.",
    "problem": "A useful answer is not enough if the reader cannot tell which document supports it. A team deployment also needs a clear boundary around who can see that evidence.",
    "process": "The Next.js interface sends a question to the Python API. The personal workflow retrieves document passages and returns references with the answer. Company mode is a distinct deployment surface: the API validates the account, checks workspace membership, retrieves from that workspace, then passes selected context to its configured model.",
    "result": "ResoAgent demonstrates how to pair conversational answers with traceable evidence. The company flow deliberately keeps access at the workspace level; it is not per-document permissioning, and deployment still requires a configured identity provider, protected storage, and an approved model.",
    "flow": [
      {
        "label": "Upload documents",
        "detail": "Extract and index content for the selected workspace."
      },
      {
        "label": "Ask a question",
        "detail": "Personal and company interfaces use their own API paths. Company mode checks membership."
      },
      {
        "label": "Retrieve supporting text",
        "detail": "Select passages from the appropriate corpus."
      },
      {
        "label": "Answer with references",
        "detail": "Return the answer with supporting source information for review."
      }
    ],
    "verification": "GitHub’s backend, frontend and Docker jobs passed for this source revision. This review did not test a live provider, the public demo, or a company deployment.",
    "source": {
      "commit": "5d61d0df4e4333fdf46a76e1e4be7542d33b2800",
      "files": [
        "src/api/main.py",
        "src/api/company_store.py",
        "frontend/app/company/page.tsx",
        "docs/company-mode.md"
      ],
      "check": "https://github.com/rriyansh/RAG-Assistant/actions/runs/47683489002/job/146189698154"
    }
  },
  {
    "slug": "mcp-api-bridge",
    "name": "MCP API Bridge",
    "repository": "https://github.com/rriyansh/mcp-api-bridge",
    "summary": "A work-in-progress OpenAPI-to-MCP generator and MCP-to-REST bridge. The concept preview walks through mapping a REST operation into a typed tool without calling a live API.",
    "problem": "An OpenAPI operation describes HTTP, while an MCP tool needs a typed, discoverable contract. The opposite direction needs an HTTP interface for selected local tools.",
    "process": "The proposed design uses BridgeIR as a shared format for OpenAPI operations and tools exposed by local stdio MCP servers. The current portfolio preview demonstrates the OpenAPI-to-MCP direction with a mock invoice request.",
    "result": "The preview illustrates the proposed contract. The public repo has a design README and source scaffolding, not a verified runnable release.",
    "flow": [
      {
        "label": "Read the API schema",
        "detail": "Inspect the example routes and input types."
      },
      {
        "label": "Select an endpoint",
        "detail": "Choose the invoice-creation endpoint and map its parameters."
      },
      {
        "label": "Build the tool definition",
        "detail": "Give the tool a name and a typed input schema."
      },
      {
        "label": "Validate and return",
        "detail": "Validate sample arguments and show a simulated structured result."
      }
    ],
    "verification": "The MCP API Bridge GitHub repo and its scaffold were reviewed. The visual preview is illustrative, and runtime, code generation, and live API behavior have not been verified.",
    "repositoryAvailable": true
  },
  {
    "slug": "llm-cost-router",
    "name": "LLM Cost Router",
    "repository": "https://github.com/rriyansh/llm-cost-router",
    "summary": "A Python service that routes prompts to fast or reasoning models and measures provider usage. The tested upgrade streams the route decision before generation and skips provider calls for eligible exact-cache hits.",
    "problem": "Repeated requests can incur repeated provider charges. Some prompts need a stronger reasoning model, while others can reuse a known answer or use a lower-cost route.",
    "process": "Expired entries, forced routes and unsuitable prompts do not reuse cache; approximate matching is opt-in. FastAPI streams the selected route and reason before the provider answer. Embeddings are loaded lazily when Auto needs them. The fast route has a configurable output cap. A truncated reply is flagged and not cached. Provider-reported tokens, missing counts, cache hits and estimated costs stay distinguishable.",
    "result": "With the same simulated workload, the tested branch used 2 instead of 9 provider attempts and 180 instead of 1,170 reported fixture tokens. That is repeatable test evidence, not a claim about real invoices, usage, or savings.",
    "flow": [
      {
        "label": "Check request and cache policy",
        "detail": "Expired entries, forced routes and unsuitable prompts do not reuse cache; approximate matching is opt-in."
      },
      {
        "label": "Choose and emit a route",
        "detail": "FastAPI streams the selected route and reason before the provider answer. Embeddings are loaded lazily when Auto needs them."
      },
      {
        "label": "Limit low-cost generation",
        "detail": "The fast route has a configurable output cap. A truncated reply is flagged and not cached."
      },
      {
        "label": "Report usage separately",
        "detail": "Provider-reported tokens, missing counts, cache hits and estimated costs stay distinguishable."
      }
    ],
    "verification": "PR #4 passed CI; not merged. The savings figures are from a deterministic fixture, not provider billing.",
    "source": {
      "commit": "2481c672f40ccfee743089402f72533868c7306d",
      "files": [
        "api.py",
        "src/router.py",
        "src/service.py",
        "src/cache.py",
        "src/llm_client.py",
        "tests/test_api.py"
      ],
      "check": "https://github.com/rriyansh/llm-cost-router/actions/runs/49054625238"
    }
  },
  {
    "slug": "local-rag-pipeline-visualizer",
    "name": "Local RAG Pipeline Visualizer",
    "repository": "https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer",
    "summary": "A visual walkthrough of document ingestion, chunking, embeddings, retrieval, and grounded answers. The TypeScript starter represents these stages as data so the pipeline is easier to explain or render.",
    "problem": "A final answer hides whether a document was cleaned, split, embedded, or retrieved correctly. A named pipeline makes the intended stages visible.",
    "process": "The dependency-free TypeScript module returns five stage objects with labels, states and detail text. The portfolio animation renders a conceptual document-to-answer workflow. The repository also contains a proposed Streamlit/Ollama/Chroma path, but key Python files are stored with shell heredoc wrappers rather than plain Python.",
    "result": "The TypeScript module and animation are useful for explaining RAG architecture. The Python app should not be described as runnable from this checkout until those files are corrected and the end-to-end path is tested.",
    "flow": [
      {
        "label": "Represent incoming documents",
        "detail": "Mark ingestion and chunking ready when the model receives a nonzero document count."
      },
      {
        "label": "Model the indexing stages",
        "detail": "Show where chunk creation and embedding would occur."
      },
      {
        "label": "Model retrieval",
        "detail": "Show where a local index would select relevant passages."
      },
      {
        "label": "Illustrate grounded output",
        "detail": "Show where the retrieved passages support a cited answer."
      }
    ],
    "verification": "The README and TypeScript stage builder were reviewed. As committed, ingest.py and rag.py fail Python syntax checks; app.py also begins with a shell heredoc wrapper. The portfolio motion is an illustration, not a recorded run.",
    "source": {
      "commit": "932dab12c1ed127286262217bdfb6327f0b72ab7",
      "files": [
        "README.md",
        "src/pipeline.ts",
        "app.py",
        "ingest.py",
        "rag.py",
        "vector_store.py"
      ]
    }
  },
  {
    "slug": "hybrid-rag-with-reranking",
    "name": "Hybrid RAG with Reranking",
    "repository": "https://github.com/rriyansh/hybrid-rag-with-reranking",
    "summary": "A FastAPI workbench that combines Qdrant semantic retrieval with BM25 keyword matching, then reranks passages for a cited answer. It accepts PDFs and includes an optional local OCR path for images.",
    "problem": "Meaning-based search can miss exact identifiers, while keyword search can miss paraphrases. Returning citations also requires keeping source metadata through indexing and ranking.",
    "process": "The upload path stages files, checks content hashes, and extracts PDF pages or image text through optional local OCR. The engine stores chunks, vectors and source metadata. A question generates semantic and keyword candidates, merges and reranks them, and passes selected passages to the answer path. With no supporting candidates, the engine returns an explicit no-evidence response instead.",
    "result": "The workbench makes hybrid retrieval and citations inspectable. Image handling means OCR text extraction, not general vision; the latest hosted CI failure and the lack of a real OCR smoke test limit what this review can claim.",
    "flow": [
      {
        "label": "Stage PDF or image",
        "detail": "Validate, hash and extract page text or OCR text."
      },
      {
        "label": "Index chunks and metadata",
        "detail": "Build the vector and keyword views while retaining document and page information."
      },
      {
        "label": "Merge and rerank matches",
        "detail": "Combine semantic and keyword candidates; skip generation on the no-evidence path."
      },
      {
        "label": "Answer with source references",
        "detail": "Use selected evidence and retain honest PDF page or image source labels."
      }
    ],
    "verification": "Hosted verification failed at this revision in two workspace API tests: the /status fixture omitted the source_records list. Real OCR and live model-provider calls were not verified in this audit.",
    "source": {
      "commit": "fe6cfb31c88ee809cd041583969070e6ab9529f4",
      "files": [
        "backend/api.py",
        "backend/core/rag_engine.py",
        "backend/core/ocr.py",
        "frontend/index.html",
        "tests/test_workspace_api.py"
      ],
      "check": "https://github.com/rriyansh/hybrid-rag-with-reranking/actions/runs/48812892519/job/150080724971"
    }
  },
  {
    "slug": "slm-invoice-json-extractor",
    "name": "SLM Invoice JSON Extractor",
    "repository": "https://github.com/rriyansh/slm-invoice-json-extractor-lora",
    "summary": "An invoice-to-JSON prototype using local Ollama inference and a Pydantic schema. The tested OCR upgrade accepts scans and mixed PDFs, uses embedded page text where available and runs local OCR on scanned pages.",
    "problem": "Scanned invoices are difficult to inspect and often lack selectable text. Parsing also needs to distinguish missing or low-confidence fields from valid accounting data.",
    "process": "Poppler extracts embedded text page by page where available. Tesseract handles scanned pages and supported images locally. The CLI supports language and OCR mode options. OCR-only mode reports page order, extraction method and available OCR confidence without calling a model. The configured Ollama model receives extracted text, then Pydantic verifies field types before returning JSON.",
    "result": "Real OCR tests recognized a synthetic scan and preserved page order in a mixed PDF. Mocked model tests check the JSON contract, not extraction accuracy, a trained artifact, or production readiness.",
    "flow": [
      {
        "label": "Read the PDF text layer",
        "detail": "Poppler extracts embedded text page by page where available."
      },
      {
        "label": "Use OCR only where needed",
        "detail": "Tesseract handles scanned pages and supported images locally. The CLI supports language and OCR mode options."
      },
      {
        "label": "Review the extracted text",
        "detail": "OCR-only mode reports page order, extraction method and available OCR confidence without calling a model."
      },
      {
        "label": "Validate structured output",
        "detail": "The configured Ollama model receives extracted text, then Pydantic verifies field types before returning JSON."
      }
    ],
    "verification": "OCR PR #1 passed CI; not merged. Local model inference was mocked and extraction accuracy was not benchmarked.",
    "source": {
      "commit": "3bf3780415cb152cf2c8c8c9efb369214611d00e",
      "files": [
        "src/cli.py",
        "src/documents.py",
        "src/inference.py",
        "src/schema.py",
        "tests/test_documents.py"
      ],
      "check": "https://github.com/rriyansh/slm-invoice-json-extractor-lora/actions/runs/49054667502"
    }
  }
];
