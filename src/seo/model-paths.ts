export const studyLocales = ["en", "fr", "es", "hi-Latn", "de", "pt", "ja", "ar", "zh-Hans", "hi"] as const;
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

export const modelOgLocale: Record<StudyLocale, string> = {
  en:"en_IN", fr:"fr_FR", es:"es_ES", "hi-Latn":"hi_IN",
  de:"de_DE", pt:"pt_BR", ja:"ja_JP", ar:"ar_AR", "zh-Hans":"zh_CN", hi:"hi_IN",
};
