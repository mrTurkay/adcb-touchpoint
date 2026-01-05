'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { HowToPaySectionProps } from './how-to-pay-section.type';

export default function HowToPaySection({
  title,
  description,
  cards,
  compact = false,
  showCount = true,
  columns,
}: HowToPaySectionProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 768);
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  // Fixed columns mode - even grid
  if (columns) {
    const gridColsClass =
      columns === 5
        ? 'md:grid-cols-5'
        : columns === 4
          ? 'md:grid-cols-4'
          : columns === 3
            ? 'md:grid-cols-3'
            : 'md:grid-cols-4';

    return (
      <section className="py-16 md:py-20">
        <div className="mx-auto px-6 sm:px-6 lg:px-8 pad-65-lg">
          {/* Header */}
          <div
            className={`flex flex-col md:flex-row gap-4 md:gap-8 ${compact ? 'mb-6 md:mb-8' : 'mb-8 md:mb-16'}`}
          >
            <h2 className="font-dm text-[32px] md:text-[48px] font-bold leading-[110%] tracking-[0%] text-[#273239] md:flex-1 whitespace-pre-line">
              {title}
            </h2>
            <p className="font-dm text-base md:text-xl font-normal leading-[26px] tracking-[0%] text-text-dark md:flex-1 md:max-w-[602px]">
              {description}
            </p>
          </div>

          {/* Fixed columns grid */}
          <div className={`grid grid-cols-2 ${gridColsClass} gap-4 md:gap-6`}>
            {cards.map((card, index) => {
              const isHovered = hoveredIndex === index;

              return (
                <motion.div
                  key={index}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="relative rounded-[12.77px] md:rounded-[24px] overflow-hidden cursor-pointer min-h-[180px] md:min-h-[250px]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    opacity: { duration: 0.5, delay: index * 0.05 },
                    y: { duration: 0.5, delay: index * 0.05 },
                  }}
                >
                  {/* Background Image */}
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />

                  {/* Gradient overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"
                    animate={{ opacity: isHovered ? 0.9 : 0.7 }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Content */}
                  <div className="relative h-full p-4 md:p-6 flex flex-col justify-end text-white">
                    <motion.h3
                      className="font-dm text-sm md:text-lg font-bold leading-[130%] tracking-[0.04em]"
                      animate={{ y: isHovered ? -4 : 0 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                    >
                      {card.title}
                      {showCount && ` (${card.count})`}
                    </motion.h3>

                    <AnimatePresence>
                      {card.description && isHovered && (
                        <motion.p
                          className="font-dm text-xs md:text-sm leading-relaxed mt-2"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                        >
                          {card.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  // Dynamic grid mode (original behavior for home page)
  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto px-6 sm:px-6 lg:px-8 pad-65-lg">
        {/* Header */}
        <div
          className={`flex flex-col md:flex-row gap-4 md:gap-8 ${compact ? 'mb-6 md:mb-8' : 'mb-8 md:mb-16'}`}
        >
          <h2 className="font-dm text-[32px] md:text-[48px] font-bold leading-[110%] tracking-[0%] text-[#273239] md:flex-1">
            {title}
          </h2>
          <p className="font-dm text-base md:text-xl font-normal leading-[26px] tracking-[0%] text-text-dark md:flex-1 md:max-w-[602px]">
            {description}
          </p>
        </div>

        {/* Cards Grid - 20 column grid for flexible layout */}
        <div className="grid grid-cols-2 md:grid-cols-[repeat(20,1fr)] gap-4 md:gap-6 auto-rows-auto">
          {cards.map((card, index) => {
            const isHovered = hoveredIndex === index;

            // Determine which row this card is in
            const isRow2 = index >= 4 && index <= 8;
            const isRow1 = index >= 0 && index <= 3;
            const isRow3 = index >= 9 && index <= 12;

            // Check if any card in the same row is hovered
            let hoveredInRow = null;
            if (isRow1)
              hoveredInRow =
                hoveredIndex !== null && hoveredIndex >= 0 && hoveredIndex <= 3
                  ? hoveredIndex
                  : null;
            if (isRow2)
              hoveredInRow =
                hoveredIndex !== null && hoveredIndex >= 4 && hoveredIndex <= 8
                  ? hoveredIndex
                  : null;
            if (isRow3)
              hoveredInRow =
                hoveredIndex !== null && hoveredIndex >= 9 && hoveredIndex <= 12
                  ? hoveredIndex
                  : null;

            // Calculate column span
            let gridColumnSpan = 5; // default for rows 1 and 3 (4 cards = 5 cols each)
            if (isRow2) {
              if (hoveredInRow !== null) {
                gridColumnSpan = isHovered ? 8 : 3; // hovered card takes 8, others take 3
              } else {
                gridColumnSpan = 4; // default for row 2 (5 cards = 4 cols each)
              }
            } else {
              if (hoveredInRow !== null) {
                gridColumnSpan = isHovered ? 8 : 4; // hovered card takes 8, others take 4
              } else {
                gridColumnSpan = 5; // default (4 cards = 5 cols each)
              }
            }

            return (
              <motion.div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative rounded-[12.77px] md:rounded-[24px] overflow-hidden cursor-pointer min-h-[180px] md:min-h-[250px]"
                style={{
                  gridColumn: isDesktop ? `span ${gridColumnSpan}` : 'span 1',
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  opacity: { duration: 0.5, delay: index * 0.05 },
                  y: { duration: 0.5, delay: index * 0.05 },
                  layout: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
                }}
                layout
              >
                {/* Background Image with gradient overlay */}
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover"
                  unoptimized
                />

                {/* Gradient overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"
                  animate={{
                    opacity: isHovered ? 0.9 : 0.7,
                  }}
                  transition={{ duration: 0.3 }}
                />

                {/* Content */}
                <div className="relative h-full p-4 md:p-6 flex flex-col justify-end text-white">
                  <motion.h3
                    className="font-dm text-sm md:text-lg font-bold leading-[130%] tracking-[0.04em]"
                    animate={{
                      y: isHovered ? -4 : 0,
                    }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                  >
                    {card.title}
                    {showCount && ` (${card.count})`}
                  </motion.h3>

                  <AnimatePresence>
                    {card.description && isHovered && (
                      <motion.p
                        className="font-dm text-xs md:text-sm leading-relaxed mt-2"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{
                          opacity: 1,
                          height: 'auto',
                        }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{
                          duration: 0.3,
                          ease: 'easeInOut',
                        }}
                      >
                        {card.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
