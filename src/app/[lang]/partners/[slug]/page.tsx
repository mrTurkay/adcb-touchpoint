import { getDictionary } from '@/dictionaries';
import { LanguageType } from '@/types/languages.type';
import { Metadata } from 'next';
import HeaderWithModal from '@/components/HeaderWithModal';
import Footer from '@/components/Footer';
import PartnerPageContent from '@/components/PartnerPageContent';
import ErrorBoundary from '@/components/ErrorBoundary';
import { partnersCards } from '@/data/partnersCards';

// Generate static params for all partners
export async function generateStaticParams() {
  const slugs = partnersCards.map(partner => ({
    slug: partner.partner.toLowerCase().replace(/\s+/g, '-'),
  }));

  // Get unique slugs
  const uniqueSlugs = Array.from(new Set(slugs.map(s => s.slug))).map(slug => ({
    slug,
  }));

  const languages = ['en', 'ar'];
  return languages.flatMap(lang =>
    uniqueSlugs.map(({ slug }) => ({
      lang,
      slug,
    }))
  );
}

export const metadata: Metadata = {
  title: 'Partner Details | TouchPoints',
  description: 'View partner offers and details',
};

export default async function Page({
  params,
}: {
  params: Promise<{ lang: LanguageType; slug: string }>;
}) {
  const { lang, slug } = await params;
  const dict = await getDictionary(lang);

  // Find the partner by slug
  const partner = partnersCards.find(
    p => p.partner.toLowerCase().replace(/\s+/g, '-') === slug
  );

  if (!partner) {
    return (
      <div className="flex flex-col items-center min-h-screen">
        <div className="w-full mx-auto">
          <HeaderWithModal lang={lang} dict={dict} />
          <div className="flex items-center justify-center min-h-[50vh]">
            <p className="text-xl text-gray-500">Partner not found</p>
          </div>
        </div>
        <div className="w-full border-t border-black/10" />
        <Footer variant="light" dict={dict} lang={lang} />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center min-h-screen">
      <div className="w-full mx-auto">
        <HeaderWithModal lang={lang} dict={dict} />
        <ErrorBoundary>
          <PartnerPageContent partner={partner} dict={dict} lang={lang} />
        </ErrorBoundary>
      </div>

      <div className="w-full border-t border-black/10" />
      <Footer variant="light" dict={dict} lang={lang} />
    </div>
  );
}
