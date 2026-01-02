'use client';

import { useMemo } from 'react';
import { useConfigContext } from '@/contexts/ConfigContext';
import type { PartnerItem, SimplePartner } from '@/types/config.types';

interface UsePartnersResult {
  partners: PartnerItem[];
  simplePartners: SimplePartner[];
  isLoading: boolean;
  error: Error | null;
  getPartnerById: (id: string) => PartnerItem | undefined;
  getPartnerBySlug: (slug: string) => PartnerItem | undefined;
  getPartnersByCategory: (category: string) => PartnerItem[];
  getPartnersByLocation: (location: string) => PartnerItem[];
  getPartnersByType: (
    type: 'touchpoints' | 'touchpoints-max' | 'all'
  ) => PartnerItem[];
  categories: string[];
  locations: string[];
}

/**
 * Hook to access partners data
 *
 * Usage:
 * ```tsx
 * const { partners, isLoading, getPartnerBySlug } = usePartners();
 * const partner = getPartnerBySlug('mall-of-the-emirates');
 * ```
 */
export function usePartners(): UsePartnersResult {
  const { config, isLoading, error } = useConfigContext();

  const partners = config?.partners?.items ?? [];
  const simplePartners = config?.simplePartners?.items ?? [];

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set(partners.map(p => p.category).filter(Boolean));
    return Array.from(cats).sort();
  }, [partners]);

  // Extract unique locations
  const locations = useMemo(() => {
    const locs = new Set(partners.map(p => p.location).filter(Boolean));
    return Array.from(locs).sort();
  }, [partners]);

  // Helper to get partner by ID
  const getPartnerById = (id: string): PartnerItem | undefined => {
    return partners.find(p => p.id === id);
  };

  // Helper to get partner by slug
  const getPartnerBySlug = (slug: string): PartnerItem | undefined => {
    return partners.find(p => p.slug === slug);
  };

  // Helper to filter by category
  const getPartnersByCategory = (category: string): PartnerItem[] => {
    if (category === 'all') return partners;
    return partners.filter(p => p.category === category);
  };

  // Helper to filter by location
  const getPartnersByLocation = (location: string): PartnerItem[] => {
    if (location === 'all') return partners;
    return partners.filter(p => p.location === location);
  };

  // Helper to filter by type
  const getPartnersByType = (
    type: 'touchpoints' | 'touchpoints-max' | 'all'
  ): PartnerItem[] => {
    if (type === 'all') return partners;
    return partners.filter(p => p.type === type || p.type === 'all');
  };

  return {
    partners,
    simplePartners,
    isLoading,
    error,
    getPartnerById,
    getPartnerBySlug,
    getPartnersByCategory,
    getPartnersByLocation,
    getPartnersByType,
    categories,
    locations,
  };
}

export default usePartners;
