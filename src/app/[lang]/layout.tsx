import { Geist, Geist_Mono, DM_Sans } from 'next/font/google';
import '../globals.css';
import { cn } from '@/lib/utils';
import { LanguageType } from '@/types/languages.type';
import AccessibilityButton from '@/components/AccessibilityButton';
import Providers from '@/components/Providers';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang: langParam } = await params;
  const lang = langParam as LanguageType;
  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <body
        className={cn(
          'min-h-screen w-full antialiased bg-[#F5F5F5]',
          geistSans.variable,
          geistMono.variable,
          dmSans.variable
        )}
      >
        <Providers initialLanguage={lang}>
          <main className="w-full">{children}</main>
          <AccessibilityButton />
        </Providers>
      </body>
    </html>
  );
}
