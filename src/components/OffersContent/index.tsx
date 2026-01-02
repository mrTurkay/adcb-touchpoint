'use client';

import ListingPageContent from '@/components/ListingPageContent';
import BonusCard from '@/components/BonusCardsSection/BonusCard';
import { useOffers } from '@/hooks/useOffers';
import { useTranslations } from '@/hooks/useTranslations';
import { useConfigContext } from '@/hooks/useConfig';
import type { OfferCard } from '@/types/card.types';

// Loading skeleton for offers page
function OffersLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Hero skeleton */}
      <div className="w-full h-[300px] md:h-[400px] bg-gradient-to-br from-purple-900/20 to-pink-900/20 animate-pulse" />

      {/* Content skeleton */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filter bar skeleton */}
        <div className="flex gap-4 mb-8">
          {[1, 2, 3].map(i => (
            <div
              key={i}
              className="h-12 w-32 bg-gray-200 rounded-lg animate-pulse"
            />
          ))}
        </div>

        {/* Cards grid skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div
              key={i}
              className="h-64 bg-gray-200 rounded-2xl animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

interface OffersContentProps {
  dict?: {
    offersTitle: string;
    offersSearchPlaceholder: string;
    offersTypeAll: string;
    offersTypeTouchpoints: string;
    offersTypeTouchpointsMax: string;
    offersLoadMore: string;
    offersNoResults: string;
    offersFilterCategory: string;
    offersFilterLocation: string;
    offersFilterSortBy: string;
    offersFilterAll: string;
    offersSortFeatured: string;
    offersSortPointsHigh: string;
    offersSortPointsLow: string;
    offerDetailMinimum: string;
    offerDetailTPs: string;
    offerDetailValuedAt: string;
    offerDetailOfferDetails: string;
    offerDetailTerms: string;
    offerDetailHowLike: string;
    offerDetailAddress: string;
    offerDetailPhone: string;
    offerDetailClose: string;
    [key: string]: string;
  };
  lang?: string;
}

export default function OffersContent({
  dict: propDict,
  lang: propLang = 'en',
}: OffersContentProps) {
  // Use runtime config hooks
  const { offers, isLoading: offersLoading } = useOffers();
  const { t, isLoading: translationsLoading, language } = useTranslations();
  const { config } = useConfigContext();

  // Determine if we should use runtime config or props
  const useRuntimeConfig = config !== null;
  const isLoading = useRuntimeConfig && (offersLoading || translationsLoading);

  // Use runtime data if available, otherwise fall back to props
  const dict = useRuntimeConfig ? t : propDict;
  const lang = useRuntimeConfig ? language : propLang;

  // Convert runtime offers to OfferCard format
  const offersData: OfferCard[] = useRuntimeConfig
    ? offers.map(offer => ({
        badge: offer.badge,
        logo: offer.logo.startsWith('images/')
          ? `/${offer.logo.replace('images/', '')}`
          : offer.logo,
        image: offer.image.startsWith('images/')
          ? `/${offer.image.replace('images/', '')}`
          : offer.image,
        partner: offer.partner,
        description: offer.description,
        category: offer.category,
        location: offer.location,
        type: offer.type,
        points: offer.points,
        minPoints: offer.minPoints,
        aedValue: offer.aedValue,
        offerTitle: offer.offerTitle,
        offerDescription: offer.offerDescription,
        locations: offer.locations,
        coordinates: offer.coordinates,
        termsAndConditions: offer.termsAndConditions,
        hasCardOffer: offer.hasCardOffer,
        cardOfferPercentage: offer.cardOfferPercentage,
        cardOfferDescription: offer.cardOfferDescription,
      }))
    : [];

  // Show loading state
  if (isLoading) {
    return <OffersLoadingSkeleton />;
  }

  // If no dict available, show error
  if (!dict) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
        <p className="text-gray-500">
          Unable to load content. Please refresh the page.
        </p>
      </div>
    );
  }

  return (
    <ListingPageContent<OfferCard>
      data={offersData.length > 0 ? offersData : []}
      dict={dict as Record<string, string>}
      lang={lang}
      config={{
        titleKey: 'offersTitle',
        searchPlaceholderKey: 'offersSearchPlaceholder',
        typeAllKey: 'offersTypeAll',
        typeTouchpointsKey: 'offersTypeTouchpoints',
        typeTouchpointsMaxKey: 'offersTypeTouchpointsMax',
        loadMoreKey: 'offersLoadMore',
        noResultsKey: 'offersNoResults',
        mobileTypeSelectorVariant: 'tabs',
        showFloatingViewToggle: true,
      }}
      renderCard={(card, onClick) => (
        <BonusCard {...card} width="100%" paddingRight="0" onClick={onClick} />
      )}
    />
  );
}
