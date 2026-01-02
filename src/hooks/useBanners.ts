'use client';

import { useConfigContext } from '@/contexts/ConfigContext';
import type { BannerItem } from '@/types/config.types';

interface UseBannersResult {
  banners: BannerItem[];
  isLoading: boolean;
  error: Error | null;
}

/**
 * Hook to access banners data
 *
 * Usage:
 * ```tsx
 * const { banners, isLoading } = useBanners();
 * ```
 */
export function useBanners(): UseBannersResult {
  const { config, isLoading, error } = useConfigContext();

  const banners = config?.banners?.items ?? [];

  return {
    banners,
    isLoading,
    error,
  };
}

export default useBanners;
