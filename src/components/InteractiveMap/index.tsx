'use client';

import { useState, useCallback, useMemo, ReactNode } from 'react';
import {
  GoogleMap,
  useJsApiLoader,
  Marker,
  InfoWindow,
  MarkerClusterer,
} from '@react-google-maps/api';

// UAE city coordinates for fallback
export const UAE_CITY_COORDINATES: Record<
  string,
  { lat: number; lng: number }
> = {
  'Abu Dhabi': { lat: 24.4539, lng: 54.3773 },
  Dubai: { lat: 25.2048, lng: 55.2708 },
  Sharjah: { lat: 25.3463, lng: 55.4209 },
  Ajman: { lat: 25.4052, lng: 55.5136 },
  'Ras Al Khaimah': { lat: 25.7895, lng: 55.9432 },
  Fujairah: { lat: 25.1288, lng: 56.3265 },
  'Al Ain': { lat: 24.2075, lng: 55.7447 },
  'Umm Al Quwain': { lat: 25.5647, lng: 55.5552 },
  UAE: { lat: 24.4539, lng: 54.3773 },
};

// Default map center (Abu Dhabi)
const DEFAULT_CENTER = { lat: 24.4539, lng: 54.3773 };
const DEFAULT_ZOOM = 11;

const defaultMapOptions: google.maps.MapOptions = {
  disableDefaultUI: false,
  zoomControl: true,
  mapTypeControl: false,
  streetViewControl: false,
  fullscreenControl: true,
  styles: [
    {
      featureType: 'poi',
      elementType: 'labels',
      stylers: [{ visibility: 'simplified' }],
    },
  ],
};

export interface MapMarkerItem {
  id: string;
  coordinates?: { lat: number; lng: number };
  location?: string;
}

export interface MapMarker<T extends MapMarkerItem> {
  id: string;
  position: { lat: number; lng: number };
  item: T;
}

export interface InteractiveMapProps<T extends MapMarkerItem> {
  items: T[];
  height?: string;
  center?: { lat: number; lng: number };
  zoom?: number;
  markerColor?: string | ((item: T) => string);
  enableClustering?: boolean;
  onMarkerClick?: (item: T) => void;
  renderInfoWindow?: (item: T, onClose: () => void) => ReactNode;
  showLegend?: boolean;
  legendItems?: Array<{ color: string; label: string }>;
  className?: string;
  mapOptions?: google.maps.MapOptions;
  translations?: {
    loadingMap?: string;
    unableToLoadMap?: string;
    checkConnection?: string;
  };
}

// Generate random offset for items in the same city to prevent overlap
function getRandomOffset() {
  return (Math.random() - 0.5) * 0.015;
}

