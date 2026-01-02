'use client';

import EarningPageLayout from '@/components/EarningPageLayout';
import { useElectronicChannels } from '@/hooks/useElectronicChannels';
import type { LanguageType } from '@/types/languages.type';

interface ElectronicChannelsContentProps {
  lang: LanguageType;
}

export default function ElectronicChannelsContent({
  lang,
}: ElectronicChannelsContentProps) {
  const { data, isLoading, error } = useElectronicChannels();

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
        heroImage="/static-pages/electronic-channels.png"
        breadcrumbTitle="Electronic Channels"
        title="Electronic Channels"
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
      heroImage="/static-pages/electronic-channels.png"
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
