import { Metadata } from 'next';
import { getDictionary } from '@/dictionaries';
import { LanguageType } from '@/types/languages.type';
import { generateStaticLanguageParams } from '@/lib/consts';
import HeaderWithModal from '@/components/HeaderWithModal';
import Footer from '@/components/Footer';
import ElectronicChannelsContent from '@/components/ElectronicChannelsContent';

export const metadata: Metadata = {
  title: 'Electronic Channels - ADCB TouchPoints',
  description:
    'Discover how you can earn TouchPoints through electronic channels including first time registration, fund transfers, and utility bill payments.',
};

export async function generateStaticParams() {
  return generateStaticLanguageParams;
}

export default async function Page({
  params,
}: {
  params: Promise<{ lang: LanguageType }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <div className="flex flex-col items-center min-h-screen">
      <div className="w-full mx-auto">
        <HeaderWithModal lang={lang} dict={dict} />
        <ElectronicChannelsContent lang={lang} />
      </div>

      <div className="w-full border-t border-black/10" />
      <Footer variant="light" dict={dict} lang={lang} />
    </div>
  );
}
