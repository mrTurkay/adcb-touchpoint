'use client';

import LegalPageLayout from '@/components/LegalPageLayout';
import { getTermsContent } from '@/data/termsContent';
import { LanguageType } from '@/types/languages.type';

interface TermsContentProps {
  lang: LanguageType;
}

export default function TermsContent({ lang }: TermsContentProps) {
  const content = getTermsContent(lang);
  return <LegalPageLayout content={content} lang={lang} />;
}