export default function InteractiveMap<T extends MapMarkerItem>({
  items,
  height = '500px',
  center = DEFAULT_CENTER,
  zoom = DEFAULT_ZOOM,
  markerColor = '#da291c',
  enableClustering = true,
  onMarkerClick,
  renderInfoWindow,
  showLegend = false,
  legendItems = [],
  className = '',
  mapOptions,
  translations,
}: InteractiveMapProps<T>) {
  const loadingText = translations?.loadingMap || 'Loading map...';
  const errorText = translations?.unableToLoadMap || 'Unable to load map';
  const connectionText =
    translations?.checkConnection || 'Please check your internet connection';
  const [selectedMarker, setSelectedMarker] = useState<MapMarker<T> | null>(
    null
  );
  const [map, setMap] = useState<google.maps.Map | null>(null);

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
    libraries: ['places'],
  });

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  // Convert items to markers with coordinates
  const markers: MapMarker<T>[] = useMemo(() => {
    const markerList: MapMarker<T>[] = [];
    const cityOffsets: Record<string, number> = {};

    items.forEach((item, index) => {
      let position = item.coordinates;

      if (!position && item.location) {
        const cityCoords = UAE_CITY_COORDINATES[item.location];
        if (cityCoords) {
          cityOffsets[item.location] = (cityOffsets[item.location] || 0) + 1;
          const offset = cityOffsets[item.location] * 0.003;
          position = {
            lat: cityCoords.lat + getRandomOffset() + offset * Math.cos(index),
            lng: cityCoords.lng + getRandomOffset() + offset * Math.sin(index),
          };
        }
      }

      if (position) {
        markerList.push({
          id: item.id || `marker-${index}`,
          position,
          item,
        });
      }
    });

    return markerList;
  }, [items]);

  const handleMarkerClick = (marker: MapMarker<T>) => {
    setSelectedMarker(marker);
    if (map) {
      map.panTo(marker.position);
      // Pan down to make room for info window above the marker
      setTimeout(() => {
        map.panBy(0, -200);
      }, 50);
    }
    if (onMarkerClick) {
      onMarkerClick(marker.item);
    }
  };

  const handleInfoWindowClose = () => {
    setSelectedMarker(null);
  };

  const getMarkerColor = (item: T): string => {
    if (typeof markerColor === 'function') {
      return markerColor(item);
    }
    return markerColor;
  };

  const createMarkerIcon = (color: string) => {
    return {
      url:
        'data:image/svg+xml;charset=UTF-8,' +
        encodeURIComponent(`
          <svg width="36" height="48" viewBox="0 0 36 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 0C8.06 0 0 8.06 0 18c0 13.5 18 30 18 30s18-16.5 18-30C36 8.06 27.94 0 18 0z" fill="${color}"/>
            <circle cx="18" cy="18" r="8" fill="white"/>
          </svg>
        `),
      scaledSize: new google.maps.Size(36, 48),
      anchor: new google.maps.Point(18, 48),
    };
  };

  const combinedMapOptions = useMemo(
    () => ({ ...defaultMapOptions, ...mapOptions }),
    [mapOptions]
  );

  if (loadError) {
    return (
      <div
        className={`w-full rounded-[24px] bg-gray-100 flex items-center justify-center ${className}`}
        style={{ height }}
      >
        <div className="text-center px-4">
          <p className="text-gray-600 mb-2">{errorText}</p>
          <p className="text-sm text-gray-400">{connectionText}</p>
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div
        className={`w-full rounded-[24px] bg-gray-100 flex items-center justify-center ${className}`}
        style={{ height }}
      >
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-[#680c61] border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-600">{loadingText}</p>
        </div>
      </div>
    );
  }

  const renderMarkers = (clusterer?: unknown) => (
    <>
      {markers.map(marker => (
        <Marker
          key={marker.id}
          position={marker.position}
          clusterer={clusterer as never}
          onClick={() => handleMarkerClick(marker)}
          icon={createMarkerIcon(getMarkerColor(marker.item))}
        />
      ))}
    </>
  );

  return (
    <div
      className={`w-full rounded-[24px] overflow-hidden shadow-lg relative ${className}`}
      style={{ height }}
    >
      <GoogleMap
        mapContainerStyle={{
          width: '100%',
          height: '100%',
          borderRadius: '24px',
        }}
        center={center}
        zoom={zoom}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={combinedMapOptions}
      >
        {enableClustering ? (
          <MarkerClusterer
            options={{
              imagePath:
                'https://developers.google.com/maps/documentation/javascript/examples/markerclusterer/m',
              maxZoom: 15,
              minimumClusterSize: 3,
            }}
          >
            {clusterer => renderMarkers(clusterer)}
          </MarkerClusterer>
        ) : (
          renderMarkers()
        )}

        {selectedMarker && renderInfoWindow && (
          <InfoWindow
            position={selectedMarker.position}
            onCloseClick={handleInfoWindowClose}
            options={{
              pixelOffset: new google.maps.Size(0, -48),
              disableAutoPan: false,
            }}
          >
            <div className="gm-info-window-content -m-2">
              {renderInfoWindow(selectedMarker.item, handleInfoWindowClose)}
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      {/* Map Legend */}
      {showLegend && legendItems.length > 0 && (
        <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg px-3 py-2 flex items-center gap-4">
          {legendItems.map((item, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-xs text-gray-600">{item.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
