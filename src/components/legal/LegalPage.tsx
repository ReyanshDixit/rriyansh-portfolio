import { Fragment } from "react";
import { AnalyticsPreferences } from "../consent/AnalyticsPreferences";
import { ConsentPreferences } from "../consent/ConsentBanner";
import { legalCopy, policyUpdated } from "@/data/legalCopy";
import { PERSONAL } from "@/lib/constants";

export function LegalPage({ type }: { type: keyof typeof legalCopy }) {
  const policy = legalCopy[type];
  return (
    <main className="content-page portfolio-policy" aria-labelledby="policy-title">
      <nav className="content-breadcrumb" aria-label="Breadcrumb"><a href="/">Portfolio</a></nav>
      <header>
        <h1 id="policy-title">{policy.title}</h1>
        <p className="policy-updated">Last updated: <time dateTime="2026-12-12">{policyUpdated}</time></p>
        <p>{policy.intro}</p>
      </header>
      <article>
        {policy.sections.map(([heading, paragraphs]) => (
          <Fragment key={heading}>
            <section>
              <h2>{heading}</h2>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
            {type === "privacy" && heading === "Changing your choice" && <><ConsentPreferences /><AnalyticsPreferences /></>}
          </Fragment>
        ))}
        <p><a href={`mailto:${PERSONAL.email}`}>{PERSONAL.email}</a></p>
      </article>
      <nav aria-label="Legal pages" className="policy-related">
        {type === "privacy" ? <a href="/terms-of-service">Terms of Service</a> : <a href="/privacy-policy">Privacy Policy</a>}
        {type === "privacy" && <a href="/editorial-standards">Editorial standards and site index</a>}
      </nav>
    </main>
  );
}
