'use client';

import Link from 'next/link';

// Helper function to render text with styled links
function renderTextWithLinks(text: string) {
  // Pattern to match URLs like www.adcb.com or www.adcbislamic.com
  const urlPattern = /(www\.adcb\.com|www\.adcbislamic\.com)/g;
  const parts = text.split(urlPattern);

  return parts.map((part, index) => {
    if (part === 'www.adcb.com') {
      return (
        <a
          key={index}
          href="https://www.adcb.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#D10057] hover:underline"
        >
          {part}
        </a>
      );
    }
    if (part === 'www.adcbislamic.com') {
      return (
        <a
          key={index}
          href="https://www.adcbislamic.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0066B2] hover:underline"
        >
          {part}
        </a>
      );
    }
    return part;
  });
}

// Types for legal page content structure
export interface DefinitionItem {
  term: string;
  description: string;
}

export interface ListItem {
  letter?: string;
  content: string;
}

export interface SubSection {
  number: string;
  content: string;
  items?: ListItem[];
}

export interface Section {
  number: string;
  title: string;
  isSchedule?: boolean;
  intro?: string;
  definitions?: DefinitionItem[];
  paragraphs?: string[];
  subsections?: SubSection[];
  note?: string;
  scheduleItems?: string[];
  subSections?: {
    title: string;
    content: string;
    items?: { number: string; content: string }[];
  }[];
}

export interface LegalPageContent {
  title: string;
  breadcrumb: string;
  sections: Section[];
}

interface LegalPageLayoutProps {
  content: LegalPageContent;
  lang?: 'en' | 'ar';
}

export default function LegalPageLayout({
  content,
  lang = 'en',
}: LegalPageLayoutProps) {
  const isRTL = lang === 'ar';
  const homeText = isRTL ? 'الرئيسية' : 'Home';

  return (
    <main className="bg-[#F5F5F5] min-h-screen" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="max-w-[1311px] mx-auto px-4 md:px-16 py-8 md:py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[#666666] mb-8">
          <Link href={`/${lang}`} className="hover:text-[#273239]">
            {homeText}
          </Link>
          <span>{isRTL ? '<' : '>'}</span>
          <span className="text-[#273239] font-medium">
            {content.breadcrumb}
          </span>
        </nav>

        {/* Title */}
        <h1 className="font-dm text-[32px] md:text-[55px] font-bold text-[#273239] leading-[110%] tracking-[0px] mb-12">
          {content.title}
        </h1>

        {/* Sections */}
        <div className="flex flex-col gap-12">
          {content.sections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="flex flex-col gap-6">
              {/* Section Header */}
              {section.isSchedule ? (
                <h2 className="font-dm text-xl font-bold text-[#273239] leading-[140%] text-center">
                  {section.title}
                </h2>
              ) : (
                <div className="flex items-start gap-2">
                  <span className="font-dm text-xl font-bold text-[#273239] leading-[140%]">
                    {section.number}.
                  </span>
                  <span className="font-dm text-xl font-bold text-[#273239] leading-[140%]">
                    {section.title}
                  </span>
                </div>
              )}

              {/* Intro Text */}
              {section.intro && (
                <p className="font-dm text-sm text-[#1D1D1F] leading-[18px]">
                  {renderTextWithLinks(section.intro)}
                </p>
              )}

              {/* Definitions */}
              {section.definitions && section.definitions.length > 0 && (
                <div className="flex flex-col gap-6">
                  {section.definitions.map((def, defIndex) => (
                    <div
                      key={defIndex}
                      className="flex flex-col md:flex-row gap-3"
                    >
                      <span className="font-dm text-sm font-bold text-[#1D1D1F] leading-[18px] md:w-[200px] flex-shrink-0">
                        {def.term}
                      </span>
                      <p className="font-dm text-sm text-[#1D1D1F] leading-[18px] flex-1">
                        {renderTextWithLinks(def.description)}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Paragraphs */}
              {section.paragraphs && section.paragraphs.length > 0 && (
                <div className="flex flex-col gap-3">
                  {section.paragraphs.map((para, paraIndex) => (
                    <p
                      key={paraIndex}
                      className="font-dm text-sm text-[#1D1D1F] leading-[18px]"
                    >
                      {renderTextWithLinks(para)}
                    </p>
                  ))}
                </div>
              )}

              {/* Subsections */}
              {section.subsections && section.subsections.length > 0 && (
                <div className="flex flex-col gap-3">
                  {section.subsections.map((sub, subIndex) => (
                    <div key={subIndex} className="flex flex-col gap-3">
                      <div className="flex gap-3">
                        <span className="font-dm text-sm font-bold text-[#1D1D1F] leading-[18px] flex-shrink-0">
                          {sub.number}
                        </span>
                        <p className="font-dm text-sm text-[#1D1D1F] leading-[18px] flex-1">
                          {renderTextWithLinks(sub.content)}
                        </p>
                      </div>

                      {/* Nested list items */}
                      {sub.items && sub.items.length > 0 && (
                        <div className="flex flex-col gap-3 ml-8">
                          {sub.items.map((item, itemIndex) => (
                            <div key={itemIndex} className="flex gap-3">
                              <span className="font-dm text-sm text-[#1D1D1F] leading-[18px] flex-shrink-0">
                                {item.letter}.
                              </span>
                              <p className="font-dm text-sm text-[#1D1D1F] leading-[18px] flex-1">
                                {renderTextWithLinks(item.content)}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Note */}
              {section.note && (
                <p className="font-dm text-sm text-[#1D1D1F] leading-[18px]">
                  {renderTextWithLinks(section.note)}
                </p>
              )}

              {/* Schedule Items */}
              {section.scheduleItems && section.scheduleItems.length > 0 && (
                <div className="flex flex-col gap-3">
                  {section.scheduleItems.map((item, itemIndex) => (
                    <p
                      key={itemIndex}
                      className="font-dm text-sm text-[#1D1D1F] leading-[18px]"
                    >
                      {renderTextWithLinks(item)}
                    </p>
                  ))}
                </div>
              )}

              {/* Sub-Sections with titles (for Schedule sections) */}
              {section.subSections && section.subSections.length > 0 && (
                <div className="flex flex-col gap-6">
                  {section.subSections.map((subSec, subSecIndex) => (
                    <div key={subSecIndex} className="flex flex-col gap-2">
                      <h4 className="font-dm text-sm font-bold text-[#1D1D1F] leading-[18px]">
                        {subSec.title}
                      </h4>
                      {subSec.content && (
                        <p className="font-dm text-sm text-[#1D1D1F] leading-[18px]">
                          {renderTextWithLinks(subSec.content)}
                        </p>
                      )}
                      {subSec.items && subSec.items.length > 0 && (
                        <div className="flex flex-col gap-3 mt-2">
                          {subSec.items.map((item, itemIndex) => (
                            <div key={itemIndex} className="flex gap-3">
                              <span className="font-dm text-sm text-[#1D1D1F] leading-[18px] flex-shrink-0">
                                {item.number}.
                              </span>
                              <p className="font-dm text-sm text-[#1D1D1F] leading-[18px] flex-1">
                                {renderTextWithLinks(item.content)}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
