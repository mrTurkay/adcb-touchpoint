'use client';

import Image from 'next/image';
import { useState } from 'react';

interface PartnerCardProps {
  badge: string;
  logo: string;
  partner: string;
  description: string;
  category?: string;
  distance?: string;
  width?: string;
  paddingRight?: string;
  onClick?: () => void;
}

const PartnerCard = ({
  badge,
  logo,
  partner,
  description,
  category = 'Emirates Skywards',
  distance = '3517 km',
  width = '100%',
  paddingRight = '0',
  onClick,
}: PartnerCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="flex-shrink-0 relative group/card cursor-pointer"
      style={{
        width,
        paddingRight,
      }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="w-full rounded-[18px] overflow-hidden bg-white transition-all duration-300 ease-out"
        style={{
          boxShadow: isHovered
            ? '0 0 6px -3px rgba(0,0,0,0.2), 0 12px 28px -8px rgba(0,0,0,0.14)'
            : '0 0 6px -3px rgba(0,0,0,0.16), 0 8px 24px -8px rgba(0,0,0,0.08)',
          transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
        }}
      >
        <div className="relative h-[320px] flex flex-col">
          {/* Top badges */}
          <div className="flex items-center justify-between px-5 pt-5">
            {/* Badge chip - left */}
            <span className="text-[#273239] text-[12px] font-medium">
              {badge}
            </span>
            {/* Distance chip - right */}
            <span className="text-[#273239] text-[12px] font-medium">
              {distance}
            </span>
          </div>

          {/* Logo centered */}
          <div className="flex-1 flex items-center justify-center px-8">
            <div className="relative w-full h-[120px]">
              <Image
                src={logo}
                alt={partner}
                fill
                className="object-contain"
                unoptimized
              />
            </div>
          </div>

          {/* Bottom content */}
          <div className="px-5 pb-5 space-y-1">
            <p className="font-dm text-[13px] text-[#273239]/60 leading-[1.4]">
              {category}
            </p>
            <p className="font-dm text-[15px] font-bold text-[#273239] leading-[1.3] line-clamp-2">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerCard;
