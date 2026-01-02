/**
 * Runtime Configuration Types
 * These types define the structure of JSON config files that clients can edit
 */

// Re-export existing types that remain unchanged
export type {
  Coordinates,
  Location,
  BaseCard,
  OfferCard,
  PartnerCard,
} from './card.types';

// ============================================
// Master Config
// ============================================

export interface MasterConfig {
  version: string;
  languages: string[];
  defaultLanguage: 'en' | 'ar';
  assetsPath: string;
}

// ============================================
// Translation Types
// ============================================

export interface TranslationsConfig {
  [key: string]: string;
}

// ============================================
// Offer Types (for runtime JSON)
// ============================================

export interface OfferLocation {
  address: string;
  phone: string;
  mapUrl?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface OfferItem {
  id: string;
  badge: string;
  logo: string;
  image: string;
  partner: string;
  description: string;
  category: string;
  location: string;
  type: 'touchpoints' | 'touchpoints-max' | 'all';
  points?: number;
  minPoints?: number;
  aedValue?: number;
  offerTitle?: string;
  offerDescription?: string;
  locations?: Record<string, OfferLocation[]>;
  coordinates?: {
    lat: number;
    lng: number;
  };
  termsAndConditions?: string;
  hasCardOffer?: boolean;
  cardOfferPercentage?: string;
  cardOfferDescription?: string;
}

export interface OffersConfig {
  items: OfferItem[];
}

// ============================================
// Partner Types (for runtime JSON)
// ============================================

export interface PartnerItem {
  id: string;
  slug: string;
  badge: string;
  logo: string;
  image: string;
  partner: string;
  description: string;
  category: string;
  location: string;
  type: 'touchpoints' | 'touchpoints-max' | 'all';
  points?: number;
  minPoints?: number;
  aedValue?: number;
  offerTitle?: string;
  offerDescription?: string;
  locations?: Record<string, OfferLocation[]>;
  coordinates?: {
    lat: number;
    lng: number;
  };
  termsAndConditions?: string;
  hasRedeemSection?: boolean;
  redeemTitle?: string;
  redeemDescription?: string;
  earnBonus?: string;
}

export interface PartnersConfig {
  items: PartnerItem[];
}

// ============================================
// Banner Types
// ============================================

export interface BannerItem {
  id: string;
  category: string;
  title: string;
  description: string;
  cta: string;
  image?: string;
  bgImage?: string;
  variant?: 'image' | 'gradient' | 'white';
}

export interface BannersConfig {
  items: BannerItem[];
}

// ============================================
// Journey Card Types
// ============================================

export interface JourneyCardItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface JourneyCardsConfig {
  items: JourneyCardItem[];
}

// ============================================
// How To Pay/Earn Types
// ============================================

export interface HowToPayItem {
  id: string;
  title: string;
  bgImage: string;
  size: 'small' | 'large';
}

export interface HowToPayConfig {
  items: HowToPayItem[];
}

export interface HowToEarnItem {
  id: string;
  title: string;
  description: string;
  image: string;
  href?: string;
}

export interface HowToEarnConfig {
  items: HowToEarnItem[];
}

// ============================================
// Bonus Card Types
// ============================================

export interface BonusCardItem {
  id: string;
  logo: string;
  image: string;
  title: string;
  description: string;
}

export interface BonusCardsConfig {
  items: BonusCardItem[];
}

// ============================================
// FAQ Types
// ============================================

export interface FAQStep {
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  steps?: FAQStep[];
  linkText?: string;
  linkUrl?: string;
}

export interface FAQConfig {
  items: FAQItem[];
}

// ============================================
// Map Types
// ============================================

export interface MapLocationItem {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  logo: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface MapLocationsConfig {
  items: MapLocationItem[];
  categories: string[];
}

// ============================================
// Calculator Types
// ============================================

export interface CardOptionItem {
  id: string;
  name: string;
  rate: number;
}

export interface CalculatorConfig {
  products: string[];
  cardTypes: string[];
  creditCards: CardOptionItem[];
  debitCards: CardOptionItem[];
  productRates: Record<string, number>;
}

// ============================================
// Simple Partner List (for homepage logos)
// ============================================

export interface SimplePartner {
  name: string;
  logo: string;
}

export interface SimplePartnersConfig {
  items: SimplePartner[];
}

// ============================================
// Personal Banking Types
// ============================================

export interface PersonalBankingHero {
  title: string;
  subtitle: string;
  image?: string;
}

export interface PersonalBankingTab {
  id: string;
  label: string;
}

export interface PersonalBankingTableColumn {
  key: string;
  header: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

export interface PersonalBankingTableCell {
  value: string;
  subtitle?: string;
  rowSpan?: number;
  colSpan?: number;
}

export interface PersonalBankingTableRow {
  cells: PersonalBankingTableCell[];
}

export interface PersonalBankingTable {
  columns: PersonalBankingTableColumn[];
  rows: PersonalBankingTableRow[];
}

export interface PersonalBankingConfig {
  hero: PersonalBankingHero;
  tabs: PersonalBankingTab[];
  tables: Record<string, PersonalBankingTable>;
  notes?: string;
  disclaimer: string;
}

// ============================================
// Combined Language Config
// ============================================

export interface LanguageConfig {
  translations: TranslationsConfig;
  offers: OffersConfig;
  partners: PartnersConfig;
  banners: BannersConfig;
  journeyCards: JourneyCardsConfig;
  howToPay: HowToPayConfig;
  howToEarn: HowToEarnConfig;
  bonusCards: BonusCardsConfig;
  faq: FAQConfig;
  mapLocations: MapLocationsConfig;
  calculator: CalculatorConfig;
  simplePartners: SimplePartnersConfig;
  personalBanking: PersonalBankingConfig;
  islamicBanking: PersonalBankingConfig;
  electronicChannels: PersonalBankingConfig;
  buyTouchPoints: PersonalBankingConfig;
}

// ============================================
// Config Context State
// ============================================

export interface ConfigState {
  isLoading: boolean;
  error: Error | null;
  masterConfig: MasterConfig | null;
  config: LanguageConfig | null;
  language: 'en' | 'ar';
}

export interface ConfigContextValue extends ConfigState {
  setLanguage: (lang: 'en' | 'ar') => void;
  refetch: () => Promise<void>;
}
