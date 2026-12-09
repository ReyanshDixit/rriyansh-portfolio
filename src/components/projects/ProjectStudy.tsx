import type { ProjectNote } from "@/data/projectNotes";

export function ProjectStudy({ project }: { project: ProjectNote }) {
  return (
    <main className="content-page">
      <nav aria-label="Breadcrumb"><a href="/#projects">Projects</a></nav>
      <h1>{project.name}</h1>
      <p>{project.summary}</p>
      <h2>The problem</h2><p>{project.problem}</p>
      <h2>How it works</h2><p>{project.process}</p>
      <h2>The result</h2><p>{project.result}</p>
      <a href={project.repository}>Source code on GitHub</a>
    </main>
  );
}
