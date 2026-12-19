import { useEffect, useRef, useState } from "react";
import { hasProjectPreview } from "./preview-index";
import { ProjectSourceLink } from "./ProjectSourceLink";
import { ProjectPreviewIcon, ProjectCaseStudyIcon } from "./ProjectActionIcons";
import { projectNotes, workingProjectsTitle, type ProjectNote } from "@/data/projectNotes";

type PreviewState =
  | { status: "loading" }
  | { status: "ready"; module: typeof import("./project-preview-content") }
  | { status: "error" };

function ProjectPreviewBody({ preview, slug }: { preview: PreviewState; slug: string }) {
  if (preview.status === "loading") return <p role="status">Loading preview…</p>;
  if (preview.status === "error") return <p role="status">The preview could not load. Reload the page to try again.</p>;
  const { WorkflowPreview, animations } = preview.module;
  if (!hasProjectPreview(slug)) return <p role="status">No preview is available.</p>;
  return <WorkflowPreview animation={animations[slug]} />;
}

function ProjectPreviewDialog({
  project, onClose,
}: { project: ProjectNote; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState<PreviewState>({ status: "loading" });
  useEffect(() => {
    // Keep sandboxed preview payloads out of the landing page's initial load.
    let mounted = true;
    void import("./project-preview-content").then(
      (module) => { if (mounted) setPreview({ status: "ready", module }); },
      () => { if (mounted) setPreview({ status: "error" }); },
    );
    return () => { mounted = false; };
  }, []);
  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, []);
  return (
    <dialog ref={dialog} className="working-preview" aria-labelledby="preview-title"
      onClose={onClose} onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
      <div className="working-preview-content">
        <div className="working-preview-heading">
          <h2 id="preview-title">{project.name}</h2>
          <button type="button" aria-label="Close preview" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <ProjectPreviewBody preview={preview} slug={project.slug} />
        <div className="text-project-actions preview-actions"><a className="project-study-link" href={`/projects/${project.slug}`}><ProjectCaseStudyIcon />View Case Study</a><ProjectSourceLink project={project} /></div>
      </div>
    </dialog>
  );
}

export function Projects({ title = "Projects" }: { title?: string }) {
  const [active, setActive] = useState<ProjectNote | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  return (
    <section id="projects" className="text-projects" aria-labelledby="text-projects-title">
      <h2 id="text-projects-title">{title}</h2>
      <ul className="text-projects-list">
        {projectNotes.map((project) => (
          <li className="text-project" key={project.slug}>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <div className="text-project-actions">
              {hasProjectPreview(project.slug) && (
                <button type="button" className="text-project-button" aria-haspopup="dialog"
                  aria-label={`View Preview: ${project.name}`}
                  onClick={(event) => { trigger.current = event.currentTarget; setActive(project); }}>
                  <ProjectPreviewIcon />View Preview
                </button>
              )}
              <a className="project-study-link" href={`/projects/${project.slug}`}
                aria-label={`View Case Study: ${project.name}`}><ProjectCaseStudyIcon />View Case Study</a>
              <ProjectSourceLink project={project} />
            </div>
          </li>
        ))}
      </ul>
      {active && <ProjectPreviewDialog project={active} onClose={() => {
        setActive(null);
        trigger.current?.focus({ preventScroll: true });
      }} />}
    </section>
  );
}

export function WorkingProjects() {
  return <Projects title={workingProjectsTitle} />;
}
