'use client';

import { useState, ReactNode } from 'react';
import dynamic from 'next/dynamic';
import SearchBar from '@/components/SearchBar';
import OffersFilterBar from '@/components/OffersFilterBar';
import OfferDetailModal from '@/components/OfferDetailModal';
import { useListingPage, ListingItem } from '@/hooks/useListingPage';

// Dynamic import with ssr disabled for client-only map component
const MapView = dynamic(() => import('@/components/MapView'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] md:h-[600px] rounded-[24px] bg-gray-100 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-4 border-[#680c61] border-t-transparent rounded-full animate-spin" />
        <p className="text-gray-600">Loading map...</p>
      </div>
    </div>
  ),
});

// Type selector component - extracted for reuse
interface TypeSelectorProps {
  selectedType: 'all' | 'touchpoints' | 'touchpoints-max';
  onTypeChange: (type: 'all' | 'touchpoints' | 'touchpoints-max') => void;
  typeCounts: { all: number; touchpoints: number; touchpointsMax: number };
  labels: { all: string; touchpoints: string; touchpointsMax: string };
  variant: 'desktop' | 'mobile-tabs' | 'mobile-dropdown';
  isMobileDropdownOpen?: boolean;
  onMobileDropdownToggle?: () => void;
  filteredCount?: number;
}

