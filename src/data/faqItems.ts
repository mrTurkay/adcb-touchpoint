export const getFAQItems = (dict: Record<string, string>) => [
  {
    question: dict.faqQuestion1,
    answer: '',
  },
  {
    question: dict.faqQuestion2,
    answer: dict.faqAnswer2,
    steps: [
      dict.faqStep1,
      dict.faqStep2,
      dict.faqStep3,
      dict.faqStep4,
      dict.faqStep5,
    ],
    link: {
      text: dict.faqLinkText,
      url: '/partners',
      clickHereText: dict.clickHere,
    },
  },
  {
    question: dict.faqQuestion3,
    answer: '',
  },
];
