'use client';

interface HowToPayIconCard {
  icon: string;
  title: string;
  description: string;
}

interface HowToPayIconSectionProps {
  title: string;
  description: string;
  cards: HowToPayIconCard[];
}

// SVG icons with gradient support
const icons: Record<string, React.FC<{ className?: string }>> = {
  instore: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6 12C6 10.3431 7.34315 9 9 9H39C40.6569 9 42 10.3431 42 12V36C42 37.6569 40.6569 39 39 39H9C7.34315 39 6 37.6569 6 36V12Z"
        stroke="url(#gradient)"
        strokeWidth="2.5"
      />
      <circle cx="16" cy="20" r="4" stroke="url(#gradient)" strokeWidth="2.5" />
      <path
        d="M12 32C12 29.7909 13.7909 28 16 28C18.2091 28 20 29.7909 20 32"
        stroke="url(#gradient)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <rect x="26" y="17" width="10" height="2" rx="1" fill="url(#gradient)" />
      <rect x="26" y="23" width="10" height="2" rx="1" fill="url(#gradient)" />
      <rect x="26" y="29" width="6" height="2" rx="1" fill="url(#gradient)" />
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9B1B6E" />
          <stop offset="100%" stopColor="#FF5B51" />
        </linearGradient>
      </defs>
    </svg>
  ),
  online: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="6"
        y="12"
        width="36"
        height="24"
        rx="3"
        stroke="url(#gradient2)"
        strokeWidth="2.5"
      />
      <line
        x1="6"
        y1="20"
        x2="42"
        y2="20"
        stroke="url(#gradient2)"
        strokeWidth="2.5"
      />
      <rect x="10" y="28" width="12" height="4" rx="1" fill="url(#gradient2)" />
      <defs>
        <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9B1B6E" />
          <stop offset="100%" stopColor="#FF5B51" />
        </linearGradient>
      </defs>
    </svg>
  ),
  bills: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 8H32L38 14V40C38 41.1046 37.1046 42 36 42H12C10.8954 42 10 41.1046 10 40V10C10 8.89543 10.8954 8 12 8Z"
        stroke="url(#gradient3)"
        strokeWidth="2.5"
      />
      <path
        d="M32 8V14H38"
        stroke="url(#gradient3)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="16"
        y1="22"
        x2="32"
        y2="22"
        stroke="url(#gradient3)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="16"
        y1="28"
        x2="32"
        y2="28"
        stroke="url(#gradient3)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line
        x1="16"
        y1="34"
        x2="26"
        y2="34"
        stroke="url(#gradient3)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9B1B6E" />
          <stop offset="100%" stopColor="#FF5B51" />
        </linearGradient>
      </defs>
    </svg>
  ),
  miles: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M42 24L28 32L24 28L12 34L6 30L24 14L42 24Z"
        stroke="url(#gradient4)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M6 30L12 34V42L6 38V30Z"
        stroke="url(#gradient4)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle
        cx="38"
        cy="16"
        r="4"
        stroke="url(#gradient4)"
        strokeWidth="2.5"
      />
      <defs>
        <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9B1B6E" />
          <stop offset="100%" stopColor="#FF5B51" />
        </linearGradient>
      </defs>
    </svg>
  ),
  donate: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="8"
        y="14"
        width="32"
        height="26"
        rx="2"
        stroke="url(#gradient5)"
        strokeWidth="2.5"
      />
      <path d="M8 20H40" stroke="url(#gradient5)" strokeWidth="2.5" />
      <circle cx="24" cy="8" r="4" stroke="url(#gradient5)" strokeWidth="2.5" />
      <path d="M20 8H28" stroke="url(#gradient5)" strokeWidth="2.5" />
      <circle
        cx="24"
        cy="30"
        r="5"
        stroke="url(#gradient5)"
        strokeWidth="2.5"
      />
      <path
        d="M24 27V33M21 30H27"
        stroke="url(#gradient5)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="gradient5" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9B1B6E" />
          <stop offset="100%" stopColor="#FF5B51" />
        </linearGradient>
      </defs>
    </svg>
  ),
  school: ({ className }) => (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M24 6L44 16L24 26L4 16L24 6Z"
        stroke="url(#gradient6)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M12 20V32L24 38L36 32V20"
        stroke="url(#gradient6)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M44 16V28"
        stroke="url(#gradient6)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="44" cy="32" r="3" stroke="url(#gradient6)" strokeWidth="2" />
      <defs>
        <linearGradient id="gradient6" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9B1B6E" />
          <stop offset="100%" stopColor="#FF5B51" />
        </linearGradient>
      </defs>
    </svg>
  ),
};

export default function HowToPayIconSection({
  title,
  description,
  cards,
}: HowToPayIconSectionProps) {
  return (
    <section className="py-16 md:py-20 bg-[#F5F5F5]">
      <div className="mx-auto px-6 sm:px-6 lg:px-8 pad-65-lg">
        {/* Header */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 mb-12 md:mb-16">
          <h2 className="font-dm text-[32px] md:text-[48px] font-bold leading-[110%] tracking-[0%] text-[#273239] md:flex-1 whitespace-pre-line">
            {title}
          </h2>
          <p className="font-dm text-base md:text-lg font-normal leading-[160%] text-gray-600 md:flex-1 md:max-w-[602px]">
            {description}
          </p>
        </div>

        {/* Cards Grid - 3 columns on desktop, 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-x-12 md:gap-y-12">
          {cards.map((card, index) => {
            const IconComponent = icons[card.icon];
            return (
              <div key={index} className="flex flex-col">
                {/* Icon */}
                <div className="mb-4">
                  {IconComponent ? (
                    <IconComponent className="w-12 h-12" />
                  ) : (
                    <div className="w-12 h-12 bg-gradient-to-br from-[#9B1B6E] to-[#FF5B51] rounded-lg" />
                  )}
                </div>

                {/* Title */}
                <h3 className="font-dm text-lg md:text-xl font-bold text-[#273239] mb-2 leading-[130%]">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="font-dm text-sm md:text-base text-gray-600 leading-[160%]">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
