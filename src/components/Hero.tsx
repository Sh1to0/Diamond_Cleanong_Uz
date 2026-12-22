import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/business';
import type { TranslationBundle } from '../data/translations';
import type { Locale } from '../types';
import { SafeImage } from './SafeImage';

interface HeroProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  t: TranslationBundle;
  onNavigate: (sectionId: string) => void;
}

const LOCALE_OPTIONS: { code: Locale; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
  { code: 'uz', label: 'UZ' },
];

export function Hero({ locale, onLocaleChange, t, onNavigate }: HeroProps) {
  return (
    <section id="top" className="w-full bg-[#F7F8FA] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20 border-b border-[#E2E7ED]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Top utility line inside Hero (keeps header strictly 3-zone) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 lg:pb-10">
          <p className="text-xs sm:text-sm font-medium text-[#4A5968] tracking-wide">
            {t.hero.eyebrowRegion}
          </p>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center gap-1 p-1 rounded-md bg-[#EAEFF3]"
          >
            {LOCALE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onLocaleChange(opt.code)}
                aria-pressed={locale === opt.code}
                className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E] ${
                  locale === opt.code
                    ? 'bg-white text-[#0E1A24] shadow-xs'
                    : 'text-[#4A5968] hover:text-[#0E1A24]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Balanced 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <h1
                style={{ textWrap: 'balance' }}
                className="font-display text-[clamp(2.5rem,4.4vw,3.85rem)] leading-[1.06] font-semibold tracking-tight text-[#0E1A24]"
              >
                {t.hero.headline}
              </h1>

              <p className="text-base sm:text-[17px] leading-relaxed text-[#4A5968] max-w-[46ch]">
                {t.hero.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('estimator')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0F5C6E] hover:bg-[#0A4654] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F5C6E]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center text-sm font-semibold text-[#0E1A24] hover:text-[#0F5C6E] underline underline-offset-4 decoration-[#CBD5E1] hover:decoration-[#0F5C6E] py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E] rounded-sm"
              >
                {t.hero.secondaryCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="w-full h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[430px] overflow-hidden rounded-lg bg-[#E2E7ED]">
              <SafeImage
                src={IMAGES.heroLiving}
                alt={t.hero.imageAlt}
                loading="eager"
                fallbackTitle="Diamond Cleaning · Tashkent Region"
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-12 lg:mt-14 pt-8 border-t border-[#E2E7ED] grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {t.hero.stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="font-mono text-2xl sm:text-[26px] font-medium text-[#0E1A24] tabular-nums tracking-tight">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-[#0E1A24]">{stat.label}</div>
              <div className="text-xs text-[#64748B] leading-snug">{stat.context}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
