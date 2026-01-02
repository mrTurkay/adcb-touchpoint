import Image from 'next/image';
import { JourneyCardProps } from './journey-card.type';

export default function JourneyCard({
  icon,
  title,
  description,
}: JourneyCardProps) {
  return (
    <div className="flex flex-col bg-[#F5F5F5] gap-6 md:gap-8">
      <div className="w-[42px] h-[42px] md:w-[55px] md:h-[55px] relative">
        <Image src={icon} alt={title} fill className="object-contain" />
      </div>
      <h3 className="font-dm text-base md:text-2xl font-bold leading-[130%] md:leading-[var(--line-height-h5)] tracking-[0%] text-text-heading whitespace-pre-line">
        {title}
      </h3>
      <p className="font-dm text-sm md:text-xl font-normal leading-[160%] md:leading-[26px] tracking-[0%] text-text-dark">
        {description}
      </p>
    </div>
  );
}
