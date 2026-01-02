'use client';

import EarningPageLayout from '@/components/EarningPageLayout';
import { usePersonalBanking } from '@/hooks/usePersonalBanking';
import type { LanguageType } from '@/types/languages.type';

interface PersonalBankingContentProps {
  lang: LanguageType;
}

export default function PersonalBankingContent({
  lang,
}: PersonalBankingContentProps) {
  const { data, isLoading, error } = usePersonalBanking();

  if (error || (!isLoading && !data)) {
    const errorMessage =
      lang === 'ar'
        ? 'تعذر تحميل المحتوى. يرجى تحديث الصفحة.'
        : 'Unable to load content. Please refresh the page.';
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
        <p className="text-gray-500">{errorMessage}</p>
      </div>
    );
  }

  if (isLoading || !data) {
    return (
      <EarningPageLayout
        heroImage="/static-pages/personal-banking.png"
        breadcrumbTitle="Personal Banking"
        title="Personal Banking"
        subtitle=""
        tabs={[]}
        tables={{}}
        isLoading={true}
        lang={lang}
      />
    );
  }

  return (
    <EarningPageLayout
      heroImage="/static-pages/personal-banking.png"
      breadcrumbTitle={data.hero.title}
      title={data.hero.title}
      subtitle={data.hero.subtitle}
      tabs={data.tabs}
      tables={data.tables}
      notes={data.notes}
      disclaimer={data.disclaimer}
      lang={lang}
    />
  );
}
