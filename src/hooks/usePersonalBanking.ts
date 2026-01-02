'use client';

import { useConfigContext } from '@/contexts/ConfigContext';
import type { PersonalBankingConfig } from '@/types/config.types';

interface UsePersonalBankingResult {
  data: PersonalBankingConfig | null;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Hook to access personal banking data
 *
 * Usage:
 * ```tsx
 * const { data, isLoading, error } = usePersonalBanking();
 * ```
 */
export function usePersonalBanking(): UsePersonalBankingResult {
  const { config, isLoading, error } = useConfigContext();

  const data = config?.personalBanking ?? null;

  return {
    data,
    isLoading,
    error,
  };
}

export default usePersonalBanking;