function TypeSelector({
  selectedType,
  onTypeChange,
  typeCounts,
  labels,
  variant,
  isMobileDropdownOpen,
  onMobileDropdownToggle,
  filteredCount,
}: TypeSelectorProps) {
  if (variant === 'desktop') {
    return (
      <div className="hidden md:flex justify-center">
        <div className="bg-[#f9f9f9] rounded-full px-2 py-1 flex w-full max-w-2xl h-12 items-center">
          {[
            {
              label: `${labels.all} (${typeCounts.all})`,
              value: 'all' as const,
            },
            {
              label: `${labels.touchpoints} (${typeCounts.touchpoints})`,
              value: 'touchpoints' as const,
            },
            {
              label: `${labels.touchpointsMax} (${typeCounts.touchpointsMax})`,
              value: 'touchpoints-max' as const,
            },
          ].map(option => (
            <button
              key={option.value}
              className={`flex-1 h-full rounded-full text-sm font-semibold transition-colors ${
                selectedType === option.value
                  ? 'bg-[#680c61] text-white shadow-[0_2px_20px_rgba(0,0,0,0.06)]'
                  : 'text-[#273239]'
              }`}
              type="button"
              onClick={() => onTypeChange(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'mobile-tabs') {
    return (
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <button
          type="button"
          onClick={() => onTypeChange('all')}
          className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
            selectedType === 'all'
              ? 'bg-[#680c61] text-white'
              : 'bg-white text-[#273239] border border-[#ececec]'
          }`}
        >
          {labels.all} ({typeCounts.all})
        </button>
        <button
          type="button"
          onClick={() => onTypeChange('touchpoints')}
          className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
            selectedType === 'touchpoints'
              ? 'bg-[#680c61] text-white'
              : 'bg-white text-[#273239] border border-[#ececec]'
          }`}
        >
          {labels.touchpoints} ({typeCounts.touchpoints})
        </button>
        <button
          type="button"
          onClick={() => onTypeChange('touchpoints-max')}
          className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
            selectedType === 'touchpoints-max'
              ? 'bg-[#680c61] text-white'
              : 'bg-white text-[#273239] border border-[#ececec]'
          }`}
        >
          {labels.touchpointsMax} ({typeCounts.touchpointsMax})
        </button>
      </div>
    );
  }

  // mobile-dropdown variant
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onMobileDropdownToggle}
        className="flex h-[50px] w-full items-center justify-between rounded-full bg-[#680c61] text-white px-6 text-left shadow-lg"
      >
        <span className="text-sm font-semibold">
          {selectedType === 'all' && `${labels.all} (${filteredCount})`}
          {selectedType === 'touchpoints' &&
            `${labels.touchpoints} (${filteredCount})`}
          {selectedType === 'touchpoints-max' &&
            `${labels.touchpointsMax} (${filteredCount})`}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className={`h-5 w-5 transition-transform ${isMobileDropdownOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {isMobileDropdownOpen && (
        <div className="absolute top-full mt-2 w-full bg-white rounded-lg border border-[#ececec] shadow-lg z-50">
          {(['all', 'touchpoints', 'touchpoints-max'] as const).map(type => (
            <button
              key={type}
              type="button"
              onClick={() => {
                onTypeChange(type);
                onMobileDropdownToggle?.();
              }}
              className={`w-full px-4 py-3 text-left text-sm hover:bg-gray-50 transition-colors ${
                selectedType === type
                  ? 'bg-[#680c61]/5 text-[#680c61] font-semibold'
                  : 'text-gray-700'
              }`}
            >
              {type === 'all' && labels.all}
              {type === 'touchpoints' && labels.touchpoints}
              {type === 'touchpoints-max' && labels.touchpointsMax}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// Floating view toggle component
function FloatingViewToggle({
  viewMode,
  onViewModeChange,
}: {
  viewMode: 'grid' | 'map';
  onViewModeChange: (mode: 'grid' | 'map') => void;
}) {
  return (
    <div className="inline-flex items-center bg-[#680c61] rounded-full shadow-lg p-1 md:p-1.5 gap-0.5 md:gap-1">
      <button
        type="button"
        onClick={() => onViewModeChange('grid')}
        className={`p-2 md:p-2.5 rounded-full transition-colors ${
          viewMode === 'grid'
            ? 'bg-white text-[#680c61]'
            : 'text-white hover:bg-white/10'
        }`}
        aria-label="Grid view"
      >
        <svg
          className="w-4 h-4 md:w-5 md:h-5"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => onViewModeChange('map')}
        className={`p-2 md:p-2.5 rounded-full transition-colors ${
          viewMode === 'map'
            ? 'bg-white text-[#680c61]'
            : 'text-white hover:bg-white/10'
        }`}
        aria-label="Map view"
      >
        <svg
          className="w-4 h-4 md:w-5 md:h-5"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
        </svg>
      </button>
    </div>
  );
}

// Main component props
export interface ListingPageContentProps<T extends ListingItem> {
  data: T[];
  dict: {
    [key: string]: string;
  };
  lang?: string;
  config: {
    titleKey: string;
    searchPlaceholderKey: string;
    typeAllKey: string;
    typeTouchpointsKey: string;
    typeTouchpointsMaxKey: string;
    loadMoreKey: string;
    noResultsKey: string;
    mobileTypeSelectorVariant: 'tabs' | 'dropdown';
    showFloatingViewToggle?: boolean;
    showHeroImages?: boolean;
  };
  renderCard: (item: T, onClick: () => void) => ReactNode;
}

export default function ListingPageContent<T extends ListingItem>({
  data,
  dict,
  lang = 'en',
  config,
  renderCard,
}: ListingPageContentProps<T>) {
  const [selectedItem, setSelectedItem] = useState<T | null>(null);
  const [isMobileTypeDropdownOpen, setIsMobileTypeDropdownOpen] =
    useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const {
    searchQuery,
    selectedCategory,
    selectedLocation,
    selectedType,
    sortBy,
    viewMode,
    categories,
    locations,
    filteredItems,
    displayedItems,
    typeCounts,
    hasMore,
    handleSearchChange,
    handleCategoryChange,
    handleLocationChange,
    handleTypeChange,
    handleSortChange,
    handleLoadMore,
    setViewMode,
  } = useListingPage({ data });

  const typeLabels = {
    all: dict[config.typeAllKey] || 'All',
    touchpoints: dict[config.typeTouchpointsKey] || 'TouchPoints',
    touchpointsMax: dict[config.typeTouchpointsMaxKey] || 'TouchPoints MAX',
  };

  const isMobileTabs = config.mobileTypeSelectorVariant === 'tabs';

  return (
    <>
      {/* Mobile Hero Section */}
      <div className="md:hidden w-full relative overflow-hidden">
        {/* Background Image */}
        <img
          src="/banner-bg-1.jpg"
          alt=""
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-300 ${
            isSearchFocused ? 'blur-sm opacity-50' : ''
          }`}
        />

        {/* Floating Images - positioned relative to entire section */}
        {config.showHeroImages !== false && (
          <>
            {/* Top Left */}
            <div
              className={`absolute ltr:left-[-20px] rtl:right-[-20px] top-[20px] w-[100px] h-[130px] rounded-[12px] overflow-hidden shadow-lg z-10 transition-all duration-300 ${
                isSearchFocused ? 'blur-sm opacity-50' : ''
              }`}
            >
              <img
                src="/offers/offers_rewards.png"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            {/* Top Right */}
            <div
              className={`absolute ltr:right-[-20px] rtl:left-[-20px] top-[60px] w-[120px] h-[140px] rounded-[12px] overflow-hidden shadow-lg z-10 transition-all duration-300 ${
                isSearchFocused ? 'blur-sm opacity-50' : ''
              }`}
            >
              <img
                src="/offers/offers_partners.png"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            {/* Bottom Left */}
            <div
              className={`absolute ltr:left-[-20px] rtl:right-[-20px] top-[220px] w-[90px] h-[110px] rounded-[12px] overflow-hidden shadow-lg z-10 transition-all duration-300 ${
                isSearchFocused ? 'blur-sm opacity-50' : ''
              }`}
            >
              <img
                src="/offers/offers_cinema.png"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            {/* Bottom Right */}
            <div
              className={`absolute ltr:right-[-20px] rtl:left-[-20px] top-[260px] w-[100px] h-[120px] rounded-[12px] overflow-hidden shadow-lg z-10 transition-all duration-300 ${
                isSearchFocused ? 'blur-sm opacity-50' : ''
              }`}
            >
              <img
                src="/offers/offers_talabat.png"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </>
        )}

        {/* Content */}
        <div className="relative z-20 pt-[140px] pb-4 px-4">
          <h1
            className={`text-center text-[22px] font-bold text-white mb-4 whitespace-pre-line transition-all duration-300 ${
              isSearchFocused ? 'blur-sm opacity-50' : ''
            }`}
          >
            {dict[config.titleKey]}
          </h1>
          <SearchBar
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder={dict[config.searchPlaceholderKey]}
            onFocusChange={setIsSearchFocused}
          />
        </div>

        {/* Curve */}
        <div
          className={`relative z-20 mt-6 transition-all duration-300 ${
            isSearchFocused ? 'blur-sm opacity-50' : ''
          }`}
        >
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="w-full h-[60px]"
          >
            <path
              d="M0,120 L0,10 Q300,110 700,90 Q1100,70 1440,30 L1440,120 Z"
              fill="#F5F5F5"
            />
          </svg>
        </div>
      </div>

      {/* Desktop Hero Section */}
      <div className="hidden md:block w-full h-[calc(75vh-5rem)] min-h-[500px] relative overflow-hidden">
        {/* Background Image */}
        <img
          src="/banner-bg-1.jpg"
          alt=""
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-300 ${
            isSearchFocused ? 'blur-sm opacity-50' : ''
          }`}
        />

        {config.showHeroImages !== false && (
          <>
            {/* Top Left Image */}
            <div
              className={`absolute ltr:left-[15%] ltr:lg:left-[18%] ltr:xl:left-[22%] rtl:right-[15%] rtl:lg:right-[18%] rtl:xl:right-[22%] top-[5%] lg:top-[3%] xl:top-[0%] w-[120px] lg:w-[160px] xl:w-[200px] h-[150px] lg:h-[200px] xl:h-[250px] rounded-[24px] overflow-hidden shadow-lg transition-all duration-300 ${
                isSearchFocused ? 'blur-sm opacity-50' : ''
              }`}
            >
              <img
                src="/offers/offers_rewards.png"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            {/* Top Right Image */}
            <div
              className={`absolute ltr:right-[15%] ltr:lg:right-[18%] ltr:xl:right-[22%] rtl:left-[15%] rtl:lg:left-[18%] rtl:xl:left-[22%] top-[3%] lg:top-[0%] xl:top-[-2%] w-[100px] lg:w-[140px] xl:w-[170px] h-[120px] lg:h-[155px] xl:h-[185px] rounded-[24px] overflow-hidden shadow-lg transition-all duration-300 ${
                isSearchFocused ? 'blur-sm opacity-50' : ''
              }`}
            >
              <img
                src="/offers/offers_partners.png"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            {/* Bottom Left Image */}
            <div
              className={`absolute ltr:left-[3%] ltr:lg:left-[6%] ltr:xl:left-[10%] rtl:right-[3%] rtl:lg:right-[6%] rtl:xl:right-[10%] top-[50%] lg:top-[45%] w-[100px] lg:w-[130px] xl:w-[152px] h-[130px] lg:h-[165px] xl:h-[194px] rounded-[24px] overflow-hidden shadow-lg transition-all duration-300 ${
                isSearchFocused ? 'blur-sm opacity-50' : ''
              }`}
            >
              <img
                src="/offers/offers_cinema.png"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
            {/* Bottom Right Image */}
            <div
              className={`absolute ltr:right-[3%] ltr:lg:right-[6%] ltr:xl:right-[10%] rtl:left-[3%] rtl:lg:left-[6%] rtl:xl:left-[10%] top-[35%] lg:top-[30%] w-[100px] lg:w-[140px] xl:w-[170px] h-[140px] lg:h-[180px] xl:h-[220px] rounded-[24px] overflow-hidden shadow-lg transition-all duration-300 ${
                isSearchFocused ? 'blur-sm opacity-50' : ''
              }`}
            >
              <img
                src="/offers/offers_talabat.png"
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          </>
        )}

        <div className="relative z-10 h-full flex flex-col justify-center items-center text-white p-12">
          <h1
            className={`text-center text-[55px] leading-[1.1] font-bold tracking-tight mb-8 whitespace-pre-line transition-all duration-300 ${
              isSearchFocused ? 'blur-sm opacity-50' : ''
            }`}
          >
            {dict[config.titleKey]}
          </h1>
          <SearchBar
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder={dict[config.searchPlaceholderKey]}
            onFocusChange={setIsSearchFocused}
          />
        </div>

        <div
          className={`absolute bottom-0 left-0 w-full z-10 pointer-events-none transition-all duration-300 ${
            isSearchFocused ? 'blur-sm opacity-50' : ''
          }`}
        >
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="w-full h-[100px]"
          >
            <path
              d="M0,120 L0,10 Q300,110 700,90 Q1100,70 1440,30 L1440,120 Z"
              fill="#F5F5F5"
            />
          </svg>
        </div>
      </div>

      {/* Main Content Section */}
      <section
        className={`relative z-20 px-4 pb-16 bg-transparent transition-all duration-300 ${
          isSearchFocused ? 'blur-sm opacity-50' : ''
        }`}
      >
        <div className="mx-auto w-full max-w-6xl bg-white rounded-[24px] shadow-[0_8px_32px_rgba(0,0,0,0.08)] px-3 sm:px-6 md:px-8 pt-4 md:pt-10 pb-8 md:pb-12 -mt-[50px] md:-mt-[60px]">
          {/* Mobile Filter Bar - Inside Card */}
          <div className="md:hidden mb-4">
            <OffersFilterBar
              category={selectedCategory}
              onCategoryChange={handleCategoryChange}
              categories={categories}
              location={selectedLocation}
              onLocationChange={handleLocationChange}
              locations={locations}
              sortBy={sortBy}
              onSortByChange={handleSortChange}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              showViewToggle={isMobileTabs}
              dict={
                dict as {
                  offersFilterCategory: string;
                  offersFilterLocation: string;
                  offersFilterSortBy: string;
                  offersFilterAll: string;
                  offersSortFeatured: string;
                  offersSortPointsHigh: string;
                  offersSortPointsLow: string;
                }
              }
            />
          </div>

          {/* Mobile Type Selector */}
          <div className="md:hidden mb-6">
            <TypeSelector
              selectedType={selectedType}
              onTypeChange={handleTypeChange}
              typeCounts={typeCounts}
              labels={typeLabels}
              variant={isMobileTabs ? 'mobile-tabs' : 'mobile-dropdown'}
              isMobileDropdownOpen={isMobileTypeDropdownOpen}
              onMobileDropdownToggle={() =>
                setIsMobileTypeDropdownOpen(!isMobileTypeDropdownOpen)
              }
              filteredCount={filteredItems.length}
            />
          </div>

          {/* Desktop Filter Bar - Inside Card */}
          <div className="hidden md:block mb-8">
            <div className="flex items-center gap-6">
              {searchQuery && (
                <span className="text-sm text-gray-500 whitespace-nowrap">
                  {filteredItems.length} results found
                </span>
              )}
              <div className="flex-1">
                <OffersFilterBar
                  category={selectedCategory}
                  onCategoryChange={handleCategoryChange}
                  categories={categories}
                  location={selectedLocation}
                  onLocationChange={handleLocationChange}
                  locations={locations}
                  sortBy={sortBy}
                  onSortByChange={handleSortChange}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                  showViewToggle={isMobileTabs}
                  dict={
                    dict as {
                      offersFilterCategory: string;
                      offersFilterLocation: string;
                      offersFilterSortBy: string;
                      offersFilterAll: string;
                      offersSortFeatured: string;
                      offersSortPointsHigh: string;
                      offersSortPointsLow: string;
                    }
                  }
                />
              </div>
            </div>
          </div>

          {/* Desktop Type Selector */}
          <TypeSelector
            selectedType={selectedType}
            onTypeChange={handleTypeChange}
            typeCounts={typeCounts}
            labels={typeLabels}
            variant="desktop"
          />

          {filteredItems.length === 0 ? (
            <div className="mt-12 text-center py-12">
              <p className="text-lg text-gray-500">
                {dict[config.noResultsKey]}
              </p>
            </div>
          ) : (
            <>
              {/* View Content - Grid or Map */}
              <div className="mt-8 relative">
                {viewMode === 'map' && config.showFloatingViewToggle ? (
                  /* Map View */
                  <MapView
                    items={filteredItems}
                    onItemClick={item => setSelectedItem(item as T)}
                  />
                ) : (
                  /* Grid View */
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
                    {displayedItems.map((item, idx) => (
                      <div key={`${item.partner}-${idx}`} className="w-full">
                        {renderCard(item, () => setSelectedItem(item))}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Load More Button - Only show in grid view */}
              {viewMode === 'grid' && hasMore && (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={handleLoadMore}
                    className="px-8 py-3 rounded-full border border-[#680c61] text-sm font-semibold text-[#680c61] hover:bg-[#680c61] hover:text-white transition-colors shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
                  >
                    {dict[config.loadMoreKey]}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Floating View Toggle - Fixed at bottom center of viewport */}
      {config.showFloatingViewToggle && (
        <div
          className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
            isSearchFocused ? 'blur-sm opacity-50' : ''
          }`}
        >
          <FloatingViewToggle
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />
        </div>
      )}

      {/* Detail Modal */}
      {selectedItem && (
        <OfferDetailModal
          {...selectedItem}
          onClose={() => setSelectedItem(null)}
          dict={
            dict as {
              offerDetailMinimum: string;
              offerDetailTPs: string;
              offerDetailValuedAt: string;
              offerDetailOfferDetails: string;
              offerDetailTerms: string;
              offerDetailHowLike: string;
              offerDetailAddress: string;
              offerDetailPhone: string;
              offerDetailClose: string;
              viewAllTouchPointsOffers: string;
              redeemTouchPoints: string;
              payWithTouchPoints: string;
              earnBonusDefault: string;
              addressDetails: string;
            }
          }
          lang={lang}
        />
      )}
    </>
  );
}
