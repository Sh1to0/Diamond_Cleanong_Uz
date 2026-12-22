import { Instagram, Send } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/business';
import type { TranslationBundle } from '../data/translations';

interface AboutProcessSectionProps {
  t: TranslationBundle;
}

export function AboutProcessSection({ t }: AboutProcessSectionProps) {
  return (
    <section id="about" className="w-full py-20 lg:py-24 bg-white border-b border-[#E2E7ED]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-16 lg:space-y-20">
        {/* About Diamond Cleaning (from verified Instagram bio) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold tracking-wide text-[#0F5C6E]">
              {t.aboutProcess.kicker}
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] font-semibold tracking-tight text-[#0E1A24]"
            >
              {t.aboutProcess.title}
            </h2>
            <p className="font-display italic text-xl text-[#0F5C6E]">
              “{t.aboutProcess.slogan}”
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-lg font-medium text-[#0E1A24] leading-snug">
              {t.aboutProcess.bioLead}
            </p>
            {t.aboutProcess.bioLines.map((line) => (
              <p key={line} className="text-sm sm:text-[15px] text-[#4A5968] leading-relaxed">
                {line}
              </p>
            ))}

            <div className="flex flex-wrap items-center gap-6 pt-3 border-t border-[#E2E7ED]">
              <a
                href={BUSINESS_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E1A24] hover:text-[#0F5C6E] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#0F5C6E]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.instagramHandle}</span>
              </a>
              <a
                href={BUSINESS_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0E1A24] hover:text-[#0F5C6E] transition-colors"
              >
                <Send className="w-4 h-4 text-[#0F5C6E]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.telegramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 3 Quality Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-[#E2E7ED]">
          {t.aboutProcess.pillars.map((pillar) => (
            <div key={pillar.title} className="space-y-2">
              <h3 className="text-base font-semibold text-[#0E1A24]">{pillar.title}</h3>
              <p className="text-sm text-[#4A5968] leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* 3-Step Booking Workflow */}
        <div className="bg-[#F7F8FA] border border-[#E2E7ED] rounded-lg p-6 sm:p-8 lg:p-10 space-y-8">
          <h3 className="font-display text-3xl font-semibold text-[#0E1A24]">
            {t.aboutProcess.stepsHeading}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.aboutProcess.steps.map((step) => (
              <div key={step.index} className="space-y-2.5">
                <span className="font-mono text-xs font-medium text-[#0F5C6E] tabular-nums">
                  {step.index}.
                </span>
                <h4 className="font-display text-2xl font-semibold text-[#0E1A24]">
                  {step.title}
                </h4>
                <p className="text-sm text-[#4A5968] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
