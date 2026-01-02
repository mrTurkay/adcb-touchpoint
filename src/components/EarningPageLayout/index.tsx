'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import SegmentedTabs, { Tab } from '@/components/SegmentedTabs';
import DataTable from '@/components/DataTable';
import type { PersonalBankingTable } from '@/types/config.types';
import type { LanguageType } from '@/types/languages.type';

interface EarningPageLayoutProps {
  heroImage: string;
  breadcrumbTitle: string;
  title: string;
  subtitle?: string;
  tabs?: Tab[];
  tables: Record<string, PersonalBankingTable>;
  notes?: string;
  disclaimer?: string;
  isLoading?: boolean;
  lang?: LanguageType;
}

function EarningPageLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      {/* Hero skeleton */}
      <div className="w-full h-[calc(75vh-5rem)] min-h-[500px] bg-gradient-to-r from-gray-300 to-gray-200 animate-pulse" />

      {/* Content skeleton */}
      <div className="max-w-[1312px] mx-auto px-4 md:px-16 -mt-16">
        <div className="bg-white rounded-[24px] shadow-lg p-6 md:p-10">
          {/* Table skeleton */}
          <div className="border border-gray-200 rounded-[24px] overflow-hidden">
            <div className="h-16 bg-gray-100 animate-pulse" />
            {[1, 2, 3, 4, 5].map(i => (
              <div
                key={i}
                className="h-16 border-b border-gray-100 bg-gray-50 animate-pulse"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EarningPageLayout({
  heroImage,
  breadcrumbTitle,
  title,
  subtitle,
  tabs,
  tables,
  notes,
  disclaimer,
  isLoading,
  lang = 'en',
}: EarningPageLayoutProps) {
  const hasTabs = tabs && tabs.length > 0;
  const initialTab = hasTabs ? tabs[0].id : '';
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const isRTL = lang === 'ar';
  const homeText = isRTL ? 'الرئيسية' : 'Home';
  const disclaimerText = isRTL ? 'إخلاء المسؤولية' : 'Disclaimer';

  // Update active tab if tabs change and current tab is invalid
  const effectiveActiveTab =
    hasTabs && tabs.some(t => t.id === activeTab) ? activeTab : initialTab;

  if (isLoading) {
    return <EarningPageLoadingSkeleton />;
  }

  // If no tabs, get the first table (or use 'default' key)
  const currentTable = hasTabs
    ? tables[effectiveActiveTab]
    : tables['default'] || Object.values(tables)[0];

  return (
    <div className="min-h-screen bg-[#F5F5F5]" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero Section with Curve */}
      <div className="w-full h-[calc(75vh-5rem)] min-h-[500px] relative overflow-hidden">
        {/* Background Image */}
        <Image
          src={heroImage}
          alt=""
          fill
          className="object-cover"
          priority
          unoptimized
        />

        {/* Subtle Overlay for text readability */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Hero Content */}
        <div className="relative z-10 h-full flex flex-col justify-center">
          {/* Breadcrumb */}
          <div className="absolute top-6 md:top-8 left-0 right-0">
            <div className="max-w-[1312px] mx-auto px-4 md:px-16">
              <nav className="flex items-center gap-2 text-sm text-white/80">
                <Link href={`/${lang}`} className="hover:text-white">
                  {homeText}
                </Link>
                <span>{isRTL ? '<' : '>'}</span>
                <span className="text-white font-medium">
                  {breadcrumbTitle}
                </span>
              </nav>
            </div>
          </div>

          {/* Title, Subtitle and Tabs - Same Column */}
          <div className="max-w-[1312px] mx-auto px-4 md:px-16 w-full">
            <div className="max-w-xl">
              <h1 className="font-dm text-[32px] md:text-[55px] font-bold text-white leading-[110%] mb-4">
                {title}
              </h1>
              {subtitle && (
                <p className="font-dm text-base md:text-lg text-white/90 leading-relaxed max-w-md mb-8">
                  {subtitle}
                </p>
              )}
              {/* Tabs - Under Description (only if tabs exist) */}
              {hasTabs && (
                <div className="max-w-full overflow-x-auto scrollbar-hide">
                  <SegmentedTabs
                    tabs={tabs}
                    activeTab={effectiveActiveTab}
                    onTabChange={setActiveTab}
                    variant="dark"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Curved Bottom */}
        <div className="absolute bottom-0 left-0 w-full z-10 pointer-events-none">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="w-full h-[60px] md:h-[100px]"
          >
            <path
              d="M0,120 L0,10 Q300,110 700,90 Q1100,70 1440,30 L1440,120 Z"
              fill="#F5F5F5"
            />
          </svg>
        </div>
      </div>

      {/* Content Card - Overlapping Hero */}
      <div className="max-w-[1312px] mx-auto px-4 md:px-16 -mt-[50px] md:-mt-[60px] relative z-20 pb-16">
        <div
          className="bg-white rounded-[24px] p-6 md:p-10"
          style={{
            boxShadow: '0px 8px 32px rgba(0, 0, 0, 0.08)',
          }}
        >
          {/* Data Table */}
          {currentTable && (
            <DataTable
              columns={currentTable.columns}
              rows={currentTable.rows}
            />
          )}

          {/* Notes and Disclaimer */}
          <div className="mt-8 space-y-6">
            {/* Notes */}
            {notes && (
              <p className="text-sm text-[#1E1E1E] leading-[18px] font-dm">
                {notes}
              </p>
            )}

            {/* Disclaimer */}
            {disclaimer && (
              <div className="space-y-1.5">
                <h4 className="text-base font-bold text-[#1E1E1E] font-dm">
                  {disclaimerText}
                </h4>
                <p className="text-sm text-[#1E1E1E] leading-[18px] font-dm">
                  {disclaimer}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
