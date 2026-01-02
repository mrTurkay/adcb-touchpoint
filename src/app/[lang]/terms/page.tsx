import { generateStaticLanguageParams } from '@/lib/consts';
import { getDictionary } from '@/dictionaries';
import { LanguageType } from '@/types/languages.type';
import { Metadata } from 'next';
import HeaderWithModal from '@/components/HeaderWithModal';
import Footer from '@/components/Footer';
import TermsContent from '@/components/TermsContent';

export async function generateStaticParams() {
  return generateStaticLanguageParams;
}

export const metadata: Metadata = {
  title: 'Terms & Conditions | TouchPoints',
  description: 'Terms and Conditions for TouchPoints',
};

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
        <TermsContent lang={lang} />
      </div>

      <div className="w-full border-t border-black/10 mt-auto" />
      <Footer variant="light" dict={dict} lang={lang} />
    </div>
  );
}
