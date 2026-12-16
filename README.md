# Reyansh Dixit | Engineering Portfolio

[Open the portfolio](https://iamreyansh.online/) · [Browse projects](https://iamreyansh.online/projects)

A portfolio for my work on retrieval, AI tools and model routing. The main list is deliberately text-only: read what a project does, open an animated preview when you want the visual walkthrough, or go straight to the case study for the implementation, source revision and limitations.

The animations are local HTML presentations, not embedded live dashboards. Example outputs and metrics are illustrative unless a case study says otherwise. Separate project repositories own their own code and deployment instructions.

## Browser preview

[![Portfolio introduction at desktop and mobile widths](docs/media/portfolio-preview.webp)](https://iamreyansh.online/)

These are local Chromium captures at 1,440 px and 393 px. Open the [live portfolio](https://iamreyansh.online/) or the [project directory](https://iamreyansh.online/projects).

## Contents

- [How the portfolio works](#how-the-portfolio-works)
- [Technology stack](#technology-stack)
- [Quickstart & Run Commands](#quickstart--run-commands)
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

The project notes drive both project listings. Seven editorial case studies have English, French, and Hinglish editions with direct URLs and a no-reload language switcher. A GitHub mark links to reviewed source where available. The MCP API Bridge browser preview is illustrative; its separate repository now ships a working local CLI and stdio server. The site builds prerendered HTML for each published route so core content and case-study links are available without relying on the preview scripts. React adds the interactive preview dialog; the iframe is mounted only when requested and removed again on close.

The projects featured below run separately; their dependencies are not needed for the portfolio.

## Technology stack

| Layer | Technology and role |
| --- | --- |
| Browser | React, TypeScript, HTML and CSS render the portfolio and mount interactive previews on demand. |
| Build | [Vite](vite.config.ts) and React’s static renderer produce direct route HTML for the portfolio and its case studies. |
| Serving | [Cloudflare Workers](worker/index.js) handles requests and health checks; [Wrangler](wrangler.jsonc) binds the built assets from `dist/`. |
| Verification | [npm scripts](package.json) cover type checking, routes, links, structured data and Worker behavior without deploying. |

## Quickstart & Run Commands

Node.js 22.13+ or 24 and npm; GitHub access to the private repository.

None for local use. Optional `.env.example` names: `INDEXNOW_KEY`, `VITE_GA4_ID`, `BUILD_SHA`, `SENTRY_DSN`. Keep placeholder/example credentials out of version control. `BUILD_SHA` is optional Worker metadata; analytics, IndexNow and monitoring are not needed for local viewing.

```bash
git clone --branch main https://github.com/rriyansh/rriyansh-portfolio.git &&
cd rriyansh-portfolio &&
npm ci &&
npm run dev:worker
```

Open http://127.0.0.1:8787/; the same process serves `/api/health` and the built portfolio. No Cloudflare sign-in is needed in local mode. For Vite hot reload without the Worker, use `npm run dev`. For static routes, schema, links, and Worker contract validation, use `npm run verify`. Re-run the Worker command after changing a bundled frontend source file.

Before shipping a visual change, open and close the preview at phone and desktop widths, confirm focus returns, and check the case-study links.

### Which check should I run?

| Change | Local verification |
| --- | --- |
| Homepage copy, title, or structured data | `npm run build && npm run verify:build && npm run check:schema`. Check the rendered HTML in `dist/index.html`; the title in the browser tab and the page heading are separate. |
| Redirect, response header, or health endpoint | `npm run verify:worker`. This uses a mock asset binding, so it does not deploy or change Cloudflare settings. |
| Case-study links or a localized slug | `npm run build && npm run check:links`. Open the affected path directly and check that any source link goes to the revision discussed. |

Run `npm run verify` before review if the change spans both the frontend and the Worker. Neither the full verification command nor the commands above publish the site.

## Repository map

| Path | Responsibility |
| --- | --- |
| `src/main.tsx`, `src/App.tsx` | Route selection, shared branding and page composition |
| `src/components/hero/` | Introduction, profile actions and linked brand marks |
| `src/components/projects/Projects.tsx` | Text project directory and on-demand sandboxed previews |
| `src/components/projects/ProjectStudy.tsx` | Project explanations, workflows and evidence links |
| `src/components/projects/*-preview.html` | Self-contained visual walkthroughs for selected projects |
| `src/data/projectNotes.ts` | Shared project descriptions, workflow steps and audit notes |
| `src/seo/`, `vite.config.ts` | Static routes, metadata, structured data and sitemaps |
| `worker/index.js`, `wrangler.jsonc` | Cloudflare asset serving, redirects and Worker configuration |
| `scripts/`, `.github/workflows/` | Build, route, SEO and deployment checks |

## Project walkthroughs

### JUnit Triage

[Read the JUnit Triage case study](https://iamreyansh.online/projects/junit-triage) · [Source and quickstart](https://github.com/rriyansh/junit-triage)

The preview follows the checkout XML fixtures. Both runs have two failures, but only one is new. The case study explains retry handling, missing tests and the difference between writing a report and blocking CI.

### MotionWeb

[Read the MotionWeb case study](https://iamreyansh.online/projects/motionweb) · [Source and quickstart](https://github.com/rriyansh/MotionWeb)

MotionWeb pairs an editable HTML/CSS scene with a timeline and frame-by-frame rendering. The case study covers local reference analysis, layout diagnostics, and video or standalone source export. The [release candidate](https://github.com/rriyansh/MotionWeb/releases/tag/v1.0.1-rc.1) includes the landscape and portrait demo exports and their editable scene.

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

[Read the case study](https://iamreyansh.online/projects/mcp-api-bridge) · [MCP API Bridge v0.1.1](https://github.com/rriyansh/mcp-api-bridge/releases/tag/v0.1.1)

The bridge turns local OpenAPI, Swagger, Postman, REST, and GraphQL definitions into Model Context Protocol tools. `inspect` prints a reviewable catalog; `serve` exposes it to a client over stdio. Compilation does not need an LLM API key. A configured upstream service may still require its own credentials.

**Preview.** The browser animation shows an example invoice endpoint and a simulated response. It does not connect to live services.

**Verification.** [Release CI](https://github.com/rriyansh/mcp-api-bridge/actions/runs/48995689407) passed on v0.1.1, including local stdio fixtures.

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

[Read the full case study](https://iamreyansh.online/projects/local-rag-pipeline-visualizer/) · [Reviewed current commit `2125944`](https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/commit/2125944700d82cf04a95aa6d564cb561405e3257)

A local Streamlit workbench that shows how a FAQ becomes an answer: text cleaning, embeddings, retrieval and the final prompt. A separate TypeScript module describes those stages without running the pipeline.

**Problem.** A final answer alone does not show which passages were found or whether they were relevant. The trace makes those decisions visible.

**Implementation.** The Streamlit app indexes a local FAQ with Ollama embeddings and Chroma, shows which passages pass the relevance cutoff, and passes qualifying passages to a local chat model. The TypeScript module and portfolio animation are separate illustrations.

```mermaid
flowchart LR
  A["Prepare FAQ entries"] --> B["Embed and index locally"] --> C["Apply the relevance cutoff"] --> D["Generate or return no context"]
```

1. **Prepare the FAQ.** Separate FAQ entries and tokenize the text for inspection.
2. **Index embeddings locally.** Use Ollama to embed the FAQ and store vectors in Chroma.
3. **Inspect retrieval.** Compare retrieved passages and see which meet the relevance cutoff.
4. **Inspect the answer path.** Only qualifying passages enter the generation prompt. With none, the app returns a no-context response.

**Verification.** The current Python checkout passes syntax checks and the local suite, including Streamlit smoke tests with mocked model services. Live Ollama inference was not verified. Shell wrappers prevented the earlier 932dab1 snapshot from running as plain Python. [Archived snapshot](https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/commit/932dab12c1ed127286262217bdfb6327f0b72ab7).

**Source files.** [`README.md`](https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/README.md) · [`src/pipeline.ts`](https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/src/pipeline.ts) · [`app.py`](https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/app.py) · [`ingest.py`](https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/ingest.py) · [`rag.py`](https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/rag.py) · [`vector_store.py`](https://github.com/rriyansh/Local-Rag-Pipeline-Visualizer/blob/2125944700d82cf04a95aa6d564cb561405e3257/vector_store.py)

**Conclusion.** Use the local app to inspect a retrieval trace and compare how the relevance cutoff changes the passages supplied to the model. The portfolio animation is not a recording.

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

The **Broken links** workflow runs weekly and can also be started manually from GitHub Actions.
