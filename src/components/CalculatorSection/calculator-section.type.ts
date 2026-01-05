export interface CalculatorModalDictionary {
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

export interface CalculatorSectionProps {
  title: string;
  description: string;
  buttonText: string;
  phoneImage: string;
  dictionary?: CalculatorModalDictionary;
  variant?: 'centered' | 'split';
  lang?: 'en' | 'ar';
  // Split variant specific props
  inputPlaceholder?: string;
  inputLabel?: string;
  disclaimer?: string;
  onSubmit?: (phone: string) => void;
}
