export interface ExpandableBannerProps {
  title: string;
  description: string;
  buttonText: string;
  backgroundImage?: string;
  backgroundGradient?: string;
  phoneImage?: string;
  variant?: 'image' | 'gradient' | 'white';
  index?: number;
  isExpanded?: boolean;
  href?: string;
}
