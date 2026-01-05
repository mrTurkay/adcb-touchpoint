'use client';

import { useState } from 'react';
import Image from 'next/image';
import AccessibilityModal from '@/components/AccessibilityModal';

export default function AccessibilityButton() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group fixed bottom-8 ltr:left-0 rtl:right-0 z-50 flex items-center transition-all duration-300 ease-out"
        aria-label="Accessibility options"
      >
        <div
          className={`
            flex items-center justify-center gap-2
            bg-[#680c61] shadow-lg
            transition-all duration-300 ease-out
            ${
              isHovered
                ? 'ltr:rounded-r-full rtl:rounded-l-full px-4 py-3'
                : 'ltr:rounded-r-full rtl:rounded-l-full w-10 h-10 ltr:-ml-5 rtl:-mr-5'
            }
            hover:shadow-xl
          `}
        >
          <Image
            src="/icons/accessibility_icon.png"
            alt=""
            width={24}
            height={24}
            className={`w-5 h-5 brightness-0 invert flex-shrink-0 transition-transform duration-300 ${isHovered ? 'ltr:ml-0 rtl:mr-0' : 'ltr:ml-2 rtl:mr-2'}`}
          />
          <span
            className={`
              text-white text-sm font-medium whitespace-nowrap
              transition-all duration-300 ease-out overflow-hidden
              ${isHovered ? 'max-w-[100px] opacity-100' : 'max-w-0 opacity-0'}
            `}
          >
            Accessibility
          </span>
        </div>
      </button>
      <AccessibilityModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
