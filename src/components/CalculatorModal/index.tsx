'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCalculator } from '@/hooks/useCalculator';
import { useConfigContext } from '@/hooks/useConfig';

// Type aliases for product and card types (using string since they come from runtime config)
type ProductType = string;
type CardType = string;

interface Dictionary {
  calculatorModalTitle: string;
  calculatorModalDescription: string;
  calculatorModalResultTitle: string;
  calculatorModalResultSuffix: string;
  calculatorModalResultDescription: string;
  calculatorModalSteps: string;
  calculatorModalSelectProduct: string;
  calculatorModalProductCASA: string;
  calculatorModalProductCards: string;
  calculatorModalProductLoans: string;
  calculatorModalProductElectronicChannels: string;
  calculatorModalSelectCard: string;
  calculatorModalDebitCard: string;
  calculatorModalCreditCard: string;
  calculatorModalCalculateFor: string;
  calculatorModalCardTypePlaceholder: string;
  calculatorModalAmountPerAnnum: string;
  calculatorModalProductSelected: string;
  calculatorModalAmountSelected: string;
  calculatorModalCardTypeSelected: string;
  calculatorModalBack: string;
  calculatorModalNext: string;
  calculatorModalStartAgain: string;
  calculatorModalExplore: string;
  calculatorModalDisclaimer: string;
}

interface CalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  dictionary: Dictionary;
  lang?: string;
}

