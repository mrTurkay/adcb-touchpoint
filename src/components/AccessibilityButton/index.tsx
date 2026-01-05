'use client';

import { useState } from 'react';
import Image from 'next/image';
import AccessibilityModal from '@/components/AccessibilityModal';

export default function AccessibilityButton() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className="group fixed bottom-8 ltr:left-0 rtl:right-0 ltr:-translate-x-[60%] rtl:translate-x-[60%] ltr:hover:translate-x-0 rtl:hover:translate-x-0 z-50 h-12 px-4 rounded-full bg-[#680c61] shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
        aria-label="Accessibility options"
      >
        <Image
          src="/icons/accessibility_icon.png"
          alt=""
          width={24}
          height={24}
          className="w-6 h-6 brightness-0 invert flex-shrink-0"
        />
        <span className="text-white text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 ltr:mr-1 rtl:ml-1">
          Accessibility
        </span>
      </button>
      <AccessibilityModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
