'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Icon from '@/components/Icon';
import useMobile from '@/app/hooks/use-mobile';
import { BonusCardsSectionProps } from './bonus-cards-section.type';
import BonusCard from './BonusCard';

export default function BonusCardsSection({
  title,
  viewAllText,
  cards,
  lang = 'en',
}: BonusCardsSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const isMobile = useMobile();

  const visibleCards = isMobile ? 1 : 4;
  const maxSlide = Math.max(0, cards.length - visibleCards);

  const handleNext = useCallback(() => {
    setCurrentSlide(prev => (prev >= maxSlide ? 0 : prev + 1));
  }, [maxSlide]);

  const handlePrev = useCallback(() => {
    setCurrentSlide(prev => (prev === 0 ? maxSlide : prev - 1));
  }, [maxSlide]);

  // Touch handlers for swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }

    setTouchStart(0);
    setTouchEnd(0);
  };

  // Auto-play functionality
  useEffect(() => {
    if (isPaused || maxSlide === 0) return;

    const timer = setInterval(handleNext, 5000);
    return () => clearInterval(timer);
  }, [isPaused, handleNext, maxSlide]);

  return (
    <section className="py-16 md:py-20 relative">
      {/* Header - with padding */}
      <div className="mx-auto px-6 sm:px-6 lg:px-8 pad-65-lg relative z-10">
        <div className="flex justify-between items-start mb-8 md:mb-12">
          <h2 className="font-dm text-[32px] md:text-[48px] font-bold leading-[110%] text-[#273239] max-w-[600px]">
            {title}
          </h2>
          <Link
            href={`/${lang}/offers`}
            className="hidden md:inline-block font-dm text-base font-medium text-[#9B1B6E] border-2 border-[#9B1B6E] rounded-full px-6 py-2 hover:bg-[#9B1B6E] hover:text-white transition-colors"
          >
            {viewAllText}
          </Link>
        </div>
        {/* Mobile View All Button */}
        <div className="md:hidden mb-8 p-[2px] rounded-full bg-gradient-to-r from-[#680C61] via-[#D10057] via-[#DF0041] to-[#FF5B51]">
          <Link
            href={`/${lang}/offers`}
            className="flex items-center justify-center w-full py-3 rounded-full bg-[#F5F5F5] font-dm text-base font-medium"
          >
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(90deg, #680C61 12.44%, #D10057 51%, #DF0041 66.77%, #FF5B51 96.32%)',
              }}
            >
              {viewAllText}
            </span>
          </Link>
        </div>
      </div>

      {/* Carousel - no left padding on mobile for edge-to-edge effect */}
      <div className="mx-auto px-0 md:px-6 lg:px-8 pad-65-lg relative z-10">
        <div
          className="relative group"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          role="region"
          aria-label="Bonus Cards Carousel"
        >
          <div
            className="overflow-x-hidden overflow-y-visible py-2"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${
                  isMobile && currentSlide === maxSlide && maxSlide > 0
                    ? currentSlide * 85 - 15
                    : currentSlide * (isMobile ? 85 : 25)
                }%)`,
              }}
            >
              {cards.map((card, index) => (
                <BonusCard
                  key={index}
                  badge={card.badge}
                  logo={card.logo}
                  image={card.image}
                  partner={card.partner}
                  description={card.description}
                  width={isMobile ? '85%' : '25%'}
                  paddingRight={
                    isMobile && index === cards.length - 1
                      ? '24px'
                      : isMobile
                        ? '12px'
                        : '24px'
                  }
                  paddingLeft={
                    index === currentSlide && isMobile ? '24px' : '0'
                  }
                />
              ))}
            </div>
          </div>

          {/* Navigation Arrows - Desktop Only */}
          {maxSlide > 0 && (
            <>
              <button
                onClick={handlePrev}
                className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/90 text-[#273239] opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#9B1B6E]/50 shadow-lg z-20"
                aria-label="Previous slide"
              >
                <Icon
                  name="arrow"
                  className="rotate-180"
                  width={24}
                  height={24}
                />
              </button>
              <button
                onClick={handleNext}
                className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/90 text-[#273239] opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#9B1B6E]/50 shadow-lg z-20"
                aria-label="Next slide"
              >
                <Icon name="arrow" width={24} height={24} />
              </button>
            </>
          )}

          {/* Pagination Dots */}
          {maxSlide > 0 && (
            <div className="flex justify-center gap-3 mt-8">
              {Array.from({ length: maxSlide + 1 }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`rounded-full transition-all duration-500 focus:outline-none hover:opacity-80 ${
                    currentSlide === index
                      ? 'bg-[#9B1B6E] shadow-md'
                      : 'bg-[#BDBDBD]'
                  }`}
                  style={{
                    width: currentSlide === index ? '32px' : '8px',
                    height: '8px',
                  }}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={index === currentSlide}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
