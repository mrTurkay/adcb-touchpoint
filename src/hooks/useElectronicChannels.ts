'use client';

import { useConfigContext } from '@/contexts/ConfigContext';
import type { PersonalBankingConfig } from '@/types/config.types';

interface UseElectronicChannelsResult {
  data: PersonalBankingConfig | null;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Hook to access electronic channels data
 *
 * Usage:
 * ```tsx
 * const { data, isLoading, error } = useElectronicChannels();
 * ```
 */
export function useElectronicChannels(): UseElectronicChannelsResult {
  const { config, isLoading, error } = useConfigContext();

  const data = config?.electronicChannels ?? null;

  return {
    data,
    isLoading,
    error,
  };
}

export default useElectronicChannels;
