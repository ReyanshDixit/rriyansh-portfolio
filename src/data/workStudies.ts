export const workPublished = "2026-12-14";

export const workStudies = [
  {
    "slug": "motionweb",
    "project": "MotionWeb",
    "title": "Recovering a browser-to-video pipeline",
    "description": "How MotionWeb handles a missing Playwright browser and restores editable scene export, with a measured Chromium and FFmpeg smoke test.",
    "stack": [
      "TypeScript",
      "Playwright",
      "Chromium",
      "FFmpeg"
    ],
    "projectPath": "/projects/motionweb",
    "problem": "A fresh clone could load the editor yet fail when rendering a movie. Separate model and prompt failures could stop the user before they reached an editable scene.",
    "constraints": "Preserve the timeline and the project the user already has open. A renderer must tolerate missing bundled Chromium when a supported browser is already installed. It should not silently replace failed output or claim that local smoke tests validate a hosted model.",
    "architecture": "The renderer checks Playwright Chromium, installed Chrome and Edge, then supported system paths. Scene generation bounds the visible headline without discarding the long brief. The agent strips streamed reasoning markup across chunk boundaries and permits a bounded retry. The browser still performs rendering and FFmpeg encodes the result; timestamp computation is not a stand-in for displayed FPS.",
    "result": "The runtime-fix smoke produced one 1280×720 H.264 MP4 at 30 fps in Chromium with an empty bundled-browser cache. That proves the exporter path under that test, not 60 fps playback or a startup-time claim.",
    "evidenceLabel": "Runtime-fix revision",
    "evidenceUrl": "https://github.com/rriyansh/MotionWeb/commit/e7f1201e597c26bacfa1397ba6f4b1f5e2131bd9"
  },
  {
    "slug": "reso-agent",
    "project": "Reso Agent",
    "title": "Making document answers inspectable",
    "description": "How Reso Agent keeps source pages visible and separates a portable Next.js preview from authenticated FastAPI retrieval and inference.",
    "stack": [
      "Next.js",
      "FastAPI",
      "Python",
      "Chroma"
    ],
    "projectPath": "/projects/resoagent",
    "problem": "A fast document answer is not useful if a reader cannot tell which page supports it. A phone-only reviewer also needs to inspect the UI without carrying a full AI service stack.",
    "constraints": "Keep inference and provider credentials out of the frontend preview. Retain page references through retrieval, and do not present UI connectivity as proof that authorized retrieval or model inference succeeded.",
    "architecture": "Next.js renders the chat and citation views. FastAPI handles retrieval and streams responses, and Chroma provides persistent vector search for the personal collection. Ingestion retains page metadata. A separately tested static export can embed the frontend assets in one offline Python preview file; preview HTTP requests stay on the local device.",
    "result": "On one exact-main preview build, 3 routes (home, appearance, workshop) and 25 CSS/JavaScript assets returned HTTP 200. That check measured the export and serving path, not retrieval quality or physical-iPhone rendering.",
    "evidenceLabel": "Preview source revision",
    "evidenceUrl": "https://github.com/rriyansh/RAG-Assistant/commit/957acc8158052729d46b977b998e442243a5729b"
  },
  {
    "slug": "mcp-api-bridge",
    "project": "MCP API Bridge",
    "title": "From API contracts to discoverable tools",
    "description": "How MCP API Bridge turns a local API contract into validated tool calls, demonstrated with a real stdio request against a synthetic service.",
    "stack": [
      "Python",
      "OpenAPI",
      "JSON Schema",
      "MCP stdio"
    ],
    "projectPath": "/projects/mcp-api-bridge",
    "problem": "Developers with an API specification often rewrite wrappers just to expose operations to an MCP client. A wrapper should validate calls and let an operator inspect what is exposed before a client invokes it.",
    "constraints": "The conversion must work without a model key. Do not make live external requests to discover basic tool schemas. For the demo, use a synthetic API on loopback, not production data.",
    "architecture": "Parse local API descriptions, normalize operations into a consistent representation, derive tool arguments from their schemas, and pass validated operations to the configured HTTP adapter. The CLI separates inspection from execution. A self-contained stdio demo starts its own fixture and makes one real lookup, then cleans up.",
    "result": "The local demo exposed the fixture’s `get_book` operation and returned 1 synthetic book, “The Local Library,” through MCP stdio. This validates one local execution path, not public API reliability or a generic performance gain.",
    "evidenceLabel": "Demo source revision",
    "evidenceUrl": "https://github.com/rriyansh/mcp-api-bridge/tree/1aac5982d319b2502f3f76012edb96fe116e8250"
  }
];

export function workStudyPath(slug: string) {
  return `/work/${slug}`;
}
