import { useEffect, useState } from "react";
import { ProjectStudy } from "./ProjectStudy";
import { projectStudyCopy, projectStudyLocaleLabels } from "../../data/projectStudyCopy";
import { projectStudyPath, projectLocales, type ProjectLocale } from "../../seo/project-paths";
import { modelLanguage, modelOgLocale } from "../../seo/model-paths";
import { canonicalUrl, routeByPath, schemaForRoute } from "../../seo/routes";

export default function ProjectStudyPage({ slug, initialLocale }: { slug: string; initialLocale: ProjectLocale }) {
  const [locale, setLocale] = useState(initialLocale);
  const copy = projectStudyCopy[slug][locale];
  useEffect(() => {
    const route = routeByPath(projectStudyPath(slug, locale));
    if (!route) return;
    document.documentElement.lang = modelLanguage(locale);
    document.title = route.title;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonicalUrl(route.path));
    for (const [selector, content] of [
      ['meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]', route.description],
      ['meta[property="og:title"],meta[name="twitter:title"]', route.title],
      ['meta[property="og:url"]', canonicalUrl(route.path)],
      ['meta[property="og:locale"]', modelOgLocale[locale]],
    ]) document.querySelectorAll(selector).forEach(node => node.setAttribute("content", content));
    const data = document.querySelector('script[type="application/ld+json"]');
    if (data) data.textContent = JSON.stringify(schemaForRoute(route));
  }, [slug, locale]);

  return <ProjectStudy slug={slug} locale={locale} selector={
    <label className="model-study-selector">
      <span>{copy.languageLabel}</span>
      <select value={locale} onChange={event => {
        const next = projectLocales.find(value => value === event.target.value);
        if (!next || next === locale) return;
        window.history.replaceState(window.history.state, "", projectStudyPath(slug, next) + window.location.hash);
        setLocale(next);
      }}>
        {projectLocales.map(lang => <option key={lang} value={lang} lang={modelLanguage(lang)}>{projectStudyLocaleLabels[lang]}</option>)}
      </select>
    </label>
  } />;
}
