import React from "react";
import type { ProjectNote } from "../../data/projectNotes";

type SourceProject = Pick<ProjectNote, "name" | "repository" | "repositoryAvailable" | "source">;

export function ProjectSourceLink({ project }: { project: SourceProject }) {
  // A public repository can be linked without claiming reviewed application code.
  if (!project.source && !project.repositoryAvailable) return null;
  const label = `${project.source ? "GitHub source" : "GitHub repository"}: ${project.name}`;
  return <a className="project-github-icon" href={project.repository} aria-label={label} title={label}>
    <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
      <path d="M12 .297a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.04-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.31-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.82 1.1.82 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.22.69.83.57A12 12 0 0 0 12 .297Z" />
    </svg>
  </a>;
}
