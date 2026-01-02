export type ProductType = 'CASA' | 'Cards' | 'Loans' | 'Electronic Channels';
export type CardType = 'Debit Card' | 'Credit Card';

export interface CardOption {
  id: string;
  name: string;
  rate: number;
}

export interface CalculatorData {
  products: ProductType[];
  cardTypes: CardType[];
  creditCards: CardOption[];
  debitCards: CardOption[];
  productRates: Record<string, number>;
}

// Card options with their TouchPoints earning rates
export const CREDIT_CARD_OPTIONS: CardOption[] = [
  { id: 'infinite', name: 'ADCB TouchPoints Infinite Credit Card', rate: 0.77 },
  { id: 'titanium', name: 'ADCB TouchPoints Titanium Credit Card', rate: 0.65 },
  { id: 'lulu', name: 'ADCB Lulu Platinum Credit Card', rate: 0.55 },
  { id: 'traveller', name: 'ADCB Traveller Credit Card', rate: 0.5 },
  { id: 'betaqti', name: 'ADCB Betaqti Credit Card', rate: 0.45 },
];

export const DEBIT_CARD_OPTIONS: CardOption[] = [
  { id: 'touchpoints-debit', name: 'ADCB TouchPoints Debit Card', rate: 0.35 },
  { id: 'signature-debit', name: 'ADCB Signature Debit Card', rate: 0.3 },
  { id: 'standard-debit', name: 'ADCB Standard Debit Card', rate: 0.25 },
];

// Rates for non-card products
export const PRODUCT_RATES: Record<ProductType, number> = {
  CASA: 0.2,
  Cards: 0, // Handled by individual card rates
  Loans: 0.3,
  'Electronic Channels': 0.15,
};

// All available products
export const PRODUCTS: ProductType[] = [
  'CASA',
  'Cards',
  'Loans',
  'Electronic Channels',
];

// All card types
export const CARD_TYPES: CardType[] = ['Debit Card', 'Credit Card'];

// Helper function to get card options by type
export const getCardOptionsByType = (cardType: CardType): CardOption[] => {
  return cardType === 'Credit Card' ? CREDIT_CARD_OPTIONS : DEBIT_CARD_OPTIONS;
};

// Helper function to calculate TouchPoints
export const calculateTouchPoints = (
  product: ProductType | null,
  cardName: string | null,
  amount: number
): number => {
  if (!product) return 0;

  if (product === 'Cards' && cardName) {
    const allCards = [...CREDIT_CARD_OPTIONS, ...DEBIT_CARD_OPTIONS];
    const card = allCards.find(c => c.name === cardName);
    if (card) {
      return Math.round(amount * card.rate);
    }
  }

  return Math.round(amount * PRODUCT_RATES[product]);
};

// Get all calculator data
export const getCalculatorData = (): CalculatorData => ({
  products: PRODUCTS,
  cardTypes: CARD_TYPES,
  creditCards: CREDIT_CARD_OPTIONS,
  debitCards: DEBIT_CARD_OPTIONS,
  productRates: PRODUCT_RATES,
});
