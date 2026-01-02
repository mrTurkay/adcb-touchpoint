'use client';

import { useState } from 'react';
import Footer from '@/components/Footer';
import DownloadAppModal from '@/components/DownloadAppModal';
import { LanguageType } from '@/types/languages.type';

interface FooterSectionProps {
  lang: LanguageType;
  dict: Record<string, string>;
  variant?: 'dark' | 'light';
}

export default function FooterSection({
  lang,
  dict,
  variant = 'dark',
}: FooterSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Footer
        variant={variant}
        lang={lang}
        dict={dict}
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
