import { getDictionary } from '@/dictionaries';
import { LanguageType } from '@/types/languages.type';
import { generateStaticLanguageParams } from '@/lib/consts';
import { Metadata } from 'next';
import PageContent from '@/components/PageContent';
import JourneySection from '@/components/JourneySection';
import AwardWinningSection from '@/components/AwardWinningSection';
import YouPointsMaxSection from '@/components/YouPointsMaxSection';
import HowToPaySection from '@/components/HowToPaySection';
import HowToEarnSection from '@/components/HowToEarnSection';
import PartnersSection from '@/components/PartnersSection';
import MapSection from '@/components/MapSection';
import BonusCardsSection from '@/components/BonusCardsSection';
import CalculatorSection from '@/components/CalculatorSection';
import FAQSection from '@/components/FAQSection';
import FooterSection from '@/components/FooterSection';
import {
  getJourneyCards,
  getHowToPayCards,
  getHowToEarnCards,
  partners,
  getBonusCards,
  getBanners,
  getFAQItems,
  getMapLocations,
  getMapCategories,
} from '@/data';

export const metadata: Metadata = {
  title: 'Landing page touchpoints',
  description: 'this is landing page touchpoints',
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

  // Get data from data layer
  const journeyCards = getJourneyCards(dict);
  const howToPayCards = getHowToPayCards(dict);
  const howToEarnCards = getHowToEarnCards(dict, lang);
  const bonusCards = getBonusCards(dict);
  const banners = getBanners(dict, lang);
  const faqItems = getFAQItems(dict);
  const mapLocations = getMapLocations(dict);
  const mapCategories = getMapCategories(dict);

  return (
    <div className="flex flex-col items-center min-h-screen bg-[#F5F5F5]">
      <div className="w-full mx-auto">
        <PageContent lang={lang} dict={dict} />

        {/* Journey Section */}
        <JourneySection
          title={dict.journeyTitle}
          subtitle={dict.journeySubtitle}
          cards={journeyCards}
        />

        {/* Award Winning Section */}
        <AwardWinningSection
          title={dict.awardWinningTitle}
          description={dict.awardWinningDescription}
        />

        {/* Expandable Banners Section */}
        <YouPointsMaxSection banners={banners} />

        {/* How to Pay Section */}
        <HowToPaySection
          title={dict.howToPayTitle}
          description={dict.howToPayDescription}
          cards={howToPayCards}
        />

        {/* How to Earn Section */}
        <HowToEarnSection
          title={dict.howToEarnTitle}
          description={dict.howToEarnDescription}
          cards={howToEarnCards}
        />

        {/* Partners Section */}
        <PartnersSection
          title={dict.partnersTitle}
          viewAllText={dict.partnersViewAll}
          partners={partners}
          lang={lang}
        />

        {/* Bonus Cards Section */}
        <BonusCardsSection
          title={dict.bonusCardsTitle}
          viewAllText={dict.bonusCardsViewAll}
          cards={bonusCards}
          lang={lang}
        />

        {/* Calculator Section */}
        <CalculatorSection
          title={dict.calculatorTitle}
          description={dict.calculatorDescription}
          buttonText={dict.calculatorButton}
          phoneImage="/calculator/phone-mockup.png"
          lang={lang}
          dictionary={{
            calculatorModalTitle: dict.calculatorModalTitle,
            calculatorModalDescription: dict.calculatorModalDescription,
            calculatorModalResultTitle: dict.calculatorModalResultTitle,
            calculatorModalResultSuffix: dict.calculatorModalResultSuffix,
            calculatorModalResultDescription:
              dict.calculatorModalResultDescription,
            calculatorModalSteps: dict.calculatorModalSteps,
            calculatorModalSelectProduct: dict.calculatorModalSelectProduct,
            calculatorModalProductCASA: dict.calculatorModalProductCASA,
            calculatorModalProductCards: dict.calculatorModalProductCards,
            calculatorModalProductLoans: dict.calculatorModalProductLoans,
            calculatorModalProductElectronicChannels:
              dict.calculatorModalProductElectronicChannels,
            calculatorModalSelectCard: dict.calculatorModalSelectCard,
            calculatorModalDebitCard: dict.calculatorModalDebitCard,
            calculatorModalCreditCard: dict.calculatorModalCreditCard,
            calculatorModalCalculateFor: dict.calculatorModalCalculateFor,
            calculatorModalCardTypePlaceholder:
              dict.calculatorModalCardTypePlaceholder,
            calculatorModalAmountPerAnnum: dict.calculatorModalAmountPerAnnum,
            calculatorModalProductSelected: dict.calculatorModalProductSelected,
            calculatorModalAmountSelected: dict.calculatorModalAmountSelected,
            calculatorModalCardTypeSelected:
              dict.calculatorModalCardTypeSelected,
            calculatorModalBack: dict.calculatorModalBack,
            calculatorModalNext: dict.calculatorModalNext,
            calculatorModalStartAgain: dict.calculatorModalStartAgain,
            calculatorModalExplore: dict.calculatorModalExplore,
            calculatorModalDisclaimer: dict.calculatorModalDisclaimer,
          }}
        />
        {/* FAQ Section */}
        <FAQSection
          title={dict.faqTitle}
          subtitle={dict.faqSubtitle}
          items={faqItems}
        />
      </div>

      {/* Map Section Header - on light background */}
      <div className="relative pt-12 md:pt-16 pb-6 md:pb-8 w-full bg-[#F5F5F5]">
        <div className="mx-auto px-6 sm:px-6 lg:px-8 pad-65-lg">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-8">
            <h2 className="font-dm text-[32px] md:text-[48px] font-bold leading-[110%] text-gray-900 whitespace-pre-line">
              {dict.mapSectionTitle}
            </h2>
            <div className="max-w-2xl">
              <p className="text-gray-600 text-base md:text-lg whitespace-pre-line mb-4">
                {dict.mapSectionDescription}
              </p>
              <a
                href={`/${lang}/partners`}
                className="inline-block px-6 py-2.5 rounded-full text-white font-medium text-base hover:opacity-90 transition-opacity shadow-lg bg-gradient-to-r from-[#680C61] via-[#D10057] to-[#FF5B51]"
              >
                {dict.mapViewMore}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Map + Footer with shared background */}
      <div className="relative w-full">
        {/* Shared Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/banner-bg-1.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <MapSection
          title={dict.mapSectionTitle}
          description={dict.mapSectionDescription}
          locations={mapLocations}
          categories={mapCategories}
          translations={{
            loadingMap: dict.loadingMap,
            unableToLoadMap: dict.unableToLoadMap,
            checkConnection: dict.checkConnection,
          }}
          hideHeader
        />
        <FooterSection variant="dark" lang={lang} dict={dict} />
      </div>
    </div>
  );
}
