import type { PersonalBankingConfig } from '@/types/config.types';

export const personalBankingData: PersonalBankingConfig = {
  hero: {
    title: 'Personal Banking',
    subtitle:
      'Discover how you can earn TouchPoints across our range of personal banking products. From credit cards to loans and savings accounts, every transaction brings you closer to rewards.',
    image: '/personal-banking-hero.png',
  },
  tabs: [
    { id: 'cards', label: 'Cards' },
    { id: 'loans', label: 'Loans' },
    { id: 'casa', label: 'Current Account and Savings Account (CASA)' },
  ],
  tables: {
    cards: {
      columns: [
        { key: 'product', header: 'ADCB Product' },
        { key: 'awardedOn', header: 'TouchPoints Awarded on' },
        { key: 'earnedUpTo', header: 'TouchPoints Earned up to' },
        { key: 'monthlyBonus', header: 'Monthly Bonus TouchPoints' },
        { key: 'cap', header: 'Cap' },
      ],
      rows: [
        {
          cells: [
            { value: 'ADCB TouchPoints Infinite Credit Card', rowSpan: 2 },
            { value: 'Retail Spend' },
            { value: '1 TP per AED 1 spent' },
            { value: '1,000 TP' },
            { value: '10,000 TP per month' },
          ],
        },
        {
          cells: [
            { value: 'International Spend' },
            { value: '2 TP per AED 1 spent' },
            { value: '2,000 TP' },
            { value: '20,000 TP per month' },
          ],
        },
        {
          cells: [
            { value: 'ADCB TouchPoints Titanium Credit Card', rowSpan: 2 },
            { value: 'Retail Spend' },
            { value: '0.75 TP per AED 1 spent' },
            { value: '750 TP' },
            { value: '7,500 TP per month' },
          ],
        },
        {
          cells: [
            { value: 'International Spend' },
            { value: '1.5 TP per AED 1 spent' },
            { value: '1,500 TP' },
            { value: '15,000 TP per month' },
          ],
        },
        {
          cells: [
            { value: 'ADCB Lulu Platinum Credit Card' },
            { value: 'All Spend' },
            { value: '0.5 TP per AED 1 spent' },
            { value: '500 TP' },
            { value: '5,000 TP per month' },
          ],
        },
        {
          cells: [
            { value: 'ADCB Traveller Credit Card' },
            { value: 'All Spend' },
            { value: '0.5 TP per AED 1 spent' },
            { value: '500 TP' },
            { value: '5,000 TP per month' },
          ],
        },
        {
          cells: [
            { value: 'ADCB TouchPoints Debit Card' },
            { value: 'All Spend' },
            { value: '0.35 TP per AED 1 spent' },
            { value: '350 TP' },
            { value: '3,500 TP per month' },
          ],
        },
      ],
    },
    loans: {
      columns: [
        { key: 'product', header: 'ADCB Product' },
        { key: 'awardedOn', header: 'TouchPoints Awarded on' },
        { key: 'earnedUpTo', header: 'TouchPoints Earned up to' },
        { key: 'monthlyBonus', header: 'Monthly Bonus TouchPoints' },
        { key: 'cap', header: 'Cap' },
      ],
      rows: [
        {
          cells: [
            { value: 'Personal Loan' },
            { value: 'Loan Amount' },
            { value: '1 TP per AED 100 financed' },
            { value: '-' },
            { value: '50,000 TP one-time' },
          ],
        },
        {
          cells: [
            { value: 'Auto Loan' },
            { value: 'Loan Amount' },
            { value: '1 TP per AED 100 financed' },
            { value: '-' },
            { value: '50,000 TP one-time' },
          ],
        },
        {
          cells: [
            { value: 'Mortgage' },
            { value: 'Loan Amount' },
            { value: '1 TP per AED 200 financed' },
            { value: '-' },
            { value: '100,000 TP one-time' },
          ],
        },
      ],
    },
    casa: {
      columns: [
        { key: 'product', header: 'ADCB Product' },
        { key: 'awardedOn', header: 'TouchPoints Awarded on' },
        { key: 'earnedUpTo', header: 'TouchPoints Earned up to' },
        { key: 'monthlyBonus', header: 'Monthly Bonus TouchPoints' },
        { key: 'cap', header: 'Cap' },
      ],
      rows: [
        {
          cells: [
            { value: 'Current Account' },
            { value: 'Average Monthly Balance' },
            { value: '1 TP per AED 1,000 balance' },
            { value: '100 TP' },
            { value: '1,000 TP per month' },
          ],
        },
        {
          cells: [
            { value: 'Savings Account' },
            { value: 'Average Monthly Balance' },
            { value: '1 TP per AED 500 balance' },
            { value: '200 TP' },
            { value: '2,000 TP per month' },
          ],
        },
        {
          cells: [
            { value: 'Time Deposit' },
            { value: 'Deposit Amount' },
            { value: '1 TP per AED 200 deposited' },
            { value: '-' },
            { value: '5,000 TP per deposit' },
          ],
        },
      ],
    },
  },
  disclaimer:
    'Terms and conditions apply. TouchPoints earning rates are subject to change. Please refer to the ADCB TouchPoints Terms and Conditions for full details. Monthly bonus TouchPoints are credited at the end of each calendar month for eligible transactions.',
};

export const getPersonalBankingData = (): PersonalBankingConfig => {
  return personalBankingData;
};
