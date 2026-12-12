# Reyansh Dixit | Engineering Portfolio

[Open the portfolio](https://iamreyansh.online/) · [Browse projects](https://iamreyansh.online/projects)

A portfolio for my work on retrieval, AI tools and model routing. The main list is deliberately text-only: read what a project does, open an animated preview when you want the visual walkthrough, or go straight to the case study for the implementation, source revision and limitations.

The animations are local HTML presentations, not embedded live dashboards. Example outputs and metrics are illustrative unless a case study says otherwise. Separate project repositories own their own code and deployment instructions.

## Browser preview

[![Portfolio introduction at desktop and mobile widths](docs/media/portfolio-preview.webp)](https://iamreyansh.online/)

These are local Chromium captures at 1,440 px and 393 px. Open the [live portfolio](https://iamreyansh.online/), the [project directory](https://iamreyansh.online/projects), or the [animated brand player](https://iamreyansh.online/logo-embed.html).

## Contents

- [How the portfolio works](#how-the-portfolio-works)
- [Run and verify locally](#run-and-verify-locally)
- [Repository map](#repository-map)
- [Project walkthroughs](#project-walkthroughs)
- [Conclusion](#conclusion)

## Invoice model fine-tuning

[Read the complete case study](https://iamreyansh.online/projects/invoice-model-fine-tuning) in English, French, Spanish, Hinglish, German, Portuguese, Japanese, Arabic, Simplified Chinese, or Hindi. It follows the invoice extraction project from schema and dataset design through LoRA training configuration, baseline comparison, GGUF export, local Ollama inference, and release gates. The project uses a pretrained Llama base; no production deployment or benchmark is claimed without evidence.

The case study has ten crawlable static URLs. The on-page selector changes language without reloading or adding a history entry, while direct links remain available without JavaScript. Route metadata, reciprocal language alternates, JSON-LD, the sitemap, and the public AI-content directories point to the same canonical pages.

- [Editorial standards and site index](https://iamreyansh.online/editorial-standards)
- [SEO implementation ledger](docs/seo-checklist.md)
- [GitHub discovery terms and About metadata](docs/github-discovery.md)
- [Search Console, analytics, tagging and Cloudflare setup](docs/search-analytics-setup.md)
- [Crawler-oriented site guide](https://iamreyansh.online/llms.txt)

## How the portfolio works

![Build, request handling and browser interactions in the portfolio](docs/media/portfolio-architecture.svg)


```mermaid
flowchart TD
  A["Visitor opens the project list"] --> B["Names and descriptions from projectNotes.ts"]
  B --> C{"Choose an action"}
  C -->|View Preview| D["Open a native dialog"]
  D --> E["Mount the project's sandboxed HTML animation"]
  E -->|Close| F["Unmount preview and return focus"]
  C -->|View Case Study| G["Open the project detail route"]
  G --> H["Workflow, conclusion and pinned source evidence"]
  I["Vite build and route metadata"] --> J["Static HTML and sitemaps"]
  J --> K["Cloudflare Workers serves the portfolio"]
```

The project notes drive both project listings. Six editorial case studies have English, French, and Hinglish editions with direct URLs and a no-reload language switcher. A GitHub mark links to the reviewed source where the repository is available; MCP API Bridge links to its merged implementation; its portfolio animation remains illustrative. The site builds prerendered HTML for each published route so core content and case-study links are available without relying on the preview scripts. React adds the interactive preview dialog; the iframe is mounted only when requested and removed again on close.

**Stack:** React, TypeScript, Vite, HTML/CSS and Cloudflare Workers. The projects featured below may use different stacks; those dependencies are not required to run the portfolio.

## Run and verify locally

Use a current Node.js LTS release and npm. If the GitHub repository requires sign-in, authenticate with the account that has access.

```bash
git clone https://github.com/rriyansh/rriyansh-portfolio.git
cd rriyansh-portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite. This starts the portfolio, not the separate project backends. You do not need model API credentials to view the portfolio previews.

```bash
npm run verify
npm run preview
```

The verification command checks TypeScript, runs the production build, validates static routes and metadata, checks internal links and structured data, and runs the Worker contract check. Before shipping a visual change, also open and close a preview at phone and desktop widths, check keyboard focus returns, and check the case-study link works from both the row and the dialog.

## Repository map

| Path | Responsibility |
| --- | --- |
| `src/main.tsx`, `src/App.tsx` | Route selection, shared branding and page composition |
| `src/components/hero/` | Introduction, profile actions and linked brand marks |
| `src/components/projects/Projects.tsx` | Text project directory and on-demand sandboxed previews |
| `src/components/projects/ProjectStudy.tsx` | Project explanations, workflows and evidence links |
| `src/components/projects/*-preview.html` | The six self-contained visual walkthroughs |
| `src/data/projectNotes.ts` | Shared project descriptions, workflow steps and audit notes |
| `src/seo/`, `vite.config.ts` | Static routes, metadata, structured data and sitemaps |
| `worker/index.js`, `wrangler.jsonc` | Cloudflare asset serving, redirects and Worker configuration |
| `scripts/`, `.github/workflows/` | Build, route, SEO and deployment checks |

## Project walkthroughs

### JUnit Triage: Compare JUnit XML Reports in CI

[Source and quickstart](https://github.com/rriyansh/junit-triage#readme) · [v0.2.0 release](https://github.com/rriyansh/junit-triage/releases/tag/v0.2.0)

A dependency-free Python CLI and GitHub Action that compares baseline and current JUnit XML reports to identify new failures, including sharded test runs. It normalizes common noise in failure signatures, can gate a build on new failures, and emits Markdown or JSON. Start with the GitHub Actions recipe in the repository or use its GitLab CI, Jenkins, and CircleCI examples.

JUnit Triage compares reported results. It does not run tests or infer that a test is flaky from one comparison.

### Packgate: Check Release Archive Contents

[Source and quickstart](https://github.com/rriyansh/packgate#quickstart) · [Implementation and CI](https://github.com/rriyansh/packgate/pull/2)

A dependency-free Python CLI that inspects the files and metadata in built wheels, ZIPs and tar archives. It checks an artifact against explicit packaging rules or compares two archives before publication. It reads the built artifact, not just files in the source tree, and does not unpack it into the workspace.

The implementation passed its GitHub Actions checks. Use the source quickstart; this entry does not assume a package registry release.

The audit started from portfolio commit [`00be817`](https://github.com/rriyansh/rriyansh-portfolio/commit/00be817e660c73107d09fea2222ddfe8ea8f0e70). Upstream revisions below are the default-branch heads observed during the audit, not a claim that those repositories still point at the same commit. A source review is not an end-to-end runtime test.

### ResoAgent

[Read the full case study](https://iamreyansh.online/projects/resoagent/) · [Reviewed commit `5d61d0d`](https://github.com/rriyansh/RAG-Assistant/commit/5d61d0df4e4333fdf46a76e1e4be7542d33b2800)

A document assistant that answers questions from indexed sources and lets readers inspect the evidence. Its separate company mode gives teams access to a shared document corpus through verified membership.

**Problem.** A useful answer is not enough if the reader cannot tell which document supports it. A team deployment also needs a clear boundary around who can see that evidence.

**Implementation.** The Next.js interface sends a question to the Python API. The personal workflow retrieves document passages and returns references with the answer. Company mode is a distinct deployment surface: the API validates the account, checks workspace membership, retrieves from that workspace, then passes selected context to its configured model.

```mermaid
flowchart LR
  A["Upload documents"] --> B["Ask a question"] --> C["Retrieve supporting text"] --> D["Answer with references"]
```

1. **Upload documents.** Extract and index content for the selected workspace.
2. **Ask a question.** Personal and company interfaces use their own API paths. Company mode checks membership.
3. **Retrieve supporting text.** Select passages from the appropriate corpus.
4. **Answer with references.** Return the answer with supporting source information for review.

**Verification.** GitHub’s backend, frontend and Docker jobs passed for this source revision. This review did not test a live provider, the public demo, or a company deployment. [View the hosted check.](https://github.com/rriyansh/RAG-Assistant/actions/runs/47683489002/job/146189698154)

**Source files.** [`src/api/main.py`](https://github.com/rriyansh/RAG-Assistant/blob/5d61d0df4e4333fdf46a76e1e4be7542d33b2800/src/api/main.py) · [`src/api/company_store.py`](https://github.com/rriyansh/RAG-Assistant/blob/5d61d0df4e4333fdf46a76e1e4be7542d33b2800/src/api/company_store.py) · [`frontend/app/company/page.tsx`](https://github.com/rriyansh/RAG-Assistant/blob/5d61d0df4e4333fdf46a76e1e4be7542d33b2800/frontend/app/company/page.tsx) · [`docs/company-mode.md`](https://github.com/rriyansh/RAG-Assistant/blob/5d61d0df4e4333fdf46a76e1e4be7542d33b2800/docs/company-mode.md)

**Conclusion.** ResoAgent demonstrates how to pair conversational answers with traceable evidence. The company flow deliberately keeps access at the workspace level; it is not per-document permissioning, and deployment still requires a configured identity provider, protected storage, and an approved model.

### MCP API Bridge: OpenAPI to MCP Generator

[Read the case study](https://iamreyansh.online/projects/mcp-api-bridge) · [Source and local quickstart](https://github.com/rriyansh/mcp-api-bridge/tree/79420c8bed45450a17963ff7066d3dca6879495f) · [v0.1.0 release](https://github.com/rriyansh/mcp-api-bridge/releases/tag/v0.1.0) · [Implementation and CI](https://github.com/rriyansh/mcp-api-bridge/pull/1)

Compile local OpenAPI, Swagger, Postman, REST manifests and GraphQL SDL into typed MCP tools. No model endpoint or model API key is needed. After open-source dependencies are installed, `inspect` runs offline; `serve` exposes an MCP stdio server whose tool calls go only to the configured backend.

```mermaid
flowchart LR
  A["Local API definition"] --> B["Parse and validate"]
  B --> C["Inspect the tool catalog"]
  B --> D["Serve with MCP stdio"] --> E["Call the configured API"]
```

For a first run, clone the source and use its included books example. With Python 3.11+ and an active virtual environment:

```sh
python -m pip install .
mcp-api-bridge inspect examples/openapi.yaml
```

**Verification.** Linux, macOS and Windows CI passed for the implementation PR. The distribution job tested wheel, npm and Docker entry points. The runtime test uses a local test API, not a third-party provider.

**Scope.** REST writes are off by default, GraphQL emits queries only, and some source constructs are intentionally unsupported. The original invoice animation is still a mock presentation, not a live billing call. The bridge does not turn MCP tools into REST routes.

### LLM Cost Router

[Read the full case study](https://iamreyansh.online/projects/llm-cost-router/) · [Reviewed commit `64dfdf2`](https://github.com/rriyansh/llm-cost-router/commit/64dfdf27f5b1ea6401365d511b7f4f51c40571d0)

A Python service that checks a semantic cache before choosing between a fast model and a reasoning model. Its dashboard shows why a route was selected and reports estimated spend and savings.

**Problem.** Repeated prompts can incur repeated model charges, and many straightforward prompts do not need an expensive reasoning model.

**Implementation.** The router validates and rate-limits inputs, embeds the prompt, and checks the local cache for a close match. A cache hit returns without a provider call. On a miss, the service uses its lightweight classifier or the user’s manual route, calls the selected model, and records the outcome. FastAPI provides an optional token-protected interface, while Streamlit exposes the workflow and statistics.

```mermaid
flowchart TD
  A["Prompt"] --> B["Validate, rate-limit and embed"]
  B --> C{"Usable cache hit?"}
  C -->|Yes| D["Reuse cached answer"]
  C -->|No| E["Classify complexity or apply manual route"]
  E --> F["Call fast or reasoning model"]
  F --> G["Cache eligible result"]
  D --> H["Return answer and estimated metrics"]
  G --> H
```

1. **Validate and embed.** Check input and rate limits before generating a query embedding.
2. **Check the semantic cache.** On a close match, return the cached answer without calling a model.
3. **Route cache misses.** Use the classifier or explicit override to choose the fast or reasoning model.
4. **Return answer and route metrics.** Report the selected route, timing and estimated cost; eligible responses enter the cache.

**Verification.** Read the README, API and routing implementation. Test files exist; no hosted checks were listed for this revision, and this review did not call real providers or measure cost savings.

**Source files.** [`README.md`](https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/README.md) · [`src/service.py`](https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/src/service.py) · [`src/router.py`](https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/src/router.py) · [`src/cache.py`](https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/src/cache.py) · [`api.py`](https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/api.py) · [`tests/test_api.py`](https://github.com/rriyansh/llm-cost-router/blob/64dfdf27f5b1ea6401365d511b7f4f51c40571d0/tests/test_api.py)

**Conclusion.** The system makes model-selection tradeoffs visible. Savings depend on the actual prompt mix, model prices, and cache settings; portfolio dashboard figures are examples, not production measurements.

### Local RAG Pipeline Visualizer

[Read the full case study](https://iamreyansh.online/projects/local-rag-pipeline-visualizer/) · [Reviewed commit `932dab1`](https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/commit/932dab12c1ed127286262217bdfb6327f0b72ab7)

A visual walkthrough of document ingestion, chunking, embeddings, retrieval, and grounded answers. The TypeScript starter represents these stages as data so the pipeline is easier to explain or render.

**Problem.** A final answer hides whether a document was cleaned, split, embedded, or retrieved correctly. A named pipeline makes the intended stages visible.

**Implementation.** The dependency-free TypeScript module returns five stage objects with labels, states and detail text. The portfolio animation renders a conceptual document-to-answer workflow. The repository also contains a proposed Streamlit/Ollama/Chroma path, but key Python files are stored with shell heredoc wrappers rather than plain Python.

```mermaid
flowchart LR
  A["Represent incoming documents"] --> B["Model the indexing stages"] --> C["Model retrieval"] --> D["Illustrate grounded output"]
```

1. **Represent incoming documents.** Mark ingestion and chunking ready when the model receives a nonzero document count.
2. **Model the indexing stages.** Show where chunk creation and embedding would occur.
3. **Model retrieval.** Show where a local index would select relevant passages.
4. **Illustrate grounded output.** Show where the retrieved passages support a cited answer.

**Verification.** The README and TypeScript stage builder were reviewed. As committed, ingest.py and rag.py fail Python syntax checks; app.py also begins with a shell heredoc wrapper. The portfolio motion is an illustration, not a recorded run.

**Source files.** [`README.md`](https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/932dab12c1ed127286262217bdfb6327f0b72ab7/README.md) · [`src/pipeline.ts`](https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/932dab12c1ed127286262217bdfb6327f0b72ab7/src/pipeline.ts) · [`app.py`](https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/932dab12c1ed127286262217bdfb6327f0b72ab7/app.py) · [`ingest.py`](https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/932dab12c1ed127286262217bdfb6327f0b72ab7/ingest.py) · [`rag.py`](https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/932dab12c1ed127286262217bdfb6327f0b72ab7/rag.py) · [`vector_store.py`](https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/932dab12c1ed127286262217bdfb6327f0b72ab7/vector_store.py)

**Conclusion.** The TypeScript module and animation are useful for explaining RAG architecture. The Python app should not be described as runnable from this checkout until those files are corrected and the end-to-end path is tested.

### Hybrid RAG with Reranking

[Read the full case study](https://iamreyansh.online/projects/hybrid-rag-with-reranking/) · [Reviewed commit `fe6cfb3`](https://github.com/rriyansh/hybrid-rag-with-reranking/commit/fe6cfb31c88ee809cd041583969070e6ab9529f4)

A FastAPI workbench that combines Qdrant semantic retrieval with BM25 keyword matching, then reranks passages for a cited answer. It accepts PDFs and includes an optional local OCR path for images.

**Problem.** Meaning-based search can miss exact identifiers, while keyword search can miss paraphrases. Returning citations also requires keeping source metadata through indexing and ranking.

**Implementation.** The upload path stages files, checks content hashes, and extracts PDF pages or image text through optional local OCR. The engine stores chunks, vectors and source metadata. A question generates semantic and keyword candidates, merges and reranks them, and passes selected passages to the answer path. With no supporting candidates, the engine returns an explicit no-evidence response instead.

```mermaid
flowchart TD
  A["PDF text or optional image OCR"] --> B["Chunks and source metadata"]
  B --> C["Qdrant vectors"]
  B --> D["BM25 keywords"]
  Q["Question"] --> C
  Q --> D
  C --> E["Merge candidates"]
  D --> E
  E --> F{"Evidence available?"}
  F -->|Yes| G["Rerank and answer with citations"]
  F -->|No| H["Return no-evidence response"]
```

1. **Stage PDF or image.** Validate, hash and extract page text or OCR text.
2. **Index chunks and metadata.** Build the vector and keyword views while retaining document and page information.
3. **Merge and rerank matches.** Combine semantic and keyword candidates; skip generation on the no-evidence path.
4. **Answer with source references.** Use selected evidence and retain honest PDF page or image source labels.

**Verification.** Hosted verification failed at this revision in two workspace API tests: the /status fixture omitted the source_records list. Real OCR and live model-provider calls were not verified in this audit. [View the hosted check.](https://github.com/rriyansh/hybrid-rag-with-reranking/actions/runs/48812892519/job/150080724971)

**Source files.** [`backend/api.py`](https://github.com/rriyansh/hybrid-rag-with-reranking/blob/fe6cfb31c88ee809cd041583969070e6ab9529f4/backend/api.py) · [`backend/core/rag_engine.py`](https://github.com/rriyansh/hybrid-rag-with-reranking/blob/fe6cfb31c88ee809cd041583969070e6ab9529f4/backend/core/rag_engine.py) · [`backend/core/ocr.py`](https://github.com/rriyansh/hybrid-rag-with-reranking/blob/fe6cfb31c88ee809cd041583969070e6ab9529f4/backend/core/ocr.py) · [`frontend/index.html`](https://github.com/rriyansh/hybrid-rag-with-reranking/blob/fe6cfb31c88ee809cd041583969070e6ab9529f4/frontend/index.html) · [`tests/test_workspace_api.py`](https://github.com/rriyansh/hybrid-rag-with-reranking/blob/fe6cfb31c88ee809cd041583969070e6ab9529f4/tests/test_workspace_api.py)

**Conclusion.** The workbench makes hybrid retrieval and citations inspectable. Image handling means OCR text extraction, not general vision; the latest hosted CI failure and the lack of a real OCR smoke test limit what this review can claim.

### SLM Invoice JSON Extractor

[Read the full case study](https://iamreyansh.online/projects/slm-invoice-json-extractor/) · [Reviewed commit `e21d189`](https://github.com/rriyansh/slm-invoice-json-extractor-lora/commit/e21d189b271f5aa9fd30510438d2c06485b3f2fd)

An experimental invoice-to-JSON pipeline. It sends supplied invoice text to an Ollama model and uses Pydantic to validate fields such as invoice number, vendor, date, and total.

**Problem.** Invoice text can be messy and layouts vary. Downstream code needs predictable field names and types rather than prose.

**Implementation.** The training script configures LoRA on a 4-bit Llama 3.2 3B base and defines a GGUF export. Inference is separate: raw text is sent to the configured Ollama model in JSON mode; its response is parsed and validated by InvoiceSchema. Invalid JSON or schema values return an error instead of being reported as successful extraction.

```mermaid
flowchart LR
  A["Receive invoice text"] --> B["Generate JSON with Ollama"] --> C["Parse and validate"] --> D["Return data or an error"]
```

1. **Receive invoice text.** Provide already-extracted text to inference.
2. **Generate JSON with Ollama.** Ask the configured local model for structured fields.
3. **Parse and validate.** Check the JSON and field types with Pydantic.
4. **Return data or an error.** Only parsed and validated records are returned as successful.

**Verification.** Reviewed training, inference, schema and Modelfile. No hosted checks were listed for this commit; training, local model calls, and OCR were not run.

**Source files.** [`src/train.py`](https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/train.py) · [`src/inference.py`](https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/inference.py) · [`src/schema.py`](https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/src/schema.py) · [`Modelfile`](https://github.com/rriyansh/slm-invoice-json-extractor-lora/blob/e21d189b271f5aa9fd30510438d2c06485b3f2fd/Modelfile)

**Conclusion.** The source shows a text-to-validated-record proof of concept. The preview illustrates a potential OCR front end, but the checked-in inference script accepts text and does not implement PDF or image OCR. A trained artifact and extraction accuracy were not verified.

## Conclusion

The projects share a practical goal: make it clear what happens between input and output. Citations help a reader check an answer, routing explanations make cost decisions legible, and typed validation gives downstream code a predictable boundary. The portfolio keeps the visual demos separate from source evidence so you can distinguish a design concept, checked-in implementation and verified runtime behavior.
