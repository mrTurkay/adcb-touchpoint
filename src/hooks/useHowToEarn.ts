'use client';

import { useConfigContext } from '@/contexts/ConfigContext';
import type { HowToEarnItem } from '@/types/config.types';

interface UseHowToEarnResult {
  howToEarnCards: HowToEarnItem[];
  isLoading: boolean;
  error: Error | null;
}

/**
 * Hook to access how-to-earn cards data
 *
 * Usage:
 * ```tsx
 * const { howToEarnCards, isLoading } = useHowToEarn();
 * ```
 */
export function useHowToEarn(): UseHowToEarnResult {
  const { config, isLoading, error } = useConfigContext();

  const howToEarnCards = config?.howToEarn?.items ?? [];

  return {
    howToEarnCards,
    isLoading,
    error,
  };
}

export default useHowToEarn;
