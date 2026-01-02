export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Location {
  address: string;
  phone: string;
  mapUrl?: string;
  coordinates?: Coordinates;
}

export interface BaseCard {
  badge: string;
  logo: string;
  image: string;
  partner: string;
  description: string;
  category: string;
  location: string;
  type: 'touchpoints' | 'touchpoints-max' | 'all';
  points?: number;
  minPoints?: number;
  aedValue?: number;
  offerTitle?: string;
  offerDescription?: string;
  locations?: Record<string, Location[]>;
  coordinates?: Coordinates;
  termsAndConditions?: string;
  hasRedeemSection?: boolean;
  redeemTitle?: string;
  redeemDescription?: string;
  earnBonus?: string;
}

export interface OfferCard extends BaseCard {
  hasCardOffer?: boolean;
  cardOfferPercentage?: string;
  cardOfferDescription?: string;
}

// PartnerCard currently uses all BaseCard fields
// If partner-specific fields are needed in the future, add them here
export type PartnerCard = BaseCard;
