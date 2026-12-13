# Reyansh Dixit | Engineering Portfolio

[Open the portfolio](https://iamreyansh.online/) · [Browse projects](https://iamreyansh.online/projects)

A portfolio for my work on retrieval, AI tools, model routing, local assistants, and motion graphics. The main list is deliberately text-only: read what a project does, open an animated preview when you want the visual walkthrough, or go straight to the case study for the implementation, source revision and limitations.

The animations are local HTML presentations, not embedded live dashboards. Example outputs and metrics are illustrative unless a case study says otherwise. Separate project repositories own their own code and deployment instructions.

## Browser preview

[![Portfolio introduction at desktop and mobile widths](docs/media/portfolio-preview.webp)](https://iamreyansh.online/)

These are local Chromium captures at 1,440 px and 393 px. Open the [live portfolio](https://iamreyansh.online/) or the [project directory](https://iamreyansh.online/projects).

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

The project notes drive both project listings. Eight project case studies have English, French, and Hinglish editions with direct URLs and a no-reload language switcher. A GitHub mark links to reviewed source where available. The MCP API Bridge browser preview is illustrative; its separate repository now ships a working local CLI and stdio server. The site builds prerendered HTML for each published route so core content and case-study links are available without relying on the preview scripts. React adds the interactive preview dialog; the iframe is mounted only when requested and removed again on close.

**Stack:** React, TypeScript, Vite, HTML/CSS and Cloudflare Workers. The projects featured below may use different stacks; those dependencies are not required to run the portfolio.

## Run and verify locally

Use Node.js 22 and npm, matching the CI environment. The portfolio repository is private; sign in to GitHub with an account that has access before cloning.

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
| `src/data/projectNotes.ts` | Shared project descriptions, workflow steps and pinned evidence |
| `src/data/projectStudyCopy.ts`, `src/seo/project-paths.ts` | English, French and Hinglish case-study copy and static paths |
| `src/seo/`, `vite.config.ts` | Static routes, metadata, structured data and sitemaps |
| `worker/index.js`, `wrangler.jsonc` | Cloudflare asset serving, redirects and Worker configuration |
| `scripts/`, `.github/workflows/` | Build, route, SEO and deployment checks |

## Project walkthroughs

The audit started from portfolio commit [`00be817`](https://github.com/rriyansh/rriyansh-portfolio/commit/00be817e660c73107d09fea2222ddfe8ea8f0e70). Each entry links to a reviewed commit or PR and identifies whether the feature was merged. A green PR is not a release. A source review is not an end-to-end runtime test.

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

[Read the case study](https://iamreyansh.online/projects/mcp-api-bridge) · [MCP API Bridge v0.1.1](https://github.com/rriyansh/mcp-api-bridge/releases/tag/v0.1.1)

The bridge turns local OpenAPI, Swagger, Postman, REST, and GraphQL definitions into Model Context Protocol tools. `inspect` prints a reviewable catalog; `serve` exposes it to a client over stdio. Compilation does not need an LLM API key. A configured upstream service may still require its own credentials.

**Preview.** The browser animation shows an example invoice endpoint and a simulated response. It does not connect to live services.

**Verification.** [Release CI](https://github.com/rriyansh/mcp-api-bridge/actions/runs/48995689407) passed on v0.1.1, including local stdio fixtures.

### LLM Cost Router

[Case study](https://iamreyansh.online/projects/llm-cost-router) · [Verified source](https://github.com/rriyansh/llm-cost-router/tree/2481c672f40ccfee743089402f72533868c7306d) · [CI](https://github.com/rriyansh/llm-cost-router/actions/runs/49054625238) · [PR #4](https://github.com/rriyansh/llm-cost-router/pull/4)

A Python service that routes prompts to fast or reasoning models and measures provider usage. The tested upgrade streams the route decision before generation and skips provider calls for eligible exact-cache hits.

1. **Check request and cache policy.** Expired entries, forced routes and unsuitable prompts do not reuse cache; approximate matching is opt-in.
2. **Choose and emit a route.** FastAPI streams the selected route and reason before the provider answer. Embeddings are loaded lazily when Auto needs them.
3. **Limit low-cost generation.** The fast route has a configurable output cap. A truncated reply is flagged and not cached.
4. **Report usage separately.** Provider-reported tokens, missing counts, cache hits and estimated costs stay distinguishable.

With the same simulated workload, the tested branch used 2 instead of 9 provider attempts and 180 instead of 1,170 reported fixture tokens. That is repeatable test evidence, not a claim about real invoices, usage, or savings. PR #4 passed CI; not merged. The savings figures are from a deterministic fixture, not provider billing.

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

[Case study](https://iamreyansh.online/projects/slm-invoice-json-extractor) · [Verified source](https://github.com/rriyansh/slm-invoice-json-extractor-lora/tree/3bf3780415cb152cf2c8c8c9efb369214611d00e) · [CI](https://github.com/rriyansh/slm-invoice-json-extractor-lora/actions/runs/49054667502) · [PR #1](https://github.com/rriyansh/slm-invoice-json-extractor-lora/pull/1)

An invoice-to-JSON prototype using local Ollama inference and a Pydantic schema. The tested OCR upgrade accepts scans and mixed PDFs, uses embedded page text where available and runs local OCR on scanned pages.

1. **Read the PDF text layer.** Poppler extracts embedded text page by page where available.
2. **Use OCR only where needed.** Tesseract handles scanned pages and supported images locally. The CLI supports language and OCR mode options.
3. **Review the extracted text.** OCR-only mode reports page order, extraction method and available OCR confidence without calling a model.
4. **Validate structured output.** The configured Ollama model receives extracted text, then Pydantic verifies field types before returning JSON.

Real OCR tests recognized a synthetic scan and preserved page order in a mixed PDF. Mocked model tests check the JSON contract, not extraction accuracy, a trained artifact, or production readiness. OCR PR #1 passed CI; not merged. Local model inference was mocked and extraction accuracy was not benchmarked.

### MotionWeb

[Case study](https://iamreyansh.online/projects/motionweb) · [Verified source](https://github.com/rriyansh/MotionWeb/tree/6acf29626bd7dc9ad158c37a60ec0abb89fd11b5) · [CI](https://github.com/rriyansh/MotionWeb/actions/runs/49050908478)

A local motion-graphics editor that turns a brief or imported reference clip into an editable scene. Released timeline work shares frame timing between preview and export using TypeScript and Rust/WebAssembly.

1. **Build or edit a scene.** Start from an offline preset, a locally analyzed clip or a brief, then edit the scene in the browser.
2. **Inspect timeline timing.** The typed frame clock coordinates preview stepping and export timestamps. The Rust/WebAssembly kernel has a fallback.
3. **Export frames into a deliverable.** Chromium renders the frames and FFmpeg encodes media formats where required. The timeline upgrade does not prove faster video encoding.

**Prerelease:** [MotionWeb v1.0.1-rc.1](https://github.com/rriyansh/MotionWeb/releases/tag/v1.0.1-rc.1) adds one repair attempt for incomplete scenes, configurable model output limits, and complete-scene-only editor updates. Its assets include the separate editable 12-second MCP API Bridge demo and portrait and landscape MP4s, each verified frame by frame at 60 fps. The generator changes are still under review in [PR #29](https://github.com/rriyansh/MotionWeb/pull/29).

The merged timeline is verified. Real online reference search, 4K photo import, editable CSS 3D shapes, plain-text chat progress and the fading export gradient are tested in a follow-up patch and are not available on the public default branch. TypeScript and Rust/WebAssembly timing is merged and verified. The media tools, reference search, chat refresh and export gradient are not published.

### Mac Agent

[Case study](https://iamreyansh.online/projects/macagent) · [Verified source](https://github.com/rriyansh/macagent/tree/803e91139b941e510d9068b721b9bd6092888078) · [CI](https://github.com/rriyansh/macagent/actions/runs/49054661136) · [PR #1](https://github.com/rriyansh/macagent/pull/1)

A Mac-local assistant with a tested iPhone companion branch. Pair over private HTTPS to launch approved Mac apps, preview dedicated workspace text files and save edits only after approval.

1. **Pair a trusted phone.** A separate companion listens on Mac loopback; expose only that port through a private HTTPS connection and use the pairing token.
2. **Launch registered apps.** The phone can request exact Mac bundle IDs in the owner’s allowlist. There is no remote shell or in-app control.
3. **Approve a workspace edit.** Preview small existing text files from a single dedicated folder, review the change and approve the save. Stale previews are rejected.
4. **Stream text replies.** Ollama runs locally by default; NVIDIA is opt-in via server environment settings. Chat does not gain access to workspace files or Mac tools.

The companion was verified in a mobile-size Chromium smoke test with a mocked provider. Native app launches, physical iPhone Safari and live Ollama or NVIDIA calls have not been verified. iPhone companion PR #1 passed CI; not merged. Browser smoke test only; no physical iPhone, native macOS app launch, or live models verified.

## Conclusion

The projects share a practical goal: make it clear what happens between input and output. Citations help a reader check an answer, routing explanations make cost decisions legible, and typed validation gives downstream code a predictable boundary. The portfolio keeps the visual demos separate from source evidence so you can distinguish a design concept, checked-in implementation and verified runtime behavior.

The **Broken links** workflow runs weekly and can also be started manually from GitHub Actions.
