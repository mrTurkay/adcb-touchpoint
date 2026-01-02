'use client';

import InteractiveMap from '@/components/InteractiveMap';
import { BaseCard } from '@/types/card.types';

interface MapViewProps<T extends BaseCard> {
  items: T[];
  onItemClick?: (item: T) => void;
}

export default function MapView<T extends BaseCard>({
  items,
  onItemClick,
}: MapViewProps<T>) {
  // Transform items to include id field required by InteractiveMap
  const mapItems = items.map((item, index) => ({
    ...item,
    id: `${item.partner}-${index}`,
  }));

  const getMarkerColor = (item: T & { id: string }) => {
    return item.type === 'touchpoints-max' ? '#680c61' : '#da291c';
  };

  const renderInfoWindow = (item: T & { id: string }, onClose: () => void) => (
    <div className="min-w-[280px] max-w-[320px]">
      {/* Image Header */}
      <div className="relative w-full h-40 -mx-2 -mt-2 mb-3 overflow-hidden rounded-t-lg">
        {item.image ? (
          <img
            src={item.image}
            alt={item.partner}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#680c61] to-[#da291c] flex items-center justify-center">
            <img
              src={item.logo}
              alt={item.partner}
              className="w-20 h-20 object-contain"
            />
          </div>
        )}

        {/* Badge */}
        <div className="absolute top-2 left-2 bg-white px-2 py-1 rounded-full text-[10px] font-medium text-gray-800 shadow">
          {item.badge}
        </div>

        {/* Type Badge */}
        <div
          className={`absolute top-2 right-2 px-2 py-1 rounded-full text-[10px] font-medium shadow ${
            item.type === 'touchpoints-max'
              ? 'bg-[#680c61] text-white'
              : 'bg-[#da291c] text-white'
          }`}
        >
          {item.type === 'touchpoints-max' ? 'MAX' : 'TouchPoints'}
        </div>

        {/* Logo */}
        <div className="absolute bottom-2 left-2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center overflow-hidden">
          <img
            src={item.logo}
            alt={item.partner}
            className="w-7 h-7 object-contain"
          />
        </div>
      </div>

      {/* Content */}
      <div className="px-1">
        <p className="text-[10px] uppercase tracking-wider text-gray-500 mb-1">
          {item.location}
        </p>
        <h3 className="font-bold text-[#273239] text-base mb-1">
          {item.partner}
        </h3>
        <p className="text-xs text-gray-600 mb-3 line-clamp-2">
          {item.description}
        </p>

        {/* View Details Button */}
        <button
          onClick={() => {
            if (onItemClick) {
              onItemClick(item);
            }
            onClose();
          }}
          className="w-full bg-gradient-to-r from-[#9B1B6E] to-[#E3546C] text-white text-sm font-semibold py-2.5 rounded-full hover:opacity-90 transition-opacity"
        >
          View Details
        </button>
      </div>
    </div>
  );

  return (
    <InteractiveMap
      items={mapItems}
      height="500px"
      center={{ lat: 24.4539, lng: 54.3773 }}
      zoom={10}
      markerColor={getMarkerColor}
      enableClustering={true}
      renderInfoWindow={renderInfoWindow}
      showLegend={true}
      legendItems={[
        { color: '#da291c', label: 'TouchPoints' },
        { color: '#680c61', label: 'TouchPoints MAX' },
      ]}
      className="md:h-[600px]"
    />
  );
}
