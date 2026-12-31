import { useEffect } from "react";
import { projectCaseStudies, type ProjectCaseStudy } from "../../data/projectCaseStudies";

export function CaseStudyPage({ study }: { study: ProjectCaseStudy }) {
  useEffect(() => {
    document.title = study.seoTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", study.seoDescription);
    window.scrollTo(0, 0);
  }, [study.seoTitle, study.seoDescription]);

  const otherStudy = projectCaseStudies.find((item) => item.slug !== study.slug);

  return (
    <main className="case-study-page">
      <nav className="case-study-top-nav" aria-label="Case study navigation">
        <a className="portfolio-case-btn" href="/#projects">
          Back to projects
        </a>
        <a
          className="portfolio-case-btn"
          href={study.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
        </a>
      </nav>

      <article>
        <header className="case-study-hero">
          <h1>{study.name}</h1>
          <p className="case-study-lead">{study.lead}</p>
        </header>

        <figure className="case-study-figure">
          <div className="case-study-image-frame">
            <img
              src={study.architectureImage.src}
              alt={study.architectureImage.alt}
              width={920}
              height={560}
              decoding="async"
            />
          </div>
          <figcaption>{study.architectureImage.caption}</figcaption>
        </figure>

        {study.sections.map((section) => (
          <section
            className="case-study-section"
            id={section.id}
            aria-labelledby={`${section.id}-heading`}
            key={section.id}
          >
            <h2 id={`${section.id}-heading`}>{section.heading}</h2>
            {section.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
            {section.items ? (
              <ul className="case-study-list">
                {section.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            ) : null}
            {section.table ? (
              <div className="case-study-table-wrap">
                <table className="case-study-table">
                  <thead>
                    <tr>
                      {section.table.headers.map((header) => (
                        <th scope="col" key={header}>
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row, rowIdx) => (
                      <tr key={rowIdx}>
                        {row.map((cell, cellIdx) => (
                          <td key={cellIdx}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </section>
        ))}

        {study.evidence && (
          <section className="case-study-section" aria-labelledby="evidence-heading">
            <h2 id="evidence-heading">Source evidence</h2>
            <ul className="case-study-evidence">
              {study.evidence.map(({ label, href }) => (
                <li key={href}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </section>
        )}

        {study.gallery && study.gallery.length > 0 ? (
          <section className="case-study-section" aria-labelledby="visuals-heading">
            <h2 id="visuals-heading">
              {study.slug === "mcp-lens" ? "Dashboard interface" : "Measured results"}
            </h2>
            <div className="case-study-gallery">
              {study.gallery.map((item) => (
                <figure className="case-study-figure" key={item.src} style={{ margin: 0 }}>
                  <div className="case-study-image-frame">
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}
      </article>

      <nav className="case-study-footer-nav" aria-label="More case studies">
        <a className="portfolio-case-btn" href="/#projects">
          All projects
        </a>
        {otherStudy ? (
          <a className="portfolio-case-btn portfolio-case-btn-primary" href={otherStudy.path}>
            {otherStudy.name}
          </a>
        ) : null}
      </nav>
    </main>
  );
}
