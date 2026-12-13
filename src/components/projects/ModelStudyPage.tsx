import { useEffect, useState } from "react";
import { measure } from "../../lib/optionalAnalytics";
import { ModelStudyArticle } from "./ModelStudyArticle";
import { modelStudy, modelLocaleLabels } from "../../data/allModelStudies";
import { modelStudyPath, modelLanguage, modelOgLocale, studyLocales, type StudyLocale } from "../../seo/model-paths";
import { routeByPath, canonicalUrl, schemaForRoute } from "../../seo/routes";

export default function ModelStudyPage({ initialLocale }: { initialLocale: StudyLocale }) {
  const [locale, setLocale] = useState(initialLocale);
  const copy = modelStudy[locale];

  useEffect(() => {
    const route = routeByPath(modelStudyPath(locale));
    if (!route) return;
    document.documentElement.lang = modelLanguage(locale);
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    document.title = route.title;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonicalUrl(route.path));
    for (const [selector, value] of [
      ['meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]', route.description],
      ['meta[property="og:title"],meta[name="twitter:title"]', route.title],
      ['meta[property="og:url"]', canonicalUrl(route.path)],
      ['meta[property="og:locale"]', modelOgLocale[locale]],
    ]) {
      document.querySelectorAll(selector).forEach(node => node.setAttribute("content", value));
    }
    const jsonLd = document.querySelector('script[type="application/ld+json"]');
    if (jsonLd) jsonLd.textContent = JSON.stringify(schemaForRoute(route));
  }, [locale]);

  return <ModelStudyArticle locale={locale} selector={
    <label className="model-study-selector">
      <span>{copy.languageLabel}</span>
      <select value={locale} onChange={event => {
        const next = studyLocales.find(item => item === event.target.value);
        if (!next || next === locale) return;
        // Keep the originating portfolio entry as the browser's Back destination.
        window.history.replaceState(window.history.state, "", modelStudyPath(next) + window.location.hash);
        setLocale(next);
        measure('model_language_changed', next);
      }}>
        {studyLocales.map(lang => <option key={lang} value={lang} lang={modelLanguage(lang)}>{modelLocaleLabels[lang]}</option>)}
      </select>
    </label>
  } />;
}
