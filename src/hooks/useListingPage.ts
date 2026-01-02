'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import { BaseCard } from '@/types/card.types';

const DESKTOP_PAGE_SIZE = 16;
const MOBILE_PAGE_SIZE = 7;

// Re-export BaseCard as ListingItem for semantic clarity
export type ListingItem = BaseCard;

interface UseListingPageOptions<T extends ListingItem> {
  data: T[];
}

export function useListingPage<T extends ListingItem>({
  data,
}: UseListingPageOptions<T>) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<
    'all' | 'touchpoints' | 'touchpoints-max'
  >('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [displayCount, setDisplayCount] = useState(DESKTOP_PAGE_SIZE);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screen and reset display count
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setDisplayCount(mobile ? MOBILE_PAGE_SIZE : DESKTOP_PAGE_SIZE);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Reset display count helper
  const resetDisplayCount = useCallback(() => {
    setDisplayCount(isMobile ? MOBILE_PAGE_SIZE : DESKTOP_PAGE_SIZE);
  }, [isMobile]);

  // Handler functions that reset pagination
  const handleSearchChange = useCallback(
    (value: string) => {
      setSearchQuery(value);
      resetDisplayCount();
    },
    [resetDisplayCount]
  );

  const handleCategoryChange = useCallback(
    (value: string) => {
      setSelectedCategory(value);
      resetDisplayCount();
    },
    [resetDisplayCount]
  );

  const handleLocationChange = useCallback(
    (value: string) => {
      setSelectedLocation(value);
      resetDisplayCount();
    },
    [resetDisplayCount]
  );

  const handleTypeChange = useCallback(
    (value: 'all' | 'touchpoints' | 'touchpoints-max') => {
      setSelectedType(value);
      resetDisplayCount();
    },
    [resetDisplayCount]
  );

  const handleSortChange = useCallback(
    (value: string) => {
      setSortBy(value);
      resetDisplayCount();
    },
    [resetDisplayCount]
  );

  const handleLoadMore = useCallback(() => {
    setDisplayCount(
      prev => prev + (isMobile ? MOBILE_PAGE_SIZE : DESKTOP_PAGE_SIZE)
    );
  }, [isMobile]);

  // Extract unique categories and locations from data
  const categories = useMemo(() => {
    return Array.from(new Set(data.map(item => item.category))).sort();
  }, [data]);

  const locations = useMemo(() => {
    return Array.from(new Set(data.map(item => item.location))).sort();
  }, [data]);

  // Filter and search logic
  const filteredItems = useMemo(() => {
    let filtered = data;

    // Filter by type
    if (selectedType !== 'all') {
      filtered = filtered.filter(item => item.type === selectedType);
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    // Filter by location
    if (selectedLocation !== 'all') {
      filtered = filtered.filter(item => item.location === selectedLocation);
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        item =>
          item.partner.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.location.toLowerCase().includes(query)
      );
    }

    // Sort
    if (sortBy === 'points-high') {
      filtered = [...filtered].sort(
        (a, b) => (b.points || 0) - (a.points || 0)
      );
    } else if (sortBy === 'points-low') {
      filtered = [...filtered].sort(
        (a, b) => (a.points || 0) - (b.points || 0)
      );
    }

    return filtered;
  }, [
    data,
    searchQuery,
    selectedCategory,
    selectedLocation,
    selectedType,
    sortBy,
  ]);

  // Items filtered by search, category, and location (but NOT type)
  // Used for calculating type counts that update with filters
  const preTypeFilteredItems = useMemo(() => {
    let filtered = data;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    // Filter by location
    if (selectedLocation !== 'all') {
      filtered = filtered.filter(item => item.location === selectedLocation);
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        item =>
          item.partner.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.location.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [data, searchQuery, selectedCategory, selectedLocation]);

  // Count items by type (based on search/category/location filtered items)
  const typeCounts = useMemo(() => {
    return {
      all: preTypeFilteredItems.length,
      touchpoints: preTypeFilteredItems.filter(
        item => item.type === 'touchpoints'
      ).length,
      touchpointsMax: preTypeFilteredItems.filter(
        item => item.type === 'touchpoints-max'
      ).length,
    };
  }, [preTypeFilteredItems]);

  // Paginated items
  const displayedItems = useMemo(() => {
    return filteredItems.slice(0, displayCount);
  }, [filteredItems, displayCount]);

  const hasMore = filteredItems.length > displayCount;

  return {
    // State
    searchQuery,
    selectedCategory,
    selectedLocation,
    selectedType,
    sortBy,
    viewMode,
    isMobile,

    // Derived data
    categories,
    locations,
    filteredItems,
    displayedItems,
    typeCounts,
    hasMore,

    // Handlers
    handleSearchChange,
    handleCategoryChange,
    handleLocationChange,
    handleTypeChange,
    handleSortChange,
    handleLoadMore,
    setViewMode,
  };
}
