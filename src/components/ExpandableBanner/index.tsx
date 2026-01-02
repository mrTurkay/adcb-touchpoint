'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Button from '../Button';
import { ExpandableBannerProps } from './expandable-banner.type';

// Constants
const COLLAPSED_HEIGHT = 80;
const EXPANDED_HEIGHT = 600;

export default function ExpandableBanner({
  title,
  description,
  buttonText,
  backgroundImage,
  backgroundGradient,
  phoneImage,
  variant = 'image',
  index = 0,
  isExpanded,
}: ExpandableBannerProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Layout configuration based on variant and index
  const isWhiteVariant = variant === 'white';
  const isFirstBanner = index === 0;
  const hasPhoneImage = Boolean(phoneImage);

  // Text alignment: first banner start-aligned (left in LTR, right in RTL), others centered
  const textAlignment = isFirstBanner ? 'text-start' : 'text-center';

  // White variant - same layout as gradient but with white background
  // (handled below in the standard banner section)

  // Standard banner for image/gradient variants
  return (
    <div
      ref={ref}
      className="relative rounded-[24px] overflow-hidden"
      style={{
        zIndex: index + 1,
        minHeight: `${COLLAPSED_HEIGHT}px`,
        maxHeight: isExpanded
          ? `${EXPANDED_HEIGHT}px`
          : `${COLLAPSED_HEIGHT}px`,
        transition: 'max-height 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      {/* Background - Image variant */}
      {variant === 'image' && backgroundImage && (
        <div className="absolute inset-0">
          <Image
            src={backgroundImage}
            alt=""
            fill
            className="object-cover"
            unoptimized
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      )}

      {/* Background - Gradient variant */}
      {variant === 'gradient' && backgroundGradient && (
        <div
          className="absolute inset-0"
          style={{ background: backgroundGradient }}
        />
      )}

      {/* Background - White variant */}
      {variant === 'white' && <div className="absolute inset-0 bg-white" />}

      {/* Content */}
      <div
        className={`relative z-10 h-full flex flex-col md:flex-row py-8 md:py-0 ${!hasPhoneImage ? 'justify-end md:justify-start items-center md:items-end' : 'items-center'}`}
        style={{
          minHeight: `${EXPANDED_HEIGHT}px`,
          opacity: isExpanded ? 1 : 0,
          transition: 'opacity 0.4s ease-in-out',
          pointerEvents: isExpanded ? 'auto' : 'none',
        }}
      >
        {/* Text content */}
        <div
          className={`relative z-10 px-6 md:px-12 w-full md:w-[50%] ${textAlignment} ${hasPhoneImage ? 'pt-8 md:pt-0' : 'pb-12 md:pb-16'}`}
        >
          <h2
            className={`font-dm text-xl md:text-[36px] font-bold leading-[130%] md:leading-[110%] tracking-[-0.02em] md:tracking-[0px] mb-4 whitespace-pre-line ${variant === 'white' ? 'text-[#273239]' : 'text-white'}`}
          >
            {title}
          </h2>
          <p
            className={`font-dm text-sm md:text-xl font-normal leading-[160%] md:leading-[26px] mb-6 whitespace-pre-line ${variant === 'white' ? 'text-text-dark' : 'text-white'}`}
          >
            {description}
          </p>
          <Button variant="gradient">{buttonText}</Button>
        </div>

        {/* Phone image - touches bottom */}
        {hasPhoneImage && variant === 'image' && (
          <div className="absolute left-1/2 ltr:-translate-x-1/2 rtl:translate-x-1/2 ltr:md:translate-x-0 rtl:md:translate-x-0 md:left-auto ltr:md:right-12 rtl:md:left-12 bottom-0 h-[380px] md:h-[580px] w-[70%] md:w-[40%]">
            <Image
              src={phoneImage!}
              alt=""
              fill
              className="object-contain object-bottom"
              unoptimized
            />
          </div>
        )}

        {/* Gradient/White variant - image in white rounded card */}
        {hasPhoneImage && (variant === 'gradient' || variant === 'white') && (
          <div className="absolute ltr:right-6 rtl:left-6 ltr:md:right-12 rtl:md:left-12 top-6 md:top-10 bottom-6 md:bottom-10 w-[45%] md:w-[40%] bg-white rounded-[24px] overflow-hidden shadow-xl">
            {/* Logo in top right corner - circular crescent style */}
            <div className="absolute -top-24 ltr:-right-24 rtl:-left-24 md:-top-32 ltr:md:-right-32 rtl:md:-left-32 w-[240px] h-[240px] md:w-[320px] md:h-[320px] bg-white rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.12)] z-10 flex items-end ltr:justify-start rtl:justify-end">
              <div className="ltr:ml-10 rtl:mr-10 mb-10 md:ltr:ml-14 md:rtl:mr-14 md:mb-14">
                <Image
                  src="/campaigns/touchpoints-max/esanad-logo.png"
                  alt="eSanad"
                  width={120}
                  height={48}
                  className="object-contain"
                />
              </div>
            </div>
            <Image
              src={phoneImage!}
              alt=""
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        )}
      </div>
    </div>
  );
}
