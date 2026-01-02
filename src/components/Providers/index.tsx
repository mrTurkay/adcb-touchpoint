'use client';

import { ReactNode } from 'react';
import { ConfigProvider } from '@/contexts/ConfigContext';

interface ProvidersProps {
  children: ReactNode;
  initialLanguage?: 'en' | 'ar';
}

export default function Providers({
  children,
  initialLanguage = 'en',
}: ProvidersProps) {
  return (
    <ConfigProvider initialLanguage={initialLanguage}>
      {children}
    </ConfigProvider>
  );
}
