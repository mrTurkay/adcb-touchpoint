import { LanguageType } from '@/types/languages.type';

export interface HeaderProps {
  className?: string;
  lang: LanguageType;
  dict: Record<string, string>;
  onDownloadClick?: () => void;
}
