'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';
import Icon from '@/components/Icon';

interface SliderProps {
  children: React.ReactNode;
  autoPlay?: boolean;
  interval?: number;
  className?: string;
  showDots?: boolean;
  showArrows?: boolean;
}

export default function Slider({
  children,
  autoPlay = true,
  interval = 5000,
  className,
  showDots = true,
  showArrows = true,
}: SliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Detect RTL direction using a ref to avoid effect setState
  const isRTL =
    typeof document !== 'undefined' && document.documentElement.dir === 'rtl';

  // If children is not an array, wrap it in one
  const slides = React.Children.toArray(children);
  const length = slides.length;

  const nextSlide = useCallback(() => {
    setCurrentIndex(prevIndex => (prevIndex + 1) % length);
  }, [length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex(prevIndex =>
      prevIndex === 0 ? length - 1 : prevIndex - 1
    );
  }, [length]);

  useEffect(() => {
    if (!autoPlay || isPaused || length <= 1) return;

    const timer = setInterval(nextSlide, interval);
    return () => clearInterval(timer);
  }, [autoPlay, interval, isPaused, nextSlide, length]);

  if (length === 0) return null;

  return (
    <div
      className={cn('relative group w-full overflow-hidden', className)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      role="region"
      aria-label="Content Slider"
    >
      <div
        className="flex transition-transform duration-700 ease-in-out h-full relative"
        style={{
          transform: `translateX(${isRTL ? '' : '-'}${currentIndex * 100}%)`,
        }}
      >
        {slides.map((child, index) => (
          <div key={index} className="w-full flex-shrink-0 h-full relative">
            {child}
          </div>
        ))}
      </div>

      {/* Bottom Curve SVG - Nike swoosh style */}
      <div className="absolute bottom-0 left-0 w-full z-10 pointer-events-none">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-[60px] md:h-[100px]"
        >
          <path
            d="M0,120 L0,10 Q300,110 700,90 Q1100,70 1440,30 L1440,120 Z"
            fill="#F5F5F5"
          />
        </svg>
      </div>

      {showArrows && length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute ltr:left-4 rtl:right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/20 hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-white/50"
            aria-label="Previous slide"
          >
            <Icon
              name="arrow"
              className="ltr:rotate-180 rtl:rotate-0"
              width={24}
              height={24}
            />
          </button>
          <button
            onClick={nextSlide}
            className="absolute ltr:right-4 rtl:left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/20 hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-white/50"
            aria-label="Next slide"
          >
            <Icon
              name="arrow"
              className="ltr:rotate-0 rtl:rotate-180"
              width={24}
              height={24}
            />
          </button>
        </>
      )}

      {showDots && length > 1 && (
        <div className="absolute z-[15] bottom-20 md:bottom-28 left-1/2 -translate-x-1/2 flex items-center justify-center gap-2 bg-[#52004A]/70 backdrop-blur-sm px-4 py-2.5 rounded-full">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={cn(
                'rounded-full transition-all duration-300 focus:outline-none',
                index === currentIndex
                  ? 'w-8 h-2 bg-[linear-gradient(105.92deg,#680C61_-33.27%,#D10057_42.49%,#DF0041_64.26%,#FF5B51_104.81%)]'
                  : 'w-4 h-2 bg-white/50 hover:bg-white/70'
              )}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentIndex}
            />
          ))}
        </div>
      )}
    </div>
  );
}
