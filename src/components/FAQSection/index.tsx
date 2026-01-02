'use client';

import { useState } from 'react';
import { FAQSectionProps } from './faq-section.type';

export default function FAQSection({
  title,
  subtitle,
  items,
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto px-6 sm:px-6 lg:px-8 pad-65-lg">
        {/* Header */}
        <div className="mb-8 md:mb-12">
          <h2 className="font-dm text-[28px] md:text-[40px] font-bold leading-[120%] text-[#273239]">
            {title}
          </h2>
          <p className="font-dm text-[28px] md:text-[40px] font-bold leading-[120%] text-[#273239]">
            {subtitle}
          </p>
        </div>

        {/* Accordion Card */}
        <div className="rounded-2xl md:rounded-3xl border border-[#E8E8ED] overflow-hidden bg-white">
          {items.map((item, index) => (
            <div
              key={index}
              className={
                index !== items.length - 1 ? 'border-b border-[#E8E8ED]' : ''
              }
            >
              <button
                onClick={() => toggleAccordion(index)}
                aria-expanded={openIndex === index}
                className="w-full flex items-center justify-between py-5 md:py-6 px-6 md:px-8 text-left hover:bg-gray-50/50 transition-colors"
              >
                <span className="font-dm text-[16px] md:text-[18px] font-medium text-[#273239] pr-4">
                  {item.question}
                </span>

                <div className="flex-shrink-0">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={`transform transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                  >
                    <path
                      d="M6 9L12 15L18 9"
                      stroke="#273239"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="px-6 md:px-8 pb-6">
                  {item.answer && (
                    <p className="text-[15px] md:text-base text-gray-600 mb-4">
                      {item.answer}
                    </p>
                  )}

                  {item.steps && item.steps.length > 0 && (
                    <ol className="space-y-3 mb-4">
                      {item.steps.map((step, stepIndex) => (
                        <li key={stepIndex} className="flex items-start gap-3">
                          <span
                            className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-semibold"
                            style={{
                              background:
                                'linear-gradient(135deg, #9B1B6E 0%, #D10057 100%)',
                            }}
                          >
                            {stepIndex + 1}
                          </span>
                          <span className="text-[14px] text-gray-700 leading-relaxed pt-0.5">
                            {step}
                          </span>
                        </li>
                      ))}
                    </ol>
                  )}

                  {item.link && (
                    <p className="text-[15px] text-gray-600">
                      {item.link.text}{' '}
                      <a
                        href={item.link.url}
                        className="text-[#9B1B6E] underline font-medium"
                      >
                        {item.link.clickHereText}
                      </a>
                      .
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
