'use client';

import { useConfigContext } from '@/contexts/ConfigContext';
import type { HowToPayItem } from '@/types/config.types';

interface UseHowToPayResult {
  howToPayCards: HowToPayItem[];
  isLoading: boolean;
  error: Error | null;
}

/**
 * Hook to access how-to-pay cards data
 *
 * Usage:
 * ```tsx
 * const { howToPayCards, isLoading } = useHowToPay();
 * ```
 */
export function useHowToPay(): UseHowToPayResult {
  const { config, isLoading, error } = useConfigContext();

  const howToPayCards = config?.howToPay?.items ?? [];

  return {
    howToPayCards,
    isLoading,
    error,
  };
}

export default useHowToPay;
