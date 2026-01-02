'use client';

import { useState, useRef, useEffect } from 'react';

interface OffersFilterBarProps {
  category: string;
  onCategoryChange: (category: string) => void;
  categories: string[];
  location: string;
  onLocationChange: (location: string) => void;
  locations: string[];
  sortBy: string;
  onSortByChange: (sortBy: string) => void;
  viewMode?: 'grid' | 'map';
  onViewModeChange?: (mode: 'grid' | 'map') => void;
  showViewToggle?: boolean;
  dict: {
    offersFilterCategory: string;
    offersFilterLocation: string;
    offersFilterSortBy: string;
    offersFilterAll: string;
    offersSortFeatured: string;
    offersSortPointsHigh: string;
    offersSortPointsLow: string;
  };
}

const OffersFilterBar = ({
  category,
  onCategoryChange,
  categories,
  location,
  onLocationChange,
  locations,
  sortBy,
  onSortByChange,
  viewMode = 'grid',
  onViewModeChange,
  showViewToggle = false,
  dict,
}: OffersFilterBarProps) => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const sortOptions = [
    { value: 'featured', label: dict.offersSortFeatured },
    { value: 'points-high', label: dict.offersSortPointsHigh },
    { value: 'points-low', label: dict.offersSortPointsLow },
  ];

  const dropdowns = [
    {
      id: 'category',
      label: dict.offersFilterCategory,
      value: category,
      options: [
        { value: 'all', label: dict.offersFilterAll },
        ...categories.map(cat => ({ value: cat, label: cat })),
      ],
      onChange: onCategoryChange,
    },
    {
      id: 'location',
      label: dict.offersFilterLocation,
      value: location,
      options: [
        { value: 'all', label: dict.offersFilterAll },
        ...locations.map(loc => ({ value: loc, label: loc })),
      ],
      onChange: onLocationChange,
    },
    {
      id: 'sortby',
      label: dict.offersFilterSortBy,
      value: sortBy,
      options: sortOptions,
      onChange: onSortByChange,
    },
  ];

  const getDisplayLabel = (dropdown: (typeof dropdowns)[0]) => {
    const selected = dropdown.options.find(opt => opt.value === dropdown.value);
    return selected ? selected.label : '';
  };

  return (
    <div ref={dropdownRef} className="w-full">
      {/* Desktop Layout */}
      <div className="hidden md:flex flex-row gap-4 items-stretch justify-center">
        {dropdowns.map(dropdown => (
          <div key={dropdown.id} className="relative w-[280px]">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(
                  openDropdown === dropdown.id ? null : dropdown.id
                )
              }
              className="flex h-[50px] w-full items-center justify-between rounded-lg border border-[#ececec] bg-white px-4 text-left hover:border-[#680c61] transition-colors"
            >
              <span className="text-sm font-semibold text-black truncate">
                {dropdown.label}
                {getDisplayLabel(dropdown) && ` (${getDisplayLabel(dropdown)})`}
              </span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className={`h-5 w-5 text-black/70 transition-transform ${
                  openDropdown === dropdown.id ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {openDropdown === dropdown.id && (
              <div className="absolute top-full mt-2 w-full bg-white rounded-lg border border-[#ececec] shadow-lg z-50 max-h-60 overflow-y-auto">
                {dropdown.options.map(option => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => {
                      dropdown.onChange(option.value);
                      setOpenDropdown(null);
                    }}
                    className={`w-full px-4 py-3 text-left text-sm hover:bg-gray-50 transition-colors ${
                      dropdown.value === option.value
                        ? 'bg-[#680c61]/5 text-[#680c61] font-semibold'
                        : 'text-gray-700'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Mobile Layout */}
      <div className="flex md:hidden flex-col gap-3">
        {/* Category Dropdown */}
        <div className="relative w-full">
          <button
            type="button"
            onClick={() =>
              setOpenDropdown(openDropdown === 'category' ? null : 'category')
            }
            className="flex h-[50px] w-full items-center justify-between rounded-lg border border-[#ececec] bg-white px-4 text-left hover:border-[#680c61] transition-colors"
          >
            <span className="text-sm font-semibold text-black">
              {dict.offersFilterCategory}
              {category !== 'all' && ` (${category})`}
              {category === 'all' && ` (${dict.offersFilterAll})`}
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className={`h-5 w-5 text-black/70 transition-transform ${
                openDropdown === 'category' ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          {openDropdown === 'category' && (
            <div className="absolute top-full mt-2 w-full bg-white rounded-lg border border-[#ececec] shadow-lg z-50 max-h-60 overflow-y-auto">
              <button
                type="button"
                onClick={() => {
                  onCategoryChange('all');
                  setOpenDropdown(null);
                }}
                className={`w-full px-4 py-3 text-left text-sm hover:bg-gray-50 transition-colors ${
                  category === 'all'
                    ? 'bg-[#680c61]/5 text-[#680c61] font-semibold'
                    : 'text-gray-700'
                }`}
              >
                {dict.offersFilterAll}
              </button>
              {categories.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    onCategoryChange(cat);
                    setOpenDropdown(null);
                  }}
                  className={`w-full px-4 py-3 text-left text-sm hover:bg-gray-50 transition-colors ${
                    category === cat
                      ? 'bg-[#680c61]/5 text-[#680c61] font-semibold'
                      : 'text-gray-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Location Dropdown */}
        <div className="relative w-full">
          <button
            type="button"
            onClick={() =>
              setOpenDropdown(openDropdown === 'location' ? null : 'location')
            }
            className="flex h-[50px] w-full items-center justify-between rounded-lg border border-[#ececec] bg-white px-4 text-left hover:border-[#680c61] transition-colors"
          >
            <span className="text-sm font-semibold text-black">
              {dict.offersFilterLocation}
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className={`h-5 w-5 text-black/70 transition-transform ${
                openDropdown === 'location' ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          {openDropdown === 'location' && (
            <div className="absolute top-full mt-2 w-full bg-white rounded-lg border border-[#ececec] shadow-lg z-50 max-h-60 overflow-y-auto">
              <button
                type="button"
                onClick={() => {
                  onLocationChange('all');
                  setOpenDropdown(null);
                }}
                className={`w-full px-4 py-3 text-left text-sm hover:bg-gray-50 transition-colors ${
                  location === 'all'
                    ? 'bg-[#680c61]/5 text-[#680c61] font-semibold'
                    : 'text-gray-700'
                }`}
              >
                {dict.offersFilterAll}
              </button>
              {locations.map(loc => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => {
                    onLocationChange(loc);
                    setOpenDropdown(null);
                  }}
                  className={`w-full px-4 py-3 text-left text-sm hover:bg-gray-50 transition-colors ${
                    location === loc
                      ? 'bg-[#680c61]/5 text-[#680c61] font-semibold'
                      : 'text-gray-700'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Sort by Dropdown */}
        <div className="relative w-full">
          <button
            type="button"
            onClick={() =>
              setOpenDropdown(openDropdown === 'sortby' ? null : 'sortby')
            }
            className="flex h-[50px] w-full items-center justify-between rounded-lg border border-[#ececec] bg-white px-4 text-left hover:border-[#680c61] transition-colors"
          >
            <span className="text-sm font-semibold text-black">
              {dict.offersFilterSortBy}
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className={`h-5 w-5 text-black/70 transition-transform ${
                openDropdown === 'sortby' ? 'rotate-180' : ''
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          {openDropdown === 'sortby' && (
            <div className="absolute top-full mt-2 w-full bg-white rounded-lg border border-[#ececec] shadow-lg z-50 max-h-60 overflow-y-auto">
              {sortOptions.map(option => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onSortByChange(option.value);
                    setOpenDropdown(null);
                  }}
                  className={`w-full px-4 py-3 text-left text-sm hover:bg-gray-50 transition-colors ${
                    sortBy === option.value
                      ? 'bg-[#680c61]/5 text-[#680c61] font-semibold'
                      : 'text-gray-700'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OffersFilterBar;
