'use client';

import { useConfigContext } from '@/contexts/ConfigContext';
import type { JourneyCardItem } from '@/types/config.types';

interface UseJourneyCardsResult {
  journeyCards: JourneyCardItem[];
  isLoading: boolean;
  error: Error | null;
}

/**
 * Hook to access journey cards data
 *
 * Usage:
 * ```tsx
 * const { journeyCards, isLoading } = useJourneyCards();
 * ```
 */
export function useJourneyCards(): UseJourneyCardsResult {
  const { config, isLoading, error } = useConfigContext();

  const journeyCards = config?.journeyCards?.items ?? [];

  return {
    journeyCards,
    isLoading,
    error,
  };
}

export default useJourneyCards;
