import React from "react";
import { modelStudy } from "../../data/modelStudy";
import { editorialPath, modelStudyHome } from "../../seo/model-paths";

const highlights = [
  ["Workflow architecture", "Define the invoice-to-JSON contract and choose what the system must reject."],
  ["Refine the basic structure", "Validate a prompt-and-schema baseline before touching model weights."],
  ["Prepare and split the data", "Clean examples, protect private fields, and hold out unseen invoice templates."],
  ["Fine-tune and evaluate", "Train a LoRA adapter, then compare parsing, field accuracy, and failure modes against the baseline."],
  ["Package and plan the rollout", "Export GGUF, retest the artifact, and define monitoring and rollback gates."],
];

export function ModelStudyTeaser() {
  return <section id="model-work" className="model-teaser" aria-labelledby="model-work-title">
    <h2 id="model-work-title">Building a tuned invoice model</h2>
    <p className="model-teaser-lead">{modelStudy.en.lead}</p>
    <ol>{highlights.map(([title, detail], index) => <li key={title}>
      <h3>Step {index + 1}: {title}</h3><p>{detail}</p>
    </li>)}</ol>
    <a className="model-study-action" href={modelStudyHome}>Read the end-to-end fine-tuning case study</a>
    <p className="model-editorial-link"><a href={editorialPath}>Editorial standards and site index</a></p>
  </section>;
}
