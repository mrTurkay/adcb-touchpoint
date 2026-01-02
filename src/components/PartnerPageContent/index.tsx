'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PartnerCard as PartnerCardType } from '@/data/partnersCards';
import { partnersCards } from '@/data/partnersCards';
import PartnerCard from '@/components/PartnerCard';
import OfferDetailModal from '@/components/OfferDetailModal';
import { LanguageType } from '@/types/languages.type';

interface PartnerPageContentProps {
  partner: PartnerCardType;
  dict: {
    [key: string]: string;
  };
  lang: LanguageType;
}

type TabType = 'card-offers' | 'touchpoints' | 'bonus-touchpoints';

export default function PartnerPageContent({
  partner,
  dict,
  lang,
}: PartnerPageContentProps) {
  const [selectedTab, setSelectedTab] = useState<TabType>('touchpoints');
  const [selectedOffer, setSelectedOffer] = useState<PartnerCardType | null>(
    null
  );

  // Get all offers for this partner
  const partnerOffers = partnersCards.filter(
    card => card.partner === partner.partner
  );

  // Filter offers based on selected tab
  const filteredOffers = partnerOffers.filter(offer => {
    if (selectedTab === 'card-offers') {
      return offer.type === 'touchpoints-max';
    }
    if (selectedTab === 'touchpoints') {
      return offer.type === 'touchpoints' || offer.type === 'touchpoints-max';
    }
    if (selectedTab === 'bonus-touchpoints') {
      return offer.type === 'touchpoints-max';
    }
    return true;
  });

  const tabs = [
    { id: 'card-offers' as TabType, label: 'Card Offers', disabled: true },
    { id: 'touchpoints' as TabType, label: 'Touchpoints', disabled: false },
    {
      id: 'bonus-touchpoints' as TabType,
      label: 'Bonus TouchPoints',
      disabled: true,
    },
  ];

  return (
    <>
      {/* Hero Section with Purple Gradient */}
      <div className="w-full h-[200px] sm:h-[250px] md:h-[300px] overflow-hidden relative">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, #680c61 0%, #8a1968 25%, #b33d75 50%, #d4708a 70%, #a84d7a 100%)',
          }}
        />
        {/* Decorative curved shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <svg
            className="absolute top-0 right-0 w-[60%] h-full opacity-30"
            viewBox="0 0 400 300"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M200 0C300 50 400 100 400 300H200C200 200 150 100 200 0Z"
              fill="rgba(255,255,255,0.1)"
            />
          </svg>
          <svg
            className="absolute top-0 right-20 w-[50%] h-full opacity-20"
            viewBox="0 0 400 300"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M200 0C280 80 350 150 400 300H250C200 200 180 100 200 0Z"
              fill="rgba(255,255,255,0.1)"
            />
          </svg>
        </div>

        {/* Back Button */}
        <Link
          href={`/${lang}/partners`}
          className="absolute top-4 sm:top-6 left-4 sm:left-6 flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-white transition-colors z-20 cursor-pointer"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M19 12H5M5 12L12 19M5 12L12 5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-sm font-medium">{dict.back}</span>
        </Link>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 pointer-events-none">
          <p className="text-white/70 text-xs sm:text-sm font-medium tracking-wider uppercase mb-2">
            TOUCHPOINTS
          </p>
          <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
            {partner.partner}
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <section className="relative z-0 px-4 pb-16 -mt-12 sm:-mt-16">
        <div className="mx-auto w-full max-w-6xl bg-white rounded-[24px] shadow-[0_8px_32px_rgba(0,0,0,0.08)] px-3 sm:px-6 md:px-8 pt-6 sm:pt-8 pb-8 md:pb-12">
          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-[#f9f9f9] rounded-full px-1.5 py-1 flex w-full max-w-md sm:max-w-lg h-11 sm:h-12 items-center">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`flex-1 h-full rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap px-2 ${
                    selectedTab === tab.id
                      ? 'bg-[#680c61] text-white shadow-[0_2px_20px_rgba(0,0,0,0.06)]'
                      : tab.disabled
                        ? 'text-[#273239]/40 cursor-not-allowed'
                        : 'text-[#273239]'
                  }`}
                  type="button"
                  onClick={() => !tab.disabled && setSelectedTab(tab.id)}
                  disabled={tab.disabled}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Offers Grid */}
          {filteredOffers.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-gray-500">
                No offers found for this category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredOffers.map((offer, idx) => (
                <div key={`${offer.partner}-${idx}`} className="w-full">
                  <PartnerCard
                    badge={offer.badge}
                    logo={offer.logo}
                    partner={offer.partner}
                    description={`Pay with TouchPoints (min. ${offer.minPoints || 3334} TPs = AED ${offer.aedValue || 20})`}
                    category={offer.partner}
                    distance="154 km"
                    width="100%"
                    paddingRight="0"
                    onClick={() => setSelectedOffer(offer)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Offer Detail Modal */}
      {selectedOffer && (
        <OfferDetailModal
          {...selectedOffer}
          onClose={() => setSelectedOffer(null)}
          dict={
            dict as {
              offerDetailMinimum: string;
              offerDetailTPs: string;
              offerDetailValuedAt: string;
              offerDetailOfferDetails: string;
              offerDetailTerms: string;
              offerDetailHowLike: string;
              offerDetailAddress: string;
              offerDetailPhone: string;
              offerDetailClose: string;
              viewAllTouchPointsOffers: string;
              redeemTouchPoints: string;
              payWithTouchPoints: string;
              earnBonusDefault: string;
              addressDetails: string;
            }
          }
          lang={lang}
        />
      )}
    </>
  );
}
