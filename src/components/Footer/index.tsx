'use client';

import Link from 'next/link';
import { FooterProps } from './footer.type';
import { usePathname } from 'next/navigation';

export default function Footer({
  variant = 'dark',
  lang,
  dict,
  onDownloadClick,
}: FooterProps) {
  const pathname = usePathname();
  const isLight = variant === 'light';
  const isRTL = lang === 'ar';
  const bgClass = isLight ? 'bg-[#F5F5F5] text-gray-900' : 'text-white';
  const borderColor = isLight ? 'border-black/10' : 'border-white/20';
  const linkClass = isLight
    ? 'text-gray-900 no-underline hover:text-gray-600'
    : 'text-white no-underline hover:text-white/80';
  const metaLinkClass = isLight
    ? 'text-gray-600 hover:text-gray-800'
    : 'text-white/60 hover:text-white/80';
  const dividerClass = isLight ? 'bg-black/15' : 'bg-white/40';
  const logoSrc = isLight ? '/svg/logo.svg' : '/svg/logo-white.svg';
  const bodyTextClass = isLight ? 'text-gray-700' : 'text-white/70';

  return (
    <footer
      className={[
        'w-full px-6 md:px-16 relative overflow-hidden border-t border-white/20 md:border-t-0',
        bgClass,
      ].join(' ')}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto flex flex-col gap-6 md:gap-8 py-10 md:py-10 pad-65-lg relative z-10">
        {/* Mobile: Logo + Language on same row */}
        <div className="flex items-center justify-between md:hidden">
          <img src={logoSrc} alt="Touchpoint" className="h-10 w-auto" />
          <Link
            href={
              lang === 'en'
                ? pathname.replace('/en', '/ar')
                : pathname.replace('/ar', '/en')
            }
            className={linkClass}
          >
            {dict.language}
          </Link>
        </div>

        {/* Mobile: Download button */}
        <div className="md:hidden flex justify-start my-6">
          <a
            href="http://www.adcb.com/tpapp"
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-center h-10 px-8 font-dm font-semibold text-sm leading-[115%] rounded-[32px] transition-colors ${
              isLight
                ? 'text-white hover:opacity-90'
                : 'bg-white/90 text-[#680C61] hover:bg-white'
            }`}
            style={
              isLight
                ? {
                    background:
                      'linear-gradient(90deg, #680C61 12.44%, #D10057 51%, #DF0041 66.77%, #FF5B51 96.32%)',
                  }
                : {}
            }
          >
            {dict.footerDownloadApp}
          </a>
        </div>

        {/* Mobile: Contact Info */}
        <div className="md:hidden flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span
              className={`text-xs ${isLight ? 'text-gray-500' : 'text-white/60'}`}
            >
              {dict.footerEmailLabel}
            </span>
            <a
              href="mailto:info@touchpoints.ae"
              className={`font-medium text-sm ${isLight ? 'text-gray-900 hover:text-gray-600' : 'text-white hover:text-white/80'}`}
            >
              info@touchpoints.ae
            </a>
          </div>
          <div className="flex flex-col gap-1">
            <span
              className={`text-xs ${isLight ? 'text-gray-500' : 'text-white/60'}`}
            >
              {dict.footerContactLabel}
            </span>
            <a
              href="tel:600502030"
              className={`font-medium text-sm ${isLight ? 'text-gray-900 hover:text-gray-600' : 'text-white hover:text-white/80'}`}
            >
              600 50 20 30
            </a>
          </div>
        </div>

        {/* Desktop layout */}
        <div className="hidden md:flex items-center justify-between">
          <img src={logoSrc} alt="Touchpoint" className="h-10 w-auto" />

          <div className="flex items-center gap-10">
            {/* Email */}
            <div className="flex flex-col gap-1">
              <span
                className={`text-xs ${isLight ? 'text-gray-500' : 'text-white/60'}`}
              >
                {dict.footerEmailLabel}
              </span>
              <a
                href="mailto:info@touchpoints.ae"
                className={`font-medium text-sm ${isLight ? 'text-gray-900 hover:text-gray-600' : 'text-white hover:text-white/80'}`}
              >
                info@touchpoints.ae
              </a>
            </div>

            {/* Contact Centre */}
            <div className="flex flex-col gap-1">
              <span
                className={`text-xs ${isLight ? 'text-gray-500' : 'text-white/60'}`}
              >
                {dict.footerContactLabel}
              </span>
              <a
                href="tel:600502030"
                className={`font-medium text-sm ${isLight ? 'text-gray-900 hover:text-gray-600' : 'text-white hover:text-white/80'}`}
              >
                600 50 20 30
              </a>
            </div>

            {/* Mobile App */}
            <div className="flex flex-col gap-1">
              <span
                className={`text-xs ${isLight ? 'text-gray-500' : 'text-white/60'}`}
              >
                {dict.footerMobileAppLabel}
              </span>
              <button
                onClick={onDownloadClick}
                className={`font-medium text-sm ${isRTL ? 'text-right' : 'text-left'} ${isLight ? 'text-gray-900 hover:text-gray-600' : 'text-white hover:text-white/80'}`}
              >
                {dict.footerDownloadNow}
              </button>
            </div>

            {/* QR Code */}
            <img
              src="/download/adcb-tp-mobileapp-qrcode.webp"
              alt="QR code to download the app"
              className="h-20 w-20 rounded-xl bg-white p-2"
            />

            {/* Language */}
            <Link
              href={
                lang === 'en'
                  ? pathname.replace('/en', '/ar')
                  : pathname.replace('/ar', '/en')
              }
              className={linkClass}
            >
              {dict.language}
            </Link>
          </div>
        </div>

        <div className={['border-t pt-4', borderColor].join(' ')}>
          <div
            className={[
              'flex flex-col items-start justify-between gap-3 text-[10px] leading-snug md:flex-row md:items-center',
              bodyTextClass,
            ].join(' ')}
          >
            <p>
              {dict.footerCopyright}
              <br />
              {dict.footerLicense}
            </p>
            <div className="flex items-center gap-4 text-[10px] text-white">
              <Link href={`/${lang}/terms`} className={metaLinkClass}>
                {dict.footerTerms}
              </Link>
              <span
                className={['h-4 w-px', dividerClass].join(' ')}
                aria-hidden
              />
              <Link href={`/${lang}/privacy`} className={metaLinkClass}>
                {dict.footerPrivacy}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
