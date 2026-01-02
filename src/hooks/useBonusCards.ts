'use client';

import { useConfigContext } from '@/contexts/ConfigContext';
import type { BonusCardItem } from '@/types/config.types';

interface UseBonusCardsResult {
  bonusCards: BonusCardItem[];
  isLoading: boolean;
  error: Error | null;
}

/**
 * Hook to access bonus cards data
 *
 * Usage:
 * ```tsx
 * const { bonusCards, isLoading } = useBonusCards();
 * ```
 */
export function useBonusCards(): UseBonusCardsResult {
  const { config, isLoading, error } = useConfigContext();

  const bonusCards = config?.bonusCards?.items ?? [];

  return {
    bonusCards,
    isLoading,
    error,
  };
}

export default useBonusCards;
