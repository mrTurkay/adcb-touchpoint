'use client';

import { CampaignConfig } from '@/types/campaign.types';
import { LanguageType } from '@/types/languages.type';

// Reuse ALL existing components from home page
import HeroSection from '@/components/HeroSection';
import AwardWinningSection from '@/components/AwardWinningSection';
import YouPointsMaxSection from '@/components/YouPointsMaxSection';
import HowToPaySection from '@/components/HowToPaySection';
import HowToPayIconSection from '@/components/HowToPayIconSection';
import CalculatorSection from '@/components/CalculatorSection';
import FAQSection from '@/components/FAQSection';
import { getFAQItems } from '@/data';
import {
  CampaignHowToPayCard,
  CampaignHowToPayIconCard,
} from '@/types/campaign.types';
// Note: HowToEarnSection is handled by page route with special background

interface CampaignPageContentProps {
  campaign: CampaignConfig;
  lang: LanguageType;
  dict: Record<string, string>;
}

export default function CampaignPageContent({
  campaign,
  lang,
  dict,
}: CampaignPageContentProps) {
  const faqItems = getFAQItems(dict);

  return (
    <div className="flex flex-col bg-[#F5F5F5]">
      {campaign.sections.map((section, index) => {
        switch (section) {
          case 'hero':
            return (
              campaign.hero && (
                <HeroSection key={index} banners={campaign.hero.banners} />
              )
            );

          case 'info':
            return (
              campaign.info && (
                <AwardWinningSection
                  key={index}
                  title={campaign.info.title}
                  description={campaign.info.description}
                />
              )
            );

          case 'expandableBanners':
            return (
              campaign.expandableBanners && (
                <YouPointsMaxSection
                  key={index}
                  banners={campaign.expandableBanners.banners}
                />
              )
            );

          case 'bonusCards':
            return (
              campaign.bonusCards && (
                <HowToPaySection
                  key={index}
                  title={campaign.bonusCards.title}
                  description={campaign.bonusCards.description}
                  cards={campaign.bonusCards.cards}
                  showCount={false}
                  columns={5}
                />
              )
            );

          case 'howToPay':
            if (!campaign.howToPay) return null;
            // Use icon variant for campaigns (default), image variant if specified
            if (campaign.howToPay.variant === 'image') {
              return (
                <HowToPaySection
                  key={index}
                  title={campaign.howToPay.title}
                  description={campaign.howToPay.description}
                  cards={campaign.howToPay.cards as CampaignHowToPayCard[]}
                  compact
                />
              );
            }
            return (
              <HowToPayIconSection
                key={index}
                title={campaign.howToPay.title}
                description={campaign.howToPay.description}
                cards={campaign.howToPay.cards as CampaignHowToPayIconCard[]}
              />
            );

          case 'howToEarn':
            // Handled by page route with special background treatment
            return null;

          case 'faq':
            return (
              campaign.faq && (
                <FAQSection
                  key={index}
                  title={campaign.faq.title}
                  subtitle={campaign.faq.subtitle}
                  items={faqItems}
                />
              )
            );

          case 'appDownload':
            return (
              campaign.appDownload && (
                <CalculatorSection
                  key={index}
                  variant="split"
                  title={campaign.appDownload.title}
                  description={campaign.appDownload.description}
                  buttonText={campaign.appDownload.buttonText}
                  phoneImage={campaign.appDownload.phoneImage}
                  inputLabel="Mobile Number"
                  inputPlaceholder={campaign.appDownload.phonePlaceholder}
                  disclaimer={campaign.appDownload.disclaimer}
                />
              )
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
