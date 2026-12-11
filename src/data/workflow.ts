export const workCopy = {
  architecture: {
    title: "Clean architecture first",
    heading: "AI System Architecture",
    detail: "Document retrieval, tool integrations, and model routing",
  },
  build: {
    title: "From idea to release",
    steps: [
      { label: "Plan", title: "Define the handoffs", detail: "Map the inputs, outputs, and where the system can fail." },
      { label: "Build", title: "Connect the workflow", detail: "Build one complete path from input to result before adding more." },
      { label: "Ship", title: "Release with checks", detail: "Run the checks, then verify the deployed path." },
    ],
  },
  resilience: {
    title: "Design for failure",
    modes: [
      { label: "Normal", title: "Primary route", detail: "The primary service handles the request." },
      { label: "Timeout", title: "Fallback route", detail: "If the primary times out, the request switches to a backup." },
    ],
  },
} as const;
