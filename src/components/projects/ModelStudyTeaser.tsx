import React, { useState } from "react";
import { modelStudyHome } from "../../seo/model-paths";

const steps = [
  { title: "Validate the invoice", detail: "The extractor reads invoice text. Only records that match the field schema can move downstream.", nodes: ["Invoice text", "Base model", "JSON schema", "Valid record"], branch: "Review invalid fields" },
  { title: "Establish a baseline", detail: "Define the fields and test a prompt before training. Keep examples of the errors the prompt cannot resolve.", nodes: ["Field contract", "Prompt", "Baseline", "Error review"], branch: "Revise the prompt" },
  { title: "Separate the test data", detail: "Remove private details and check labels. Keep entire vendor templates out of training to test unfamiliar layouts.", nodes: ["Raw examples", "Clean + label", "Group split", "Held-out test"], branch: "Train and validate" },
  { title: "Fine-tune with LoRA", detail: "Train a small adapter over the base model. Compare field accuracy and validation failures against the baseline.", nodes: ["Llama base", "LoRA adapter", "Evaluation", "Compare"], branch: "Inspect errors by field" },
  { title: "Check the release", detail: "Export to GGUF, repeat the tests locally in Ollama and decide whether the candidate is ready to ship.", nodes: ["Adapter", "GGUF", "Ollama", "Release gate"], branch: "Keep a rollback path" },
];

const boxes = [[5, 9], [181, 9], [181, 91], [5, 91]];
const edges = ["M139 30H181", "M248 51V91", "M181 112H139", "M248 133V155Q248 163 240 163H173"];
const timing = [0, 1.2, 2.4, 3.6];

function FlowDiagram({ step }: { step: typeof steps[number] }) {
  return <svg className="model-step-figure" viewBox="0 0 320 182" role="img"
    aria-label={step.nodes.join(" → ") + ". " + step.nodes[2] + " → " + step.branch}>
    <g fill="none" stroke="#717179" strokeWidth="1.4">
      {edges.map((d, i) => <path key={d} d={d} strokeDasharray={i === 3 ? "3 3" : undefined} />)}
      <path d="m174 26 5 4-5 4m70 50 4 5 4-5m-106 24-5 4 5 4m34 43-5 4 5 4" />
      {edges.map((d, i) => <path key={d + "-flow"} d={d} pathLength="100"
        className="model-step-flow" style={{ animationDelay: timing[i] + "s" }} />)}
    </g>
    {step.nodes.map((node, i) => <g key={node} transform={`translate(${boxes[i][0]} ${boxes[i][1]})`}>
      <rect className="model-step-node" style={{ animationDelay: timing[i] + "s" }} width="134" height="42" rx="9" />
      <text x="67" y="26" textAnchor="middle">{node}</text>
    </g>)}
    <text x="165" y="168" textAnchor="end" className="model-step-branch">{step.branch}</text>
  </svg>;
}

export function ModelStudyTeaser() {
  const [paused, setPaused] = useState(false);
  return <section id="model-work" className="model-teaser" aria-labelledby="model-work-title">
    <header className="model-teaser-heading">
      <h2 id="model-work-title">Fine-tuning an invoice model</h2>
      <p className="model-teaser-lead">I’m working on a small model that converts invoice text into structured JSON. Here’s how I plan to test it before release.</p>
      <button type="button" className="model-motion-control" aria-controls="model-diagrams" onClick={() => setPaused(!paused)}>
        {paused ? "Play diagrams" : "Pause diagrams"}
      </button>
    </header>
    <ol id="model-diagrams" className="model-step-grid" data-paused={paused}>{steps.map((step, index) =>
      <li key={step.title} className="model-step-card">
        <h3><span>{String(index + 1).padStart(2, "0")}</span> {step.title}</h3>
        <FlowDiagram step={step} />
        <p>{step.detail}</p>
      </li>)}</ol>
    <a className="model-study-action" href={modelStudyHome} data-measure="case_study_open">Read the end-to-end fine-tuning case study</a>
  </section>;
}
