import React from "react";
import { modelStudyHome } from "../../seo/model-paths";

const steps = [
  { title: "Workflow architecture", detail: "Turn supplied invoice text into a schema-checked result. Send invalid output for review, not downstream.", nodes: ["Invoice text", "Base model", "JSON schema", "Valid record"], accent: "#a5f4e1", branch: "Needs review" },
  { title: "Refining the basic structure", detail: "Define fields and edge cases. Test prompt-only extraction before changing model weights.", nodes: ["Field contract", "Prompt", "Baseline", "Error review"], accent: "#c4b2fa", branch: "Refine prompt" },
  { title: "Prepare and split the data", detail: "Redact private details, check labels, and hold out entire vendor templates to avoid leakage.", nodes: ["Raw examples", "Clean + label", "Group split", "Held-out test"], accent: "#a6d1ff", branch: "Train + validation" },
  { title: "Fine-tune and evaluate", detail: "Train a LoRA adapter on the pretrained base and compare field accuracy and failure rates with the baseline.", nodes: ["Llama base", "LoRA adapter", "Evaluation", "Compare"], accent: "#b0e8a7", branch: "Error slices" },
  { title: "Package and plan rollout", detail: "Export GGUF, retest local Ollama inference, and set release, monitoring, and rollback gates.", nodes: ["Adapter", "GGUF", "Ollama", "Release gate"], accent: "#ffcfa3", branch: "Rollback plan" },
];

function FlowDiagram({ step, index }: { step: typeof steps[number]; index: number }) {
  // Each diagram is SVG rather than a bitmap: labels stay sharp and machine-readable.
  const id = `model-step-gradient-${index}`;
  const boxes = [[12,20],[156,20],[156,100],[12,100]];
  const edges = ["M128 39H154", "M215 59V97", "M156 119H130"];
  return <svg className="model-step-figure" viewBox="0 0 285 179" role="img" aria-label={step.nodes.join(" → ") + "; " + step.branch}>
    <defs>
      <linearGradient id={id}><stop stopColor={step.accent} stopOpacity=".28" /><stop offset="1" stopColor={step.accent} stopOpacity=".06" /></linearGradient>
    </defs>
    <g fill="none" stroke={step.accent} strokeOpacity=".45" strokeWidth="1.4">
      {edges.map(d => <path key={d} d={d} />)}
      <path d="m148 35 5 4-5 4m63 49 4 5 4-5m-84 23-5 4 5 4" />
      <path d="M215 139v16H157" strokeDasharray="3 3" />
    </g>
    {edges.map((d,i) => <path d={d} key={d} pathLength="100" className="model-step-flow" style={{ animationDelay: `${i * .64}s` }} stroke={step.accent} />)}
    {step.nodes.map((node, i) => <g key={node} transform={`translate(${boxes[i][0]} ${boxes[i][1]})`}>
      <rect width="116" height="38" rx="7" fill={`url(#${id})`} stroke={step.accent} strokeOpacity=".52" />
      <text x="58" y="23" textAnchor="middle">{node}</text>
    </g>)}
    <text x="153" y="159" textAnchor="end" className="model-step-branch" fill={step.accent}>{step.branch}</text>
  </svg>;
}

export function ModelStudyTeaser() {
  return <section id="model-work" className="model-teaser" aria-labelledby="model-work-title">
    <header className="model-teaser-heading">
      <h2 id="model-work-title">I'm working on fine-tuning model</h2>
      <p className="model-teaser-lead">The goal is a small model that turns supplied invoice text into structured JSON. These diagrams show the path from the schema and baseline to tuning, evaluation, and release checks.</p>
    </header>
    <ol className="model-step-grid">{steps.map((step, index) => <li key={step.title} className="model-step-card" style={{"--step-accent": step.accent} as React.CSSProperties}>
      <h3>Step {index + 1}: {step.title}</h3>
      <FlowDiagram step={step} index={index} />
      <p>{step.detail}</p>
    </li>)}</ol>
    <a className="model-study-action" href={modelStudyHome} data-measure="case_study_open">Read the end-to-end fine-tuning case study</a>
  </section>;
}
