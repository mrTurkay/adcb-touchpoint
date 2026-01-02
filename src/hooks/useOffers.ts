'use client';

import { useMemo } from 'react';
import { useConfigContext } from '@/contexts/ConfigContext';
import type { OfferItem } from '@/types/config.types';

interface UseOffersResult {
  offers: OfferItem[];
  isLoading: boolean;
  error: Error | null;
  getOfferById: (id: string) => OfferItem | undefined;
  getOffersByCategory: (category: string) => OfferItem[];
  getOffersByLocation: (location: string) => OfferItem[];
  getOffersByType: (
    type: 'touchpoints' | 'touchpoints-max' | 'all'
  ) => OfferItem[];
  categories: string[];
  locations: string[];
}

/**
 * Hook to access offers data
 *
 * Usage:
 * ```tsx
 * const { offers, isLoading, categories } = useOffers();
 * ```
 */
export function useOffers(): UseOffersResult {
  const { config, isLoading, error } = useConfigContext();

  const offers = config?.offers?.items ?? [];

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set(offers.map(o => o.category).filter(Boolean));
    return Array.from(cats).sort();
  }, [offers]);

  // Extract unique locations
  const locations = useMemo(() => {
    const locs = new Set(offers.map(o => o.location).filter(Boolean));
    return Array.from(locs).sort();
  }, [offers]);

  // Helper to get offer by ID
  const getOfferById = (id: string): OfferItem | undefined => {
    return offers.find(o => o.id === id);
  };

  // Helper to filter by category
  const getOffersByCategory = (category: string): OfferItem[] => {
    if (category === 'all') return offers;
    return offers.filter(o => o.category === category);
  };

  // Helper to filter by location
  const getOffersByLocation = (location: string): OfferItem[] => {
    if (location === 'all') return offers;
    return offers.filter(o => o.location === location);
  };

  // Helper to filter by type
  const getOffersByType = (
    type: 'touchpoints' | 'touchpoints-max' | 'all'
  ): OfferItem[] => {
    if (type === 'all') return offers;
    return offers.filter(o => o.type === type || o.type === 'all');
  };

  return {
    offers,
    isLoading,
    error,
    getOfferById,
    getOffersByCategory,
    getOffersByLocation,
    getOffersByType,
    categories,
    locations,
  };
}

export default useOffers;
