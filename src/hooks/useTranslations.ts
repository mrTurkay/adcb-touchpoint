'use client';

import { useConfigContext } from '@/contexts/ConfigContext';
import type { TranslationsConfig } from '@/types/config.types';

interface UseTranslationsResult {
  t: TranslationsConfig;
  isLoading: boolean;
  language: 'en' | 'ar';
}

/**
 * Hook to access translations
 *
 * Usage:
 * ```tsx
 * const { t, isLoading } = useTranslations();
 * return <h1>{t.heroTitle}</h1>;
 * ```
 */
export function useTranslations(): UseTranslationsResult {
  const { config, isLoading, language } = useConfigContext();

  // Return empty object if still loading to prevent errors
  const t: TranslationsConfig = config?.translations ?? {};

  return {
    t,
    isLoading,
    language,
  };
}

/**
 * Helper to get a translation value with fallback
 */
export function useT(key: string, fallback = ''): string {
  const { t } = useTranslations();
  return t[key] ?? fallback;
}

export default useTranslations;
