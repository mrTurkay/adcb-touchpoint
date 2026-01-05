export type ProductType = 'CASA' | 'Cards' | 'Loans' | 'Electronic Channels';
export type CardType = 'Debit Card' | 'Credit Card';

export interface CardOption {
  id: string;
  name: string;
  rate: number; // TouchPoints per AED spent
  description?: string;
}

export interface CalculatorData {
  products: ProductType[];
  cardTypes: CardType[];
  creditCards: CardOption[];
  debitCards: CardOption[];
  productRates: Record<string, number>;
}

/**
 * TouchPoints Calculation Formula:
 * ================================
 * For Cards: TouchPoints = (Annual Spend × Card Rate) 
 * For CASA: TouchPoints = (Average Balance × Rate) / 12 months
 * For Loans: TouchPoints = (Loan Amount × Rate)
 * For Electronic Channels: TouchPoints = (Transaction Volume × Rate)
 * 
 * Note: Actual rates should be validated with ADCB team.
 * Current rates are estimates based on typical loyalty program structures.
 */

// Card options with their TouchPoints earning rates (per AED spent)
export const CREDIT_CARD_OPTIONS: CardOption[] = [
  { 
    id: 'infinite', 
    name: 'ADCB TouchPoints Infinite Credit Card', 
    rate: 1.5,  // 1.5 TP per AED
    description: 'Premium card with highest earning rate'
  },
  { 
    id: 'titanium', 
    name: 'ADCB TouchPoints Titanium Credit Card', 
    rate: 1.25,
    description: 'Great value for everyday spending'
  },
  { 
    id: 'lulu', 
    name: 'ADCB Lulu Platinum Credit Card', 
    rate: 1.0,
    description: 'Earn extra points at Lulu stores'
  },
  { 
    id: 'traveller', 
    name: 'ADCB Traveller Credit Card', 
    rate: 1.0,
    description: 'Ideal for frequent travelers'
  },
  { 
    id: 'betaqti', 
    name: 'ADCB Betaqti Credit Card', 
    rate: 0.75,
    description: 'Sharia-compliant rewards card'
  },
];

export const DEBIT_CARD_OPTIONS: CardOption[] = [
  { 
    id: 'touchpoints-debit', 
    name: 'ADCB TouchPoints Debit Card', 
    rate: 0.5,
    description: 'Earn points on everyday purchases'
  },
  { 
    id: 'signature-debit', 
    name: 'ADCB Signature Debit Card', 
    rate: 0.35,
    description: 'Premium debit experience'
  },
  { 
    id: 'standard-debit', 
    name: 'ADCB Standard Debit Card', 
    rate: 0.25,
    description: 'Basic earning on all transactions'
  },
];

// Rates for non-card products (per AED/per transaction)
export const PRODUCT_RATES: Record<ProductType, number> = {
  'CASA': 0.1,              // Per AED average balance (monthly calculation)
  'Cards': 0,               // Handled by individual card rates
  'Loans': 0.5,             // Per 1000 AED loan amount
  'Electronic Channels': 2, // Per transaction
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

/**
 * Calculate TouchPoints based on product type and amount
 * @param product - The selected product category
 * @param cardName - The specific card name (for Cards product)
 * @param amount - The amount in AED (spend for cards, balance for CASA, etc.)
 * @returns Estimated annual TouchPoints
 */
export const calculateTouchPoints = (
  product: ProductType | null,
  cardName: string | null,
  amount: number
): number => {
  if (!product || amount <= 0) return 0;

  // Cards: amount × card rate
  if (product === 'Cards' && cardName) {
    const allCards = [...CREDIT_CARD_OPTIONS, ...DEBIT_CARD_OPTIONS];
    const card = allCards.find(c => c.name === cardName);
    if (card) {
      return Math.round(amount * card.rate);
    }
  }

  // CASA: Monthly average balance calculation
  if (product === 'CASA') {
    // (Balance × rate × 12 months) - simplified annual calculation
    return Math.round((amount * PRODUCT_RATES[product]) * 12);
  }

  // Loans: Per 1000 AED calculation
  if (product === 'Loans') {
    return Math.round((amount / 1000) * PRODUCT_RATES[product]);
  }

  // Electronic Channels: Per transaction (assuming monthly avg transactions)
  if (product === 'Electronic Channels') {
    // Assuming 'amount' represents number of transactions per month
    return Math.round(amount * PRODUCT_RATES[product] * 12);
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
