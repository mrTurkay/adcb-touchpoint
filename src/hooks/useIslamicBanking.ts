'use client';

import { useConfigContext } from '@/contexts/ConfigContext';
import type { PersonalBankingConfig } from '@/types/config.types';

interface UseIslamicBankingResult {
  data: PersonalBankingConfig | null;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Hook to access islamic banking data
 *
 * Usage:
 * ```tsx
 * const { data, isLoading, error } = useIslamicBanking();
 * ```
 */
export function useIslamicBanking(): UseIslamicBankingResult {
  const { config, isLoading, error } = useConfigContext();

  const data = config?.islamicBanking ?? null;

  return {
    data,
    isLoading,
    error,
  };
}

export default useIslamicBanking;
