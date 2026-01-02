'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Button from '@/components/Button';

interface DownloadAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  continueWebText: string;
}

export default function DownloadAppModal({
  isOpen,
  onClose,
  title,
  continueWebText,
}: DownloadAppModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative z-10 flex flex-col items-end gap-4 w-full max-w-[868px]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-colors shadow-lg"
        >
          <svg
            className="w-5 h-5 text-[#273239]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Modal Content */}
        <div
          className="relative w-full h-[530px] rounded-[24px] overflow-hidden flex"
          style={{
            background:
              'linear-gradient(84.99deg, #680C61 11.52%, #D10057 44.89%, #DF0041 58.44%, #FF5B51 83.81%)',
          }}
        >
          {/* Left Side - Title, QR Code, Button */}
          <div className="flex-1 flex flex-col items-center justify-center p-8">
            {/* Title */}
            <h2 className="max-w-[343px] font-dm font-semibold text-[32px] leading-[120%] text-center text-white mb-8">
              {title}
            </h2>

            {/* QR Code Container */}
            <div className="w-[239px] h-[239px] bg-white rounded-[24px] flex items-center justify-center mb-8">
              <Image
                src="/download/adcb-tp-mobileapp-qrcode.webp"
                alt="Download App QR Code"
                width={188}
                height={192}
                className="object-contain"
              />
            </div>

            {/* Continue Button */}
            <Button
              variant="gradient"
              size="sm"
              onClick={onClose}
              className="h-10 px-4 text-sm font-semibold rounded-[32px]"
            >
              {continueWebText}
            </Button>
          </div>

          {/* Right Side - Phone Image */}
          <div className="w-[370px] h-[488px] bg-[#F9F9F9] rounded-[16px] m-[21px] overflow-hidden flex-shrink-0">
            {/* Phone container with images */}
            <div className="relative w-full h-full">
              {/* Hand holding phone */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Image
                  src="/download/download-app.png"
                  alt="Hand holding phone"
                  width={300}
                  height={400}
                  className="object-contain scale-125"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
