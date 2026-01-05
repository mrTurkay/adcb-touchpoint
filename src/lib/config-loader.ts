/**
 * Config Loader Utility
 * Handles fetching, parsing, and caching of runtime JSON configuration
 */

import type {
  MasterConfig,
  LanguageConfig,
  TranslationsConfig,
  OffersConfig,
  PartnersConfig,
  BannersConfig,
  JourneyCardsConfig,
  HowToPayConfig,
  HowToEarnConfig,
  BonusCardsConfig,
  FAQConfig,
  MapLocationsConfig,
  CalculatorConfig,
  SimplePartnersConfig,
  PersonalBankingConfig,
} from '@/types/config.types';

// Cache for loaded configs
const configCache: Map<string, unknown> = new Map();

// Base path for config files
const getBasePath = (): string => {
  // Use absolute path for Vercel/server deployments
  // For static distribution, create-distribution.js handles path rewriting
  return '/data';
};

/**
 * Fetches a JSON file with caching
 */
async function fetchJson<T>(path: string, useCache = true): Promise<T> {
  const cacheKey = path;

  if (useCache && configCache.has(cacheKey)) {
    return configCache.get(cacheKey) as T;
  }

  const basePath = getBasePath();
  const fullPath = `${basePath}/${path}`;

  try {
    const response = await fetch(fullPath);

    if (!response.ok) {
      throw new Error(
        `Failed to fetch config: ${fullPath} (${response.status})`
      );
    }

    const data = await response.json();

    if (useCache) {
      configCache.set(cacheKey, data);
    }

    return data as T;
  } catch (error) {
    // Silent fail in development - config is optional
    if (process.env.NODE_ENV === 'development') {
      console.warn(`Config not found: ${fullPath} (using static data)`);
    }
    throw error;
  }
}

/**
 * Clears the config cache
 */
export function clearConfigCache(): void {
  configCache.clear();
}

/**
 * Loads the master config file
 */
export async function loadMasterConfig(): Promise<MasterConfig> {
  return fetchJson<MasterConfig>('config.json');
}

/**
 * Loads translations for a specific language
 */
export async function loadTranslations(
  lang: 'en' | 'ar'
): Promise<TranslationsConfig> {
  return fetchJson<TranslationsConfig>(`${lang}/translations.json`);
}

/**
 * Loads offers data for a specific language
 */
export async function loadOffers(lang: 'en' | 'ar'): Promise<OffersConfig> {
  return fetchJson<OffersConfig>(`${lang}/offers.json`);
}

/**
 * Loads partners data for a specific language
 */
export async function loadPartners(lang: 'en' | 'ar'): Promise<PartnersConfig> {
  return fetchJson<PartnersConfig>(`${lang}/partners.json`);
}

/**
 * Loads banners data for a specific language
 */
export async function loadBanners(lang: 'en' | 'ar'): Promise<BannersConfig> {
  return fetchJson<BannersConfig>(`${lang}/banners.json`);
}

/**
 * Loads journey cards data for a specific language
 */
export async function loadJourneyCards(
  lang: 'en' | 'ar'
): Promise<JourneyCardsConfig> {
  return fetchJson<JourneyCardsConfig>(`${lang}/journey-cards.json`);
}

/**
 * Loads how-to-pay cards data for a specific language
 */
export async function loadHowToPay(lang: 'en' | 'ar'): Promise<HowToPayConfig> {
  return fetchJson<HowToPayConfig>(`${lang}/how-to-pay.json`);
}

/**
 * Loads how-to-earn cards data for a specific language
 */
export async function loadHowToEarn(
  lang: 'en' | 'ar'
): Promise<HowToEarnConfig> {
  return fetchJson<HowToEarnConfig>(`${lang}/how-to-earn.json`);
}

/**
 * Loads bonus cards data for a specific language
 */
export async function loadBonusCards(
  lang: 'en' | 'ar'
): Promise<BonusCardsConfig> {
  return fetchJson<BonusCardsConfig>(`${lang}/bonus-cards.json`);
}