export default function CalculatorModal({
  isOpen,
  onClose,
  dictionary,
  lang = 'en',
}: CalculatorModalProps) {
  const t = dictionary;
  const router = useRouter();

  // Use runtime calculator config
  const { config } = useConfigContext();
  const {
    products: runtimeProducts,
    cardTypes: runtimeCardTypes,
    getCardOptionsByType: getRuntimeCardOptions,
    calculateTouchPoints: runtimeCalcPoints,
    isLoading: calculatorLoading,
  } = useCalculator();

  // Fallback to default values if runtime config not available
  const PRODUCTS: ProductType[] = config
    ? runtimeProducts
    : ['CASA', 'Cards', 'Loans', 'Electronic Channels'];
  const CARD_TYPES: CardType[] = config
    ? runtimeCardTypes
    : ['Debit Card', 'Credit Card'];

  // Helper to get translated product name
  const getProductLabel = (product: ProductType | null) => {
    switch (product) {
      case 'CASA':
        return t.calculatorModalProductCASA;
      case 'Cards':
        return t.calculatorModalProductCards;
      case 'Loans':
        return t.calculatorModalProductLoans;
      case 'Electronic Channels':
        return t.calculatorModalProductElectronicChannels;
      default:
        return '';
    }
  };

  // Helper to get translated card type
  const getCardTypeLabel = (cardType: CardType | null) => {
    switch (cardType) {
      case 'Debit Card':
        return t.calculatorModalDebitCard;
      case 'Credit Card':
        return t.calculatorModalCreditCard;
      default:
        return '';
    }
  };

  const [step, setStep] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(
    null
  );
  const [selectedCardType, setSelectedCardType] = useState<CardType | null>(
    null
  );
  const [selectedCard, setSelectedCard] = useState<string>('');
  const [amount, setAmount] = useState(5000);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const totalSteps = 4;

  const resetAndClose = () => {
    setStep(1);
    setSelectedProduct(null);
    setSelectedCardType(null);
    setSelectedCard('');
    setAmount(5000);
    onClose();
  };

  const handleNext = () => {
    if (step === 1 && selectedProduct === 'Cards') {
      setStep(2);
    } else if (step === 1) {
      // For non-Cards products, skip to step 4 (amount)
      setStep(4);
    } else if (step === 2) {
      setStep(3);
    } else if (step === 3) {
      setStep(4);
    } else if (step === 4) {
      setStep(5); // Results
    }
  };

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
    } else if (step === 3) {
      setStep(2);
    } else if (step === 4) {
      if (selectedProduct === 'Cards') {
        setStep(3);
      } else {
        setStep(1);
      }
    } else if (step === 5) {
      setStep(4);
    }
  };

  const handleStartAgain = () => {
    setStep(1);
    setSelectedProduct(null);
    setSelectedCardType(null);
    setSelectedCard('');
    setAmount(5000);
  };

  const canProceed = () => {
    if (step === 1) return selectedProduct !== null;
    if (step === 2) return selectedCardType !== null;
    if (step === 3) return selectedCard !== '';
    if (step === 4) return amount > 0;
    return true;
  };

  const calculateTouchPoints = () => {
    if (config) {
      return runtimeCalcPoints(selectedProduct, selectedCard, amount);
    }
    // Fallback calculation when runtime config not available
    if (!selectedProduct || amount <= 0) return 0;

    // Bu kısmı örnek olarak yapıldı. Çalışıyor.
    if (selectedProduct === 'Cards' && selectedCard) {
      const cardRates: Record<string, number> = {
        'ADCB TouchPoints Infinite Credit Card': 1.5,
        'ADCB TouchPoints Titanium Credit Card': 1.25,
        'ADCB Lulu Platinum Credit Card': 1.0,
        'ADCB Traveller Credit Card': 1.0,
        'ADCB Betaqti Credit Card': 0.75,
        'ADCB TouchPoints Debit Card': 0.5,
        'ADCB Signature Debit Card': 0.35,
        'ADCB Standard Debit Card': 0.25,
      };
      const rate = cardRates[selectedCard] ?? 1;
      return Math.round(amount * rate);
    }

    // Product-specific calculations
    if (selectedProduct === 'CASA') {
      return Math.round(amount * 0.1 * 12); // Monthly balance * rate * 12
    }
    if (selectedProduct === 'Loans') {
      return Math.round((amount / 1000) * 0.5); // Per 1000 AED
    }
    if (selectedProduct === 'Electronic Channels') {
      return Math.round(amount * 2 * 12); // Transactions per month * rate * 12
    }

    return Math.round(amount);
  };

  const formatAmount = (value: number) => {
    if (value >= 1000) {
      return `${Math.round(value / 1000)}K`;
    }
    return value.toString();
  };

  const getCardOptions = () => {
    if (!selectedCardType) return [];
    if (config) {
      return getRuntimeCardOptions(selectedCardType);
    }
    // Fallback card options when runtime config not available
    const fallbackCards = {
      'Credit Card': [
        { id: 'cc1', name: 'ADCB TouchPoints Infinite Credit Card', rate: 2.5 },
        { id: 'cc2', name: 'ADCB TouchPoints Titanium Credit Card', rate: 1.5 },
      ],
      'Debit Card': [
        { id: 'dc1', name: 'ADCB TouchPoints Debit Card', rate: 1.0 },
      ],
    };
    return fallbackCards[selectedCardType as keyof typeof fallbackCards] ?? [];
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={resetAndClose}
      />

      {/* Modal Container */}
      <div className="relative w-full h-[90vh] md:h-auto md:max-w-[1023px] px-4 md:px-0 flex items-center justify-center">
        {/* Desktop: Column layout with close button above modal */}
        <div className="relative w-full h-full md:h-auto flex flex-col items-end gap-4">
          {/* Close button - inside on mobile, outside/above on desktop */}
          <button
            onClick={resetAndClose}
            className="hidden md:flex w-8 h-8 bg-white rounded-full shadow-lg items-center justify-center hover:bg-gray-100 transition-colors"
            aria-label="Close"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#273239"
              strokeWidth="2.5"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {/* Modal with white border on desktop */}
          <div className="relative w-full h-full md:h-[571px] md:bg-white md:rounded-[24px] md:shadow-[0px_0px_6px_-3px_rgba(0,0,0,0.16),0px_8px_24px_-8px_rgba(0,0,0,0.16)] md:p-4">
            {/* Mobile close button */}
            <button
              onClick={resetAndClose}
              className="md:hidden absolute top-5 right-5 z-20 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors"
              aria-label="Close"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#273239"
                strokeWidth="2.5"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <div
              className="w-full h-full rounded-[10px] md:rounded-[24px] overflow-hidden flex flex-col relative"
              style={{
                background:
                  'linear-gradient(102.3deg, #680C61 23%, #D10057 69.5%, #FF5B51 107.75%)',
              }}
            >
              <div className="px-6 md:px-10 pt-16 md:pt-16 pb-6 md:pb-10 flex-1 flex flex-col">
                {/* Header - always visible */}
                <div className="text-center text-white mb-8 md:mb-6 pb-8 border-b border-white/10">
                  {step < 5 ? (
                    <>
                      <h2 className="font-dm text-[30px] md:text-[30px] font-bold leading-[100%] mb-4 text-[#F9F9F9]">
                        {t.calculatorModalTitle}
                      </h2>
                      <p className="font-dm text-[16px] md:text-[16px] font-normal leading-[130%] text-white">
                        {t.calculatorModalDescription}
                      </p>
                    </>
                  ) : (
                    <>
                      <h2 className="font-dm text-[30px] md:text-[30px] font-bold leading-[100%] mb-4 text-[#F9F9F9]">
                        {t.calculatorModalResultTitle}{' '}
                        {calculateTouchPoints().toLocaleString()}{' '}
                        {t.calculatorModalResultSuffix}
                      </h2>
                      <p className="font-dm text-[16px] md:text-[16px] font-normal leading-[130%] text-white max-w-md mx-auto">
                        {t.calculatorModalResultDescription}
                      </p>
                    </>
                  )}
                </div>

                {/* Step indicator with progress bar */}
                {step < 5 && (
                  <div className="mb-6">
                    <div className="flex justify-center items-center gap-2 mb-3">
                      {[1, 2, 3, 4].map(s => (
                        <div
                          key={s}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            s <= step ? 'w-8 bg-white' : 'w-4 bg-white/30'
                          } ${
                            // Skip steps for non-Cards products
                            selectedProduct &&
                            selectedProduct !== 'Cards' &&
                            (s === 2 || s === 3)
                              ? 'hidden'
                              : ''
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-center text-white text-xs md:text-sm">
                      {selectedProduct === 'Cards' || !selectedProduct
                        ? `${step}/${totalSteps}`
                        : step === 1
                          ? '1/2'
                          : '2/2'}{' '}
                      {t.calculatorModalSteps}
                    </p>
                  </div>
                )}

                {/* Step Content */}
                <div className="flex-1 flex flex-col items-center justify-center">
                  {/* Step 1: Select Product */}
                  {step === 1 && (
                    <div className="text-center w-full">
                      <h3 className="text-white text-[20px] md:text-xl font-semibold mb-8 md:mb-6">
                        {t.calculatorModalSelectProduct}
                      </h3>
                      <div className="flex flex-wrap justify-center gap-3">
                        {PRODUCTS.map(product => (
                          <button
                            key={product}
                            onClick={() => setSelectedProduct(product)}
                            className={`px-4 py-3 rounded-full text-xs font-semibold transition-all ${
                              selectedProduct === product
                                ? 'bg-white text-[#680C61]'
                                : 'bg-white/20 text-white hover:bg-white/30'
                            }`}
                          >
                            {getProductLabel(product)}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 2: Select Card Type */}
                  {step === 2 && (
                    <div className="text-center w-full">
                      <h3 className="text-white text-[20px] md:text-xl font-semibold mb-8 md:mb-6">
                        {t.calculatorModalSelectCard}
                      </h3>
                      <div className="flex flex-wrap justify-center gap-3">
                        {CARD_TYPES.map(cardType => (
                          <button
                            key={cardType}
                            onClick={() => setSelectedCardType(cardType)}
                            className={`px-4 py-3 rounded-full text-xs font-semibold transition-all ${
                              selectedCardType === cardType
                                ? 'bg-white text-[#680C61]'
                                : 'bg-white/20 text-white hover:bg-white/30'
                            }`}
                          >
                            {getCardTypeLabel(cardType)}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 3: Select Specific Card */}
                  {step === 3 && (
                    <div className="text-center w-full max-w-md mx-auto">
                      <h3 className="text-white text-[20px] md:text-xl font-semibold mb-8 md:mb-6">
                        {t.calculatorModalCalculateFor}{' '}
                        {getCardTypeLabel(selectedCardType)}s
                      </h3>
                      <div className="relative">
                        <button
                          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                          className="w-full px-4 md:px-5 py-3 md:py-4 rounded-xl bg-white/20 border border-white/30 text-left text-white flex items-center justify-between hover:bg-white/30 transition-colors"
                        >
                          <span
                            className={`text-xs md:text-sm ${selectedCard ? 'text-white' : 'text-white/60'}`}
                          >
                            {selectedCard ||
                              t.calculatorModalCardTypePlaceholder}
                          </span>
                          <svg
                            className={`w-4 h-4 md:w-5 md:h-5 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </button>
                        {isDropdownOpen && (
                          <div className="absolute top-full mt-2 w-full bg-white rounded-xl shadow-lg z-10 max-h-48 md:max-h-60 overflow-y-auto">
                            {getCardOptions().map(card => (
                              <button
                                key={card.id}
                                onClick={() => {
                                  setSelectedCard(card.name);
                                  setIsDropdownOpen(false);
                                }}
                                className={`w-full px-4 py-2.5 md:py-3 text-left text-xs md:text-sm hover:bg-gray-100 transition-colors ${
                                  selectedCard === card.name
                                    ? 'bg-[#680C61]/10 text-[#680C61] font-semibold'
                                    : 'text-gray-700'
                                }`}
                              >
                                {card.name}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Step 4: Amount Slider */}
                  {step === 4 && (
                    <div className="text-center w-full max-w-md mx-auto">
                      <h3 className="text-white text-[20px] md:text-xl font-semibold mb-8 md:mb-6">
                        {t.calculatorModalAmountPerAnnum}
                      </h3>
                      <div className="text-white text-4xl font-bold mb-6">
                        AED {amount.toLocaleString()}
                      </div>
                      <div className="relative px-4">
                        <input
                          type="range"
                          min="1000"
                          max="100000"
                          step="1000"
                          value={amount}
                          onChange={e => setAmount(Number(e.target.value))}
                          className="w-full h-2 bg-white/30 rounded-full appearance-none cursor-pointer slider-thumb"
                          style={{
                            background: `linear-gradient(to right, #FF5B51 0%, #FF5B51 ${((amount - 1000) / 99000) * 100}%, rgba(255,255,255,0.3) ${((amount - 1000) / 99000) * 100}%, rgba(255,255,255,0.3) 100%)`,
                          }}
                        />
                        {/* Min/Max labels */}
                        <div className="flex justify-between mt-2 text-white/60 text-xs">
                          <span>AED 1,000</span>
                          <span>AED 100,000</span>
                        </div>
                        <style jsx>{`
                          input[type='range']::-webkit-slider-thumb {
                            -webkit-appearance: none;
                            width: 24px;
                            height: 24px;
                            background: #ff8a70;
                            border: 4px solid white;
                            border-radius: 50%;
                            cursor: pointer;
                            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
                          }
                          input[type='range']::-moz-range-thumb {
                            width: 24px;
                            height: 24px;
                            background: #ff8a70;
                            border: 4px solid white;
                            border-radius: 50%;
                            cursor: pointer;
                            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
                          }
                        `}</style>
                      </div>
                    </div>
                  )}

                  {/* Step 5: Results */}
                  {step === 5 && (
                    <div className="text-center w-full">
                      <div className="flex flex-col md:flex-row flex-wrap justify-center gap-4 md:gap-12 mb-6 md:mb-8">
                        <div className="text-center">
                          <p className="text-white/60 text-[10px] md:text-xs mb-1">
                            {t.calculatorModalProductSelected}
                          </p>
                          <p className="text-white text-lg md:text-2xl font-bold">
                            {getProductLabel(selectedProduct)}
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="text-white/60 text-[10px] md:text-xs mb-1">
                            {t.calculatorModalAmountSelected}
                          </p>
                          <p className="text-white text-lg md:text-2xl font-bold">
                            AED {amount.toLocaleString()}
                          </p>
                        </div>
                        {selectedProduct === 'Cards' && (
                          <div className="text-center">
                            <p className="text-white/60 text-[10px] md:text-xs mb-1">
                              {t.calculatorModalCardTypeSelected}
                            </p>
                            <p className="text-white text-lg md:text-2xl font-bold">
                              {selectedCard ||
                                getCardTypeLabel(selectedCardType)}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-center gap-4 md:gap-6 mt-auto pt-8">
                  {step < 5 ? (
                    <>
                      <button
                        onClick={handleBack}
                        disabled={step === 1}
                        className={`w-[150px] md:w-[132px] h-[54px] rounded-[40px] text-base font-semibold transition-all ${
                          step === 1
                            ? 'bg-transparent border-2 border-white/20 text-white/20 cursor-not-allowed'
                            : 'bg-transparent border-2 border-white text-white hover:bg-white/10'
                        }`}
                      >
                        {t.calculatorModalBack}
                      </button>
                      <button
                        onClick={handleNext}
                        disabled={!canProceed()}
                        className={`w-[150px] md:w-[132px] h-[54px] rounded-[40px] text-base font-semibold transition-all ${
                          canProceed()
                            ? 'bg-white hover:bg-white/90'
                            : 'bg-white/20 text-white/50 cursor-not-allowed'
                        }`}
                      >
                        {canProceed() ? (
                          <span className="bg-gradient-to-r from-[#680C61] via-[#D10057] to-[#FF5B51] bg-clip-text text-transparent">
                            {t.calculatorModalNext}
                          </span>
                        ) : (
                          t.calculatorModalNext
                        )}
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={handleStartAgain}
                        className="w-[150px] md:w-[132px] h-[54px] rounded-[40px] text-base font-semibold bg-transparent border-2 border-white text-white hover:bg-white/10 transition-all"
                      >
                        {t.calculatorModalStartAgain}
                      </button>
                      <button
                        onClick={() => {
                          resetAndClose();
                          router.push(`/${lang}/offers`);
                        }}
                        className="w-[150px] md:w-[132px] h-[54px] rounded-[40px] text-base font-semibold bg-white hover:bg-white/90 transition-all"
                      >
                        <span className="bg-gradient-to-r from-[#680C61] via-[#D10057] to-[#FF5B51] bg-clip-text text-transparent">
                          {t.calculatorModalExplore}
                        </span>
                      </button>
                    </>
                  )}
                </div>

                {/* Disclaimer - only on results */}
                {step === 5 && (
                  <p className="text-white/50 text-[10px] md:text-xs text-center mt-4 md:mt-6 max-w-md mx-auto px-2">
                    {t.calculatorModalDisclaimer}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
