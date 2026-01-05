export interface Banner {
  title: string;
  description: string;
  buttonText: string;
  backgroundImage?: string;
  backgroundGradient?: string;
  phoneImage?: string;
  variant: 'image' | 'gradient' | 'white';
  href?: string;
}

export interface YouPointsMaxSectionProps {
  banners: Banner[];
}
