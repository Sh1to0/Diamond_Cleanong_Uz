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
      {/* Testimonials Band */}
      <section className="w-full py-20 lg:py-24 bg-[#F7F8FA] border-b border-[#E2E7ED]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-xs font-semibold tracking-wide text-[#0F5C6E]">
              {t.testimonials.kicker}
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] font-semibold tracking-tight text-[#0E1A24]"
            >
              {t.testimonials.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.testimonials.items.map((item) => (
              <figure
                key={item.author}
                className="flex flex-col justify-between bg-white border border-[#E2E7ED] rounded-lg p-6 sm:p-7 gap-6"
              >
                <blockquote className="text-sm sm:text-[15px] leading-relaxed text-[#334155]">
                  “{item.quote}”
                </blockquote>

                <figcaption className="pt-4 border-t border-[#F1F4F7] space-y-0.5">
                  <div className="text-sm font-semibold text-[#0E1A24]">{item.author}</div>
                  <div className="text-xs text-[#64748B]">{item.service}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Band */}
      <section id="faq" className="w-full py-20 lg:py-24 bg-white border-b border-[#E2E7ED]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#0F5C6E]">
                {t.faq.kicker}
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="font-display text-[clamp(1.9rem,3vw,2.65rem)] leading-[1.1] font-semibold tracking-tight text-[#0E1A24]"
              >
                {t.faq.title}
              </h2>
              <p className="text-sm sm:text-[15px] text-[#4A5968] leading-relaxed">
                {t.faq.subtitle}
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E2E7ED] border-y border-[#E2E7ED]">
              {t.faq.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-6 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F5C6E]"
                    >
                      <span className="text-base font-semibold text-[#0E1A24] leading-snug">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#4A5968] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0F5C6E]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm sm:text-[15px] leading-relaxed text-[#4A5968]">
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
