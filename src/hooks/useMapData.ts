'use client';

import { useConfigContext } from '@/contexts/ConfigContext';
import type { MapLocationItem } from '@/types/config.types';

interface UseMapDataResult {
  mapLocations: MapLocationItem[];
  categories: string[];
  isLoading: boolean;
  error: Error | null;
  getLocationsByCategory: (category: string) => MapLocationItem[];
}

/**
 * Hook to access map locations data
 *
 * Usage:
 * ```tsx
 * const { mapLocations, categories, isLoading } = useMapData();
 * ```
 */
export function useMapData(): UseMapDataResult {
  const { config, isLoading, error } = useConfigContext();

  const mapLocations = config?.mapLocations?.items ?? [];
  const categories = config?.mapLocations?.categories ?? [];

  // Helper to filter by category
  const getLocationsByCategory = (category: string): MapLocationItem[] => {
    if (category === 'all' || !category) return mapLocations;
    return mapLocations.filter(loc => loc.category === category);
  };

  return {
    mapLocations,
    categories,
    isLoading,
    error,
    getLocationsByCategory,
  };
}

export default useMapData;
