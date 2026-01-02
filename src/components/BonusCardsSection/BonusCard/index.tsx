'use client';

import Image from 'next/image';
import useMobile from '@/app/hooks/use-mobile';
import { BonusCard as BonusCardType } from '../bonus-cards-section.type';

const likeIcon = '/touchpoints-icon.png';

const BonusCard = ({
  badge,
  logo,
  image,
  partner,
  description,
  width,
  paddingRight,
  paddingLeft,
  onClick,
}: BonusCardType) => {
  const isMobile = useMobile();

  return (
    <div
      className="flex-shrink-0 relative group/card cursor-pointer"
      style={{
        width: width ?? (isMobile ? '85%' : '25%'),
        paddingRight: paddingRight ?? (isMobile ? '16px' : '24px'),
        paddingLeft: paddingLeft ?? '0',
      }}
      onClick={onClick}
    >
      <div className="w-full rounded-[18px] overflow-hidden shadow-[0_0_6px_-3px_rgba(0,0,0,0.16),0_8px_24px_-8px_rgba(0,0,0,0.16)] bg-[#ececec] transition-transform hover:scale-[1.02]">
        <div className="relative h-[362px]">
          <Image
            src={image}
            alt={partner}
            fill
            className="object-cover"
            unoptimized
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

          <div className="absolute top-4 left-4 bg-white text-[#273239] text-[12px] font-medium px-3 py-1 rounded-full shadow-sm">
            {badge}
          </div>

          <div className="absolute -top-20 -right-20 w-[200px] h-[200px] md:-top-28 md:-right-28 md:w-[280px] md:h-[280px] bg-white rounded-full shadow-[0_4px_24px_rgba(0,0,0,0.12)]">
            <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 w-[100px] h-[100px] md:w-[140px] md:h-[140px] flex items-center justify-center">
              <Image
                src={logo}
                alt={partner}
                width={110}
                height={110}
                className="object-contain md:w-[140px] md:h-[140px]"
                unoptimized
              />
            </div>
          </div>

          <div className="absolute bottom-5 left-4 right-4 text-white space-y-2">
            <div className="flex flex-col items-start gap-2">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
                <Image
                  src={likeIcon}
                  alt="favorite"
                  width={20}
                  height={20}
                  unoptimized
                />
              </div>
              <p className="font-dm text-[15px] text-white/90 leading-[1.2]">
                {partner}
              </p>
            </div>
            <p className="font-dm text-[18px] font-semibold leading-[1.1]">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BonusCard;
