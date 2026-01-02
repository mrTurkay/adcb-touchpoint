'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { MapSectionProps, MapLocation } from './map-section.type';

const InteractiveMap = dynamic(() => import('@/components/InteractiveMap'), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center bg-gray-100">
      <div className="w-10 h-10 border-4 border-[#680c61] border-t-transparent rounded-full animate-spin" />
    </div>
  ),
});

export default function MapSection({
  title,
  description,
  locations,
  categories,
  translations,
  hideHeader = false,
}: Readonly<MapSectionProps & { hideHeader?: boolean }>) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(
    null
  );

  const filteredLocations = useMemo(
    () =>
      selectedCategory === 'all'
        ? locations
        : locations.filter(loc => loc.category === selectedCategory),
    [locations, selectedCategory]
  );

  const handleCategorySelect = (value: string) => {
    setSelectedCategory(value);
    setSelectedLocation(null);
  };

  const handleMarkerClick = (location: MapLocation) => {
    setSelectedLocation(location);
  };

  // Render info window content for the interactive map
  const renderInfoWindow = (location: MapLocation, _onClose: () => void) => (
    <div className="w-[260px] overflow-hidden rounded-[18px]">
      {/* Image with overlay content */}
      <div className="relative w-full h-[320px] overflow-hidden rounded-[18px]">
        {location.image && (
          <Image
            src={location.image}
            alt={location.name}
            fill
            className="object-cover"
            unoptimized
          />
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        {/* Badge */}
        {location.badge && (
          <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-[11px] font-medium text-gray-800 shadow">
            {location.badge}
          </div>
        )}
        {/* Bottom content - Logo, Title, Description in column */}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          {/* Logo */}
          {location.logo && (
            <div className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center overflow-hidden mb-2">
              <div className="relative w-7 h-7">
                <Image
                  src={location.logo}
                  alt={location.name}
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
            </div>
          )}
          <p className="text-[12px] text-white/80 mb-1">
            {location.title ?? location.name}
          </p>
          <h3 className="font-dm font-semibold text-[16px] leading-tight">
            {location.description ?? location.title}
          </h3>
        </div>
      </div>
    </div>
  );

  // Get category-based marker color
  const getMarkerColor = (location: MapLocation) => {
    const categoryColors: Record<string, string> = {
      dining: '#da291c',
      shopping: '#680c61',
      cinema: '#4A90D9',
      attractions: '#F5A623',
      sport: '#7ED321',
      sales: '#BD10E0',
      luggage: '#50E3C2',
      jewellery: '#B8860B',
    };
    return categoryColors[location.category] || '#da291c';
  };

  return (
    <section className="relative w-full">
      {/* Header Section */}
      {!hideHeader && (
        <div className="relative pt-12 md:pt-16 pb-6 md:pb-8 w-full">
          <div className="mx-auto px-6 sm:px-6 lg:px-8 pad-65-lg">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-8">
              <h2 className="font-dm text-[32px] md:text-[48px] font-bold leading-[110%] text-gray-900 whitespace-pre-line">
                {title}
              </h2>
              <p className="text-gray-600 text-base md:text-lg max-w-2xl whitespace-pre-line">
                {description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Map Section - Full Width */}
      <div className="relative w-full pt-4 md:pt-20 pb-8 md:pb-20">
        {/* Top Curve - Inverse Nike Swoosh */}
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] z-10 pointer-events-none">
          <svg
            className="relative block w-full h-[40px] md:h-[100px]"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,0 L0,110 Q540,60 1000,30 Q1300,10 1440,90 L1440,0 Z"
              fill="#F5F5F5"
            />
          </svg>
        </div>

        {/* Map Container - Constrained Width */}
        <div className="mx-auto px-4 sm:px-6 lg:px-8 pad-65-lg relative z-20 mt-0 md:-mt-10 max-w-[1100px]">
          <div className="bg-white rounded-[24px] md:rounded-[40px] overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.12)] md:shadow-[0_28px_90px_rgba(0,0,0,0.14)] w-full">
            {/* Map Area */}
            <div className="relative w-full h-[520px] md:h-[640px] overflow-hidden">
              {/* Category Filters Overlay */}
              <div className="absolute top-4 left-4 right-4 md:top-6 md:left-6 md:right-6 z-30">
                <div className="flex items-center gap-1.5 md:gap-1.5 lg:gap-2 overflow-x-auto scrollbar-hide flex-nowrap justify-start md:justify-center">
                  {categories.map(category => (
                    <button
                      key={category.value}
                      onClick={() => handleCategorySelect(category.value)}
                      className={`flex-shrink-0 md:flex-shrink px-3 md:px-2.5 lg:px-4 py-2 md:py-1.5 lg:py-2 rounded-full font-medium text-xs md:text-xs lg:text-sm transition-all whitespace-nowrap ${
                        selectedCategory === category.value
                          ? 'bg-gradient-to-r from-[#9B1B6E] to-[#E3546C] text-white shadow-lg'
                          : 'bg-white text-gray-800 border border-gray-100 shadow-sm hover:border-gray-200'
                      }`}
                    >
                      {category.label} ({category.count})
                    </button>
                  ))}
                </div>
              </div>

              {/* Interactive Google Map */}
              <div className="h-full">
                <InteractiveMap
                  items={
                    filteredLocations as Array<MapLocation & { id: string }>
                  }
                  height="100%"
                  center={{ lat: 25.0, lng: 55.5 }}
                  zoom={8}
                  markerColor={item => getMarkerColor(item as MapLocation)}
                  enableClustering={false}
                  onMarkerClick={item => handleMarkerClick(item as MapLocation)}
                  renderInfoWindow={(item, onClose) =>
                    renderInfoWindow(item as MapLocation, onClose)
                  }
                  className="rounded-none"
                  mapOptions={{
                    fullscreenControl: false,
                    zoomControl: true,
                    mapTypeControl: false,
                    streetViewControl: false,
                  }}
                  translations={translations}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
