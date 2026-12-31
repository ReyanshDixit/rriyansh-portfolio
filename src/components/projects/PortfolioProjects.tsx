import { projectCaseStudies } from "../../data/projectCaseStudies";

export function PortfolioProjects() {
  return (
    <section
      className="portfolio-projects"
      id="projects"
      aria-labelledby="projects-title"
    >
      <h2 id="projects-title">Projects</h2>
      <ul className="portfolio-projects-list">
        {projectCaseStudies.map((project) => (
          <li className="portfolio-project-item" key={project.slug}>
            <h3>{project.name}</h3>
            <p>{project.summary}</p>
            <a className="portfolio-case-btn" href={project.path} aria-label={`Case study: ${project.name}`}>
              Case study
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
