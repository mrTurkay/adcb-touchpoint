import { NextResponse } from 'next/server';
import Negotiator from 'negotiator';
import { match } from '@formatjs/intl-localematcher';
import { supportedLanguages, defaultLanguage } from '@/lib/consts';

let locales = supportedLanguages;

function getLocale(request) {
  const headers = {
    'accept-language':
      request.headers.get('accept-language') || defaultLanguage,
  };
  const languages = new Negotiator({ headers }).languages();
  return match(languages, locales, 'ar');
}

export function proxy(request) {
  const { pathname } = request.nextUrl;

  // Explicitly skip all static assets and _next paths
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Check if there is any supported locale in the pathname
  const pathnameHasLocale = locales.some(
    locale => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return NextResponse.next();

  const locale = getLocale(request);
  request.nextUrl.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ['/((?!_next|api|favicon.ico|.*\\..*).*)'],
};
