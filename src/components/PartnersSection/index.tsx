'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PartnersSectionProps } from './partners-section.type';

export default function PartnersSection({
  title,
  viewAllText = 'View all',
  partners,
  lang = 'en',
}: PartnersSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 6;

  const handlePrev = () => {
    setCurrentIndex(prev =>
      prev === 0 ? Math.max(0, partners.length - itemsPerPage) : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex(prev =>
      prev >= partners.length - itemsPerPage ? 0 : prev + 1
    );
  };

  return (
    <section className="py-16 md:py-20">
      {/* Header - with padding */}
      <div className="mx-auto px-6 sm:px-6 lg:px-8 pad-65-lg">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 md:mb-16 gap-4">
          <h2 className="font-dm text-[32px] md:text-[48px] font-bold leading-[110%] tracking-[0%] text-[#273239]">
            {title}
          </h2>
          <Link
            href={`/${lang}/partners`}
            className="hidden md:inline-block font-dm text-base font-medium text-[#9B1B6E] border-2 border-[#9B1B6E] rounded-full px-6 py-2 hover:bg-[#9B1B6E] hover:text-white transition-colors"
          >
            {viewAllText}
          </Link>
        </div>
        {/* Mobile View All Button */}
        <div className="md:hidden mb-8 p-[2px] rounded-full bg-gradient-to-r from-[#680C61] via-[#D10057] via-[#DF0041] to-[#FF5B51]">
          <Link
            href={`/${lang}/partners`}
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

      {/* Carousel Container - Desktop: flex with arrows, Mobile: scroll (no left padding) */}
      <div className="mx-auto px-0 md:px-6 lg:px-8 pad-65-lg">
        <div className="flex items-center gap-4">
          {/* Left Arrow - Desktop Only */}
          <button
            onClick={handlePrev}
            className="hidden md:flex flex-shrink-0 w-16 h-16 rounded-full text-white items-center justify-center hover:opacity-90 transition-opacity"
            style={{
              background:
                'linear-gradient(90deg, #680C61 12.44%, #D10057 51%, #DF0041 66.77%, #FF5B51 96.32%)',
            }}
            aria-label="Previous"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M19 12H5M5 12L12 5M5 12L12 19"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* Logo Grid - Mobile: Horizontal Scroll, Desktop: Carousel */}
          <div className="flex-1 overflow-x-auto md:overflow-hidden scrollbar-hide">
            <div className="flex gap-3 md:gap-0">
              {/* Mobile View - Simple Scroll with spacers */}
              <div className="flex md:hidden gap-3">
                {/* Left spacer */}
                <div className="flex-shrink-0 w-3" />
                {partners.map((partner, index) => (
                  <Link
                    key={index}
                    href={`/${lang}/partners/${partner.slug}`}
                    className="flex-shrink-0"
                  >
                    <div className="bg-white rounded-full p-3 flex items-center justify-center w-[140px] h-[75px] transition-transform hover:scale-[1.02]">
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        width={110}
                        height={55}
                        className="object-contain rounded-[1000px]"
                        unoptimized
                      />
                    </div>
                  </Link>
                ))}
                {/* Right spacer */}
                <div className="flex-shrink-0 w-6" />
              </div>

              {/* Desktop View - Carousel */}
              <div
                className="hidden md:flex transition-transform duration-300 ease-in-out w-full"
                style={{
                  transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`,
                }}
              >
                {partners.map((partner, index) => (
                  <Link
                    key={index}
                    href={`/${lang}/partners/${partner.slug}`}
                    className="flex-shrink-0 px-2"
                    style={{ width: `${100 / itemsPerPage}%` }}
                  >
                    <div className="bg-white rounded-[32px] p-8 flex items-center justify-center w-full h-32 transition-transform hover:scale-[1.02]">
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        width={146}
                        height={82}
                        className="object-contain rounded-[1000px]"
                        unoptimized
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Arrow - Desktop Only */}
          <button
            onClick={handleNext}
            className="hidden md:flex flex-shrink-0 w-16 h-16 rounded-full text-white items-center justify-center hover:opacity-90 transition-opacity"
            style={{
              background:
                'linear-gradient(90deg, #680C61 12.44%, #D10057 51%, #DF0041 66.77%, #FF5B51 96.32%)',
            }}
            aria-label="Next"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 12H19M19 12L12 5M19 12L12 19"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
