import { getDictionary } from '@/dictionaries';
import { LanguageType } from '@/types/languages.type';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import HeaderWithModal from '@/components/HeaderWithModal';
import Footer from '@/components/Footer';
import CampaignPageContent from '@/components/CampaignPageContent';
import HowToEarnSection from '@/components/HowToEarnSection';
import { getCampaignBySlug, getAllCampaignSlugs } from '@/data/campaigns';

// Generate static params for all campaigns
export async function generateStaticParams() {
  const slugs = getAllCampaignSlugs();
  const languages = ['en', 'ar'];

  return languages.flatMap(lang =>
    slugs.map(slug => ({
      lang,
      slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: LanguageType; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const campaign = getCampaignBySlug(slug);

  return {
    title: campaign
      ? `${slug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} | TouchPoints`
      : 'Campaign | TouchPoints',
    description: campaign?.info?.description || 'ADCB TouchPoints Campaign',
  };
}

export default async function CampaignPage({
  params,
}: {
  params: Promise<{ lang: LanguageType; slug: string }>;
}) {
  const { lang, slug } = await params;
  const dict = await getDictionary(lang);
  const campaign = getCampaignBySlug(slug, dict);

  if (!campaign) {
    notFound();
  }

  // Check if campaign is active (considering dates)
  const now = new Date();
  if (campaign.startDate && new Date(campaign.startDate) > now) {
    notFound();
  }
  if (campaign.endDate && new Date(campaign.endDate) < now) {
    notFound();
  }
  if (!campaign.active) {
    notFound();
  }

  // Check if howToEarn should be rendered with special background
  const hasHowToEarn =
    campaign.sections.includes('howToEarn') && campaign.howToEarn;

  return (
    <div className="flex flex-col min-h-screen bg-[#F5F5F5]">
      <HeaderWithModal lang={lang} dict={dict} />

      <main className="flex-1">
        {/* Main campaign content (excludes howToEarn - handled separately) */}
        <CampaignPageContent campaign={campaign} lang={lang} dict={dict} />

        {/* HowToEarn Section - same pattern as Map Section on home page */}
        {hasHowToEarn && (
          <>
            {/* Header on light background */}
            <div className="relative pt-12 md:pt-16 pb-6 md:pb-8 w-full bg-[#F5F5F5]">
              <div className="mx-auto px-6 sm:px-6 lg:px-8 pad-65-lg">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-8">
                  <h2 className="font-dm text-[32px] md:text-[48px] font-bold leading-[110%] text-gray-900 whitespace-pre-line">
                    {campaign.howToEarn!.title}
                  </h2>
                  <p className="text-gray-600 text-base md:text-lg max-w-2xl whitespace-pre-line">
                    {campaign.howToEarn!.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Cards + Footer with shared dark background */}
            <div className="relative w-full">
              {/* Dark background - covers entire section */}
              <div className="absolute inset-0 z-0">
                <img
                  src="/banner-bg-1.jpg"
                  alt=""
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30" />
              </div>

              {/* Light gray curve at top - creates transition effect */}
              <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] z-10 pointer-events-none">
                <svg
                  className="relative block w-full h-[40px] md:h-[100px]"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 1440 120"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0,0 L0,110 Q540,60 1000,30 Q1300,10 1440,90 L1440,0 Z"
                    fill="#F5F5F5"
                  />
                </svg>
              </div>

              {/* Cards - positioned above background with negative margin to overlap curve */}
              <div className="relative z-20 pt-4 md:pt-10">
                <HowToEarnSection
                  title=""
                  description=""
                  cards={campaign.howToEarn!.cards}
                />
              </div>

              {/* Footer */}
              <div className="relative z-10">
                <Footer variant="dark" dict={dict} lang={lang} />
              </div>
            </div>
          </>
        )}
      </main>

      {/* Footer for campaigns without howToEarn */}
      {!hasHowToEarn && <Footer variant="light" dict={dict} lang={lang} />}
    </div>
  );
}
