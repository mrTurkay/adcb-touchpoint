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
        className="fixed bottom-8 left-0 -translate-x-[30%] z-50 w-16 h-10 rounded-full bg-[#680c61] shadow-lg hover:shadow-xl hover:translate-x-0 transition-all flex items-center justify-center"
        aria-label="Accessibility options"
      >
        <Image
          src="/icons/accessibility_icon.png"
          alt=""
          width={24}
          height={24}
          className="w-6 h-6 brightness-0 invert"
        />
      </button>
      <AccessibilityModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
