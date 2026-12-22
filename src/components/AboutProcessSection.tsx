import { Instagram, Send } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/business';
import type { TranslationBundle } from '../data/translations';

interface AboutProcessSectionProps {
  t: TranslationBundle;
}

export function AboutProcessSection({ t }: AboutProcessSectionProps) {
  return (
    <section id="about" className="w-full py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#D6E1EC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-16 lg:space-y-20">
        {/* About Diamond Cleaning */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2
              style={{ textWrap: 'balance' }}
              className="text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0D2238]"
            >
              {t.aboutProcess.title}
            </h2>
            <p className="text-lg font-medium text-[#0B63A6]">
              {t.aboutProcess.slogan}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-lg font-semibold text-[#0D2238] leading-snug">
              {t.aboutProcess.bioLead}
            </p>
            {t.aboutProcess.bioLines.map((line) => (
              <p key={line} className="text-[15px] sm:text-[16px] text-[#42566B] leading-[1.65]">
                {line}
              </p>
            ))}

            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-[#D6E1EC]">
              <a
                href={BUSINESS_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D2238] hover:text-[#0B63A6] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#0B63A6]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.instagramHandle}</span>
              </a>
              <a
                href={BUSINESS_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D2238] hover:text-[#0B63A6] transition-colors"
              >
                <Send className="w-4 h-4 text-[#0B63A6]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.telegramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 3-Step Sequential Process (ONLY place numbered sequentially!) */}
        <div className="bg-[#E7EFF6] rounded-2xl p-7 sm:p-10 lg:p-12 space-y-8">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0D2238]">
            {t.aboutProcess.stepsHeading}
          </h3>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.aboutProcess.steps.map((step, i) => (
              <li key={step.index} className="space-y-2.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-[#0B63A6] text-sm font-bold tabular-nums">
                  {i + 1}
                </span>
                <h4 className="text-lg font-bold text-[#0D2238]">{step.title}</h4>
                <p className="text-sm sm:text-[15px] text-[#42566B] leading-relaxed">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
