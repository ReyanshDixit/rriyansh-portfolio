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

export const workingProjectsTitle = "Working on this project";

export const projectNotes: ProjectNote[] = [
  {
    "slug": "junit-triage",
    "name": "JUnit Triage",
    "repository": "https://github.com/rriyansh/junit-triage",
    "summary": "Compare two JUnit XML reports to see which tests a change broke, which were already failing and which disappeared. The same comparison powers a local HTML report and a CI check.",
    "problem": "Two runs can have the same failure count even if one regression replaces a fixed test.",
    "process": "Match cases by suite or class and name, aggregate retries, then compare outcomes and failure signatures.",
    "result": "The checkout example separates a new coupon failure from an existing timeout, a fixed cart test and a missing receipt test.",
    "flow": [
      {
        "label": "Read reports",
        "detail": "Load matching baseline and current XML files."
      },
      {
        "label": "Compare tests",
        "detail": "Group retries and compare outcomes for each test identity."
      },
      {
        "label": "Report changes",
        "detail": "Save the report and return the configured CI exit code."
      }
    ],
    "verification": "Both fixtures have two failures. The default gate exits 1 for the new regression. HTML export with --exit-zero exits 0.",
    "source": {
      "commit": "841ea0f00079eb4187891de437e5b18e64da8dc6",
      "files": [
        "examples/baseline.xml",
        "examples/current.xml",
        "src/junit_triage/compare.py",
        "src/junit_triage/cli.py"
      ],
      "check": "junit-triage --base examples/baseline.xml --head examples/current.xml"
    }
  },
  {
    "slug": "motionweb",
    "name": "MotionWeb",
    "repository": "https://github.com/rriyansh/MotionWeb",
    "summary": "Edit an HTML/CSS animation on a timeline, preview the motion and export a video. MotionWeb keeps the scene editable so a change to the copy or timing never requires rebuilding the clip.",
    "problem": "Short animations are harder to revise when the output is only a video. The motion, timing and layout should stay editable.",
    "process": "MotionWeb keeps scene source and playback together in the browser. It can analyze a reference clip locally, then render approved frames with Chromium and encode supported video formats with FFmpeg.",
    "result": "A published example includes landscape and portrait exports and the editable scene, so viewers can compare the finished render with its source.",
    "flow": [
      {
        "label": "Start a scene",
        "detail": "Choose a template, edit HTML/CSS, or analyze a local reference clip."
      },
      {
        "label": "Review timing and layout",
        "detail": "Scrub the preview and check for collisions or clipped content."
      },
      {
        "label": "Render and export",
        "detail": "Use Chromium for frame capture and FFmpeg for MP4, WebM and GIF."
      }
    ],
    "verification": "The release includes sample renders and an editable scene. Results are specific to that example, not a general performance benchmark.",
    "source": {
      "commit": "e7f1201e597c26bacfa1397ba6f4b1f5e2131bd9",
      "files": [
        "src/timeline.mts",
        "public/try.html"
      ],
      "check": "scheduleFrames(12, 60)"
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
    "summary": "A Python service that checks a semantic cache before choosing between a fast model and a reasoning model. Its dashboard shows why a route was selected and reports estimated spend and savings.",
    "problem": "Repeated prompts can incur repeated model charges, and many straightforward prompts do not need an expensive reasoning model.",
    "process": "The router validates and rate-limits inputs, embeds the prompt, and checks the local cache for a close match. A cache hit returns without a provider call. On a miss, the service uses its lightweight classifier or the user’s manual route, calls the selected model, and records the outcome. FastAPI provides an optional token-protected interface, while Streamlit exposes the workflow and statistics.",
    "result": "The system makes model-selection tradeoffs visible. Savings depend on the actual prompt mix, model prices, and cache settings; portfolio dashboard figures are examples, not production measurements.",
    "flow": [
      {
        "label": "Validate and embed",
        "detail": "Check input and rate limits before generating a query embedding."
      },
      {
        "label": "Check the semantic cache",
        "detail": "On a close match, return the cached answer without calling a model."
      },
      {
        "label": "Route cache misses",
        "detail": "Use the classifier or explicit override to choose the fast or reasoning model."
      },
      {
        "label": "Return answer and route metrics",
        "detail": "Report the selected route, timing and estimated cost; eligible responses enter the cache."
      }
    ],
    "verification": "Read the README, API and routing implementation. Test files exist; no hosted checks were listed for this revision, and this review did not call real providers or measure cost savings.",
    "source": {
      "commit": "64dfdf27f5b1ea6401365d511b7f4f51c40571d0",
      "files": [
        "README.md",
        "src/service.py",
        "src/router.py",
        "src/cache.py",
        "api.py",
        "tests/test_api.py"
      ]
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
    "summary": "An experimental invoice-to-JSON pipeline. It sends supplied invoice text to an Ollama model and uses Pydantic to validate fields such as invoice number, vendor, date, and total.",
    "problem": "Invoice text can be messy and layouts vary. Downstream code needs predictable field names and types rather than prose.",
    "process": "The training script configures LoRA on a 4-bit Llama 3.2 3B base and defines a GGUF export. Inference is separate: raw text is sent to the configured Ollama model in JSON mode; its response is parsed and validated by InvoiceSchema. Invalid JSON or schema values return an error instead of being reported as successful extraction.",
    "result": "The source shows a text-to-validated-record proof of concept. The preview illustrates a potential OCR front end, but the checked-in inference script accepts text and does not implement PDF or image OCR. A trained artifact and extraction accuracy were not verified.",
    "flow": [
      {
        "label": "Receive invoice text",
        "detail": "Provide already-extracted text to inference."
      },
      {
        "label": "Generate JSON with Ollama",
        "detail": "Ask the configured local model for structured fields."
      },
      {
        "label": "Parse and validate",
        "detail": "Check the JSON and field types with Pydantic."
      },
      {
        "label": "Return data or an error",
        "detail": "Only parsed and validated records are returned as successful."
      }
    ],
    "verification": "Reviewed training, inference, schema and Modelfile. No hosted checks were listed for this commit; training, local model calls, and OCR were not run.",
    "source": {
      "commit": "e21d189b271f5aa9fd30510438d2c06485b3f2fd",
      "files": [
        "src/train.py",
        "src/inference.py",
        "src/schema.py",
        "Modelfile"
      ]
    }
  }
];
