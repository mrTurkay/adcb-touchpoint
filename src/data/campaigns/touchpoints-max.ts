import { CampaignConfig } from '@/types/campaign.types';

// Base campaign config with dictionary keys for translatable content
export const getTouchpointsMaxCampaign = (
  dict: Record<string, string>
): CampaignConfig => ({
  slug: 'touchpoints-max',
  active: true,

  // Order of sections on the page
  sections: [
    'hero',
    'info',
    'expandableBanners',
    'bonusCards',
    'howToPay',
    'faq',
    'appDownload',
    'howToEarn',
  ],

  // Hero banner - reuses HeroSection
  hero: {
    banners: [
      {
        category: dict.campaignTouchpointsMaxCategory || 'TOUCHPOINTS MAX',
        title:
          dict.campaignTouchpointsMaxHeroTitle ||
          'Make every spend\nmore rewarding with\nADCB TouchPoints Max',
        description: '',
        cta: '',
        bgImage: '/banner-bg-1.jpg',
      },
    ],
  },

  // Info section - reuses AwardWinningSection
  info: {
    title:
      dict.campaignTouchpointsMaxInfoTitle ||
      'Knowing where to shop makes every spend more rewarding with ADCB TouchPoints MAX',
    description:
      dict.campaignTouchpointsMaxInfoDescription ||
      "ADCB's award winning loyalty program just got even better. Earn more TouchPoints when you shop at our TouchPoints Max partners and enjoy a more rewarding shopping experience every time.",
  },

  // Featured offer - reuses YouPointsMaxSection
  expandableBanners: {
    banners: [
      {
        title:
          dict.campaignAlWathbaTitle || 'Al Wathba National Insurance Company',
        description:
          dict.campaignAlWathbaDescription ||
          '• Earn 1.5 bonus TouchPoints for every 1 spent\n• Validity Date: Till December 2025',
        buttonText: dict.campaignLearnMore || 'Learn more about this offer',
        backgroundImage: '/campaigns/touchpoints-max/al-wathba.png',
        variant: 'image',
      },
      {
        title: dict.campaignEsanadTitle || 'ESanad',
        description:
          dict.campaignEsanadDescription ||
          '• Earn 1.5 bonus TouchPoints for every 1 spent\n• Validity Date: Till December 2025',
        buttonText: dict.campaignLearnMore || 'Learn more about this offer',
        backgroundGradient:
          'linear-gradient(135deg, #5B2D5B 0%, #862633 50%, #A8313F 100%)',
        phoneImage: '/campaigns/touchpoints-max/esanad-doc.png',
        variant: 'gradient',
      },
      {
        title: dict.campaignEsanadTitle || 'ESanad',
        description:
          dict.campaignEsanadDescription ||
          '• Earn 1.5 bonus TouchPoints for every 1 spent\n• Validity Date: Till December 2025',
        buttonText: dict.campaignLearnMore || 'Learn more about this offer',
        phoneImage: '/campaigns/touchpoints-max/esanad-doc.png',
        variant: 'white',
      },
    ],
  },

  // Partners grid - reuses HowToPaySection (same as home page)
  bonusCards: {
    title:
      dict.campaignBonusCardsTitle ||
      'Get bonus TouchPoints with\nTouchPoints Max Partners',
    description:
      dict.campaignBonusCardsDescription ||
      'Earn extra TouchPoints when you shop at our partner categories.',
    cards: [
      {
        title: dict.campaignCategoryShopping || 'Shopping',
        count: 1,
        image: '/campaigns/categories/shopping.png',
        description: 'Earn bonus points at retail partners.',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      },
      {
        title: dict.campaignCategoryTravel || 'Travel',
        count: 2,
        image: '/campaigns/categories/travel.png',
        description: 'Earn bonus points on travel bookings.',
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      },
      {
        title: dict.campaignCategoryEntertainment || 'Entertainment',
        count: 3,
        image: '/campaigns/categories/entertainment.png',
        description: 'Earn bonus points on entertainment.',
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      },
      {
        title: dict.campaignCategoryInsurance || 'Insurance',
        count: 4,
        image: '/campaigns/categories/insurance.png',
        description: 'Earn bonus points on insurance.',
        gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      },
      {
        title: dict.campaignCategoryMalls || 'Malls',
        count: 5,
        image: '/campaigns/categories/malls.png',
        description: 'Earn bonus points at mall partners.',
        gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      },
      {
        title: dict.campaignCategoryGroceries || 'Groceries',
        count: 6,
        image: '/campaigns/categories/groceries.png',
        description: 'Earn bonus points at grocery partners.',
        gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      },
      {
        title: dict.campaignCategoryHealth || 'Health & Wellness',
        count: 7,
        image: '/campaigns/categories/health.png',
        description: 'Earn bonus points on health services.',
        gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      },
      {
        title: dict.campaignCategoryDining || 'Dining',
        count: 8,
        image: '/campaigns/categories/dining.png',
        description: 'Earn bonus points at restaurants.',
        gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      },
      {
        title: dict.campaignCategoryEducation || 'Education',
        count: 7,
        image: '/campaigns/categories/education.png',
        description: 'Earn bonus points on education.',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      },
      {
        title: dict.campaignCategoryRealEstate || 'Real Estate',
        count: 8,
        image: '/campaigns/categories/real-estate.png',
        description: 'Earn bonus points on real estate.',
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      },
    ],
  },

  // How to pay - uses icon variant for campaigns
  howToPay: {
    title: dict.campaignHowToPayTitle || 'How to Pay with\nyour TouchPoints',
    description:
      dict.campaignHowToPayDescription ||
      "While you're enjoying shopping at TouchPoints Max partners and earning the increased benefits of ADCB products and services, your TouchPoints will add up even faster.",
    variant: 'icon',
    cards: [
      {
        icon: 'instore',
        title: dict.campaignPayInstore || 'Pay with TouchPoints in-store',
        description:
          dict.campaignPayInstoreDesc ||
          'Use your TouchPoints at partner stores for instant savings.',
      },
      {
        icon: 'online',
        title: dict.campaignPayOnline || 'Pay with TouchPoints Online',
        description:
          dict.campaignPayOnlineDesc ||
          'Redeem your TouchPoints when shopping on partner websites.',
      },
      {
        icon: 'bills',
        title: dict.campaignPayBills || 'Pay your bills with TouchPoints',
        description:
          dict.campaignPayBillsDesc ||
          'Settle your utility and service bills using TouchPoints via ADCB Internet or Mobile Banking.',
      },
      {
        icon: 'miles',
        title: dict.campaignPayMiles || 'Convert TouchPoints for airline miles',
        description:
          dict.campaignPayMilesDesc ||
          'Turn your TouchPoints into miles and enjoy more rewarding travel.',
      },
      {
        icon: 'donate',
        title: dict.campaignPayDonate || 'Donate your TouchPoints',
        description:
          dict.campaignPayDonateDesc ||
          'Support causes you care about by donating TouchPoints through ADCB Internet Banking.',
      },
      {
        icon: 'school',
        title:
          dict.campaignPaySchool || 'Pay school/college fees with TouchPoints',
        description:
          dict.campaignPaySchoolDesc ||
          'Use your TouchPoints to pay educational fees and manage expenses conveniently.',
      },
    ],
  },

  // FAQ - reuses FAQSection
  faq: {
    title: dict.faqTitle || 'Do you have any questions?',
    subtitle: dict.faqSubtitle || 'We are here to answer it',
  },

  // App download - UNIQUE campaign component
  appDownload: {
    title: dict.campaignAppDownloadTitle || 'Not an ADCB Customer?',
    description:
      dict.campaignAppDownloadDescription ||
      'Open an account through the ADCB Hayyak app in 3 simple steps and receive up to 200,000 TouchPoints.',
    phonePlaceholder: dict.campaignAppDownloadPlaceholder || '+971 00 000 0000',
    buttonText: dict.campaignAppDownloadButton || 'Submit',
    disclaimer:
      dict.campaignAppDownloadDisclaimer ||
      'This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.',
    phoneImage: '/download/download-app.png',
  },

  // How to earn - reuses HowToEarnSection with same images as home page
  howToEarn: {
    title: dict.campaignHowToEarnTitle || 'Other ways to earn\nTouchPoints',
    description:
      dict.campaignHowToEarnDescription ||
      "You earn points when you spend with your ADCB Debit or Credit Card, save with ADCB, finance through ADCB, and invest with us. You'll also get points for online banking, bill-pay and many other interactions with ADCB. You can find out in more detail how many TouchPoints each product entitles to earn by clicking on any of the product titles on the menu below.",
    cards: [
      {
        title: dict.campaignPersonalBanking || 'Personal Banking',
        image: '/howtoearn/personal-banking.png',
        gradient:
          'linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.6) 100%)',
        href: '/personal-banking',
      },
      {
        title: dict.campaignIslamicBanking || 'Islamic Banking',
        image: '/howtoearn/islamic-banking.png',
        gradient:
          'linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.6) 100%)',
        href: '/islamic-banking',
      },
      {
        title: dict.campaignElectronicChannels || 'Electronic Channels',
        image: '/howtoearn/electronic-channels.png',
        gradient:
          'linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.6) 100%)',
        href: '/electronic-channels',
      },
      {
        title: dict.campaignBuyTouchpoints || 'Buy TouchPoints',
        image: '/howtoearn/buy-touchpoints.png',
        gradient:
          'linear-gradient(135deg, rgba(255,91,81,0.9) 0%, rgba(255,91,81,0.9) 100%)',
        href: '/buy-touchpoints',
      },
    ],
  },
});

// Default export for static generation (uses English as default)
export const touchpointsMaxCampaign: CampaignConfig = getTouchpointsMaxCampaign(
  {}
);
