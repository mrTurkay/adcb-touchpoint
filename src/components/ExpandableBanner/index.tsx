'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Button from '../Button';
import { ExpandableBannerProps } from './expandable-banner.type';

const COLLAPSED_HEIGHT = 80;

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
  href,
}: ExpandableBannerProps) {
  const ref = useRef<HTMLDivElement>(null);

  const isFirstBanner = index === 0;
  const hasPhoneImage = Boolean(phoneImage);
  const textAlignment = isFirstBanner
    ? 'items-start text-start'
    : 'items-center text-center';
  const textColor = variant === 'white' ? 'text-[#273239]' : 'text-white';

  return (
    <div
      ref={ref}
      className={`relative rounded-3xl overflow-hidden transition-all duration-500 ease-out shadow-[0_8px_32px_rgba(0,0,0,0.08)] ${isExpanded ? 'max-h-[720px] md:max-h-[620px]' : 'max-h-[80px]'}`}
      style={{
        zIndex: index + 1,
        minHeight: `${COLLAPSED_HEIGHT}px`,
      }}
    >
      {variant === 'image' && backgroundImage && (
        <div className="absolute inset-0">
          <Image
            src={backgroundImage}
            alt=""
            fill
            className="object-cover"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
        </div>
      )}

      {variant === 'gradient' && backgroundGradient && (
        <div
          className="absolute inset-0"
          style={{ background: backgroundGradient }}
        />
      )}

      {variant === 'white' && <div className="absolute inset-0 bg-white" />}

      <div
        className="relative z-10 h-full min-h-[680px] md:min-h-[620px]"
        style={{
          opacity: isExpanded ? 1 : 0,
          transition: 'opacity 0.4s ease-in-out',
          pointerEvents: isExpanded ? 'auto' : 'none',
        }}
      >
        {/* Mobile Layout */}
        <div className="flex flex-col items-center justify-center h-full px-7 py-8 gap-8 md:hidden">
          <div className={`flex flex-col items-center gap-6 w-full`}>
            <div className="flex flex-col items-center gap-4">
              <h2
                className={`font-dm text-2xl font-bold leading-[130%] tracking-[-0.02em] text-center whitespace-pre-line ${textColor}`}
              >
                {title}
              </h2>
              <p
                className={`font-dm text-sm font-normal leading-[160%] text-center whitespace-pre-line ${textColor}`}
              >
                {description}
              </p>
            </div>
            {href ? (
              <a
                href={href}
                className="inline-flex items-center justify-center px-4 py-3 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-[#680C61] via-[#D10057] to-[#FF5B51] hover:opacity-90 transition-opacity"
              >
                {buttonText}
              </a>
            ) : (
              <Button variant="gradient">{buttonText}</Button>
            )}
          </div>

          {hasPhoneImage && (
            <div className="relative w-[288px] h-[286px] bg-white rounded-3xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
              <Image
                src={phoneImage!}
                alt=""
                fill
                className="object-cover mix-blend-multiply"
                unoptimized
              />
            </div>
          )}
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:block h-full">
          <div
            className={`absolute flex flex-col ${textAlignment} gap-6 w-[630px] ltr:left-[64px] rtl:right-[64px] top-1/2 -translate-y-1/2 z-20`}
          >
            <div className={`flex flex-col ${textAlignment} gap-4`}>
              <h2
                className={`font-dm text-[36px] font-bold leading-[110%] whitespace-pre-line ${textColor}`}
              >
                {title}
              </h2>
              <p
                className={`font-dm text-xl font-normal leading-[26px] whitespace-pre-line ${textColor}`}
              >
                {description}
              </p>
            </div>
            {href ? (
              <a
                href={href}
                className="inline-flex items-center justify-center px-8 py-6 rounded-full font-semibold text-sm text-white bg-gradient-to-r from-[#680C61] via-[#D10057] to-[#FF5B51] hover:opacity-90 transition-opacity shadow-[0_0_6px_-3px_rgba(0,0,0,0.16),0_12px_18px_-8px_rgba(0,0,0,0.08)] w-fit"
              >
                {buttonText}
              </a>
            ) : (
              <Button
                variant="gradient"
                className="px-8 py-6 shadow-[0_0_6px_-3px_rgba(0,0,0,0.16),0_12px_18px_-8px_rgba(0,0,0,0.08)]"
              >
                {buttonText}
              </Button>
            )}
          </div>

          {hasPhoneImage && variant === 'image' && (
            <div className="absolute ltr:right-[64px] rtl:left-[64px] bottom-0 w-[490px] h-[492px]">
              <Image
                src={phoneImage!}
                alt=""
                fill
                className="object-contain object-bottom"
                unoptimized
              />
            </div>
          )}

          {hasPhoneImage && variant === 'gradient' && (
            <div className="absolute ltr:left-1/2 rtl:right-1/2 ltr:translate-x-[40%] rtl:-translate-x-[40%] -bottom-[300px] w-[587px] h-[920px]">
              <Image
                src={phoneImage!}
                alt=""
                fill
                className="object-contain"
                unoptimized
              />
            </div>
          )}

          {hasPhoneImage && variant === 'white' && (
            <div className="absolute ltr:left-[758px] rtl:right-[758px] top-[64px] w-[490px] h-[492px] rounded-3xl overflow-hidden">
              <Image
                src={phoneImage!}
                alt=""
                fill
                className="object-cover mix-blend-multiply"
                unoptimized
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
