import { BUSINESS_CONFIG, SERVICES } from '../data/business';
import type { TranslationBundle } from '../data/translations';
import type { Locale, ServiceId } from '../types';

interface FooterProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  t: TranslationBundle;
  onNavigate: (sectionId: string) => void;
  onSelectService: (serviceId: ServiceId) => void;
}

export function Footer({
  locale,
  onLocaleChange,
  t,
  onNavigate,
  onSelectService,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0D2238] text-[#C8D7E6] pt-16 pb-10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/14">
          <div className="lg:col-span-4 space-y-4">
            <div className="text-2xl font-bold text-white tracking-[-0.025em]">
              {BUSINESS_CONFIG.brandName}
            </div>
            <p className="text-sm leading-relaxed text-[#A8BFD6] max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs">
              <span className="text-[#8CA8C4]">{t.footer.langLabel}:</span>
              {(['en', 'ru', 'uz'] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLocaleChange(code)}
                  className={`px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                    locale === code
                      ? 'bg-white/18 text-white'
                      : 'text-[#8CA8C4] hover:text-white'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">
              {t.footer.servicesHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(srv.id)}
                    className="text-left text-[#A8BFD6] hover:text-white transition-colors cursor-pointer"
                  >
                    {t.servicesSection.items[srv.id].title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">
              {t.footer.companyHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('addons')}
                  className="text-[#A8BFD6] hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.addons}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('results')}
                  className="text-[#A8BFD6] hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.results}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('estimator')}
                  className="text-[#A8BFD6] hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.estimator}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-[#A8BFD6] hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.about}
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">
              {t.footer.hoursHeading}
            </h3>
            <p className="text-sm text-[#C8D7E6] tabular-nums">
              {locale === 'ru' ? 'Пн–Вс' : locale === 'uz' ? 'Du–Ya' : 'Mon–Sun'},{' '}
              {BUSINESS_CONFIG.hoursDisplay}
            </p>
            <div className="pt-1 space-y-1.5 text-sm">
              <div>
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  className="font-semibold text-white hover:text-[#8DC2EA] transition-colors tabular-nums"
                >
                  {BUSINESS_CONFIG.phoneDisplay}
                </a>
              </div>
              <div>
                <a
                  href={BUSINESS_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A8BFD6] hover:text-white transition-colors"
                >
                  Instagram: {BUSINESS_CONFIG.instagramHandle}
                </a>
              </div>
              <div>
                <a
                  href={BUSINESS_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A8BFD6] hover:text-white transition-colors"
                >
                  Telegram: {BUSINESS_CONFIG.telegramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#8CA8C4]">
          <p>{t.footer.regionLine}</p>
          <p>
            © {year} {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
