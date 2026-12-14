import { workPublished, workStudies, workStudyPath } from "../../data/workStudies";
import { Breadcrumbs } from "./Breadcrumbs";

export function WorkPage({ path }: { path: string }) {
  const item = workStudies.find((study) => path === workStudyPath(study.slug));
  const crumbs = [{ label: "Home", href: "/" }, { label: "Selected Work", href: "/work" }];
  if (path === "/work") {
    return <main className="content-page portfolio-policy">
      <Breadcrumbs items={crumbs} />
      <h1>Selected Work</h1>
      <p>Three engineering case studies. Results are from documented tests, not production or client metrics.</p>
      <ul>
        {workStudies.map((study) => <li key={study.slug}>
          <h2><a href={workStudyPath(study.slug)}>{study.project}: {study.title}</a></h2>
          <p>{study.description}</p>
        </li>)}
      </ul>
    </main>;
  }
  if (!item) return <main className="content-page portfolio-policy"><h1>Case study not found</h1><a href="/work">Selected Work</a></main>;

  return <main className="content-page portfolio-policy">
    <Breadcrumbs items={[...crumbs, { label: item.project, href: path }]} />
    <article>
      <p>{item.project} · Published <time dateTime={workPublished}>14 December 2026</time></p>
      <h1>{item.title}</h1>
      <ul aria-label="Tech stack" className="flex flex-wrap gap-2 list-none p-0">
        {item.stack.map((technology) => <li key={technology} className="rounded-full border px-3 py-1">{technology}</li>)}
      </ul>
      <h2>Problem</h2><p>{item.problem}</p>
      <h2>Constraints</h2><p>{item.constraints}</p>
      <h2>Architecture</h2><p>{item.architecture}</p>
      <h2>Result</h2><p><strong>Test evidence:</strong> {item.result}</p>
      <p><a href={item.evidenceUrl}>{item.evidenceLabel}</a> · <a href={item.projectPath}>Project walkthrough and preview</a></p>
    </article>
    <p><a href="/work">All case studies</a></p>
  </main>;
}
