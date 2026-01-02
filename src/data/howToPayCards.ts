export const getHowToPayCards = (dict: Record<string, string>) => [
  // Row 1 - 4 cards
  {
    title: dict.howToPayNearMe,
    count: 10,
    image: '/howtopay/near-me.png',
    gradient:
      'linear-gradient(135deg, rgba(255,91,81,0.9) 0%, rgba(255,91,81,0.9) 100%)',
    size: 'small' as const,
  },
  {
    title: dict.howToPayRealEstate,
    count: 1,
    image: '/howtopay/real-estate.png',
    gradient:
      'linear-gradient(135deg, rgba(119,158,203,0.7) 0%, rgba(119,158,203,0.7) 100%)',
    size: 'small' as const,
  },
  {
    title: dict.howToPayBillPayments,
    count: 10,
    image: '/howtopay/bill-payments.png',
    gradient:
      'linear-gradient(135deg, rgba(52,73,94,0.8) 0%, rgba(52,73,94,0.8) 100%)',
    size: 'small' as const,
  },
  {
    title: dict.howToPayCreditCard,
    count: 1,
    image: '/howtopay/credit-card-payments.png',
    gradient:
      'linear-gradient(135deg, rgba(189,195,199,0.7) 0%, rgba(189,195,199,0.7) 100%)',
    size: 'small' as const,
  },
  // Row 3 - 4 small cards
  {
    title: dict.howToPayEcommerce,
    count: 28,
    image: '/howtopay/ecommerce.png',
    gradient:
      'linear-gradient(135deg, rgba(44,62,80,0.8) 0%, rgba(44,62,80,0.8) 100%)',
    size: 'small' as const,
  },
  {
    title: dict.howToPaySchoolFees,
    count: 1,
    image: '/howtopay/school-fees.png',
    gradient:
      'linear-gradient(135deg, rgba(188,170,164,0.7) 0%, rgba(188,170,164,0.7) 100%)',
    size: 'small' as const,
  },
  {
    title: dict.howToPayInStore,
    count: 396,
    image: '/howtopay/in-store.png',
    gradient:
      'linear-gradient(135deg, rgba(120,111,166,0.8) 0%, rgba(120,111,166,0.8) 100%)',
    size: 'small' as const,
  },
  {
    title: dict.howToPayOffers,
    count: 10,
    image: '/howtopay/offers.png',
    gradient:
      'linear-gradient(135deg, rgba(191,144,0,0.8) 0%, rgba(191,144,0,0.8) 100%)',
    size: 'small' as const,
  },
  // Row 2-3 - Large card (Gift) + 4 small cards on the right
  {
    title: dict.howToPayGiftTouchpoints,
    count: 1,
    image: '/howtopay/gift.png',
    description: dict.howToPayGiftDescription,
    gradient:
      'linear-gradient(135deg, rgba(155,35,90,0.9) 0%, rgba(227,93,106,0.9) 100%)',
    size: 'large' as const,
  },
  {
    title: dict.howToPayConversion,
    count: 3,
    image: '/howtopay/conversion.png',
    gradient:
      'linear-gradient(135deg, rgba(150,40,27,0.9) 0%, rgba(231,76,60,0.9) 100%)',
    size: 'small' as const,
  },
  {
    title: dict.howToPayVoucher,
    count: 107,
    image: '/howtopay/voucher.png',
    gradient:
      'linear-gradient(135deg, rgba(174,182,191,0.7) 0%, rgba(174,182,191,0.7) 100%)',
    size: 'small' as const,
  },
  {
    title: dict.howToPayZakat,
    count: 6,
    image: '/howtopay/zakat.png',
    gradient:
      'linear-gradient(135deg, rgba(125,206,160,0.7) 0%, rgba(125,206,160,0.7) 100%)',
    size: 'small' as const,
  },
  {
    title: dict.howToPayBuy,
    count: 1,
    image: '/howtopay/buy.png',
    gradient:
      'linear-gradient(135deg, rgba(136,14,79,0.9) 0%, rgba(191,85,236,0.9) 100%)',
    size: 'small' as const,
  },
];
