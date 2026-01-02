'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { ROUTES, NAV_ITEMS, NAV_DICT_KEYS } from '@/lib/routes';
import Icon from '../Icon';
import { HeaderProps } from './header.type';

export default function Header({
  className,
  lang,
  dict,
  onDownloadClick,
}: HeaderProps) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu on route change
  // useEffect(() => {
  //   memoClose();
  // }, [pathname]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const isActiveRoute = (route: string) => {
    const fullRoute = `/${lang}${route}`;
    if (route === '/') {
      return pathname === `/${lang}` || pathname === `/${lang}/`;
    }
    return pathname.startsWith(fullRoute);
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <header
        className={cn(
          'w-full h-20 sticky top-0 z-50 bg-white border-b border-black/[0.12]',
          className
        )}
        aria-label="Main navigation"
      >
        <div className="w-full max-w-[1440px] mx-auto h-full flex items-center justify-between px-4 md:px-16 py-5">
          {/* Mobile: Menu button | Desktop: Logo */}
          <div className="flex items-center gap-3">
            {/* Mobile hamburger button */}
            <button
              className="md:hidden p-2 -ml-2"
              onClick={toggleMenu}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
            >
              <Icon
                name={isMenuOpen ? 'close' : 'menu'}
                width={24}
                height={24}
              />
            </button>

            {/* Logo */}
            <Link href={`/${lang}`} className="md:hidden">
              <Image
                src="/touchpoints-icon.png"
                alt="touchpoints icon"
                width={25}
                height={25}
                unoptimized
              />
            </Link>
            <Link
              href={`/${lang}`}
              className="hidden md:flex items-start gap-[6px] h-[29px] mt-[1px]"
            >
              <img
                src="/touchpoints-icon.png"
                alt="Touchpoint"
                className="h-[29px] w-auto"
              />
              <img
                src="/header-touchpoints.png"
                alt="Touchpoint"
                className="h-[12px] w-auto mt-[14px]"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-6">
              {NAV_ITEMS.map(key => {
                const route = ROUTES[key];
                const isActive = isActiveRoute(route);
                const dictKey = NAV_DICT_KEYS[key];

                return (
                  <li key={key}>
                    <Link
                      href={`/${lang}${route}`}
                      className={cn(
                        'p-3 font-dm text-[16px] font-extrabold leading-[24px] tracking-[0px]',
                        isActive ? 'text-brand' : 'text-[#273239]'
                      )}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {dict[dictKey]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* CTA Button & Language (Desktop: both, Mobile: CTA only) */}
          <div className="flex items-center gap-4">
            {/* Mobile: Direct link */}
            <a
              href="http://www.adcb.com/tpapp"
              target="_blank"
              rel="noopener noreferrer"
              className="md:hidden flex items-center justify-center h-10 px-8 rounded-[36px] text-white font-dm text-sm font-semibold bg-[linear-gradient(104.33deg,#680C61_-9.77%,#D10057_53.78%,#DF0041_72.03%,#FF5B51_106.05%)] hover:opacity-90 transition-opacity"
            >
              {dict.headerCTA}
            </a>
            {/* Desktop: Popup trigger */}
            <button
              onClick={onDownloadClick}
              className="hidden md:flex items-center justify-center h-10 px-8 rounded-[36px] text-white font-dm text-sm font-semibold bg-[linear-gradient(104.33deg,#680C61_-9.77%,#D10057_53.78%,#DF0041_72.03%,#FF5B51_106.05%)] hover:opacity-90 transition-opacity"
            >
              {dict.headerCTA}
            </button>
            <Link
              href={
                lang === 'en'
                  ? pathname.replace('/en', '/ar')
                  : pathname.replace('/ar', '/en')
              }
              className="hidden md:block font-dm text-[16px] font-normal leading-[140%] tracking-[0%] text-[#273239]"
            >
              {dict.language}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-[60] bg-white transform transition-transform duration-300 ease-in-out md:hidden',
          isMenuOpen
            ? 'translate-x-0'
            : lang === 'ar'
              ? 'translate-x-full'
              : '-translate-x-full'
        )}
        style={{ top: '5rem' }}
        aria-hidden={!isMenuOpen}
      >
        <nav className="flex flex-col h-full">
          {/* Navigation Links */}
          <ul className="flex-1 flex flex-col items-center justify-center gap-8">
            {NAV_ITEMS.map(key => {
              const route = ROUTES[key];
              const isActive = isActiveRoute(route);
              const dictKey = NAV_DICT_KEYS[key];

              return (
                <li key={key}>
                  <Link
                    href={`/${lang}${route}`}
                    className={cn(
                      'text-2xl font-semibold',
                      isActive && 'text-brand'
                    )}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {dict[dictKey]}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Footer section */}
          <div className="border-t border-gray-200 py-6 px-4">
            {/* Language Switcher */}
            <div className="flex justify-center mb-6">
              <Link
                href={
                  lang === 'en'
                    ? pathname.replace('/en', '/ar')
                    : pathname.replace('/ar', '/en')
                }
                className="text-lg"
                onClick={() => setIsMenuOpen(false)}
              >
                {dict.language}
              </Link>
            </div>

            {/* Terms & Privacy */}
            <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
              <Link href={`/${lang}/terms`}>Terms & Conditions</Link>
              <span className="text-gray-300">|</span>
              <Link href={`/${lang}/privacy`}>Privacy Policy</Link>
            </div>
          </div>
        </nav>
      </div>

      {/* Backdrop */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-[55] bg-black/20 md:hidden"
          style={{ top: '5rem' }}
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
