// Campaign types that map to existing home page components

// Matches HeroSection's HeroBanner interface
export interface CampaignBanner {
  category: string;
  title: string;
  description: string;
  cta: string;
  bgImage: string;
  image?: string;
}

// Matches AwardWinningSection props
export interface CampaignInfoSection {
  title: string;
  description: string;
}

// Matches YouPointsMaxSection Banner interface
export interface CampaignExpandableBanner {
  title: string;
  description: string;
  buttonText: string;
  backgroundImage?: string;
  backgroundGradient?: string;
  phoneImage?: string;
  variant: 'image' | 'gradient' | 'white';
}

// Matches BonusCardsSectionProps cards
export interface CampaignBonusCard {
  badge: string;
  logo: string;
  image: string;
  partner: string;
  description: string;
}

// Matches HowToPayCard interface (image-based for home page)
export interface CampaignHowToPayCard {
  title: string;
  count: number;
  image: string;
  description?: string;
  gradient: string;
  size?: 'small' | 'medium' | 'large';
}

// Icon-based How to Pay card (for campaigns)
export interface CampaignHowToPayIconCard {
  icon: string;
  title: string;
  description: string;
}

// Matches HowToEarnCard interface
export interface CampaignHowToEarnCard {
  title: string;
  image: string;
  gradient: string;
  href?: string;
}

// Unique to campaigns - App download CTA
export interface AppDownloadSection {
  title: string;
  description: string;
  phonePlaceholder: string;
  buttonText: string;
  disclaimer: string;
  phoneImage: string;
}

export interface CampaignConfig {
  slug: string;
  active: boolean;
  startDate?: string;
  endDate?: string;

  // Sections to display (in order)
  sections: Array<
    | 'hero'
    | 'info'
    | 'expandableBanners'
    | 'bonusCards'
    | 'howToPay'
    | 'howToEarn'
    | 'faq'
    | 'appDownload'
  >;

  // Section content - matches existing component props
  hero?: {
    banners: CampaignBanner[];
  };

  info?: CampaignInfoSection;

  expandableBanners?: {
    banners: CampaignExpandableBanner[];
  };

  bonusCards?: {
    title: string;
    description: string;
    cards: CampaignHowToPayCard[];
  };

  howToPay?: {
    title: string;
    description: string;
    variant?: 'image' | 'icon'; // 'image' uses HowToPaySection, 'icon' uses HowToPayIconSection
    cards: CampaignHowToPayCard[] | CampaignHowToPayIconCard[];
  };

  howToEarn?: {
    title: string;
    description: string;
    cards: CampaignHowToEarnCard[];
  };

  faq?: {
    title: string;
    subtitle: string;
  };

  appDownload?: AppDownloadSection;
}
