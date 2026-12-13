# Open Endpoint Desk — Devpost draft

**Status:** draft only; not registered or submitted. **Team:** proposed solo entry, Reyansh Dixit; confirm before registration. **Deadline:** 11 January 2027, 9:30 pm IST (16:00 UTC), per [official rules](https://cognizant-agenticweb.devpost.com/rules).

## Pitch

Make public service catalogs usable by people and agents without giving an agent permission to book, purchase, or modify anything. Use [MCP API Bridge](https://github.com/rriyansh/mcp-api-bridge) as prior work: adapt its tool-description and input-validation patterns, not its existing CLI as the whole entry. The competition entry would be a new browser interface, a conforming agent-network JSON document and runtime, and an inspectable service lookup with synthetic data. Pin the [challenge specification](https://github.com/cognizant-ai-labs/agentic-web) to the submission-period snapshot before implementation. The release is not yet implemented or verified.

## Project description (100 words)

Open Endpoint Desk turns a public service catalog into a website that people and agents can navigate. A visitor describes a request, such as finding a repair slot, and sees the exact read-only operation the browser runtime proposes. An agent can discover the same operation from a standards-conforming network description. The prototype draws on MCP API Bridge’s approach to schema validation, but adds a browser-native runtime, human-readable previews, and a reproducible fixture. The demo shows a successful lookup and a rejected write, with an explanation of why it was blocked. No account or model key is required for the demo.

## 90-second demo to record

1. **0–20s:** Reyansh introduces the synthetic repair desk and opens the public website in a browser.
2. **20–45s:** Open the agent-network JSON and identify the declared lookup capability; return to the human UI and submit a sample availability query.
3. **45–70s:** Show input validation and the read-only result; demonstrate that an attempted write is rejected and no booking is made.
4. **70–90s:** Show what is reused from MCP API Bridge and what was built for the event; point to the source, reproducible fixture and screenshot.

## Before submission

Verify a public site, the conforming JSON, runnable browser runtime, interactive UI and screenshot. Record Reyansh explaining the live demo in the browser and obtain approval before publishing the sub-two-minute YouTube video or submitting. Confirm eligibility and solo/team status; no application submitted.
