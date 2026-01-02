export interface MapLocation {
  id: string;
  name: string;
  category: string;
  lat: number;
  lng: number;
  coordinates?: { lat: number; lng: number };
  location?: string;
  image?: string;
  title: string;
  description: string;
  badge?: string;
  logo?: string;
}

export interface CategoryFilter {
  label: string;
  value: string;
  count: number;
}

export interface MapSectionProps {
  title: string;
  description: string;
  locations: MapLocation[];
  categories: CategoryFilter[];
  translations?: {
    loadingMap?: string;
    unableToLoadMap?: string;
    checkConnection?: string;
  };
}
