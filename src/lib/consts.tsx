export const defaultLanguage = 'en';
export const supportedLanguages = ['en', 'ar'];
export const generateStaticLanguageParams = supportedLanguages.map(lang => ({
  lang,
}));
