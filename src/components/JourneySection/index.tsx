import JourneyCard from '../JourneyCard';
import { JourneySectionProps } from './journey-section.type';

export default function JourneySection({
  title,
  subtitle,
  cards,
}: JourneySectionProps) {
  return (
    <section className="pt-[60px] pb-15 md:py-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 pad-65-lg">
        {/* Header */}
        <div className="flex flex-col gap-8 mb-6 md:mb-16 pb-6 md:pb-0">
          <h2 className="font-dm font-bold whitespace-pre-line text-[32px] md:text-[48px] leading-[110%] tracking-[0%] text-[#273239]">
            {title}
          </h2>
          <p className="font-dm text-base md:text-lg font-normal leading-[26px] tracking-[0%] text-gray-700">
            {subtitle}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-6">
          {cards.map((card, index) => (
            <JourneyCard
              key={index}
              icon={card.icon}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
