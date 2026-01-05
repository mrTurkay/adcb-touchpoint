'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useMobile from '@/app/hooks/use-mobile';
import {
  HowToEarnSectionProps,
  HowToEarnCard,
} from './how-to-earn-section.type';

function CardWrapper({
  card,
  children,
}: {
  card: HowToEarnCard;
  children: React.ReactNode;
}) {
  if (card.href) {
    return (
      <Link href={card.href} className="block">
        {children}
      </Link>
    );
  }
  return <>{children}</>;
}

export default function HowToEarnSection({
  title,
  description,
  cards,
}: HowToEarnSectionProps) {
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

  // Auto-play functionality - only on mobile
  useEffect(() => {
    if (!isMobile || isPaused || maxSlide === 0) return;

    const timer = setInterval(handleNext, 5000);
    return () => clearInterval(timer);
  }, [isMobile, isPaused, handleNext, maxSlide]);

  return (
    <section className="py-16 md:py-20">
      {/* Header - with padding */}
      <div className="mx-auto px-6 sm:px-6 lg:px-8 pad-65-lg">
        <div className="flex flex-col md:flex-row gap-4 md:gap-8 mb-8 md:mb-16">
          <h2 className="font-dm text-[32px] md:text-[48px] font-bold leading-[110%] tracking-[0%] text-[#273239] md:flex-1">
            {title}
          </h2>
          <p className="font-dm text-base md:text-xl font-normal leading-[26px] tracking-[0%] text-text-dark md:flex-1 md:max-w-[602px]">
            {description}
          </p>
        </div>
      </div>

      {/* Cards - Mobile: Carousel with autoplay, Desktop: Grid */}
      <div className="mx-auto px-0 md:px-6 lg:px-8 pad-65-lg">
        {/* Mobile Carousel */}
        <div
          className="md:hidden relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className="overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${
                  currentSlide === maxSlide && maxSlide > 0
                    ? currentSlide * 85 - 15
                    : currentSlide * 85
                }%)`,
              }}
            >
              {cards.map((card, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 relative group cursor-pointer transition-transform hover:scale-[1.02]"
                  style={{
                    width: '85%',
                    paddingRight: index === cards.length - 1 ? '24px' : '12px',
                    paddingLeft: index === currentSlide ? '24px' : '0',
                  }}
                >
                  <CardWrapper card={card}>
                    <div className="w-full h-[362px] rounded-[16px] overflow-hidden">
                      {/* Background Image */}
                      <div className="relative w-full h-full">
                        <Image
                          src={card.image}
                          alt={card.title}
                          fill
                          className="object-cover"
                          unoptimized
                        />

                        {/* Content */}
                        <div className="absolute bottom-0 left-0 right-0 p-6">
                          <h3 className="font-dm text-base font-bold text-white leading-[110%] tracking-[0px]">
                            {card.title}
                          </h3>
                        </div>
                      </div>
                    </div>
                  </CardWrapper>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination Dots - Mobile */}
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

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <CardWrapper key={index} card={card}>
              <div className="relative h-[362px] rounded-[24px] overflow-hidden group cursor-pointer transition-transform hover:scale-[1.02]">
                {/* Background Image */}
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover"
                  unoptimized
                />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="font-dm text-xl font-bold text-white leading-[110%] tracking-[0px]">
                    {card.title}
                  </h3>
                </div>
              </div>
            </CardWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
