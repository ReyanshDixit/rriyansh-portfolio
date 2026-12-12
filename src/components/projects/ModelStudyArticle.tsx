import React from "react";
import { modelStudy, modelLocaleLabels } from "../../data/allModelStudies";
import { modelStudyPath, modelLanguage, studyLocales, type StudyLocale } from "../../seo/model-paths";

const stepLabels: Record<StudyLocale, string> = { en: "Step", fr: "Étape", es: "Paso", "hi-Latn": "Step", de: "Schritt", pt: "Etapa", ja: "ステップ", ar: "الخطوة", "zh-Hans": "步骤", hi: "चरण" };
const sourceLabels: Record<StudyLocale, string> = {
  en: "Review the source", fr: "Consulter le code source", es: "Consultar el código fuente", "hi-Latn": "Source code dekhein",
  de: "Quellcode ansehen", pt: "Ver o código-fonte", ja: "ソースコードを見る", ar: "راجع الشفرة المصدرية", "zh-Hans": "查看源代码", hi: "स्रोत कोड देखें",
};

export function ModelStudyArticle({ locale, selector }: { locale: StudyLocale; selector?: React.ReactNode }) {
  const copy = modelStudy[locale];
  return (
    <main className="model-study model-study-wide" dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className="model-study-tools">
        {selector ?? <nav aria-label={copy.languageLabel} className="model-static-languages">
          {studyLocales.map(lang => <a key={lang} href={modelStudyPath(lang)} hrefLang={modelLanguage(lang)}
            lang={modelLanguage(lang)} aria-current={lang === locale ? "page" : undefined}>{modelLocaleLabels[lang]}</a>)}
        </nav>}
      </div>
      <article>
        <div className="model-study-intro">
        <h1>{copy.title}</h1>
        <p className="model-study-lead">{copy.lead}</p>
        <p className="model-study-meta">{copy.byline}</p>
        <p className="model-study-status">{copy.status}</p>
        {copy.evidence[0] && <a className="model-study-action" href={copy.evidence[0].href} data-measure="source_open">{sourceLabels[locale]}</a>}
        </div>
        <div className="model-study-flow">
        <details className="model-study-contents">
          <summary>{copy.tocLabel}</summary>
          <nav aria-label={copy.tocLabel}>
            <ol>
              {copy.steps.map(step => <li key={step.id}><a href={`#${step.id}`}>{step.title}</a></li>)}
            </ol>
            <ul>
              <li><a href="#comparison">{copy.comparisonTitle}</a></li>
              <li><a href="#production">{copy.productionTitle}</a></li>
              <li><a href="#evidence">{copy.evidenceTitle}</a></li>
              <li><a href="#questions">{copy.faqTitle}</a></li>
              <li><a href="#glossary">{copy.glossaryTitle}</a></li>
            </ul>
          </nav>
        </details>
        <div className="model-study-main">
        <section>
          <h2>{copy.stepsTitle}</h2>
          {copy.steps.map((step, index) => <section key={step.id} id={step.id}>
            <h3>{stepLabels[locale]} {index + 1}: {step.title}</h3>
            <p>{step.summary}</p>
            <ul>{step.checks.map(check => <li key={check}>{check}</li>)}</ul>
          </section>)}
        </section>
        <section id="comparison">
          <h2>{copy.comparisonTitle}</h2>
          <table>
            <thead><tr>{copy.comparisonColumns.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
            <tbody>{copy.comparisonRows.map((row, index) => <tr key={index}>
              {row.map((cell, column) => column === 0 ? <th scope="row" key={column}>{cell}</th> : <td key={column}>{cell}</td>)}
            </tr>)}</tbody>
          </table>
        </section>
        <section id="production">
          <h2>{copy.productionTitle}</h2>
          <ul>{copy.production.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
        <section id="evidence">
          <h2>{copy.evidenceTitle}</h2>
          <ul>{copy.evidence.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>
        </section>
        <section id="questions">
          <h2>{copy.faqTitle}</h2>
          {copy.faq.map(item => <div key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></div>)}
        </section>
        <section id="glossary">
          <h2>{copy.glossaryTitle}</h2>
          <dl>{copy.glossary.map(item => <div key={item.term}><dt>{item.term}</dt><dd>{item.definition}</dd></div>)}</dl>
        </section>
        </div>
        </div>
      </article>
    </main>
  );
}
