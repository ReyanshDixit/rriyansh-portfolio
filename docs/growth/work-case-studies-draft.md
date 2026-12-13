# Selected work — three case-study drafts

Private review copy for the proposed `/work` page. These are independent engineering projects, not client engagements. Results are build or test evidence rather than user growth, revenue, or production speed claims.

## MotionWeb — recovering a browser-to-video pipeline

**Problem.** A fresh clone could load the editor yet fail when rendering a movie. Separate model and prompt failures could stop the user before they reached an editable scene.

**Constraints.** Preserve the timeline and the project the user already has open. A renderer must tolerate missing bundled Chromium when a supported browser is already installed. It should not silently replace failed output or claim that local smoke tests validate a hosted model.

**Architecture.** The renderer checks Playwright Chromium, installed Chrome and Edge, then supported system paths. Scene generation bounds the visible headline without discarding the long brief. The agent strips streamed reasoning markup across chunk boundaries and permits a bounded retry. The browser still performs rendering and FFmpeg encodes the result; timestamp computation is not a stand-in for displayed FPS.

**Result.** The runtime-fix smoke produced one **1280×720 H.264 MP4 at 30 fps** in Chromium with an empty bundled-browser cache. That proves the exporter path under that test, not 60 fps playback or a startup-time claim. [Runtime-fix revision](https://github.com/rriyansh/MotionWeb/commit/e7f1201e597c26bacfa1397ba6f4b1f5e2131bd9).

## Reso Agent — making document answers inspectable

**Problem.** A fast document answer is not useful if a reader cannot tell which page supports it. A phone-only reviewer also needs to inspect the UI without carrying a full AI service stack.

**Constraints.** Keep inference and provider credentials out of the frontend preview. Retain page references through retrieval, and do not present UI connectivity as proof that authorized retrieval or model inference succeeded.

**Architecture.** Next.js renders the chat and citation views. FastAPI handles retrieval and streams responses, and Chroma provides persistent vector search for the personal collection. Ingestion retains page metadata. A separately tested static export can embed the frontend assets in one offline Python preview file; preview HTTP requests stay on the local device.

**Result.** On one exact-main preview build, **3 routes** (home, appearance, workshop) and **25 CSS/JavaScript assets** returned HTTP 200. That check measured the export and serving path, not retrieval quality or physical-iPhone rendering. [Preview source revision](https://github.com/rriyansh/RAG-Assistant/commit/957acc8158052729d46b977b998e442243a5729b).

## MCP API Bridge — from API contracts to discoverable tools

**Problem.** Developers with an API specification often rewrite wrappers just to expose operations to an MCP client. A wrapper should validate calls and let an operator inspect what is exposed before a client invokes it.

**Constraints.** The conversion must work without a model key. Do not make live external requests to discover basic tool schemas. For the demo, use a synthetic API on loopback, not production data.

**Architecture.** Parse local API descriptions, normalize operations into a consistent representation, derive tool arguments from their schemas, and pass validated operations to the configured HTTP adapter. The CLI separates inspection from execution. A self-contained stdio demo starts its own fixture and makes one real lookup, then cleans up.

**Result.** The local demo exposed the fixture’s `get_book` operation and returned **1 synthetic book**, “The Local Library,” through MCP stdio. This validates one local execution path, not public API reliability or a generic performance gain. [Demo source revision](https://github.com/rriyansh/mcp-api-bridge/tree/1aac5982d319b2502f3f76012edb96fe116e8250).

## JUnit Triage — don't let a skipped test hide a regression

**Problem.** A formerly failing test can be present but skipped in a pull request. The existing missing-test check doesn't catch that state. A reviewer could see green CI with no evidence the failure was fixed.

**Constraints.** Preserve default gate behavior and `--exit-zero`. A real passing attempt must not be treated as a skip, and skipped tests unrelated to baseline failures should not block existing workflows.

**Architecture.** Separate a missing test from one found in the report but not executed. Offer an opt-in gate for the latter and expose explicit, machine-readable reasons in CLI JSON and Action outputs, so CI consumers don't have to parse text.

**Result.** **128 local tests** passed on the gate-reasons revision; this is automated test evidence, not a production CI time-savings claim. [Verified revision](https://github.com/rriyansh/junit-triage/commit/8563f53f88bdef736f5dacf22bc78b344265928f).

## Mac Agent — a paired iPhone launcher that tracks installed apps

**Problem.** The phone could list Mac apps it couldn't launch, forcing users to copy bundle identifiers into configuration. Removed apps could also leave a stale tile.

**Constraints.** Use private pairing, preserve explicit allowlists for app data and preview, and never treat app discovery as permission for remote input or screen access.

**Architecture.** An opt-in launcher resolves installed bundles in known macOS Applications folders. It rechecks bundle metadata and uses the discovered path when opening newly allowed apps. The refreshed catalog owns dynamic entries; the static allowlist remains a separate fallback.

**Result.** **162 tests** passed on Linux, including simulated bundle discovery, app removal, and phone authorization. Physical Mac, iPhone, and Tailscale operation were not independently verified for this revision. [Verified revision](https://github.com/rriyansh/macagent/commit/132f51d05ca0f09bbef4a7a9c4eb48e013293ff9).

### MCP API Bridge follow-up: serve the subset you inspected

A later integration test used identical selectors for offline inspection and the live MCP stdio server, then made a real loopback call from the selected subset. The test suite passed **53 tests** on this revision. Local fixtures don't establish third-party API reliability. [Verified revision](https://github.com/rriyansh/mcp-api-bridge/commit/40d58016c34dfe74aaff1bb4e2d26bc66a52f659).

## On approval

Add a `/work` index to browse the approved stories without replacing the existing project detail routes. Keep the result qualifiers next to the numbers. Prerender the index, add its canonical and sitemap entry, and verify it against the existing site checks before any live deployment.
