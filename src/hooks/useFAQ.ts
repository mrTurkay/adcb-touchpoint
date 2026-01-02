'use client';

import { useConfigContext } from '@/contexts/ConfigContext';
import type { FAQItem } from '@/types/config.types';

interface UseFAQResult {
  faqItems: FAQItem[];
  isLoading: boolean;
  error: Error | null;
}

/**
 * Hook to access FAQ data
 *
 * Usage:
 * ```tsx
 * const { faqItems, isLoading } = useFAQ();
 * ```
 */
export function useFAQ(): UseFAQResult {
  const { config, isLoading, error } = useConfigContext();

  const faqItems = config?.faq?.items ?? [];

  return {
    faqItems,
    isLoading,
    error,
  };
}

export default useFAQ;
