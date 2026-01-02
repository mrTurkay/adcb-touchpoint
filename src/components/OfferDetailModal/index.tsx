'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { BaseCard } from '@/types/card.types';

interface OfferDetailProps extends Omit<BaseCard, 'type' | 'category'> {
  category: string;
  type: 'touchpoints' | 'touchpoints-max' | 'all';
  hasCardOffer?: boolean;
  cardOfferPercentage?: string;
  cardOfferDescription?: string;
  onClose: () => void;
  lang?: string;
  dict: {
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
  };
}

export default function OfferDetailModal({
  badge,
  logo,
  image,
  partner,
  description,
  location,
  minPoints = 3334,
  aedValue = 20,
  offerTitle,
  offerDescription,
  locations = {},
  termsAndConditions,
  hasCardOffer = false,
  cardOfferPercentage = '15%',
  cardOfferDescription,
  redeemTitle,
  redeemDescription,
  earnBonus,
  onClose,
  lang = 'en',
  dict,
}: OfferDetailProps) {
  const cityNames = Object.keys(locations);

  // Determine modal variant based on whether it has a card offer or background image
  const isOfferVariant = hasCardOffer || !!image;

  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >(() => {
    const sections: Record<string, boolean> = {
      offerDetails: true,
      addressDetails: true,
      terms: false,
    };
    if (cityNames.length > 0) {
      sections[cityNames[0]] = true;
    }
    return sections;
  });

  const [liked, setLiked] = useState<boolean | null>(null);
  const [favorited, setFavorited] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [dislikeReasons, setDislikeReasons] = useState<string[]>([]);
  const totalSlides = 3; // Number of banner slides

  const handleNextSlide = useCallback(() => {
    setCurrentSlide(prev => (prev >= totalSlides - 1 ? 0 : prev + 1));
  }, [totalSlides]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  // Autoplay for banner slides
  useEffect(() => {
    const timer = setInterval(handleNextSlide, 4000);
    return () => clearInterval(timer);
  }, [handleNextSlide]);

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-2 sm:p-4"
      onClick={onClose}
    >
      {/* Modal Container with Close Button Outside */}
      <div className="relative flex flex-col items-end gap-2 sm:gap-3 max-h-[98vh] sm:max-h-[95vh] w-full max-w-[1019px]">
        {/* Close Button - Outside Modal */}
        <button
          onClick={onClose}
          className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors shrink-0"
          aria-label={dict.offerDetailClose || 'Close'}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M13 1L1 13M1 1L13 13"
              stroke="#273239"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Modal Content */}
        <div
          className="w-full max-h-[calc(98vh-56px)] sm:max-h-[calc(95vh-56px)] overflow-y-auto bg-white rounded-[24px] sm:rounded-[32px] shadow-2xl"
          onClick={e => e.stopPropagation()}
        >
          {/* ==================== OFFER VARIANT HEADER ==================== */}
          {isOfferVariant ? (
            <div className="relative h-[200px] sm:h-[300px] md:h-[380px] lg:h-[439px] w-full overflow-hidden rounded-t-[24px] sm:rounded-t-[32px] bg-[#ececec]">
              {/* Background Image */}
              {image ? (
                <img
                  src={image}
                  alt={partner}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#ececec] to-[#f5f5f5]" />
              )}

              {/* Filter Pills - Two rows on mobile */}
              <div className="absolute bottom-3 sm:bottom-6 ltr:left-3 ltr:sm:left-6 rtl:right-3 rtl:sm:right-6 ltr:right-3 rtl:left-3 sm:ltr:right-auto sm:rtl:left-auto flex flex-col sm:flex-row gap-2 sm:gap-3">
                {/* Row 1 */}
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="bg-[#F8F2F8] rounded-full px-3 sm:px-4 py-1.5 sm:py-2.5 text-[11px] sm:text-sm font-medium text-[#273239] shadow-sm">
                    {badge}
                  </div>
                  <div className="bg-[#F8F2F8] rounded-full px-3 sm:px-4 py-1.5 sm:py-2.5 text-[11px] sm:text-sm font-medium text-[#273239] shadow-sm">
                    By {partner}
                  </div>
                </div>
                {/* Row 2 */}
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="bg-[#F8F2F8] rounded-full px-3 sm:px-4 py-1.5 sm:py-2.5 text-[11px] sm:text-sm font-medium text-[#273239] shadow-sm flex items-center gap-1.5">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="sm:w-[14px] sm:h-[14px]"
                    >
                      <path
                        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                        fill="#680c61"
                      />
                    </svg>
                    {location || '3498 km'}
                  </div>
                  {/* TouchPoints icon button */}
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      setFavorited(!favorited);
                    }}
                    className="bg-white rounded-full w-[34px] h-[34px] sm:w-[46px] sm:h-[46px] shadow-sm flex items-center justify-center hover:shadow-md transition-shadow"
                    aria-label="Favorite"
                  >
                    <img
                      src="/touchpoints-icon.png"
                      alt="TouchPoints"
                      className="w-[16px] h-[16px] sm:w-[20px] sm:h-[20px] object-contain"
                    />
                  </button>
                </div>
              </div>

              {/* Logo Overlay - Crescent shape at top right corner (LTR) / top left corner (RTL) */}
              <div className="absolute ltr:-right-[60px] ltr:sm:-right-[80px] ltr:md:-right-[100px] ltr:lg:-right-[120px] rtl:-left-[60px] rtl:sm:-left-[80px] rtl:md:-left-[100px] rtl:lg:-left-[120px] -top-[60px] sm:-top-[80px] md:-top-[100px] lg:-top-[120px] w-[200px] sm:w-[260px] md:w-[340px] lg:w-[400px] h-[200px] sm:h-[260px] md:h-[340px] lg:h-[400px] bg-white rounded-full shadow-xl flex items-end justify-start pb-[50px] sm:pb-[65px] md:pb-[85px] lg:pb-[100px] ltr:pl-[50px] ltr:sm:pl-[65px] ltr:md:pl-[85px] ltr:lg:pl-[100px] rtl:pr-[50px] rtl:sm:pr-[65px] rtl:md:pr-[85px] rtl:lg:pr-[100px]">
                <img
                  src={logo}
                  alt={`${partner} logo`}
                  className="w-[70px] sm:w-[90px] md:w-[120px] lg:w-[140px] h-auto object-contain"
                />
              </div>
            </div>
          ) : (
            /* ==================== PARTNER VARIANT HEADER ==================== */
            <div className="relative h-[280px] sm:h-[300px] md:h-[380px] lg:h-[439px] w-full overflow-hidden rounded-t-[24px] sm:rounded-t-[32px] bg-white">
              {/* Logo Centered - Clickable to navigate to partner page */}
              <Link
                href={`/${lang}/partners/${partner.toLowerCase().replace(/\s+/g, '-')}`}
                prefetch={false}
                className="absolute inset-0 bottom-[100px] sm:bottom-0 flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
              >
                <img
                  src={logo}
                  alt={`${partner} logo`}
                  className="w-[120px] sm:w-[160px] md:w-[200px] lg:w-[240px] h-auto object-contain"
                />
              </Link>

              {/* Filter Pills - Two rows on mobile */}
              <div className="absolute bottom-3 sm:bottom-6 ltr:left-3 ltr:sm:left-6 rtl:right-3 rtl:sm:right-6 ltr:right-3 rtl:left-3 sm:ltr:right-auto sm:rtl:left-auto flex flex-col sm:flex-row gap-2 sm:gap-3">
                {/* Row 1 */}
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="bg-[#F8F2F8] rounded-full px-3 sm:px-4 py-1.5 sm:py-2.5 text-[11px] sm:text-sm font-medium text-[#273239] shadow-sm">
                    {badge}
                  </div>
                  <div className="bg-[#F8F2F8] rounded-full px-3 sm:px-4 py-1.5 sm:py-2.5 text-[11px] sm:text-sm font-medium text-[#273239] shadow-sm">
                    By {partner}
                  </div>
                </div>
                {/* Row 2 */}
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="bg-[#F8F2F8] rounded-full px-3 sm:px-4 py-1.5 sm:py-2.5 text-[11px] sm:text-sm font-medium text-[#273239] shadow-sm flex items-center gap-1.5">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="sm:w-[14px] sm:h-[14px]"
                    >
                      <path
                        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                        fill="#680c61"
                      />
                    </svg>
                    {location || '3498 km'}
                  </div>
                  {/* TouchPoints icon button */}
                  <button
                    onClick={e => {
                      e.stopPropagation();
                      setFavorited(!favorited);
                    }}
                    className="bg-white rounded-full w-[34px] h-[34px] sm:w-[46px] sm:h-[46px] shadow-sm flex items-center justify-center hover:shadow-md transition-shadow"
                    aria-label="Favorite"
                  >
                    <img
                      src="/touchpoints-icon.png"
                      alt="TouchPoints"
                      className="w-[16px] h-[16px] sm:w-[20px] sm:h-[20px] object-contain"
                    />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Divider after header for partner variant */}
          {!isOfferVariant && <div className="h-px bg-[#e6e9eb]" />}

          {/* Content Section */}
          <div className="px-4 sm:px-6 md:px-8 py-6 sm:py-8">
            {/* ==================== OFFER VARIANT: Card Offers Banner ==================== */}
            {isOfferVariant && hasCardOffer && (
              <div className="mb-6 sm:mb-8">
                <div
                  className="rounded-[16px] sm:rounded-[24px] p-4 sm:p-8 relative overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(102.3deg, rgba(104, 12, 97, 0.17) 23%, rgba(209, 0, 87, 0.17) 69.5%, rgba(223, 0, 65, 0.17) 82.86%, rgba(255, 91, 81, 0.17) 107.75%)',
                  }}
                >
                  {/* Dots - top right */}
                  <div className="flex items-center gap-1.5 absolute top-4 ltr:right-4 rtl:left-4 sm:top-8 ltr:sm:right-8 rtl:sm:left-8">
                    {Array.from({ length: totalSlides }).map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`rounded-full transition-all duration-300 ${
                          currentSlide === idx
                            ? 'w-4 sm:w-5 h-1 sm:h-1.5 bg-[#680c61]'
                            : 'w-1 sm:w-1.5 h-1 sm:h-1.5 bg-white/60 hover:bg-white/80'
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-2 sm:gap-4">
                    <h3 className="font-dm text-[12px] sm:text-[18px] font-extrabold text-white leading-[140%]">
                      Card Offers
                    </h3>
                    <div>
                      <p className="font-dm text-[40px] sm:text-[72px] md:text-[96px] font-bold text-white leading-none mb-1">
                        {cardOfferPercentage}
                      </p>
                      <p className="font-dm text-[14px] sm:text-[16px] font-normal text-white leading-[140%]">
                        {cardOfferDescription ||
                          `discount on all purchases at ${partner}`}
                      </p>
                    </div>
                    <button className="bg-white text-[#680c61] font-semibold px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-[12px] sm:text-[14px] shadow-md hover:shadow-lg transition-shadow w-full sm:w-auto sm:self-start mt-2">
                      {dict.viewAllTouchPointsOffers}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== PARTNER VARIANT: Redeem TouchPoints Banner ==================== */}
            {!isOfferVariant && (
              <div className="mb-6 sm:mb-8">
                <div
                  className="rounded-[16px] sm:rounded-[24px] p-4 sm:p-8 relative overflow-hidden"
                  style={{
                    background:
                      'linear-gradient(102.3deg, rgba(104, 12, 97, 0.17) 23%, rgba(209, 0, 87, 0.17) 69.5%, rgba(223, 0, 65, 0.17) 82.86%, rgba(255, 91, 81, 0.17) 107.75%)',
                  }}
                >
                  {/* Dots - top right */}
                  <div className="flex items-center gap-1.5 absolute top-4 ltr:right-4 rtl:left-4 sm:top-8 ltr:sm:right-8 rtl:sm:left-8">
                    {Array.from({ length: totalSlides }).map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`rounded-full transition-all duration-300 ${
                          currentSlide === idx
                            ? 'w-4 sm:w-5 h-1 sm:h-1.5 bg-[#680c61]'
                            : 'w-1 sm:w-1.5 h-1 sm:h-1.5 bg-white/60 hover:bg-white/80'
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-3 sm:gap-4">
                    <h3 className="font-dm text-[12px] sm:text-[18px] font-extrabold text-white leading-[140%]">
                      {dict.redeemTouchPoints}
                    </h3>
                    <div>
                      <p className="font-dm text-[16px] sm:text-[28px] font-bold text-white leading-[120%] sm:leading-[110%]">
                        {redeemTitle || dict.payWithTouchPoints}
                      </p>
                      <p className="font-dm text-[14px] sm:text-[16px] font-normal text-white leading-[140%]">
                        {redeemDescription ||
                          `(Minimum ${minPoints.toLocaleString()} TPs, valued at AED ${aedValue})`}
                      </p>
                    </div>
                    <button className="bg-white text-[#680c61] font-semibold px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-[12px] sm:text-[14px] shadow-md hover:shadow-lg transition-shadow w-full sm:w-auto sm:self-start mt-2">
                      {dict.viewAllTouchPointsOffers}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Main Title below banner */}
            {isOfferVariant ? (
              /* Offer variant: Pay with TouchPoints title */
              <div className="mb-6 sm:mb-8">
                <h2 className="text-[24px] sm:text-[32px] md:text-[40px] font-bold text-[#273239] leading-tight">
                  {dict.payWithTouchPoints}
                </h2>
                <h2 className="text-[24px] sm:text-[32px] md:text-[40px] font-bold text-[#273239] leading-tight">
                  (Minimum {minPoints.toLocaleString()} TPs, valued at AED{' '}
                  {aedValue})
                </h2>
              </div>
            ) : (
              /* Partner variant: Earn bonus title */
              <div className="mb-6 sm:mb-8 border-t border-[#e6e9eb] pt-6 sm:pt-8">
                <h2 className="text-[22px] sm:text-[28px] md:text-[32px] font-bold text-[#273239] leading-tight">
                  {earnBonus || dict.earnBonusDefault}
                </h2>
              </div>
            )}

            {/* Offer Details Section */}
            <div className="border border-[#e6e9eb] rounded-[16px] overflow-hidden">
              <button
                onClick={() => toggleSection('offerDetails')}
                className="w-full flex items-center justify-between py-4 sm:py-5 px-4 sm:px-5"
              >
                <span className="font-bold text-[15px] sm:text-[16px] text-[#273239]">
                  {dict.offerDetailOfferDetails}
                </span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className={`text-[#273239] transition-transform duration-200 ${
                    expandedSections.offerDetails ? 'rotate-180' : ''
                  }`}
                >
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {expandedSections.offerDetails && (
                <div className="px-4 sm:px-5 pb-5 sm:pb-6">
                  <h3 className="font-bold text-[18px] sm:text-[20px] md:text-[22px] text-[#273239] mb-3 sm:mb-4">
                    {offerTitle || description}
                  </h3>
                  <p className="text-[15px] sm:text-[17px] text-[#273239]/75 leading-[1.6]">
                    {offerDescription ||
                      `${partner} offers exclusive benefits and rewards for ADCB TouchPoints members. Earn and redeem points on every transaction.`}
                  </p>
                </div>
              )}
            </div>

            {/* Address Details Section - Parent Accordion */}
            <div className="border border-[#e6e9eb] rounded-[16px] overflow-hidden mt-4">
              <button
                onClick={() => toggleSection('addressDetails')}
                className="w-full flex items-center justify-between py-4 sm:py-5 px-4 sm:px-5"
              >
                <span className="font-bold text-[15px] sm:text-[16px] text-[#273239]">
                  {dict.addressDetails}
                </span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className={`text-[#273239] transition-transform duration-200 ${
                    expandedSections.addressDetails ? 'rotate-180' : ''
                  }`}
                >
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {expandedSections.addressDetails && (
                <div className="px-4 sm:px-5 pb-4">
                  {/* City Sub-Accordions */}
                  {cityNames.map(city => (
                    <div key={city} className="border-t border-[#e6e9eb]">
                      <button
                        onClick={() => toggleSection(city)}
                        className="w-full flex items-center justify-between py-3 sm:py-4"
                      >
                        <span className="font-medium text-[14px] sm:text-[15px] text-[#273239]">
                          {city}
                        </span>
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          className={`text-[#273239] transition-transform duration-200 ${
                            expandedSections[city] ? 'rotate-180' : ''
                          }`}
                        >
                          <path
                            d="M6 9l6 6 6-6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>

                      {expandedSections[city] && (
                        <div className="pb-4 sm:pb-6">
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                            {locations[city].map((loc, idx) => (
                              <div
                                key={idx}
                                className="bg-[#f9f9f9] rounded-[18px] sm:rounded-[20px] p-5 sm:p-6"
                              >
                                <div className="mb-4">
                                  <p className="text-[12px] sm:text-[13px] font-medium text-[#273239]/50 mb-1">
                                    {dict.offerDetailAddress}
                                  </p>
                                  <p className="text-[14px] sm:text-[15px] text-[#273239] leading-[1.5]">
                                    {loc.address}
                                  </p>
                                </div>
                                <div className="flex items-end justify-between">
                                  <div>
                                    <p className="text-[12px] sm:text-[13px] font-medium text-[#273239]/50 mb-1">
                                      {dict.offerDetailPhone}
                                    </p>
                                    <p className="text-[14px] sm:text-[15px] text-[#273239]">
                                      {loc.phone}
                                    </p>
                                  </div>
                                  <button
                                    className="w-[44px] h-[44px] sm:w-[48px] sm:h-[48px] flex items-center justify-center bg-white rounded-full shadow-sm hover:shadow-md transition-shadow flex-shrink-0"
                                    aria-label="View on map"
                                  >
                                    <svg
                                      width="20"
                                      height="20"
                                      viewBox="0 0 24 24"
                                      fill="#273239"
                                    >
                                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                                    </svg>
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Terms & Conditions */}
            <div className="border border-[#e6e9eb] rounded-[16px] overflow-hidden mt-4">
              <button
                onClick={() => toggleSection('terms')}
                className="w-full flex items-center justify-between py-4 sm:py-5 px-4 sm:px-5"
              >
                <span className="font-bold text-[15px] sm:text-[16px] text-[#273239]">
                  {dict.offerDetailTerms}
                </span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className={`text-[#273239] transition-transform duration-200 ${
                    expandedSections.terms ? 'rotate-180' : ''
                  }`}
                >
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {expandedSections.terms && (
                <div className="px-4 sm:px-5 pb-5 sm:pb-6">
                  <p className="text-[14px] sm:text-[15px] text-[#273239]/75 leading-[1.7]">
                    {termsAndConditions ||
                      'Standard terms and conditions apply. Points are non-transferable and cannot be exchanged for cash. Offer valid while stocks last. The merchant reserves the right to modify or terminate this offer at any time without prior notice.'}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Like Section - Footer with Feedback */}
          <div className="rounded-b-[24px] sm:rounded-b-[32px] px-4 sm:px-6 md:px-8 py-4 sm:py-5">
            {/* How do you like this offer - Bordered container */}
            <div
              className="border border-[#e6e9eb] rounded-[16px] p-4 sm:p-5"
              style={{
                background:
                  'linear-gradient(90deg, rgba(104, 12, 97, 0.05) 12.44%, rgba(209, 0, 87, 0.05) 51%, rgba(223, 0, 65, 0.05) 66.77%, rgba(255, 91, 81, 0.05) 96.32%)',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[14px] sm:text-[15px] font-medium text-[#273239]">
                  {dict.offerDetailHowLike}
                </span>
                <div className="flex items-center gap-3 sm:gap-4">
                  <button
                    onClick={() => {
                      setLiked(liked === true ? null : true);
                      if (liked !== true) {
                        setFeedbackSubmitted(true);
                        setDislikeReasons([]);
                      } else {
                        setFeedbackSubmitted(false);
                      }
                    }}
                    className={`w-[40px] h-[40px] sm:w-[44px] sm:h-[44px] flex items-center justify-center rounded-full border transition-all ${
                      liked === true
                        ? 'bg-[#680c61] border-[#680c61] text-white'
                        : 'bg-white border-[#e0e0e0] text-[#273239] hover:border-[#680c61]'
                    }`}
                    aria-label="Like"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill={liked === true ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                    </svg>
                  </button>
                  <button
                    onClick={() => {
                      setLiked(liked === false ? null : false);
                      setFeedbackSubmitted(false);
                    }}
                    className={`w-[40px] h-[40px] sm:w-[44px] sm:h-[44px] flex items-center justify-center rounded-full border transition-all ${
                      liked === false
                        ? 'bg-[#680c61] border-[#680c61] text-white'
                        : 'bg-white border-[#e0e0e0] text-[#273239] hover:border-[#680c61]'
                    }`}
                    aria-label="Dislike"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill={liked === false ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Success feedback message - shown when liked */}
            {liked === true && feedbackSubmitted && (
              <div className="mt-4 bg-gradient-to-r from-[#680c61] to-[#9c1a6e] rounded-[12px] px-4 py-3 flex items-center gap-3">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-white flex-shrink-0"
                >
                  <circle cx="12" cy="12" r="10" fill="currentColor" />
                  <path
                    d="M8 12l3 3 5-6"
                    stroke="#680c61"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[13px] sm:text-[14px] text-white">
                  Thanks for your feedback! We have captured your preference for
                  future reference
                </span>
              </div>
            )}

            {/* Dislike feedback form - shown when disliked */}
            {liked === false && !feedbackSubmitted && (
              <div
                className="mt-4 border border-[#e6e9eb] rounded-[16px] p-4 sm:p-5"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(104, 12, 97, 0.05) 12.44%, rgba(209, 0, 87, 0.05) 51%, rgba(223, 0, 65, 0.05) 66.77%, rgba(255, 91, 81, 0.05) 96.32%)',
                }}
              >
                <p className="text-[14px] sm:text-[15px] font-medium text-[#273239] mb-4">
                  Tell us why?
                </p>
                <div className="space-y-3">
                  {[
                    "I don't like the offer",
                    'The service was not good',
                    "I have already availed the offer, don't want to use the offer again",
                  ].map((reason, idx) => (
                    <label
                      key={idx}
                      className="flex items-start gap-3 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={dislikeReasons.includes(reason)}
                        onChange={e => {
                          if (e.target.checked) {
                            setDislikeReasons([...dislikeReasons, reason]);
                          } else {
                            setDislikeReasons(
                              dislikeReasons.filter(r => r !== reason)
                            );
                          }
                        }}
                        className="w-5 h-5 rounded border-[#e0e0e0] text-[#680c61] focus:ring-[#680c61] mt-0.5"
                      />
                      <span className="text-[13px] sm:text-[14px] text-[#273239]">
                        {reason}
                      </span>
                    </label>
                  ))}
                </div>
                <div className="flex items-center gap-3 mt-5">
                  <button
                    onClick={() => setFeedbackSubmitted(true)}
                    className="bg-[#680c61] text-white text-[13px] sm:text-[14px] font-semibold px-6 py-2.5 rounded-full hover:bg-[#5a0a54] transition-colors"
                  >
                    Submit
                  </button>
                  <button
                    onClick={() => {
                      setLiked(null);
                      setDislikeReasons([]);
                    }}
                    className="text-[#680c61] text-[13px] sm:text-[14px] font-semibold px-6 py-2.5 rounded-full border border-[#680c61] hover:bg-[#680c61]/5 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* Success message after dislike feedback submitted */}
            {liked === false && feedbackSubmitted && (
              <div className="mt-4 bg-gradient-to-r from-[#680c61] to-[#9c1a6e] rounded-[12px] px-4 py-3 flex items-center gap-3">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-white flex-shrink-0"
                >
                  <circle cx="12" cy="12" r="10" fill="currentColor" />
                  <path
                    d="M8 12l3 3 5-6"
                    stroke="#680c61"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[13px] sm:text-[14px] text-white">
                  Thanks for your feedback! We have captured your preference for
                  future reference
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
