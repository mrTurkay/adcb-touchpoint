export const getBanners = (
  dict: Record<string, string>,
  lang: 'en' | 'ar' = 'en'
) => [
  {
    title: dict.talabatBannerTitle,
    description: dict.talabatBannerDescription,
    buttonText: dict.talabatBannerButton,
    backgroundImage: '/banners/talabat-banner.png',
    variant: 'image' as const,
  },
  {
    title: dict.appBannerTitle,
    description: dict.appBannerDescription,
    buttonText: dict.appBannerButton,
    backgroundGradient:
      'linear-gradient(102.3deg, #680C61 23%, #D10057 69.5%, #DF0041 82.86%, #FF5B51 107.75%)',
    phoneImage: '/banners/touchpoints-app-phone.png',
    variant: 'gradient' as const,
  },
  {
    title: dict.youPointsMaxTitle,
    description: dict.youPointsMaxDescription,
    buttonText: dict.youPointsMaxButton,
    backgroundImage: '/banners/YourPointsSection/Rectangle 240648509.png',
    phoneImage: '/banners/YourPointsSection/Rectangle 240648531.png',
    variant: 'white' as const,
    href: `/${lang}/campaigns/touchpoints-max`,
  },
];
