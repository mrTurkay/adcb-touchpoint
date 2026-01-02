export interface HowToPayCard {
  title: string;
  count: number;
  image: string;
  description?: string;
  gradient: string;
  size?: 'small' | 'medium' | 'large';
}

export interface HowToPaySectionProps {
  title: string;
  description: string;
  cards: HowToPayCard[];
  compact?: boolean; // Reduces spacing between header and cards
  showCount?: boolean; // Show count number after title (default: true)
  columns?: number; // Fixed columns per row (default: dynamic based on card count)
}
