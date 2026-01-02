'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import DownloadAppModal from '@/components/DownloadAppModal';
import { LanguageType } from '@/types/languages.type';

interface HeaderWithModalProps {
  lang: LanguageType;
  dict: Record<string, string>;
  className?: string;
}

export default function HeaderWithModal({
  lang,
  dict,
  className,
}: HeaderWithModalProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Header
        lang={lang}
        dict={dict}
        className={className}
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
