'use client';

import EarningPageLayout from '@/components/EarningPageLayout';
import useBuyTouchPoints from '@/hooks/useBuyTouchPoints';
import type { LanguageType } from '@/types/languages.type';

interface BuyTouchPointsContentProps {
  lang: LanguageType;
}

export default function BuyTouchPointsContent({
  lang,
}: BuyTouchPointsContentProps) {
  const { data, isLoading } = useBuyTouchPoints();

  if (!data && !isLoading) {
    return null;
  }

  return (
    <EarningPageLayout
      heroImage="/static-pages/buy-touchpoints.png"
      breadcrumbTitle={data?.hero.title || 'Buy TouchPoints'}
      title={data?.hero.title || 'Buy TouchPoints'}
      tables={data?.tables || {}}
      disclaimer={data?.disclaimer}
      isLoading={isLoading}
      lang={lang}
    />
  );
}
