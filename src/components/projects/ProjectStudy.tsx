import { modelStudyHome } from "../../seo/model-paths";
import type { ProjectNote } from "@/data/projectNotes";

export function ProjectStudy({ project }: { project: ProjectNote }) {
  const evidence = project.source;
  return (
    <main className="content-page project-study">
      <nav className="content-breadcrumb" aria-label="Breadcrumb"><a href="/#projects">Projects</a></nav>
      <header>
        <h1>{project.name}</h1>
        <p>{project.summary}</p>
      </header>
      <article>
        <h2>The problem</h2><p>{project.problem}</p>
        <h2>How it works</h2><p>{project.process}</p>
        <ol className="project-flow" aria-label="Project workflow">
          {project.flow.map((step) => <li key={step.label}><strong>{step.label}</strong><span>{step.detail}</span></li>)}
        </ol>
        <h2>Verification</h2><p>{project.verification}</p>
        {evidence && (
          <>
            <p>Reviewed commit: <a href={`${project.repository}/commit/${evidence.commit}`}><code>{evidence.commit.slice(0, 7)}</code></a>
              {evidence.check && <> · <a href={evidence.check}>GitHub Actions result</a></>}
            </p>
            <ul className="project-source-files" aria-label="Reviewed files">
              {evidence.files.map((path) => <li key={path}><a href={`${project.repository}/blob/${evidence.commit}/${path}`}><code>{path}</code></a></li>)}
            </ul>
          </>
        )}
        <h2>Conclusion</h2><p>{project.result}</p>
        {project.slug === 'slm-invoice-json-extractor' && <p><a href={modelStudyHome}>Read the end-to-end invoice model fine-tuning case study</a></p>}
        {evidence && <a href={project.repository}>Source code on GitHub</a>}
      </article>
    </main>
  );
}
