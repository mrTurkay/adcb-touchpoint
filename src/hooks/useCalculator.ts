'use client';

import { useCallback } from 'react';
import { useConfigContext } from '@/contexts/ConfigContext';
import type { CardOptionItem } from '@/types/config.types';

interface UseCalculatorResult {
  products: string[];
  cardTypes: string[];
  creditCards: CardOptionItem[];
  debitCards: CardOptionItem[];
  productRates: Record<string, number>;
  isLoading: boolean;
  error: Error | null;
  getCardOptionsByType: (cardType: string) => CardOptionItem[];
  calculateTouchPoints: (
    product: string | null,
    cardName: string | null,
    amount: number
  ) => number;
}

/**
 * Hook to access calculator data and utilities
 *
 * Usage:
 * ```tsx
 * const { products, calculateTouchPoints, isLoading } = useCalculator();
 * const points = calculateTouchPoints('Cards', 'ADCB TouchPoints Infinite Credit Card', 1000);
 * ```
 */
export function useCalculator(): UseCalculatorResult {
  const { config, isLoading, error } = useConfigContext();

  const calculatorConfig = config?.calculator;

  const products = calculatorConfig?.products ?? [];
  const cardTypes = calculatorConfig?.cardTypes ?? [];
  const creditCards = calculatorConfig?.creditCards ?? [];
  const debitCards = calculatorConfig?.debitCards ?? [];
  const productRates = calculatorConfig?.productRates ?? {};

  // Helper to get card options by type
  const getCardOptionsByType = useCallback(
    (cardType: string): CardOptionItem[] => {
      return cardType === 'Credit Card' ? creditCards : debitCards;
    },
    [creditCards, debitCards]
  );

  // Calculate TouchPoints based on product, card, and amount
  const calculateTouchPoints = useCallback(
    (
      product: string | null,
      cardName: string | null,
      amount: number
    ): number => {
      if (!product || amount <= 0) return 0;

      if (product === 'Cards' && cardName) {
        const allCards = [...creditCards, ...debitCards];
        const card = allCards.find(c => c.name === cardName);
        if (card) {
          return Math.round(amount * card.rate);
        }
      }

      const rate = productRates[product] ?? 0;
      return Math.round(amount * rate);
    },
    [creditCards, debitCards, productRates]
  );

  return {
    products,
    cardTypes,
    creditCards,
    debitCards,
    productRates,
    isLoading,
    error,
    getCardOptionsByType,
    calculateTouchPoints,
  };
}

export default useCalculator;
