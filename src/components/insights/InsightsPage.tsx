import { insightBySlug, pillarPages, relatedInsights } from "@/seo/content";

export function InsightsPage({ slug }: { slug?: string }) {
  if (!slug) {
    return (
      <main className="content-page">
        <nav className="content-breadcrumb" aria-label="Breadcrumb"><a href="/">Portfolio</a><span aria-hidden="true">/</span><span>Insights</span></nav>
        <header><p className="content-kicker">Technical insights</p><h1>AI engineering and automation guides</h1><p>Practical notes on local-first AI, retrieval pipelines, Model Context Protocol, and dependable workflow automation.</p></header>
        <div className="content-index">{pillarPages.map((page) => <article key={page.slug}><h2><a href={`/insights/${page.slug}`}>{page.title}</a></h2><p>{page.description}</p></article>)}</div>
      </main>
    );
  }

  const page = insightBySlug.get(slug);
  if (!page) return <main className="content-page"><h1>Insight not found</h1><p><a href="/insights">Browse published insights</a>.</p></main>;
  const pillar = page.pillar ? insightBySlug.get(page.pillar) : undefined;
  return (
    <main className="content-page">
      <nav className="content-breadcrumb" aria-label="Breadcrumb"><a href="/">Portfolio</a><span aria-hidden="true">/</span><a href="/insights">Insights</a>{pillar && <><span aria-hidden="true">/</span><a href={`/insights/${pillar.slug}`}>{pillar.title}</a></>}<span aria-hidden="true">/</span><span>{page.title}</span></nav>
      <article>
        <header><p className="content-kicker">Technical guide</p><h1>{page.title}</h1><p>{page.description}</p></header>
        <p className="answer-first">{page.answer}</p>
        {page.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}</section>)}
        <section aria-labelledby="sources-heading"><h2 id="sources-heading">Sources and further reading</h2><ul>{page.sources.map((source) => <li key={source.url}><a href={source.url} rel="noreferrer">{source.label}</a></li>)}</ul></section>
      </article>
      <aside className="related-insights" aria-labelledby="related-heading"><h2 id="related-heading">Related guides</h2><ul>{relatedInsights(page).map((item) => <li key={item.slug}><a href={`/insights/${item.slug}`}>{item.title}</a></li>)}</ul></aside>
      <p className="content-cta">Planning an AI or automation project? <a href="/contact">Contact Reyansh</a>.</p>
    </main>
  );
}
