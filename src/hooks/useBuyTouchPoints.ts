'use client';

import { useConfigContext } from '@/contexts/ConfigContext';
import type { PersonalBankingConfig } from '@/types/config.types';

interface UseBuyTouchPointsResult {
  data: PersonalBankingConfig | null;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Hook to access buy touchpoints data
 *
 * Usage:
 * ```tsx
 * const { data, isLoading, error } = useBuyTouchPoints();
 * ```
 */
export function useBuyTouchPoints(): UseBuyTouchPointsResult {
  const { config, isLoading, error } = useConfigContext();

  const data = config?.buyTouchPoints ?? null;

  return {
    data,
    isLoading,
    error,
  };
}

export default useBuyTouchPoints;
