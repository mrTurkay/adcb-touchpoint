/**
 * Centralized route definitions for the application
 */

export const ROUTES = {
  HOME: '/',
  OFFERS: '/offers',
  PARTNERS: '/partners',
} as const;

export type RouteKey = keyof typeof ROUTES;

export const NAV_ITEMS: RouteKey[] = ['HOME', 'OFFERS', 'PARTNERS'];

/**
 * Dictionary keys mapping for navigation items
 */
export const NAV_DICT_KEYS: Record<RouteKey, string> = {
  HOME: 'linkHome',
  OFFERS: 'linkOffers',
  PARTNERS: 'linkPartners',
};
