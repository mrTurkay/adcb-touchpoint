export interface Partner {
  name: string;
  logo: string;
  slug: string;
}

export interface PartnersSectionProps {
  title: string;
  viewAllText?: string;
  partners: Partner[];
  lang?: string;
}
