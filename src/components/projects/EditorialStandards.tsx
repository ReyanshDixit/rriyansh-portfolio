import React from "react";
import { seoRoutes } from "../../seo/routes";
import { editorialPath } from "../../seo/model-paths";

export function EditorialStandards() {
  return <main className="model-study">
    <article>
      <h1>Editorial standards and site index</h1>
      <p className="model-study-lead">Reyansh Dixit documents design decisions, implementation details, and limits for AI and full-stack projects. A demo or checked-in script is not presented as evidence of a successful training run or production deployment.</p>
      <h2>How projects are reviewed</h2>
      <ol>
        <li>Define the reader’s question and the scope of the page before drafting.</li>
        <li>Review the original source, pin revisions, and say which checks were run.</li>
        <li>Distinguish measured results, examples, proposals, and unknowns.</li>
        <li>Review technical changes against the source before publishing. Update dated facts when they materially change.</li>
      </ol>
      <h2>How to report a correction</h2>
      <p><a href="/contact">Contact Reyansh Dixit</a> with the page, affected claim, and primary source. See the <a href="/privacy-policy">Privacy Policy</a> and <a href="/terms-of-service">Terms of Service</a> for site policies.</p>
      <h2 id="site-index">Site index</h2>
      <ul>{seoRoutes.filter(route => route.path !== editorialPath).map(route => <li key={route.path}><a href={route.path}>{route.title}</a></li>)}</ul>
    </article>
  </main>;
}
