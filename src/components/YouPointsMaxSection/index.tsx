'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import ExpandableBanner from '../ExpandableBanner';
import { YouPointsMaxSectionProps } from './youpoints-max-section.type';

interface BannerAnimationProps {
  index: number;
  totalBanners: number;
  scrollYProgress: MotionValue<number>;
  banner: {
    title: string;
    description: string;
    buttonText: string;
    backgroundImage?: string;
    backgroundGradient?: string;
    phoneImage?: string;
    variant?: 'image' | 'gradient' | 'white';
    href?: string;
  };
}

function BannerAnimation({
  index,
  totalBanners,
  scrollYProgress,
  banner,
}: BannerAnimationProps) {
  // Reserve 30% of scroll for the last banner to stay visible
  const activeScrollRange = 0.7;
  const segmentSize = activeScrollRange / totalBanners;
  const startProgress = index * segmentSize;
  const endProgress = startProgress + segmentSize * 0.5;

  // Calculate when next banner starts coming in
  const nextBannerStart = (index + 1) * segmentSize;
  const nextBannerEnd = nextBannerStart + segmentSize * 0.5;

  const isFirst = index === 0;
  const isLast = index === totalBanners - 1;

  // Build input/output arrays based on position
  let yInput: number[];
  let yOutput: number[];
  let opacityInput: number[];
  let opacityOutput: number[];

  if (isFirst) {
    // First card: stays as the container/base - no movement
    yInput = [0, 1];
    yOutput = [0, 0];
    opacityInput = [0, 1];
    opacityOutput = [1, 1];
  } else if (isLast) {
    // Last card: slides in from bottom, lands inside the container
    yInput = [startProgress, endProgress];
    yOutput = [500, 40]; // Offset to show container top edge
    opacityInput = [startProgress, endProgress];
    opacityOutput = [0, 1];
  } else {
    // Middle cards: slide in, then move up slightly when next arrives
    yInput = [startProgress, endProgress, nextBannerStart, nextBannerEnd];
    yOutput = [500, 40, 40, 20]; // Offset to show container, move up when next arrives
    opacityInput = [startProgress, endProgress, nextBannerStart, nextBannerEnd];
    opacityOutput = [0, 1, 1, 0.85];
  }

  const y = useTransform(scrollYProgress, yInput, yOutput);
  const opacity = useTransform(scrollYProgress, opacityInput, opacityOutput);

  return (
    <motion.div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        y,
        opacity,
        zIndex: index + 1,
      }}
    >
      <ExpandableBanner
        index={index}
        title={banner.title}
        description={banner.description}
        buttonText={banner.buttonText}
        backgroundImage={banner.backgroundImage}
        backgroundGradient={banner.backgroundGradient}
        phoneImage={banner.phoneImage}
        variant={banner.variant}
        isExpanded={true}
        href={banner.href}
      />
    </motion.div>
  );
}

export default function YouPointsMaxSection({
  banners,
}: YouPointsMaxSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section ref={sectionRef} className="relative py-20">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 pad-65-lg">
        <div
          className="relative"
          style={{ height: `${banners.length * 100 + 50}vh` }}
        >
          <div className="sticky top-16 md:top-24">
            <div className="relative h-[720px] md:h-[620px]">
              {banners.map((banner, index) => (
                <BannerAnimation
                  key={index}
                  index={index}
                  totalBanners={banners.length}
                  scrollYProgress={scrollYProgress}
                  banner={banner}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
