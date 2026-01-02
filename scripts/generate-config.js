#!/usr/bin/env node

/**
 * Generate Config Script
 * Converts TypeScript data files to JSON configuration for static distribution
 *
 * Usage: node scripts/generate-config.js
 */

const fs = require('fs');
const path = require('path');

// Paths
const ROOT_DIR = path.resolve(__dirname, '..');
const SRC_DIR = path.join(ROOT_DIR, 'src');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const OUTPUT_DIR = path.join(PUBLIC_DIR, 'data');

// Ensure output directories exist
function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

// Read JSON file
function readJsonFile(relativePath) {
  const fullPath = path.join(SRC_DIR, relativePath);
  return JSON.parse(fs.readFileSync(fullPath, 'utf-8'));
}

// Write JSON file
function writeJsonFile(relativePath, data) {
  const fullPath = path.join(OUTPUT_DIR, relativePath);
  ensureDir(path.dirname(fullPath));
  fs.writeFileSync(fullPath, JSON.stringify(data, null, 2));
  console.log(`  ✓ ${relativePath}`);
}

// Helper: Transform image path from /path to images/path
function transformImagePath(imagePath) {
  if (!imagePath) return '';
  // Remove leading slash and prepend images/
  return imagePath.startsWith('/')
    ? `images${imagePath}`
    : `images/${imagePath}`;
}

