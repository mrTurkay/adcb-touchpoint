'use client';

import { useState } from 'react';
import Image from 'next/image';
import Button from '../Button';
import CalculatorModal from '../CalculatorModal';
import { CalculatorSectionProps } from './calculator-section.type';

export default function CalculatorSection({
  title,
  description,
  buttonText,
  phoneImage,
  dictionary,
  variant = 'centered',
  lang = 'en',
  inputPlaceholder,
  inputLabel,
  disclaimer,
  onSubmit,
}: CalculatorSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(phone);
  };

  // Split variant - left content, right phone with white background
  if (variant === 'split') {
    return (
      <section className="relative py-12 md:py-20 overflow-hidden bg-[#F5F5F5]">
        <div className="mx-auto px-6 sm:px-6 lg:px-8 pad-65-lg">
          <div
            className="relative mx-auto overflow-hidden min-h-[500px] md:min-h-[600px] lg:min-h-[700px]"
            style={{
              maxWidth: '1312px',
              borderRadius: '24px',
              background:
                'linear-gradient(90deg, #680C61 12.44%, #D10057 51%, #DF0041 66.77%, #FF5B51 96.32%)',
            }}
          >
            {/* Decorative overlay */}
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                mixBlendMode: 'soft-light',
              }}
            />

            <div className="relative flex flex-col lg:flex-row h-full">
              {/* Left Content */}
              <div className="flex-1 p-8 md:p-12 lg:p-16 flex flex-col justify-center z-10">
                <h2 className="font-dm text-[32px] md:text-[40px] lg:text-[48px] font-bold text-[#F9F9F9] leading-[100%] mb-6">
                  {title}
                </h2>

                <p className="text-white text-base md:text-xl leading-[130%] mb-12 max-w-[587px]">
                  {description}
                </p>

                <form onSubmit={handleSubmit} className="max-w-[454px]">
                  {inputLabel && (
                    <label className="block text-white text-base font-medium mb-3">
                      {inputLabel}
                    </label>
                  )}

                  <div className="mb-4">
                    <input
                      type="tel"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder={inputPlaceholder}
                      className="w-full px-6 py-4 rounded-[12px] bg-white/10 border-[1.5px] border-white/50 text-white placeholder-white/70 text-lg focus:outline-none focus:border-white/80 transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-5 rounded-full bg-white text-[#680C61] font-semibold text-base hover:bg-white/90 transition-colors"
                  >
                    {buttonText}
                  </button>
                </form>

                {disclaimer && (
                  <p className="text-white/40 text-base leading-[130%] mt-8 max-w-[599px]">
                    {disclaimer}
                  </p>
                )}
              </div>

              {/* Right - Phone Mockup */}
              <div className="relative w-full lg:w-[50%] h-[400px] md:h-[500px] lg:h-auto flex items-center justify-center lg:justify-end lg:pr-8">
                <div className="relative w-[280px] md:w-[400px] lg:w-[480px] h-[400px] md:h-[540px] lg:h-[660px] -translate-y-[-2%]">
                  <Image
                    src={phoneImage}
                    alt="ADCB App"
                    fill
                    className="object-contain"
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Centered variant (default) - calculator layout
  return (
    <>
      <section className="relative py-16 md:py-20 overflow-hidden">
        <div className="mx-auto px-6 sm:px-6 lg:px-8 pad-65-lg">
          <div
            className="mx-auto bg-gradient-to-r from-[#680C61] via-[#D10057] to-[#FF5B51] overflow-hidden min-h-[634px] md:min-h-[700px]"
            style={{
              maxWidth: '1312px',
              borderRadius: '24px',
            }}
          >
            <div className="relative flex flex-col h-full px-8 pt-10 pb-0 md:px-12 md:pt-12 md:pb-0 text-center">
              {/* Content - Top */}
              <div className="text-white z-10">
                <h2 className="font-dm text-[32px] md:text-[48px] font-bold leading-[110%] mb-4 md:mb-6">
                  {title}
                </h2>
                <p className="font-dm text-base md:text-xl leading-[160%] mb-4 md:mb-8 max-w-[600px] mx-auto">
                  {description}
                </p>
                <Button
                  variant="white"
                  className="inline-flex items-center mx-auto gap-2 px-8 py-4 h-12 md:h-16 w-auto"
                  onClick={() => setIsModalOpen(true)}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M10 2L12.12 7.89L18 10L12.12 12.11L10 18L7.88 12.11L2 10L7.88 7.89L10 2Z"
                      fill="currentColor"
                    />
                  </svg>
                  {buttonText}
                </Button>
              </div>

              {/* Phone mockup - Bottom */}
              <div className="relative w-full max-w-[400px] md:max-w-[500px] h-[280px] md:h-[400px] mx-auto mt-6 md:mt-12">
                <Image
                  src={phoneImage}
                  alt="TouchPoints Calculator"
                  fill
                  className="object-contain object-bottom"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {dictionary && (
        <CalculatorModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          dictionary={dictionary}
          lang={lang}
        />
      )}
    </>
  );
}
