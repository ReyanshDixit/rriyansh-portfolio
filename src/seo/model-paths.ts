export const studyLocales = ["en", "fr", "es", "hi-Latn"] as const;
export type StudyLocale = typeof studyLocales[number];
export const modelStudyHome = "/projects/invoice-model-fine-tuning";
export function modelStudyPath(locale: StudyLocale) {
  return locale === "en" ? modelStudyHome : `/${locale.toLowerCase()}${modelStudyHome}`;
}
export function modelLanguage(locale: StudyLocale) { return locale === "en" ? "en-IN" : locale; }
export function modelLocaleForPath(path: string) {
  return studyLocales.find(locale => modelStudyPath(locale) === path.replace(/\/+$/, ""));
}
export const editorialPath = "/editorial-standards";
