export interface BonusCard {
  badge: string;
  logo: string;
  image: string;
  partner: string;
  description: string;
  width?: string;
  paddingRight?: string;
  paddingLeft?: string;
  onClick?: () => void;
}

export interface BonusCardsSectionProps {
  title: string;
  viewAllText: string;
  cards: BonusCard[];
  lang?: string;
}
