export const getHowToEarnCards = (
  dict: Record<string, string>,
  lang: string = 'en'
) => [
  {
    title: dict.howToEarnPersonalBanking,
    image: '/howtoearn/personal-banking.png',
    gradient:
      'linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.6) 100%)',
    href: `/${lang}/personal-banking`,
  },
  {
    title: dict.howToEarnIslamicBanking,
    image: '/howtoearn/islamic-banking.png',
    gradient:
      'linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.6) 100%)',
    href: `/${lang}/islamic-banking`,
  },
  {
    title: dict.howToEarnElectronicChannels,
    image: '/howtoearn/electronic-channels.png',
    gradient:
      'linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.6) 100%)',
    href: `/${lang}/electronic-channels`,
  },
  {
    title: dict.howToEarnBuyTouchpoints,
    image: '/howtoearn/buy-touchpoints.png',
    gradient:
      'linear-gradient(135deg, rgba(255,91,81,0.9) 0%, rgba(255,91,81,0.9) 100%)',
    href: `/${lang}/buy-touchpoints`,
  },
];