// Helper: Generate URL slug from text
function generateSlug(text) {
  if (!text) return '';
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// Generate offers JSON - hardcoded from source data
function generateOffers(lang) {
  const offersData = [
    {
      badge: 'In store',
      logo: '/bonus-cards/city-centre-logo.png',
      image: '/offers/cards/Rectangle 9 (1).png',
      partner: 'Emirates Skywards',
      partnerAr: 'طيران الإمارات سكاي واردز',
      description: 'Convert 22,000 TouchPoints for 1,000 Skyward Miles',
      descriptionAr: 'حوّل 22,000 تاتش بوينتس مقابل 1,000 ميل سكاي واردز',
      category: 'Travel',
      location: 'Dubai',
      type: 'touchpoints',
      points: 22000,
      minPoints: 3334,
      aedValue: 20,
      offerTitle: 'Convert 22,000 TouchPoints for 1,000 Skyward Miles',
      offerDescription:
        'Emirates Skywards is a technology-driven travel rewards program offering integrated operations spanning global destinations.',
      coordinates: { lat: 25.2532, lng: 55.3657 },
      locations: {
        Dubai: [
          {
            address: '721 Hamdan Bin Mohammed Street, Al Danah',
            phone: '+971444001500',
          },
        ],
        'Abu Dhabi': [
          {
            address: '721 Hamdan Bin Mohammed Street, Al Danah',
            phone: '+971444001500',
          },
        ],
      },
      termsAndConditions:
        'Standard terms and conditions apply. Points are non-transferable.',
      hasCardOffer: true,
      cardOfferPercentage: '15%',
      cardOfferDescription: 'discount on all eyewear at Lenskart',
    },
    {
      badge: 'Online',
      logo: '/bonus-cards/mall-emirates-logo.png',
      image: '/offers/cards/Rectangle 10 (1).png',
      partner: 'Mall of the Emirates',
      partnerAr: 'مول الإمارات',
      description: 'Earn double TouchPoints on all purchases',
      descriptionAr: 'اكسب ضعف تاتش بوينتس على جميع المشتريات',
      category: 'Shopping',
      location: 'Dubai',
      type: 'touchpoints-max',
      points: 5000,
      coordinates: { lat: 25.1181, lng: 55.2006 },
    },
    {
      badge: 'In store',
      logo: '/bonus-cards/city-centre-logo.png',
      image: '/offers/cards/Rectangle 10 (2).png',
      partner: 'Reel Cinemas',
      partnerAr: 'ريل سينماز',
      description: 'Get 10% off on cinema tickets using TouchPoints',
      descriptionAr: 'احصل على خصم 10% على تذاكر السينما باستخدام تاتش بوينتس',
      category: 'Entertainment',
      location: 'Dubai',
      type: 'touchpoints',
      points: 3000,
      coordinates: { lat: 25.1972, lng: 55.2744 },
    },
    {
      badge: 'In store',
      logo: '/bonus-cards/city-centre-logo.png',
      image: '/offers/cards/Rectangle (1).png',
      partner: 'Emaar Entertainment',
      partnerAr: 'إعمار للترفيه',
      description: 'Exclusive offers on Dubai attractions',
      descriptionAr: 'عروض حصرية على معالم دبي السياحية',
      category: 'Entertainment',
      location: 'Dubai',
      type: 'touchpoints-max',
      points: 8000,
      coordinates: { lat: 25.1972, lng: 55.2796 },
    },
    {
      badge: 'In store',
      logo: '/bonus-cards/mall-emirates-logo.png',
      image: '/offers/cards/image 474 (1).png',
      partner: 'Nike',
      partnerAr: 'نايك',
      description: 'Earn points on sportswear purchases',
      descriptionAr: 'اكسب نقاط على مشتريات الملابس الرياضية',
      category: 'Shopping',
      location: 'Abu Dhabi',
      type: 'touchpoints',
      points: 4500,
      coordinates: { lat: 24.4949, lng: 54.403 },
    },
    {
      badge: 'Online',
      logo: '/bonus-cards/city-centre-logo.png',
      image: '/offers/cards/image 475.png',
      partner: 'City Centre',
      partnerAr: 'سيتي سنتر',
      description: '3x TouchPoints on food and entertainment',
      descriptionAr: '3 أضعاف تاتش بوينتس على الطعام والترفيه',
      category: 'Dining',
      location: 'Dubai',
      type: 'touchpoints-max',
      points: 6000,
      coordinates: { lat: 25.2522, lng: 55.3315 },
    },
    {
      badge: 'In store',
      logo: '/bonus-cards/city-centre-logo.png',
      image: '/offers/cards/image 482 (1).png',
      partner: 'Jashanmal',
      partnerAr: 'جاشنمال',
      description: 'Exclusive offers on electronics and home appliances',
      descriptionAr: 'عروض حصرية على الإلكترونيات والأجهزة المنزلية',
      category: 'Electronics',
      location: 'Sharjah',
      type: 'touchpoints',
      points: 7500,
      coordinates: { lat: 25.3463, lng: 55.4209 },
    },
    {
      badge: 'In store',
      logo: '/bonus-cards/mall-emirates-logo.png',
      image: '/offers/cards/image 482 (2).png',
      partner: 'Dibba Restaurants',
      partnerAr: 'مطاعم دبا',
      description: 'Dine and earn TouchPoints',
      descriptionAr: 'تناول الطعام واكسب تاتش بوينتس',
      category: 'Dining',
      location: 'Fujairah',
      type: 'touchpoints',
      points: 3500,
      coordinates: { lat: 25.6195, lng: 56.2634 },
    },
    {
      badge: 'In store',
      logo: '/bonus-cards/city-centre-logo.png',
      image: '/offers/cards/image 482 (3).png',
      partner: 'Ajman Food Partners',
      partnerAr: 'شركاء الطعام عجمان',
      description: 'Multiple dining options available',
      descriptionAr: 'خيارات طعام متعددة متاحة',
      category: 'Dining',
      location: 'Ajman',
      type: 'touchpoints-max',
      points: 4000,
      coordinates: { lat: 25.4052, lng: 55.5136 },
    },
    {
      badge: 'Online',
      logo: '/bonus-cards/city-centre-logo.png',
      image: '/offers/cards/image 483.png',
      partner: 'Al Dhaid Shopping',
      partnerAr: 'الذيد للتسوق',
      description: 'Shop and earn rewards',
      descriptionAr: 'تسوق واكسب المكافآت',
      category: 'Shopping',
      location: 'Sharjah',
      type: 'touchpoints',
      points: 5500,
      coordinates: { lat: 25.2884, lng: 55.8817 },
    },
    {
      badge: 'In store',
      logo: '/bonus-cards/city-centre-logo.png',
      image: '/offers/cards/1831f1dfd294f96cb12289c61bb54c31e7292a47.png',
      partner: 'Fujairah Attractions',
      partnerAr: 'معالم الفجيرة',
      description: 'Explore and earn using TouchPoints',
      descriptionAr: 'استكشف واكسب باستخدام تاتش بوينتس',
      category: 'Entertainment',
      location: 'Fujairah',
      type: 'touchpoints-max',
      points: 9000,
      coordinates: { lat: 25.1288, lng: 56.3265 },
    },
    {
      badge: 'In store',
      logo: '/bonus-cards/mall-emirates-logo.png',
      image: '/offers/cards/Rectangle 9 (1).png',
      partner: 'Dubai Marina Restaurants',
      partnerAr: 'مطاعم دبي مارينا',
      description: 'Luxury dining experiences with rewards',
      descriptionAr: 'تجارب طعام فاخرة مع المكافآت',
      category: 'Dining',
      location: 'Dubai',
      type: 'touchpoints',
      points: 6500,
      coordinates: { lat: 25.0757, lng: 55.1394 },
    },
  ];

  const items = offersData.map((offer, index) => ({
    id: `offer-${String(index + 1).padStart(3, '0')}`,
    badge:
      lang === 'ar'
        ? offer.badge === 'In store'
          ? 'في المتجر'
          : 'عبر الإنترنت'
        : offer.badge,
    logo: transformImagePath(offer.logo),
    image: transformImagePath(offer.image),
    partner: lang === 'ar' ? offer.partnerAr : offer.partner,
    description: lang === 'ar' ? offer.descriptionAr : offer.description,
    category: offer.category,
    location: offer.location,
    type: offer.type,
    points: offer.points,
    minPoints: offer.minPoints,
    aedValue: offer.aedValue,
    offerTitle: offer.offerTitle,
    offerDescription: offer.offerDescription,
    locations: offer.locations,
    coordinates: offer.coordinates,
    termsAndConditions: offer.termsAndConditions,
    hasCardOffer: offer.hasCardOffer,
    cardOfferPercentage: offer.cardOfferPercentage,
    cardOfferDescription: offer.cardOfferDescription,
  }));

  return { items };
}

// Generate partners JSON
function generatePartners(lang) {
  const partnersData = [
    {
      partner: 'Mall of the Emirates',
      partnerAr: 'مول الإمارات',
      logo: '/partners/mall-emirates.png',
      category: 'Shopping',
      location: 'Dubai',
      type: 'touchpoints-max',
      points: 5000,
      badge: '2 years left',
      badgeAr: 'سنتان متبقية',
      description: 'Convert 22,000 TouchPoints for 1,000 Skyward Miles',
      descriptionAr: 'حوّل 22,000 تاتش بوينتس مقابل 1,000 ميل سكاي واردز',
      offerDescription:
        "Mall of the Emirates is one of Dubai's premier shopping destinations featuring over 630 retail outlets.",
      locations: {
        Dubai: [
          { address: 'Sheikh Zayed Road, Al Barsha', phone: '+97144094000' },
        ],
      },
      hasRedeemSection: true,
      redeemTitle: 'Pay with TouchPoints',
      redeemDescription: '(Minimum 3,334 TPs, valued at AED 20)',
      earnBonus: 'Earn 1 bonus TouchPoint for every AED 1 spent',
    },
    {
      partner: 'Jazz Lounge',
      partnerAr: 'جاز لاونج',
      logo: '/partners/jazz-lounge.png',
      category: 'Dining',
      location: 'Dubai',
      type: 'touchpoints',
      points: 3500,
      badge: '2 years left',
      badgeAr: 'سنتان متبقية',
      description: 'Convert 22,000 TouchPoints for 1,000 Skyward Miles',
      descriptionAr: 'حوّل 22,000 تاتش بوينتس مقابل 1,000 ميل سكاي واردز',
      offerDescription:
        'Jazz Lounge offers a sophisticated dining experience with live music performances.',
      locations: {
        Dubai: [
          {
            address: 'Downtown Dubai, Sheikh Mohammed Bin Rashid Boulevard',
            phone: '+97143398888',
          },
        ],
      },
    },
    {
      partner: 'City Centre',
      partnerAr: 'سيتي سنتر',
      logo: '/partners/city-centre.png',
      category: 'Shopping',
      location: 'Dubai',
      type: 'touchpoints-max',
      points: 4500,
      badge: '2 years left',
      badgeAr: 'سنتان متبقية',
      description: 'Convert 22,000 TouchPoints for 1,000 Skyward Miles',
      descriptionAr: 'حوّل 22,000 تاتش بوينتس مقابل 1,000 ميل سكاي واردز',
      offerDescription:
        'City Centre is a family shopping destination with retail outlets, cinema, and entertainment.',
      locations: {
        Dubai: [
          { address: '8th Street, Port Saeed, Deira', phone: '+97142952000' },
        ],
      },
    },
    {
      partner: 'Hartmann Tresore',
      partnerAr: 'هارتمان تريزور',
      logo: '/partners/hartmann.png',
      category: 'Shopping',
      location: 'Dubai',
      type: 'touchpoints',
      points: 7500,
      badge: '2 years left',
      badgeAr: 'سنتان متبقية',
      description: 'Convert 22,000 TouchPoints for 1,000 Skyward Miles',
      descriptionAr: 'حوّل 22,000 تاتش بوينتس مقابل 1,000 ميل سكاي واردز',
      offerDescription:
        'Hartmann Tresore specializes in premium security solutions including safes and vaults.',
      locations: {
        Dubai: [
          {
            address: 'Dubai Investment Park, Street 42',
            phone: '+97148851234',
          },
        ],
      },
    },
    {
      partner: 'Emirates Skywards',
      partnerAr: 'طيران الإمارات سكاي واردز',
      logo: '/bonus-cards/city-centre-logo.png',
      category: 'Travel',
      location: 'Dubai',
      type: 'touchpoints',
      points: 22000,
      minPoints: 3334,
      aedValue: 20,
      badge: '2 years left',
      badgeAr: 'سنتان متبقية',
      description: 'Convert 22,000 TouchPoints for 1,000 Skyward Miles',
      descriptionAr: 'حوّل 22,000 تاتش بوينتس مقابل 1,000 ميل سكاي واردز',
      offerTitle: 'Emirates Skywards',
      offerDescription:
        'Emirates Skywards is the award-winning loyalty program of Emirates and flydubai.',
      locations: {
        Dubai: [
          {
            address: 'Emirates Head Office, Dubai Airport',
            phone: '+97142144444',
          },
        ],
      },
      termsAndConditions:
        'Convert TouchPoints to Skywards Miles at the rate of 22,000 TouchPoints for 1,000 Skywards Miles.',
      hasRedeemSection: true,
      redeemTitle: 'Pay with TouchPoints',
      redeemDescription: '(Minimum 3,334 TPs, valued at AED 20)',
      earnBonus: 'Earn 1 bonus TouchPoint for every AED 1 spent',
    },
    {
      partner: 'WHSmith',
      partnerAr: 'دبليو إتش سميث',
      logo: '/partners/wh-smith.png',
      category: 'Shopping',
      location: 'Dubai',
      type: 'touchpoints',
      points: 2500,
      badge: '2 years left',
      badgeAr: 'سنتان متبقية',
      description: 'Convert 22,000 TouchPoints for 1,000 Skyward Miles',
      descriptionAr: 'حوّل 22,000 تاتش بوينتس مقابل 1,000 ميل سكاي واردز',
      offerDescription:
        'WHSmith offers books, magazines, stationery, and travel essentials.',
      locations: {
        Dubai: [
          {
            address: 'Dubai International Airport, Terminal 3',
            phone: '+97142245555',
          },
        ],
      },
    },
    {
      partner: 'Cipriani',
      partnerAr: 'سيبرياني',
      logo: '/partners/cipriani.png',
      category: 'Dining',
      location: 'Abu Dhabi',
      type: 'touchpoints-max',
      points: 8500,
      badge: '2 years left',
      badgeAr: 'سنتان متبقية',
      description: 'Convert 22,000 TouchPoints for 1,000 Skyward Miles',
      descriptionAr: 'حوّل 22,000 تاتش بوينتس مقابل 1,000 ميل سكاي واردز',
      offerDescription:
        'Cipriani brings authentic Italian dining to Yas Island.',
      locations: {
        'Abu Dhabi': [
          { address: 'Yas Marina, Yas Island', phone: '+97126577111' },
        ],
      },
    },
    {
      partner: 'holidayme',
      partnerAr: 'هوليداي مي',
      logo: '/partners/holiday-me.png',
      category: 'Travel',
      location: 'Dubai',
      type: 'touchpoints',
      points: 15000,
      badge: '2 years left',
      badgeAr: 'سنتان متبقية',
      description: 'Convert 22,000 TouchPoints for 1,000 Skyward Miles',
      descriptionAr: 'حوّل 22,000 تاتش بوينتس مقابل 1,000 ميل سكاي واردز',
      offerDescription:
        'holidayme is an online travel platform offering holiday packages, hotels, and experiences.',
      locations: {
        Dubai: [
          {
            address: 'Online Platform - www.holidayme.com',
            phone: '+97144550000',
          },
        ],
      },
    },
    {
      partner: 'Zomato Gold',
      partnerAr: 'زوماتو جولد',
      logo: '/partners/zomato.png',
      category: 'Dining',
      location: 'Dubai',
      type: 'touchpoints',
      points: 5000,
      badge: '2 years left',
      badgeAr: 'سنتان متبقية',
      description: 'Convert 22,000 TouchPoints for 1,000 Skyward Miles',
      descriptionAr: 'حوّل 22,000 تاتش بوينتس مقابل 1,000 ميل سكاي واردز',
      offerDescription:
        'Zomato Gold offers exclusive dining benefits at premium restaurants.',
      locations: {
        Dubai: [
          {
            address: 'Available at 500+ restaurants across UAE',
            phone: '+97144449999',
          },
        ],
      },
    },
    {
      partner: 'Carrefour',
      partnerAr: 'كارفور',
      logo: '/bonus-cards/city-centre.png',
      category: 'Shopping',
      location: 'Dubai',
      type: 'touchpoints-max',
      points: 3000,
      badge: '2 years left',
      badgeAr: 'سنتان متبقية',
      description: 'Convert 22,000 TouchPoints for 1,000 Skyward Miles',
      descriptionAr: 'حوّل 22,000 تاتش بوينتس مقابل 1,000 ميل سكاي واردز',
      offerDescription:
        'Carrefour is your one-stop destination for groceries, electronics, home essentials, and more.',
      locations: {
        Dubai: [{ address: 'Mall of the Emirates', phone: '+97144094555' }],
      },
    },
    {
      partner: 'Spinneys',
      partnerAr: 'سبينيز',
      logo: '/bonus-cards/city-centre-logo.png',
      category: 'Shopping',
      location: 'Dubai',
      type: 'touchpoints',
      points: 2500,
      badge: '2 years left',
      badgeAr: 'سنتان متبقية',
      description: 'Convert 22,000 TouchPoints for 1,000 Skyward Miles',
      descriptionAr: 'حوّل 22,000 تاتش بوينتس مقابل 1,000 ميل سكاي واردز',
      offerDescription:
        'Spinneys is a premium supermarket chain offering high-quality groceries.',
      locations: {
        Dubai: [{ address: 'Umm Suqeim, Beach Road', phone: '+97143946808' }],
      },
    },
  ];

  const items = partnersData.map((partner, index) => ({
    id: `partner-${String(index + 1).padStart(3, '0')}`,
    slug: generateSlug(partner.partner),
    badge: lang === 'ar' ? partner.badgeAr : partner.badge,
    logo: transformImagePath(partner.logo),
    image: '',
    partner: lang === 'ar' ? partner.partnerAr : partner.partner,
    description: lang === 'ar' ? partner.descriptionAr : partner.description,
    category: partner.category,
    location: partner.location,
    type: partner.type,
    points: partner.points,
    minPoints: partner.minPoints,
    aedValue: partner.aedValue,
    offerTitle: partner.offerTitle,
    offerDescription: partner.offerDescription,
    locations: partner.locations,
    termsAndConditions: partner.termsAndConditions,
    hasRedeemSection: partner.hasRedeemSection,
    redeemTitle: partner.redeemTitle,
    redeemDescription: partner.redeemDescription,
    earnBonus: partner.earnBonus,
  }));

  return { items };
}

// Generate simple partners list
function generateSimplePartners(lang) {
  const partners = [
    {
      name: 'Mall of the Emirates',
      nameAr: 'مول الإمارات',
      logo: 'images/partners/mall-emirates.png',
    },
    {
      name: 'Jazz Lounge',
      nameAr: 'جاز لاونج',
      logo: 'images/partners/jazz-lounge.png',
    },
    {
      name: 'City Centre',
      nameAr: 'سيتي سنتر',
      logo: 'images/partners/city-centre.png',
    },
    {
      name: 'Hartmann',
      nameAr: 'هارتمان',
      logo: 'images/partners/hartmann.png',
    },
    {
      name: 'WHSmith',
      nameAr: 'دبليو إتش سميث',
      logo: 'images/partners/wh-smith.png',
    },
    {
      name: 'Cipriani',
      nameAr: 'سيبرياني',
      logo: 'images/partners/cipriani.png',
    },
    {
      name: 'holidayme',
      nameAr: 'هوليداي مي',
      logo: 'images/partners/holiday-me.png',
    },
  ];

  return {
    items: partners.map(p => ({
      name: lang === 'ar' ? p.nameAr : p.name,
      logo: p.logo,
    })),
  };
}

// Generate banners JSON
function generateBanners(lang) {
  const dict = readJsonFile(`dictionaries/${lang}.json`);

  const items = [
    {
      id: 'banner-001',
      category: dict.banner1Category,
      title: dict.banner1Title,
      description: dict.banner1Description,
      cta: dict.banner1CTA,
      image: 'images/banner-phone.png',
      bgImage: 'images/banner-bg-1.jpg',
      variant: 'image',
    },
    {
      id: 'banner-002',
      category: dict.banner2Category,
      title: dict.banner2Title,
      description: dict.banner2Description,
      cta: dict.banner2CTA,
      bgImage: 'images/banner-bg-2.jpg',
      variant: 'gradient',
    },
    {
      id: 'banner-003',
      category: dict.banner3Category,
      title: dict.banner3Title,
      description: dict.banner3Description,
      cta: dict.banner3CTA,
      bgImage: 'images/banner-bg-1.jpg',
      variant: 'image',
    },
    {
      id: 'banner-004',
      category: dict.banner4Category,
      title: dict.banner4Title,
      description: '',
      cta: dict.banner4CTA,
      bgImage: 'images/banners/touchpoints-max.png',
      variant: 'white',
    },
  ];

  return { items };
}

// Generate journey cards JSON
function generateJourneyCards(lang) {
  const dict = readJsonFile(`dictionaries/${lang}.json`);

  const items = [
    {
      id: 'journey-001',
      icon: 'images/icons/journey/Wallet.svg',
      title: dict.journeyCard1Title,
      description: dict.journeyCard1Description,
    },
    {
      id: 'journey-002',
      icon: 'images/icons/journey/Utilties.svg',
      title: dict.journeyCard2Title,
      description: dict.journeyCard2Description,
    },
    {
      id: 'journey-003',
      icon: 'images/icons/journey/Offers.svg',
      title: dict.journeyCard3Title,
      description: dict.journeyCard3Description,
    },
    {
      id: 'journey-004',
      icon: 'images/icons/journey/Calendar.svg',
      title: dict.journeyCard4Title,
      description: dict.journeyCard4Description,
    },
    {
      id: 'journey-005',
      icon: 'images/icons/journey/Apply.svg',
      title: dict.journeyCard5Title,
      description: dict.journeyCard5Description,
    },
    {
      id: 'journey-006',
      icon: 'images/icons/journey/CreditCard other bank.svg',
      title: dict.journeyCard6Title,
      description: dict.journeyCard6Description,
    },
    {
      id: 'journey-007',
      icon: 'images/icons/journey/India Online.svg',
      title: dict.journeyCard7Title,
      description: dict.journeyCard7Description,
    },
    {
      id: 'journey-008',
      icon: 'images/icons/journey/Loans&Finances.svg',
      title: dict.journeyCard8Title,
      description: dict.journeyCard8Description,
    },
  ];

  return { items };
}

// Generate how-to-pay cards JSON
function generateHowToPay(lang) {
  const dict = readJsonFile(`dictionaries/${lang}.json`);

  const items = [
    {
      id: 'pay-001',
      title: dict.howToPayNearMe,
      bgImage: 'images/howtopay/near-me.png',
      size: 'small',
    },
    {
      id: 'pay-002',
      title: dict.howToPayRealEstate,
      bgImage: 'images/howtopay/real-estate.png',
      size: 'small',
    },
    {
      id: 'pay-003',
      title: dict.howToPayBillPayments,
      bgImage: 'images/howtopay/bill-payments.png',
      size: 'large',
    },
    {
      id: 'pay-004',
      title: dict.howToPayCreditCard,
      bgImage: 'images/howtopay/credit-card-payments.png',
      size: 'small',
    },
    {
      id: 'pay-005',
      title: dict.howToPayEcommerce,
      bgImage: 'images/howtopay/ecommerce.png',
      size: 'large',
    },
    {
      id: 'pay-006',
      title: dict.howToPaySchoolFees,
      bgImage: 'images/howtopay/school-fees.png',
      size: 'small',
    },
    {
      id: 'pay-007',
      title: dict.howToPayInStore,
      bgImage: 'images/howtopay/in-store.png',
      size: 'small',
    },
    {
      id: 'pay-008',
      title: dict.howToPayOffers,
      bgImage: 'images/howtopay/near-me.png',
      size: 'small',
    },
    {
      id: 'pay-009',
      title: dict.howToPayGiftTouchpoints,
      bgImage: 'images/howtopay/gift.png',
      size: 'large',
    },
    {
      id: 'pay-010',
      title: dict.howToPayConversion,
      bgImage: 'images/howtopay/conversion.png',
      size: 'small',
    },
    {
      id: 'pay-011',
      title: dict.howToPayVoucher,
      bgImage: 'images/howtopay/voucher.png',
      size: 'small',
    },
    {
      id: 'pay-012',
      title: dict.howToPayZakat,
      bgImage: 'images/howtopay/zakat.png',
      size: 'small',
    },
    {
      id: 'pay-013',
      title: dict.howToPayBuy,
      bgImage: 'images/howtopay/buy.png',
      size: 'large',
    },
  ];

  return { items };
}

// Generate how-to-earn cards JSON
function generateHowToEarn(lang) {
  const dict = readJsonFile(`dictionaries/${lang}.json`);

  const items = [
    {
      id: 'earn-001',
      title: dict.howToEarnPersonalBanking,
      description: '',
      image: 'images/howtoearn/personal-banking.png',
      href: `/${lang}/personal-banking`,
    },
    {
      id: 'earn-002',
      title: dict.howToEarnIslamicBanking,
      description: '',
      image: 'images/howtoearn/islamic-banking.png',
      href: `/${lang}/islamic-banking`,
    },
    {
      id: 'earn-003',
      title: dict.howToEarnElectronicChannels,
      description: '',
      image: 'images/howtoearn/electronic-channels.png',
      href: `/${lang}/electronic-channels`,
    },
    {
      id: 'earn-004',
      title: dict.howToEarnBuyTouchpoints,
      description: '',
      image: 'images/howtoearn/buy-touchpoints.png',
      href: `/${lang}/buy-touchpoints`,
    },
  ];

  return { items };
}

// Generate bonus cards JSON
function generateBonusCards(lang) {
  const dict = readJsonFile(`dictionaries/${lang}.json`);

  const items = [
    {
      id: 'bonus-001',
      logo: 'images/bonus-cards/city-centre-logo.png',
      image: 'images/bonus-cards/city-centre.png',
      title: dict.bonusCardPartner,
      description: dict.bonusCardDescription,
    },
    {
      id: 'bonus-002',
      logo: 'images/bonus-cards/mall-emirates-logo.png',
      image: 'images/bonus-cards/mall-emirates.png',
      title: lang === 'ar' ? 'مول الإمارات' : 'Mall of the Emirates',
      description:
        lang === 'ar'
          ? 'اكسب ضعف النقاط على جميع المشتريات'
          : 'Earn double points on all purchases',
    },
    {
      id: 'bonus-003',
      logo: 'images/bonus-cards/city-centre-logo.png',
      image: 'images/bonus-cards/city-centre.png',
      title: lang === 'ar' ? 'سيتي سنتر' : 'City Centre',
      description:
        lang === 'ar'
          ? '3 أضعاف تاتش بوينتس على الترفيه'
          : '3x TouchPoints on entertainment',
    },
    {
      id: 'bonus-004',
      logo: 'images/bonus-cards/city-centre-logo.png',
      image: 'images/bonus-cards/pizza.png',
      title: lang === 'ar' ? 'بيتزا هت' : 'Pizza Hut',
      description:
        lang === 'ar'
          ? 'توصيل مجاني مع تاتش بوينتس'
          : 'Free delivery with TouchPoints',
    },
  ];

  return { items };
}

// Generate FAQ JSON
function generateFAQ(lang) {
  const dict = readJsonFile(`dictionaries/${lang}.json`);

  const items = [
    {
      id: 'faq-001',
      question: dict.faqQuestion1,
      answer: '',
    },
    {
      id: 'faq-002',
      question: dict.faqQuestion2,
      answer: dict.faqAnswer2,
      steps: [
        { title: dict.faqStep1, description: '' },
        { title: dict.faqStep2, description: '' },
        { title: dict.faqStep3, description: '' },
        { title: dict.faqStep4, description: '' },
        { title: dict.faqStep5, description: '' },
      ],
      linkText: dict.faqLinkText,
      linkUrl: '/partners',
    },
    {
      id: 'faq-003',
      question: dict.faqQuestion3,
      answer: '',
    },
  ];

  return { items };
}

// Generate map locations JSON
function generateMapLocations(lang) {
  const dict = readJsonFile(`dictionaries/${lang}.json`);

  const categories = [
    dict.mapCategoryAll,
    dict.mapCategoryDining,
    dict.mapCategoryCinema,
    dict.mapCategoryAttractions,
    dict.mapCategoryShopping,
    dict.mapCategorySales,
    dict.mapCategorySport,
    dict.mapCategoryLuggage,
    dict.mapCategoryJewellery,
  ];

  const items = [
    {
      id: 'loc-001',
      name: dict.mapLocationEmiratesTitle,
      description: dict.mapLocationEmiratesDescription,
      category: 'Travel',
      image: 'images/map-locations/parent.png',
      logo: 'images/map-locations/emirates-skywards.png',
      coordinates: { lat: 25.2532, lng: 55.3657 },
    },
    {
      id: 'loc-002',
      name: dict.mapLocationMallEmiratesTitle,
      description: dict.mapLocationMallEmiratesDescription,
      category: 'Shopping',
      image: 'images/map-locations/parent.png',
      logo: 'images/partners/mall-emirates.png',
      coordinates: { lat: 25.1181, lng: 55.2006 },
    },
    {
      id: 'loc-003',
      name: dict.mapLocationReelTitle,
      description: dict.mapLocationReelDescription,
      category: 'Cinema',
      image: 'images/map-locations/parent.png',
      logo: 'images/partners/reel.png',
      coordinates: { lat: 25.1972, lng: 55.2744 },
    },
    {
      id: 'loc-004',
      name: dict.mapLocationEmaarTitle,
      description: dict.mapLocationEmaarDescription,
      category: 'Attractions',
      image: 'images/map-locations/parent.png',
      logo: 'images/partners/emaar.png',
      coordinates: { lat: 25.1972, lng: 55.2796 },
    },
    {
      id: 'loc-005',
      name: dict.mapLocationNikeTitle,
      description: dict.mapLocationNikeDescription,
      category: 'Shopping',
      image: 'images/map-locations/parent.png',
      logo: 'images/partners/nike.png',
      coordinates: { lat: 24.4949, lng: 54.403 },
    },
    {
      id: 'loc-006',
      name: dict.mapLocationCityCentreTitle,
      description: dict.mapLocationCityCentreDescription,
      category: 'Dining',
      image: 'images/map-locations/parent.png',
      logo: 'images/partners/city-centre.png',
      coordinates: { lat: 25.2522, lng: 55.3315 },
    },
  ];

  return { items, categories };
}

// Generate calculator JSON
function generateCalculator(lang) {
  const dict = readJsonFile(`dictionaries/${lang}.json`);

  return {
    products: [
      dict.calculatorModalProductCASA,
      dict.calculatorModalProductCards,
      dict.calculatorModalProductLoans,
      dict.calculatorModalProductElectronicChannels,
    ],
    cardTypes: [dict.calculatorModalDebitCard, dict.calculatorModalCreditCard],
    creditCards: [
      {
        id: 'infinite',
        name: 'ADCB TouchPoints Infinite Credit Card',
        rate: 0.77,
      },
      {
        id: 'titanium',
        name: 'ADCB TouchPoints Titanium Credit Card',
        rate: 0.65,
      },
      { id: 'lulu', name: 'ADCB Lulu Platinum Credit Card', rate: 0.55 },
      { id: 'traveller', name: 'ADCB Traveller Credit Card', rate: 0.5 },
      { id: 'betaqti', name: 'ADCB Betaqti Credit Card', rate: 0.45 },
    ],
    debitCards: [
      {
        id: 'touchpoints-debit',
        name: 'ADCB TouchPoints Debit Card',
        rate: 0.35,
      },
      { id: 'signature-debit', name: 'ADCB Signature Debit Card', rate: 0.3 },
      { id: 'standard-debit', name: 'ADCB Standard Debit Card', rate: 0.25 },
    ],
    productRates: {
      CASA: 0.2,
      Cards: 0,
      Loans: 0.3,
      'Electronic Channels': 0.15,
    },
  };
}

// Generate personal banking JSON
function generatePersonalBanking(lang) {
  const isArabic = lang === 'ar';

  return {
    hero: {
      title: isArabic ? 'الخدمات المصرفية الشخصية' : 'Personal Banking',
      subtitle: isArabic
        ? 'تسوق بذكاء واكسب تاتش بوينتس على كل عملية شراء في أفضل المتاجر الإماراتية.'
        : 'Shop smarter and earn TouchPoints on every purchase across top UAE stores.',
    },
    tabs: [
      { id: 'cards', label: isArabic ? 'البطاقات' : 'Cards' },
      { id: 'loans', label: isArabic ? 'القروض' : 'Loans' },
      {
        id: 'casa',
        label: isArabic
          ? 'الحساب الجاري وحساب التوفير'
          : 'Current Account and Savings Account (CASA)',
      },
    ],
    tables: {
      cards: {
        columns: [
          { key: 'product', header: isArabic ? 'منتج ADCB' : 'ADCB Product' },
          {
            key: 'awardedOn',
            header: isArabic
              ? 'تاتش بوينتس تُمنح على'
              : 'TouchPoints Awarded on',
          },
          {
            key: 'earnedUpTo',
            header: isArabic
              ? 'تاتش بوينتس المكتسبة حتى'
              : 'TouchPoints Earned up to',
          },
          {
            key: 'monthlyBonus',
            header: isArabic
              ? 'تاتش بوينتس الشهرية الإضافية'
              : 'Monthly Bonus TouchPoints',
          },
          { key: 'cap', header: isArabic ? 'الحد الأقصى' : 'Cap' },
        ],
        rows: [
          {
            cells: [
              {
                subtitle: isArabic ? 'بطاقات ائتمان' : 'Credit Cards',
                value: isArabic
                  ? 'البطاقات الكلاسيكية/العادية'
                  : 'Classic/Standard Cards',
              },
              {
                subtitle: isArabic ? 'المشتريات المحلية' : 'Retail',
                value: isArabic ? 'المشتريات' : 'Purchases',
              },
              {
                subtitle: isArabic ? 'المشتريات المحلية' : 'Retail Purchases',
                value: isArabic
                  ? 'اكسب 0.5 تاتش بوينت لكل 1 درهم'
                  : 'Earn 0.5 TouchPoints for every AED 1',
              },
              {
                value: isArabic
                  ? '5,000 تاتش بوينت عند إنفاق 5,000 درهم.'
                  : '5,000 TouchPoints when you spend AED5,000.',
              },
              { value: isArabic ? 'لا' : 'No' },
            ],
          },
          {
            cells: [
              {
                subtitle: isArabic ? 'بطاقات ائتمان' : 'Credit Cards',
                value: isArabic ? 'البطاقات الذهبية' : 'Gold Cards',
              },
              {
                subtitle: isArabic ? 'المشتريات المحلية' : 'Retail',
                value: isArabic ? 'المشتريات' : 'Purchases',
              },
              {
                subtitle: isArabic ? 'المشتريات المحلية' : 'Retail Purchases',
                value: isArabic
                  ? 'اكسب 0.5 تاتش بوينت لكل 1 درهم'
                  : 'Earn 0.5 TouchPoints for every AED 1',
              },
              {
                value: isArabic
                  ? '5,000 تاتش بوينت عند إنفاق 5,000 درهم.'
                  : '5,000 TouchPoints when you spend AED5,000.',
              },
              { value: isArabic ? 'لا' : 'No' },
            ],
          },
          {
            cells: [
              {
                subtitle: isArabic ? 'بطاقات ائتمان' : 'Credit Cards',
                value: isArabic
                  ? 'بطاقات بلاتينيوم والتميز'
                  : 'Platinum and Excellency Cards',
              },
              {
                subtitle: isArabic ? 'المشتريات المحلية' : 'Retail',
                value: isArabic ? 'المشتريات' : 'Purchases',
              },
              {
                subtitle: isArabic ? 'المشتريات المحلية' : 'Retail Purchases',
                value: isArabic
                  ? 'اكسب 0.5 تاتش بوينت لكل 1 درهم'
                  : 'Earn 0.5 TouchPoints for every AED 1',
              },
              {
                value: isArabic
                  ? '5,000 تاتش بوينت عند إنفاق 5,000 درهم.'
                  : '5,000 TouchPoints when you spend AED5,000.',
              },
              { value: isArabic ? 'لا' : 'No' },
            ],
          },
          {
            cells: [
              {
                subtitle: isArabic ? 'بطاقات ائتمان' : 'Credit Cards',
                value: isArabic
                  ? 'بطاقات فيزا إنفينيت للتميز'
                  : 'Excellency Visa Infinite Cards',
              },
              {
                subtitle: isArabic ? 'فاتورة المرافق' : 'Utility Bill',
                value: isArabic ? 'المدفوعات' : 'Payments',
              },
              {
                subtitle: isArabic ? 'المشتريات المحلية' : 'Retail Purchases',
                value: isArabic
                  ? 'اكسب 0.5 تاتش بوينت لكل 1 درهم'
                  : 'Earn 0.5 TouchPoints for every AED 1',
              },
              {
                value: isArabic
                  ? '5,000 تاتش بوينت عند إنفاق 5,000 درهم.'
                  : '5,000 TouchPoints when you spend AED5,000.',
              },
              { value: isArabic ? '3,500 كل شهر' : '3,500 every month' },
            ],
          },
          {
            cells: [
              {
                subtitle: isArabic ? 'بطاقات ائتمان' : 'Credit Cards',
                value: isArabic ? 'ADCB بطاقتي' : 'ADCB Betaqti',
              },
              {
                subtitle: isArabic ? 'فاتورة المرافق' : 'Utility Bill',
                value: isArabic ? 'المدفوعات' : 'Payments',
              },
              {
                subtitle: isArabic ? 'المشتريات المحلية' : 'Retail Purchases',
                value: isArabic
                  ? 'اكسب 0.5 تاتش بوينت لكل 1 درهم'
                  : 'Earn 0.5 TouchPoints for every AED 1',
              },
              {
                value: isArabic
                  ? '5,000 تاتش بوينت عند إنفاق 5,000 درهم.'
                  : '5,000 TouchPoints when you spend AED5,000.',
              },
              { value: isArabic ? '3,500 كل شهر' : '3,500 every month' },
            ],
          },
        ],
      },
      loans: {
        columns: [
          { key: 'product', header: isArabic ? 'منتج ADCB' : 'ADCB Product' },
          {
            key: 'awardedOn',
            header: isArabic
              ? 'تاتش بوينتس تُمنح على'
              : 'TouchPoints Awarded on',
          },
          {
            key: 'earnedUpTo',
            header: isArabic
              ? 'تاتش بوينتس المكتسبة حتى'
              : 'TouchPoints Earned up to',
          },
          {
            key: 'monthlyBonus',
            header: isArabic
              ? 'تاتش بوينتس الشهرية الإضافية'
              : 'Monthly Bonus TouchPoints',
          },
          { key: 'cap', header: isArabic ? 'الحد الأقصى' : 'Cap' },
        ],
        rows: [
          {
            cells: [
              {
                subtitle: isArabic ? 'القروض' : 'Loans',
                value: isArabic ? 'القرض الشخصي' : 'Personal Loan',
              },
              {
                subtitle: isArabic ? 'مبلغ القرض' : 'Loan Amount',
                value: isArabic ? 'المبلغ الممول' : 'Amount Financed',
              },
              {
                subtitle: isArabic ? 'تاتش بوينت لكل درهم' : 'TP per AED',
                value: isArabic
                  ? '1 تاتش بوينت لكل 100 درهم'
                  : '1 TP per AED 100 financed',
              },
              { value: '-' },
              {
                value: isArabic
                  ? '50,000 تاتش بوينت لمرة واحدة'
                  : '50,000 TP one-time',
              },
            ],
          },
          {
            cells: [
              {
                subtitle: isArabic ? 'القروض' : 'Loans',
                value: isArabic ? 'قرض السيارة' : 'Auto Loan',
              },
              {
                subtitle: isArabic ? 'مبلغ القرض' : 'Loan Amount',
                value: isArabic ? 'المبلغ الممول' : 'Amount Financed',
              },
              {
                subtitle: isArabic ? 'تاتش بوينت لكل درهم' : 'TP per AED',
                value: isArabic
                  ? '1 تاتش بوينت لكل 100 درهم'
                  : '1 TP per AED 100 financed',
              },
              { value: '-' },
              {
                value: isArabic
                  ? '50,000 تاتش بوينت لمرة واحدة'
                  : '50,000 TP one-time',
              },
            ],
          },
          {
            cells: [
              {
                subtitle: isArabic ? 'القروض' : 'Loans',
                value: isArabic ? 'الرهن العقاري' : 'Mortgage',
              },
              {
                subtitle: isArabic ? 'مبلغ القرض' : 'Loan Amount',
                value: isArabic ? 'المبلغ الممول' : 'Amount Financed',
              },
              {
                subtitle: isArabic ? 'تاتش بوينت لكل درهم' : 'TP per AED',
                value: isArabic
                  ? '1 تاتش بوينت لكل 200 درهم'
                  : '1 TP per AED 200 financed',
              },
              { value: '-' },
              {
                value: isArabic
                  ? '100,000 تاتش بوينت لمرة واحدة'
                  : '100,000 TP one-time',
              },
            ],
          },
        ],
      },
      casa: {
        columns: [
          { key: 'product', header: isArabic ? 'منتج ADCB' : 'ADCB Product' },
          {
            key: 'awardedOn',
            header: isArabic
              ? 'تاتش بوينتس تُمنح على'
              : 'TouchPoints Awarded on',
          },
          {
            key: 'earnedUpTo',
            header: isArabic
              ? 'تاتش بوينتس المكتسبة حتى'
              : 'TouchPoints Earned up to',
          },
          {
            key: 'monthlyBonus',
            header: isArabic
              ? 'تاتش بوينتس الشهرية الإضافية'
              : 'Monthly Bonus TouchPoints',
          },
          { key: 'cap', header: isArabic ? 'الحد الأقصى' : 'Cap' },
        ],
        rows: [
          {
            cells: [
              {
                subtitle: isArabic ? 'الحسابات' : 'Accounts',
                value: isArabic ? 'الحساب الجاري' : 'Current Account',
              },
              {
                subtitle: isArabic ? 'متوسط الرصيد' : 'Average Balance',
                value: isArabic ? 'الرصيد الشهري' : 'Monthly Balance',
              },
              {
                subtitle: isArabic ? 'تاتش بوينت لكل درهم' : 'TP per AED',
                value: isArabic
                  ? '1 تاتش بوينت لكل 1,000 درهم'
                  : '1 TP per AED 1,000 balance',
              },
              { value: isArabic ? '100 تاتش بوينت' : '100 TP' },
              {
                value: isArabic
                  ? '1,000 تاتش بوينت شهرياً'
                  : '1,000 TP per month',
              },
            ],
          },
          {
            cells: [
              {
                subtitle: isArabic ? 'الحسابات' : 'Accounts',
                value: isArabic ? 'حساب التوفير' : 'Savings Account',
              },
              {
                subtitle: isArabic ? 'متوسط الرصيد' : 'Average Balance',
                value: isArabic ? 'الرصيد الشهري' : 'Monthly Balance',
              },
              {
                subtitle: isArabic ? 'تاتش بوينت لكل درهم' : 'TP per AED',
                value: isArabic
                  ? '1 تاتش بوينت لكل 500 درهم'
                  : '1 TP per AED 500 balance',
              },
              { value: isArabic ? '200 تاتش بوينت' : '200 TP' },
              {
                value: isArabic
                  ? '2,000 تاتش بوينت شهرياً'
                  : '2,000 TP per month',
              },
            ],
          },
          {
            cells: [
              {
                subtitle: isArabic ? 'الحسابات' : 'Accounts',
                value: isArabic ? 'الوديعة لأجل' : 'Time Deposit',
              },
              {
                subtitle: isArabic ? 'مبلغ الإيداع' : 'Deposit',
                value: isArabic ? 'المبلغ المودع' : 'Amount Deposited',
              },
              {
                subtitle: isArabic ? 'تاتش بوينت لكل درهم' : 'TP per AED',
                value: isArabic
                  ? '1 تاتش بوينت لكل 200 درهم'
                  : '1 TP per AED 200 deposited',
              },
              { value: '-' },
              {
                value: isArabic
                  ? '5,000 تاتش بوينت لكل إيداع'
                  : '5,000 TP per deposit',
              },
            ],
          },
        ],
      },
    },
    notes: isArabic
      ? '**في أي شهر معين، يحق لحامل البطاقة الحصول على تاتش بوينتس للمعاملات التي تتم حتى حد الائتمان المخصص على البطاقة. المعاملات التي تتجاوز حد الائتمان المخصص للبطاقة لن تكون مؤهلة لكسب تاتش بوينتس خلال ذلك الشهر.\n\n*المعاملة الخارجية تعني الدفع الذي يتم في الخارج بالعملة الأجنبية. لن يتم كسب تاتش بوينتس للمشتريات التي تتم داخل الإمارات باستخدام بطاقات الخصم. للمعاملات الأخرى غير المؤهلة لتاتش بوينتس، يرجى الرجوع إلى الجدول ب من الشروط والأحكام انقر هنا'
      : '**In any given month, a Cardholder shall only be entitled to TouchPoints for transactions carried out up to the extent of the assigned Credit Limit on the Card. Transactions exceeding the assigned Credit Limit of the Card shall not be entitled to earn TouchPoints during that month.\n\n*Overseas transaction means a payment made overseas in foreign currency. TouchPoints will not be earned for purchases made within the UAE using Debit Cards. For other specific transactions not eligible for TouchPoints, please refer to Schedule B of Terms and Conditions click here',
    disclaimer: isArabic
      ? 'المشاركة في برنامج تاتش بوينتس وفقاً لتقدير ADCB وحده، وفقاً لشروط وأحكام الخدمات المصرفية الإسلامية للأفراد من ADCB وبناءً على تقديم الوثائق المقبولة لدى ADCB للخدمات المصرفية الإسلامية. يجوز لـ ADCB للخدمات المصرفية الإسلامية تعديل شروط وأحكام برنامج تاتش بوينتس من وقت لآخر وفقاً لتقديرها الخاص. للحصول على معلومات مفصلة، يرجى طلب نسخة من شروط وأحكام برنامج تاتش بوينتس من أي فرع من فروع ADCB للخدمات المصرفية الإسلامية أو انقر هنا.'
      : "Participation in the TouchPoints Program is at the sole discretion of ADCB, on ADCB's Islamic Banking Consumer Terms And Conditions and upon submission of documentation acceptable to ADCB Islamic Banking. Terms and Conditions of the TouchPoints Program may be amended by ADCB Islamic Banking from time to time at its sole discretion. For detailed information please request for a copy of the Terms and Conditions of the TouchPoints Program from any branch of ADCB Islamic Banking or click here.",
  };
}

// Generate Islamic Banking page data
function generateIslamicBanking(lang) {
  const isArabic = lang === 'ar';

  return {
    hero: {
      title: isArabic ? 'الخدمات المصرفية الإسلامية' : 'Islamic Banking',
      subtitle: isArabic
        ? 'تسوق بذكاء واكسب تاتش بوينتس على كل عملية شراء في أفضل المتاجر الإماراتية.'
        : 'Shop smarter and earn TouchPoints on every purchase across top UAE stores.',
    },
    tabs: [
      {
        id: 'islamicFinances',
        label: isArabic ? 'التمويل الإسلامي' : 'Islamic Finances',
      },
      {
        id: 'islamicCards',
        label: isArabic ? 'البطاقات الإسلامية' : 'Islamic Cards',
      },
      {
        id: 'islamicSavings',
        label: isArabic
          ? 'حسابات التوفير الإسلامية'
          : 'Islamic Savings Accounts',
      },
    ],
    tables: {
      islamicFinances: {
        columns: [
          { key: 'product', header: isArabic ? 'المنتج' : 'Asset Product' },
          {
            key: 'awardedOn',
            header: isArabic
              ? 'تاتش بوينتس تُمنح على'
              : 'TouchPoints Awarded on',
          },
          {
            key: 'earnedUpTo',
            header: isArabic
              ? 'تاتش بوينتس المكتسبة حتى'
              : 'TouchPoints Earned up to',
          },
          { key: 'cap', header: isArabic ? 'الحد الأقصى' : 'Cap' },
        ],
        rows: [
          {
            cells: [
              { value: isArabic ? 'التمويل الشخصي' : 'Personal Finance' },
              {
                value: isArabic
                  ? 'سيتم كسب تاتش بوينتس عند مبلغ التمويل (أكثر من 10,000 درهم)'
                  : 'TouchPoints will be earned when\nFinance Amount (AED10,000 above)',
              },
              {
                value: isArabic
                  ? 'تاتش بوينتس المكتسبة لكل 1,000 درهم'
                  : 'TouchPoints Earned\nfor every AED1,000',
              },
              { value: '75,000' },
            ],
          },
          {
            cells: [
              { value: '' },
              {
                value: isArabic
                  ? '> 10,000 إلى 150,000'
                  : '> 10,000 to 150,000',
              },
              { value: '100' },
              { value: '' },
            ],
          },
          {
            cells: [
              { value: '' },
              { value: isArabic ? '> 150,000' : '> 150,000' },
              { value: '100' },
              { value: '' },
            ],
          },
        ],
      },
      islamicCards: {
        columns: [
          { key: 'product', header: isArabic ? 'المنتج' : 'Asset Product' },
          {
            key: 'awardedOn',
            header: isArabic
              ? 'تاتش بوينتس تُمنح على'
              : 'TouchPoints Awarded on',
          },
          {
            key: 'earnedUpTo',
            header: isArabic
              ? 'تاتش بوينتس المكتسبة حتى'
              : 'TouchPoints Earned up to',
          },
          { key: 'cap', header: isArabic ? 'الحد الأقصى' : 'Cap' },
        ],
        rows: [
          {
            cells: [
              {
                value: isArabic
                  ? 'البطاقة المغطاة الإسلامية'
                  : 'Islamic Covered Card',
              },
              { value: isArabic ? 'المشتريات المحلية' : 'Retail Purchases' },
              {
                value: isArabic
                  ? '1 تاتش بوينت لكل 1 درهم'
                  : '1 TP per AED 1 spent',
              },
              {
                value: isArabic
                  ? '10,000 تاتش بوينت شهرياً'
                  : '10,000 TP per month',
              },
            ],
          },
          {
            cells: [
              {
                value: isArabic
                  ? 'بطاقة إنفينت الإسلامية'
                  : 'Islamic Infinite Card',
              },
              { value: isArabic ? 'المشتريات المحلية' : 'Retail Purchases' },
              {
                value: isArabic
                  ? '2 تاتش بوينت لكل 1 درهم'
                  : '2 TP per AED 1 spent',
              },
              {
                value: isArabic
                  ? '20,000 تاتش بوينت شهرياً'
                  : '20,000 TP per month',
              },
            ],
          },
        ],
      },
      islamicSavings: {
        columns: [
          { key: 'product', header: isArabic ? 'المنتج' : 'Asset Product' },
          {
            key: 'awardedOn',
            header: isArabic
              ? 'تاتش بوينتس تُمنح على'
              : 'TouchPoints Awarded on',
          },
          {
            key: 'earnedUpTo',
            header: isArabic
              ? 'تاتش بوينتس المكتسبة حتى'
              : 'TouchPoints Earned up to',
          },
          { key: 'cap', header: isArabic ? 'الحد الأقصى' : 'Cap' },
        ],
        rows: [
          {
            cells: [
              {
                value: isArabic
                  ? 'حساب التوفير الإسلامي'
                  : 'Islamic Savings Account',
              },
              {
                value: isArabic
                  ? 'متوسط الرصيد الشهري'
                  : 'Average Monthly Balance',
              },
              {
                value: isArabic
                  ? '1 تاتش بوينت لكل 500 درهم'
                  : '1 TP per AED 500 balance',
              },
              {
                value: isArabic
                  ? '2,000 تاتش بوينت شهرياً'
                  : '2,000 TP per month',
              },
            ],
          },
          {
            cells: [
              { value: isArabic ? 'الوديعة الإسلامية' : 'Islamic Deposit' },
              { value: isArabic ? 'المبلغ المودع' : 'Amount Deposited' },
              {
                value: isArabic
                  ? '1 تاتش بوينت لكل 200 درهم'
                  : '1 TP per AED 200 deposited',
              },
              {
                value: isArabic
                  ? '5,000 تاتش بوينت لكل إيداع'
                  : '5,000 TP per deposit',
              },
            ],
          },
        ],
      },
    },
    notes: isArabic
      ? 'سيتم إضافة تاتش بوينتس إلى حساب تاتش بوينتس في نهاية الشهر التالي من صرف التمويل وفقط إذا ظل هذا التمويل نشطاً وبحالة جيدة خلال تلك الفترة.'
      : 'TouchPoints will be credited to the TouchPoints Account at the end of next month from disbursal of the finance and only if such finance remains active and in good standing during such period.',
    disclaimer: isArabic
      ? 'المشاركة في برنامج تاتش بوينتس تخضع لتقدير بنك أبوظبي التجاري الإسلامي، وفقاً لشروط وأحكام الخدمات المصرفية الإسلامية للأفراد من بنك أبوظبي التجاري الإسلامي وعند تقديم الوثائق المقبولة لدى بنك أبوظبي التجاري الإسلامي. قد يتم تعديل شروط وأحكام برنامج تاتش بوينتس من قبل بنك أبوظبي التجاري الإسلامي من وقت لآخر وفقاً لتقديره المطلق. للحصول على معلومات مفصلة، يرجى طلب نسخة من شروط وأحكام برنامج تاتش بوينتس من أي فرع من فروع بنك أبوظبي التجاري الإسلامي أو انقر هنا.'
      : "Participation in the TouchPoints Program is at the sole discretion of ADCB, on ADCB's Islamic Banking Consumer Terms And Conditions and upon submission of documentation acceptable to ADCB Islamic Banking. Terms and Conditions of the TouchPoints Program may be amended by ADCB Islamic Banking from time to time at its sole discretion. For detailed information please request for a copy of the Terms and Conditions of the TouchPoints Program from any branch of ADCB Islamic Banking or click here.",
  };
}

// Generate Electronic Channels page data
function generateElectronicChannels(lang) {
  const isArabic = lang === 'ar';

  return {
    hero: {
      title: isArabic ? 'القنوات الإلكترونية' : 'Electronic Channels',
      subtitle: isArabic
        ? 'تسوق بذكاء واكسب تاتش بوينتس على كل عملية شراء في أفضل المتاجر الإماراتية.'
        : 'Shop smarter and earn TouchPoints on every purchase across top UAE stores.',
    },
    tabs: [
      {
        id: 'firstTimeRegistration',
        label: isArabic ? 'التسجيل لأول مرة' : 'First Time Registration',
      },
      {
        id: 'externalFundsTransfers',
        label: isArabic ? 'التحويلات الخارجية' : 'External Funds Transfers',
      },
      {
        id: 'utilityBillPayment',
        label: isArabic ? 'دفع فواتير المرافق' : 'Utility Bill Payment',
      },
    ],
    tables: {
      firstTimeRegistration: {
        columns: [
          { key: 'product', header: isArabic ? 'المنتج' : 'Asset Product' },
          {
            key: 'awardedOn',
            header: isArabic
              ? 'تاتش بوينتس تُمنح على'
              : 'TouchPoints Awarded on',
          },
          {
            key: 'earnedUpTo',
            header: isArabic
              ? 'تاتش بوينتس المكتسبة حتى'
              : 'TouchPoints Earned up to',
          },
          { key: 'cap', header: isArabic ? 'الحد الأقصى' : 'Cap' },
        ],
        rows: [
          {
            cells: [
              { value: '-' },
              {
                value: isArabic
                  ? 'سيتم كسب تاتش بوينتس عند مبلغ التمويل (أكثر من 10,000 درهم)'
                  : 'TouchPoints will be earned when\nFinance Amount (AED10,000 above)',
              },
              {
                value: isArabic
                  ? 'تاتش بوينتس المكتسبة لكل 1,000 درهم'
                  : 'TouchPoints Earned\nfor every AED1,000',
              },
              { value: '75,000' },
            ],
          },
          {
            cells: [
              { value: '' },
              {
                value: isArabic
                  ? '> 10,000 إلى 150,000'
                  : '> 10,000 to 150,000',
              },
              { value: '100' },
              { value: '' },
            ],
          },
          {
            cells: [
              { value: '' },
              { value: isArabic ? '> 150,000' : '> 150,000' },
              { value: '100' },
              { value: '' },
            ],
          },
        ],
      },
      externalFundsTransfers: {
        columns: [
          { key: 'product', header: isArabic ? 'المنتج' : 'Asset Product' },
          {
            key: 'awardedOn',
            header: isArabic
              ? 'تاتش بوينتس تُمنح على'
              : 'TouchPoints Awarded on',
          },
          {
            key: 'earnedUpTo',
            header: isArabic
              ? 'تاتش بوينتس المكتسبة حتى'
              : 'TouchPoints Earned up to',
          },
          { key: 'cap', header: isArabic ? 'الحد الأقصى' : 'Cap' },
        ],
        rows: [
          {
            cells: [
              { value: isArabic ? 'التحويل الخارجي' : 'External Transfer' },
              { value: isArabic ? 'لكل تحويل' : 'Per Transfer' },
              {
                value: isArabic
                  ? '50 تاتش بوينت لكل تحويل'
                  : '50 TP per transfer',
              },
              {
                value: isArabic ? '500 تاتش بوينت شهرياً' : '500 TP per month',
              },
            ],
          },
        ],
      },
      utilityBillPayment: {
        columns: [
          { key: 'product', header: isArabic ? 'المنتج' : 'Asset Product' },
          {
            key: 'awardedOn',
            header: isArabic
              ? 'تاتش بوينتس تُمنح على'
              : 'TouchPoints Awarded on',
          },
          {
            key: 'earnedUpTo',
            header: isArabic
              ? 'تاتش بوينتس المكتسبة حتى'
              : 'TouchPoints Earned up to',
          },
          { key: 'cap', header: isArabic ? 'الحد الأقصى' : 'Cap' },
        ],
        rows: [
          {
            cells: [
              {
                value: isArabic ? 'دفع فواتير المرافق' : 'Utility Bill Payment',
              },
              { value: isArabic ? 'لكل دفعة' : 'Per Payment' },
              {
                value: isArabic
                  ? '25 تاتش بوينت لكل دفعة'
                  : '25 TP per payment',
              },
              {
                value: isArabic ? '250 تاتش بوينت شهرياً' : '250 TP per month',
              },
            ],
          },
        ],
      },
    },
    notes: isArabic
      ? 'سيتم إضافة تاتش بوينتس إلى حساب تاتش بوينتس في نهاية الشهر التالي من صرف التمويل وفقط إذا ظل هذا التمويل نشطاً وبحالة جيدة خلال تلك الفترة.'
      : 'TouchPoints will be credited to the TouchPoints Account at the end of next month from disbursal of the finance and only if such finance remains active and in good standing during such period.',
    disclaimer: isArabic
      ? 'المشاركة في برنامج تاتش بوينتس تخضع لتقدير بنك أبوظبي التجاري الإسلامي، وفقاً لشروط وأحكام الخدمات المصرفية الإسلامية للأفراد من بنك أبوظبي التجاري الإسلامي وعند تقديم الوثائق المقبولة لدى بنك أبوظبي التجاري الإسلامي. قد يتم تعديل شروط وأحكام برنامج تاتش بوينتس من قبل بنك أبوظبي التجاري الإسلامي من وقت لآخر وفقاً لتقديره المطلق. للحصول على معلومات مفصلة، يرجى طلب نسخة من شروط وأحكام برنامج تاتش بوينتس من أي فرع من فروع بنك أبوظبي التجاري الإسلامي أو انقر هنا.'
      : "Participation in the TouchPoints Program is at the sole discretion of ADCB, on ADCB's Islamic Banking Consumer Terms And Conditions and upon submission of documentation acceptable to ADCB Islamic Banking. Terms and Conditions of the TouchPoints Program may be amended by ADCB Islamic Banking from time to time at its sole discretion. For detailed information please request for a copy of the Terms and Conditions of the TouchPoints Program from any branch of ADCB Islamic Banking or click here.",
  };
}

// Generate buy touchpoints JSON
function generateBuyTouchPoints(lang) {
  const isArabic = lang === 'ar';

  return {
    hero: {
      title: isArabic ? 'شراء تاتش بوينتس' : 'Buy TouchPoints',
    },
    tabs: [],
    tables: {
      default: {
        columns: [
          {
            key: 'product',
            header: isArabic ? 'منتج بنك أبوظبي التجاري' : 'ADCB Product',
          },
          {
            key: 'howItWorks',
            header: isArabic ? 'كيف يعمل؟' : 'How does it work?',
          },
          {
            key: 'earned',
            header: isArabic ? 'تاتش بوينتس المكتسبة' : 'TouchPoints Earned',
          },
          { key: 'cap', header: isArabic ? 'الحد الأقصى' : 'Cap' },
        ],
        rows: [
          {
            cells: [
              { value: isArabic ? 'شراء تاتش بوينتس' : 'Buy TouchPoints' },
              {
                value: isArabic
                  ? 'إذا وجدت أنك لم تكسب ما يكفي من تاتش بوينتس للمكافأة التي تريدها، يمكنك زيادة رصيد تاتش بوينتس الخاص بك ببساطة عن طريق شراء تاتش بوينتس إضافية. لشراء تاتش بوينتس سجل الدخول إلى الخدمات المصرفية عبر الإنترنت من بنك أبوظبي التجاري'
                  : "If you find you haven't earned enough TouchPoints for the reward you want, you can top up your TouchPoints balance, simply by purchasing additional TouchPoints. To buy TouchPoints log in to ADCB Personal Internet Banking",
              },
              {
                value: isArabic
                  ? 'اكسب 0.5 تاتش بوينت لكل 1 درهم'
                  : 'Earn 0.5 TouchPoints for every AED 1',
              },
              { value: isArabic ? 'لا' : 'No' },
            ],
          },
        ],
      },
    },
    disclaimer: isArabic
      ? 'المشاركة في برنامج تاتش بوينتس تخضع لتقدير بنك أبوظبي التجاري، وفقاً لشروط وأحكام بنك أبوظبي التجاري وعند تقديم الوثائق المقبولة لدى بنك أبوظبي التجاري. قد يتم تعديل شروط وأحكام برنامج تاتش بوينتس من قبل بنك أبوظبي التجاري من وقت لآخر وفقاً لتقديره المطلق. للحصول على معلومات مفصلة، يرجى طلب نسخة من شروط وأحكام برنامج تاتش بوينتس من أي فرع من فروع بنك أبوظبي التجاري أو انقر هنا.'
      : "Participation in the TouchPoints Program is at the sole discretion of ADCB, on ADCB's Terms and Conditions and upon submission of documentation acceptable to ADCB. Terms and Conditions of the TouchPoints Program may be amended by ADCB from time to time at its sole discretion. For detailed information please request for a copy of the Terms and Conditions of the TouchPoints Program from any branch of ADCB or click here.",
  };
}

// Main function
function main() {
  console.log('\n🚀 Generating config files...\n');

  // Ensure output directories exist
  ensureDir(OUTPUT_DIR);
  ensureDir(path.join(OUTPUT_DIR, 'en'));
  ensureDir(path.join(OUTPUT_DIR, 'ar'));

  // Generate master config
  console.log('📦 Master config:');
  writeJsonFile('config.json', {
    version: '1.0.0',
    languages: ['en', 'ar'],
    defaultLanguage: 'en',
    assetsPath: './assets/images',
  });

  // Generate English content
  console.log('\n🇺🇸 English content:');
  writeJsonFile('en/translations.json', readJsonFile('dictionaries/en.json'));
  writeJsonFile('en/offers.json', generateOffers('en'));
  writeJsonFile('en/partners.json', generatePartners('en'));
  writeJsonFile('en/simple-partners.json', generateSimplePartners('en'));
  writeJsonFile('en/banners.json', generateBanners('en'));
  writeJsonFile('en/journey-cards.json', generateJourneyCards('en'));
  writeJsonFile('en/how-to-pay.json', generateHowToPay('en'));
  writeJsonFile('en/how-to-earn.json', generateHowToEarn('en'));
  writeJsonFile('en/bonus-cards.json', generateBonusCards('en'));
  writeJsonFile('en/faq.json', generateFAQ('en'));
  writeJsonFile('en/map-locations.json', generateMapLocations('en'));
  writeJsonFile('en/calculator.json', generateCalculator('en'));
  writeJsonFile('en/personal-banking.json', generatePersonalBanking('en'));
  writeJsonFile('en/islamic-banking.json', generateIslamicBanking('en'));
  writeJsonFile(
    'en/electronic-channels.json',
    generateElectronicChannels('en')
  );
  writeJsonFile('en/buy-touchpoints.json', generateBuyTouchPoints('en'));

  // Generate Arabic content
  console.log('\n🇦🇪 Arabic content:');
  writeJsonFile('ar/translations.json', readJsonFile('dictionaries/ar.json'));
  writeJsonFile('ar/offers.json', generateOffers('ar'));
  writeJsonFile('ar/partners.json', generatePartners('ar'));
  writeJsonFile('ar/simple-partners.json', generateSimplePartners('ar'));
  writeJsonFile('ar/banners.json', generateBanners('ar'));
  writeJsonFile('ar/journey-cards.json', generateJourneyCards('ar'));
  writeJsonFile('ar/how-to-pay.json', generateHowToPay('ar'));
  writeJsonFile('ar/how-to-earn.json', generateHowToEarn('ar'));
  writeJsonFile('ar/bonus-cards.json', generateBonusCards('ar'));
  writeJsonFile('ar/faq.json', generateFAQ('ar'));
  writeJsonFile('ar/map-locations.json', generateMapLocations('ar'));
  writeJsonFile('ar/calculator.json', generateCalculator('ar'));
  writeJsonFile('ar/personal-banking.json', generatePersonalBanking('ar'));
  writeJsonFile('ar/islamic-banking.json', generateIslamicBanking('ar'));
  writeJsonFile(
    'ar/electronic-channels.json',
    generateElectronicChannels('ar')
  );
  writeJsonFile('ar/buy-touchpoints.json', generateBuyTouchPoints('ar'));

  console.log('\n✅ Config generation complete!\n');
  console.log(`   Output directory: ${OUTPUT_DIR}\n`);
}

// Run
main();
