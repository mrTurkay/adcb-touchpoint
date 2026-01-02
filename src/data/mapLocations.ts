import {
  MapLocation,
  CategoryFilter,
} from '@/components/MapSection/map-section.type';

export const getMapCategories = (
  dict: Record<string, string>
): CategoryFilter[] => [
  { label: dict.mapCategoryAll || 'All', value: 'all', count: 245 },
  { label: dict.mapCategoryDining || 'Dining', value: 'dining', count: 32 },
  { label: dict.mapCategoryCinema || 'Cinema', value: 'cinema', count: 4 },
  {
    label: dict.mapCategoryAttractions || 'Attractions',
    value: 'attractions',
    count: 21,
  },
  {
    label: dict.mapCategoryShopping || 'Shopping',
    value: 'shopping',
    count: 47,
  },
  { label: dict.mapCategorySales || 'Sales', value: 'sales', count: 2 },
  { label: dict.mapCategorySport || 'Sport', value: 'sport', count: 1 },
  { label: dict.mapCategoryLuggage || 'Luggage', value: 'luggage', count: 1 },
  {
    label: dict.mapCategoryJewellery || 'Jewellery',
    value: 'jewellery',
    count: 30,
  },
];

export const getMapLocations = (
  dict: Record<string, string>
): MapLocation[] => [
  // UAE locations with real coordinates
  {
    id: '1',
    name: 'Emirates Skywards',
    category: 'dining',
    lat: 55,
    lng: 65,
    coordinates: { lat: 25.2532, lng: 55.3657 },
    location: 'Dubai',
    image: '/map-locations/parent.png',
    title: dict.mapLocationEmiratesTitle || 'Emirates Skywards',
    description:
      dict.mapLocationEmiratesDescription ||
      'Convert 22,000 TouchPoints for 1,000 Skyward Miles',
    badge: dict.mapLocationBadgeInStore || 'In store',
    logo: '/map-locations/emirates-skywards.png',
  },
  {
    id: '2',
    name: 'Mall of Emirates',
    category: 'shopping',
    lat: 48,
    lng: 32,
    coordinates: { lat: 25.1181, lng: 55.2006 },
    location: 'Dubai',
    image: '/bonus-cards/mall-emirates.png',
    title: dict.mapLocationMallEmiratesTitle || 'Mall of Emirates',
    description:
      dict.mapLocationMallEmiratesDescription ||
      'Earn 2X TouchPoints on all purchases',
    badge: dict.mapLocationBadgeInStore || 'In store',
    logo: '/partners/mall-emirates.png',
  },
  {
    id: '3',
    name: 'Reel Cinemas',
    category: 'cinema',
    lat: 52,
    lng: 45,
    coordinates: { lat: 25.1972, lng: 55.2744 },
    location: 'Dubai',
    image: '/partners/reel.png',
    title: dict.mapLocationReelTitle || 'Reel Cinemas',
    description:
      dict.mapLocationReelDescription ||
      'Get 10% off on movie tickets with TouchPoints',
    badge: dict.mapLocationBadgeInStore || 'In store',
    logo: '/partners/reel.png',
  },
  {
    id: '4',
    name: 'Emaar',
    category: 'attractions',
    lat: 65,
    lng: 55,
    coordinates: { lat: 25.1972, lng: 55.2796 },
    location: 'Dubai',
    image: '/partners/emaar.png',
    title: dict.mapLocationEmaarTitle || 'Emaar Entertainment',
    description:
      dict.mapLocationEmaarDescription ||
      'Exclusive deals on Dubai attractions',
    badge: dict.mapLocationBadgeInStore || 'In store',
    logo: '/partners/emaar.png',
  },
  {
    id: '5',
    name: 'Nike Store',
    category: 'shopping',
    lat: 42,
    lng: 28,
    coordinates: { lat: 24.4949, lng: 54.403 },
    location: 'Abu Dhabi',
    image: '/map-locations/offers-fallback.png',
    title: dict.mapLocationNikeTitle || 'Nike',
    description:
      dict.mapLocationNikeDescription || 'Earn points on sportswear purchases',
    badge: dict.mapLocationBadgeInStore || 'In store',
    logo: '/partners/nike.png',
  },
  {
    id: '6',
    name: 'City Centre',
    category: 'shopping',
    lat: 38,
    lng: 55,
    coordinates: { lat: 25.2522, lng: 55.3315 },
    location: 'Dubai',
    image: '/bonus-cards/city-centre.png',
    title: dict.mapLocationCityCentreTitle || 'City Centre',
    description:
      dict.mapLocationCityCentreDescription ||
      '3X TouchPoints on dining and entertainment',
    badge: dict.mapLocationBadgeInStore || 'In store',
    logo: '/bonus-cards/city-centre-logo.png',
  },
  {
    id: '7',
    name: 'Jashanmal',
    category: 'shopping',
    lat: 58,
    lng: 38,
    coordinates: { lat: 25.3463, lng: 55.4209 },
    location: 'Sharjah',
    image: '/partners/jashanmal.png',
    title: dict.mapLocationJashanmalTitle || 'Jashanmal',
    description:
      dict.mapLocationJashanmalDescription ||
      'Exclusive offers on electronics and home appliances',
    badge: dict.mapLocationBadgeInStore || 'In store',
    logo: '/partners/jashanmal.png',
  },
  {
    id: '8',
    name: 'Dibba',
    category: 'dining',
    lat: 25,
    lng: 85,
    coordinates: { lat: 25.6195, lng: 56.2634 },
    location: 'Fujairah',
    image: '/map-locations/offers-fallback.png',
    title: dict.mapLocationDibbaTitle || 'Dibba Restaurants',
    description:
      dict.mapLocationDibbaDescription || 'Dine and earn TouchPoints',
    badge: dict.mapLocationBadgeInStore || 'In store',
  },
  {
    id: '9',
    name: 'Ajman Dining',
    category: 'dining',
    lat: 35,
    lng: 75,
    coordinates: { lat: 25.4052, lng: 55.5136 },
    location: 'Ajman',
    image: '/map-locations/offers-fallback.png',
    title: dict.mapLocationAjmanTitle || 'Ajman Dining Partners',
    description:
      dict.mapLocationAjmanDescription || 'Multiple dining options available',
    badge: dict.mapLocationBadgeInStore || 'In store',
  },
  {
    id: '10',
    name: 'Al Dhaid Shopping',
    category: 'shopping',
    lat: 42,
    lng: 82,
    coordinates: { lat: 25.2884, lng: 55.8817 },
    location: 'Sharjah',
    image: '/map-locations/shopping.png',
    title: dict.mapLocationAlDhaidTitle || 'Al Dhaid Shopping District',
    description: dict.mapLocationAlDhaidDescription || 'Shop and earn rewards',
    badge: dict.mapLocationBadgeInStore || 'In store',
  },
  {
    id: '11',
    name: 'Fujairah Attractions',
    category: 'attractions',
    lat: 50,
    lng: 92,
    coordinates: { lat: 25.1288, lng: 56.3265 },
    location: 'Fujairah',
    image: '/map-locations/attractions.png',
    title: dict.mapLocationFujairahTitle || 'Fujairah Attractions',
    description:
      dict.mapLocationFujairahDescription ||
      'Explore and earn with TouchPoints',
    badge: dict.mapLocationBadgeInStore || 'In store',
  },
  {
    id: '12',
    name: 'Dubai Marina',
    category: 'dining',
    lat: 62,
    lng: 18,
    coordinates: { lat: 25.0757, lng: 55.1394 },
    location: 'Dubai',
    image: '/map-locations/offers-fallback.png',
    title: dict.mapLocationMarinaTitle || 'Dubai Marina Restaurants',
    description:
      dict.mapLocationMarinaDescription ||
      'Premium dining experiences with rewards',
    badge: dict.mapLocationBadgeInStore || 'In store',
  },
  {
    id: '13',
    name: 'JBR Shopping',
    category: 'shopping',
    lat: 55,
    lng: 15,
    coordinates: { lat: 25.08, lng: 55.135 },
    location: 'Dubai',
    image: '/map-locations/jbr.png',
    title: dict.mapLocationJBRTitle || 'JBR - The Walk',
    description:
      dict.mapLocationJBRDescription || 'Beachside shopping and dining',
    badge: dict.mapLocationBadgeInStore || 'In store',
  },
  {
    id: '14',
    name: 'Downtown Dubai',
    category: 'attractions',
    lat: 58,
    lng: 48,
    coordinates: { lat: 25.1972, lng: 55.2744 },
    location: 'Dubai',
    image: '/map-locations/downtown.png',
    title: dict.mapLocationDowntownTitle || 'Downtown Dubai',
    description:
      dict.mapLocationDowntownDescription ||
      'Visit iconic landmarks and earn points',
    badge: dict.mapLocationBadgeInStore || 'In store',
  },
  {
    id: '15',
    name: 'Kalba Sports',
    category: 'sport',
    lat: 52,
    lng: 98,
    coordinates: { lat: 25.0667, lng: 56.35 },
    location: 'Fujairah',
    image: '/map-locations/sports.png',
    title: dict.mapLocationKalbaTitle || 'Kalba Sports Center',
    description:
      dict.mapLocationKalbaDescription || 'Sports and fitness rewards',
    badge: dict.mapLocationBadgeInStore || 'In store',
  },
];
