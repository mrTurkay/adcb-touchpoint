import { AwardWinningSectionProps } from './award-winning-section.type';

export default function AwardWinningSection({
  title,
  description,
}: AwardWinningSectionProps) {
  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 pad-65-lg">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 lg:gap-16">
          <h2 className="font-dm text-[32px] md:text-[48px] font-bold leading-[110%] tracking-[0%] text-[#273239] md:flex-1 whitespace-pre-line">
            {title}
          </h2>
          <p className="font-dm text-base md:text-xl font-normal leading-[26px] text-text-dark md:flex-1">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