/**
 * Loads FAQ data for a specific language
 */
export async function loadFAQ(lang: 'en' | 'ar'): Promise<FAQConfig> {
  return fetchJson<FAQConfig>(`${lang}/faq.json`);
}

/**
 * Loads map locations data for a specific language
 */
export async function loadMapLocations(
  lang: 'en' | 'ar'
): Promise<MapLocationsConfig> {
  return fetchJson<MapLocationsConfig>(`${lang}/map-locations.json`);
}

/**
 * Loads calculator data for a specific language
 */
export async function loadCalculator(
  lang: 'en' | 'ar'
): Promise<CalculatorConfig> {
  return fetchJson<CalculatorConfig>(`${lang}/calculator.json`);
}

/**
 * Loads simple partners list for a specific language
 */
export async function loadSimplePartners(
  lang: 'en' | 'ar'
): Promise<SimplePartnersConfig> {
  return fetchJson<SimplePartnersConfig>(`${lang}/simple-partners.json`);
}

/**
 * Loads personal banking data for a specific language
 */
export async function loadPersonalBanking(
  lang: 'en' | 'ar'
): Promise<PersonalBankingConfig> {
  return fetchJson<PersonalBankingConfig>(`${lang}/personal-banking.json`);
}

/**
 * Loads islamic banking data for a specific language
 */
export async function loadIslamicBanking(
  lang: 'en' | 'ar'
): Promise<PersonalBankingConfig> {
  return fetchJson<PersonalBankingConfig>(`${lang}/islamic-banking.json`);
}

/**
 * Loads electronic channels data for a specific language
 */
export async function loadElectronicChannels(
  lang: 'en' | 'ar'
): Promise<PersonalBankingConfig> {
  return fetchJson<PersonalBankingConfig>(`${lang}/electronic-channels.json`);
}

/**
 * Loads buy touchpoints data for a specific language
 */
export async function loadBuyTouchPoints(
  lang: 'en' | 'ar'
): Promise<PersonalBankingConfig> {
  return fetchJson<PersonalBankingConfig>(`${lang}/buy-touchpoints.json`);
}

/**
 * Loads all config files for a specific language
 */
export async function loadFullConfig(
  lang: 'en' | 'ar'
): Promise<LanguageConfig> {
  const [
    translations,
    offers,
    partners,
    banners,
    journeyCards,
    howToPay,
    howToEarn,
    bonusCards,
    faq,
    mapLocations,
    calculator,
    simplePartners,
    personalBanking,
    islamicBanking,
    electronicChannels,
    buyTouchPoints,
  ] = await Promise.all([
    loadTranslations(lang),
    loadOffers(lang),
    loadPartners(lang),
    loadBanners(lang),
    loadJourneyCards(lang),
    loadHowToPay(lang),
    loadHowToEarn(lang),
    loadBonusCards(lang),
    loadFAQ(lang),
    loadMapLocations(lang),
    loadCalculator(lang),
    loadSimplePartners(lang),
    loadPersonalBanking(lang),
    loadIslamicBanking(lang),
    loadElectronicChannels(lang),
    loadBuyTouchPoints(lang),
  ]);

  return {
    translations,
    offers,
    partners,
    banners,
    journeyCards,
    howToPay,
    howToEarn,
    bonusCards,
    faq,
    mapLocations,
    calculator,
    simplePartners,
    personalBanking,
    islamicBanking,
    electronicChannels,
    buyTouchPoints,
  };
}

/**
 * Resolves an image path from config to full URL
 */
export function resolveImagePath(
  imagePath: string,
  assetsPath?: string
): string {
  if (!imagePath) return '';

  // If already absolute URL, return as-is
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }

  // If already starts with /, it's a public path
  if (imagePath.startsWith('/')) {
    return imagePath;
  }

  // Relative path - prepend assets path
  const base = assetsPath || './assets';
  return `${base}/${imagePath}`;
}
