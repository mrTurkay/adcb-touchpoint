import { LanguageType } from '@/types/languages.type';

type FooterVariant = 'dark' | 'light';

export interface FooterProps {
  variant?: FooterVariant;
  lang: LanguageType;
  dict: Record<string, string>;
  onDownloadClick?: () => void;
}
