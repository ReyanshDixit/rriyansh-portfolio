import React from "react";
import { projectStudyCopy, projectStudyLocaleLabels } from "../../data/projectStudyCopy";
import { projectStudyPath, projectLocales, type ProjectLocale } from "../../seo/project-paths";
import { modelLanguage, modelStudyPath } from "../../seo/model-paths";

const invoiceLinks = {
  en:"Read the full invoice model fine-tuning study", fr:"Lire l’étude complète sur l’ajustement du modèle de factures",
  "hi-Latn":"Invoice model ki full fine-tuning study padhein",
};

export function ProjectStudy({ slug, locale = "en", selector }: {
  slug: string; locale?: ProjectLocale; selector?: React.ReactNode;
}) {
  const copy = projectStudyCopy[slug][locale];
  const previewLabels = { en:"Find the illustrated demo in Projects", fr:"Voir la démonstration dans les projets", "hi-Latn":"Projects mein illustrated demo dekhein" };
  const sources = copy.sources.map(link => link.href.startsWith("https://github.com/rriyansh/rriyansh-portfolio/")
    ? { href:"/#projects", label:previewLabels[locale] } : link);
  return (
    <main className="model-study model-study-wide project-editorial">
      <div className="model-study-tools">
        {selector ?? <nav className="model-static-languages" aria-label={copy.languageLabel}>
          {projectLocales.map(lang => <a key={lang} href={projectStudyPath(slug, lang)} hrefLang={modelLanguage(lang)}
            lang={modelLanguage(lang)} aria-current={lang === locale ? "page" : undefined}>{projectStudyLocaleLabels[lang]}</a>)}
        </nav>}
      </div>
      <article>
        <div className="model-study-intro">
          <h1>{copy.title}</h1>
          <p className="model-study-lead">{copy.lead}</p>
          <p className="model-study-meta">{copy.byline}</p>
          <p className="model-study-status">{copy.status}</p>
        </div>
        <div className="model-study-flow">
          <details className="model-study-contents">
            <summary>{copy.tocLabel}</summary>
            <nav aria-label={copy.tocLabel}>
              <ul>
                {copy.sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}
                {sources.length > 0 && <li><a href="#sources">{copy.sourcesLabel}</a></li>}
              </ul>
            </nav>
          </details>
          <div className="model-study-main">
            {copy.sections.map(section => <section key={section.id} id={section.id}>
              <h2>{section.title}</h2><p>{section.summary}</p>
              {section.command && <pre className="project-command" dir="ltr"><code>{section.command}</code></pre>}
              {section.points.length > 0 && <ul>{section.points.map((point, i) => <li key={i}>{point}</li>)}</ul>}
            </section>)}
            {sources.length > 0 && <section id="sources" className="project-editorial-sources">
              <h2>{copy.sourcesLabel}</h2>
              <ul>{sources.map(({ label, href }, i) => <li key={i}><a href={href}>{label}</a></li>)}</ul>
            </section>}
            {slug === "slm-invoice-json-extractor" && <p><a href={modelStudyPath(locale)}>{invoiceLinks[locale]}</a></p>}
          </div>
        </div>
      </article>
    </main>
  );
}
