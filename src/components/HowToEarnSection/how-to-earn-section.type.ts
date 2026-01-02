export interface HowToEarnCard {
  title: string;
  image: string;
  gradient: string;
  href?: string;
}

export interface HowToEarnSectionProps {
  title: string;
  description: string;
  cards: HowToEarnCard[];
}
