import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { TranslationBundle } from '../data/translations';

interface TestimonialsFaqSectionProps {
  t: TranslationBundle;
}

export function TestimonialsFaqSection({ t }: TestimonialsFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* Quiet borderless testimonials band */}
      <section className="w-full py-20 lg:py-24 bg-[#F4F7FA] border-b border-[#D6E1EC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-12">
          <h2
            style={{ textWrap: 'balance' }}
            className="text-[clamp(1.9rem,3.4vw,2.75rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0D2238] max-w-xl"
          >
            {t.testimonials.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {t.testimonials.items.map((item) => (
              <figure key={item.author} className="flex flex-col justify-between gap-6">
                <blockquote className="text-[15px] leading-[1.65] text-[#0D2238]">
                  “{item.quote}”
                </blockquote>

                <figcaption className="pt-4 border-t border-[#D6E1EC] space-y-0.5">
                  <div className="text-sm font-semibold text-[#0D2238]">{item.author}</div>
                  <div className="text-xs text-[#5E7287]">{item.service}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Band */}
      <section id="faq" className="w-full py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#D6E1EC]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <h2
                style={{ textWrap: 'balance' }}
                className="text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.1] font-bold tracking-[-0.03em] text-[#0D2238]"
              >
                {t.faq.title}
              </h2>
              <p className="text-[15px] text-[#42566B] leading-relaxed">
                {t.faq.subtitle}
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#D6E1EC] border-y border-[#D6E1EC]">
              {t.faq.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-6 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B63A6]"
                    >
                      <span className="text-[16px] font-semibold text-[#0D2238] leading-snug">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#42566B] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0B63A6]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-[15px] leading-[1.65] text-[#42566B]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
