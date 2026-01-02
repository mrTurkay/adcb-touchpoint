import { Metadata } from 'next';
import { getDictionary } from '@/dictionaries';
import { LanguageType } from '@/types/languages.type';
import { generateStaticLanguageParams } from '@/lib/consts';
import HeaderWithModal from '@/components/HeaderWithModal';
import Footer from '@/components/Footer';
import PersonalBankingContent from '@/components/PersonalBankingContent';

export const metadata: Metadata = {
  title: 'Personal Banking - ADCB TouchPoints',
  description:
    'Discover how you can earn TouchPoints across our range of personal banking products including cards, loans, and savings accounts.',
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
        <PersonalBankingContent lang={lang} />
      </div>

      <div className="w-full border-t border-black/10" />
      <Footer variant="light" dict={dict} lang={lang} />
    </div>
  );
}
