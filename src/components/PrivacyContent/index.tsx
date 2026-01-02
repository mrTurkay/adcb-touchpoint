'use client';

import LegalPageLayout from '@/components/LegalPageLayout';
import { getPrivacyContent } from '@/data/privacyContent';
import { LanguageType } from '@/types/languages.type';

interface PrivacyContentProps {
  lang: LanguageType;
}

export default function PrivacyContent({ lang }: PrivacyContentProps) {
  const content = getPrivacyContent(lang);
  return <LegalPageLayout content={content} lang={lang} />;
}
