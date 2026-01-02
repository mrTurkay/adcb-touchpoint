'use client';

import ListingPageContent from '@/components/ListingPageContent';
import PartnerCard from '@/components/PartnerCard';
import { usePartners } from '@/hooks/usePartners';
import { useTranslations } from '@/hooks/useTranslations';
import { useConfigContext } from '@/hooks/useConfig';
import type { PartnerCard as PartnerCardType } from '@/types/card.types';

// Loading skeleton for partners page
function PartnersLoadingSkeleton() {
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
              className="h-48 bg-gray-200 rounded-2xl animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

interface PartnersContentProps {
  dict?: {
    partnersTitle: string;
    partnersSearchPlaceholder: string;
    partnersTypeAll: string;
    partnersTypeTouchpoints: string;
    partnersTypeTouchpointsMax: string;
    partnersLoadMore: string;
    partnersNoResults: string;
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

export default function PartnersContent({
  dict: propDict,
  lang: propLang = 'en',
}: PartnersContentProps) {
  // Use runtime config hooks
  const { partners, isLoading: partnersLoading } = usePartners();
  const { t, isLoading: translationsLoading, language } = useTranslations();
  const { config } = useConfigContext();

  // Determine if we should use runtime config or props
  const useRuntimeConfig = config !== null;
  const isLoading =
    useRuntimeConfig && (partnersLoading || translationsLoading);

  // Use runtime data if available, otherwise fall back to props
  const dict = useRuntimeConfig ? t : propDict;
  const lang = useRuntimeConfig ? language : propLang;

  // Convert runtime partners to PartnerCardType format
  const partnersData: PartnerCardType[] = useRuntimeConfig
    ? partners.map(partner => ({
        badge: partner.badge,
        logo: partner.logo.startsWith('images/')
          ? `/${partner.logo.replace('images/', '')}`
          : partner.logo,
        image: partner.image
          ? partner.image.startsWith('images/')
            ? `/${partner.image.replace('images/', '')}`
            : partner.image
          : '',
        partner: partner.partner,
        description: partner.description,
        category: partner.category,
        location: partner.location,
        type: partner.type,
        points: partner.points,
        minPoints: partner.minPoints,
        aedValue: partner.aedValue,
        offerTitle: partner.offerTitle,
        offerDescription: partner.offerDescription,
        locations: partner.locations,
        termsAndConditions: partner.termsAndConditions,
        hasRedeemSection: partner.hasRedeemSection,
        redeemTitle: partner.redeemTitle,
        redeemDescription: partner.redeemDescription,
        earnBonus: partner.earnBonus,
      }))
    : [];

  // Show loading state
  if (isLoading) {
    return <PartnersLoadingSkeleton />;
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
    <ListingPageContent<PartnerCardType>
      data={partnersData.length > 0 ? partnersData : []}
      dict={dict as Record<string, string>}
      lang={lang}
      config={{
        titleKey: 'partnersTitle',
        searchPlaceholderKey: 'partnersSearchPlaceholder',
        typeAllKey: 'partnersTypeAll',
        typeTouchpointsKey: 'partnersTypeTouchpoints',
        typeTouchpointsMaxKey: 'partnersTypeTouchpointsMax',
        loadMoreKey: 'partnersLoadMore',
        noResultsKey: 'partnersNoResults',
        mobileTypeSelectorVariant: 'tabs',
        showFloatingViewToggle: false,
        showHeroImages: true,
      }}
      renderCard={(card, onClick) => (
        <PartnerCard
          badge={card.badge}
          logo={card.logo}
          partner={card.partner}
          description={card.description}
          category={card.category}
          distance="154 km"
          width="100%"
          paddingRight="0"
          onClick={onClick}
        />
      )}
    />
  );
}
