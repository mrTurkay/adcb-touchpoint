export interface FAQItem {
  question: string;
  answer: string;
  steps?: string[];
  link?: {
    text: string;
    url: string;
    clickHereText: string;
  };
}

export interface FAQSectionProps {
  title: string;
  subtitle: string;
  items: FAQItem[];
}
