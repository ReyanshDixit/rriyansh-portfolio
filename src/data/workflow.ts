export const workCopy = {
  architecture: {
    title: "Clean architecture first",
    heading: "AI System Architecture",
    detail: "Document retrieval, tool integrations, and model routing",
  },
  build: {
    title: "Iterate and ship",
    heading: "Ready to ship",
    detail: "Test the main flow before release",
  },
  review: {
    title: "Verify the result",
    checks: [
      ["Answer quality", "Check whether each citation supports the answer."],
      ["Cost and latency", "Compare cached and routed requests with a baseline."],
      ["Release checks", "Test failures and fallback paths before shipping."],
    ],
  },
} as const;
