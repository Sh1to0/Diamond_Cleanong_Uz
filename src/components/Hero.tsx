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
    <section id="top" className="w-full bg-[#FFFFFF] pb-14 sm:pb-20 border-b border-[#D6E1EC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-8 sm:pt-12 dc-hero-enter">
        {/* Headline + Language Switch */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-3xl space-y-5">
            <h1
              style={{ textWrap: 'balance' }}
              className="text-[clamp(2.35rem,5vw,4.15rem)] leading-[1.04] font-bold tracking-[-0.035em] text-[#0D2238]"
            >
              {t.hero.headline}
            </h1>
            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#42566B] max-w-[56ch]">
              {t.hero.subtitle}
            </p>
          </div>

          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#E7EFF6] self-start shrink-0"
          >
            {LOCALE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onLocaleChange(opt.code)}
                aria-pressed={locale === opt.code}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63A6] ${
                  locale === opt.code
                    ? 'bg-white text-[#0D2238] shadow-xs'
                    : 'text-[#42566B] hover:text-[#0D2238]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Direct Action Row */}
        <div className="flex flex-wrap items-center gap-5 mb-10 sm:mb-12">
          <button
            type="button"
            onClick={() => onNavigate('estimator')}
            className="inline-flex items-center justify-center px-7 py-3.5 text-[15px] font-semibold text-white bg-[#0B63A6] hover:bg-[#084E84] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B63A6]"
          >
            {t.hero.primaryCta}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="inline-flex items-center py-2 text-[15px] font-semibold text-[#0D2238] hover:text-[#0B63A6] underline underline-offset-4 decoration-[#C8D7E6] hover:decoration-[#0B63A6] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63A6] rounded-sm"
          >
            {t.hero.secondaryCta}
          </button>
        </div>

        {/* Dominant Full-Width Architectural Photograph */}
        <div className="w-full aspect-[16/9] sm:aspect-[21/10] overflow-hidden rounded-2xl bg-[#E7EFF6]">
          <SafeImage
            src={IMAGES.heroLiving}
            alt={t.hero.imageAlt}
            loading="eager"
            fallbackTitle="Diamond Cleaning"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
