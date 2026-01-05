'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import DownloadAppModal from '@/components/DownloadAppModal';
import { LanguageType } from '@/types/languages.type';

interface PageContentProps {
  lang: LanguageType;
  dict: Record<string, string>;
}

export default function PageContent({ lang, dict }: PageContentProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const banners = [
    {
      category: dict.banner1Category,
      title: dict.banner1Title,
      description: dict.banner1Description,
      cta: dict.banner1CTA,
      image: '/banner-phone.png',
      bgImage: '/banner-bg-1.jpg',
      link: `/${lang}/how-to-earn`, // TouchPoints kazanma sayfasına
    },
    {
      category: dict.banner2Category,
      title: dict.banner2Title,
      description: dict.banner2Description,
      cta: dict.banner2CTA,
      bgImage: '/banner-bg-2.jpg',
      link: `/${lang}/how-to-pay`, // TouchPoints harcama sayfasına
    },
    {
      category: dict.banner3Category,
      title: dict.banner3Title,
      description: dict.banner3Description,
      cta: dict.banner3CTA,
      bgImage: '/banner-bg-1.jpg',
      link: `/${lang}/partners`, // Partnerler sayfasına
    },
    {
      category: dict.banner4Category,
      title: dict.banner4Title,
      description: '',
      cta: dict.banner4CTA,
      bgImage: '/banners/touchpoints-max.png',
      link: `/${lang}/campaigns/touchpoints-max`, // TouchPoints Max kampanyasına
    },
  ];

  return (
    <>
      <Header
        lang={lang}
        dict={dict}
        onDownloadClick={() => setIsModalOpen(true)}
      />
      <HeroSection
        banners={banners}
        onDownloadClick={() => setIsModalOpen(true)}
      />
      <DownloadAppModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={dict.modalTitle}
        continueWebText={dict.modalContinueWeb}
      />
    </>
  );
}
