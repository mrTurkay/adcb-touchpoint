const Language = {
  en: 'en',
  ar: 'ar',
} as const;

export type LanguageType = (typeof Language)[keyof typeof Language];
