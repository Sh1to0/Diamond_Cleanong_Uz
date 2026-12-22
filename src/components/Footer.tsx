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
    <footer className="w-full bg-[#0E1A24] text-slate-300 pt-16 pb-10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          <div className="lg:col-span-4 space-y-4">
            <div className="font-display text-3xl font-semibold text-white tracking-tight">
              {BUSINESS_CONFIG.brandName}
            </div>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              {t.footer.tagline}
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs">
              <span className="text-slate-400">{t.footer.langLabel}:</span>
              {(['en', 'ru', 'uz'] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLocaleChange(code)}
                  className={`px-2 py-1 rounded uppercase font-semibold transition-colors cursor-pointer ${
                    locale === code
                      ? 'bg-white/15 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-white tracking-wide">
              {t.footer.servicesHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(srv.id)}
                    className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {t.servicesSection.items[srv.id].title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold text-white tracking-wide">
              {t.footer.companyHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('addons')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.addons}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('results')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.results}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('estimator')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.estimator}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.about}
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-white tracking-wide">
              {t.footer.hoursHeading}
            </h3>
            <p className="text-sm text-slate-300 font-mono tabular-nums">
              {locale === 'ru' ? 'Пн–Вс' : locale === 'uz' ? 'Du–Ya' : 'Mon–Sun'} ·{' '}
              {BUSINESS_CONFIG.hoursDisplay}
            </p>
            <div className="pt-1 space-y-1 text-sm">
              <div>
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  className="font-mono text-white hover:text-[#7EC4D4] transition-colors tabular-nums"
                >
                  {BUSINESS_CONFIG.phoneDisplay}
                </a>
              </div>
              <div>
                <a
                  href={BUSINESS_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Instagram: {BUSINESS_CONFIG.instagramHandle}
                </a>
              </div>
              <div>
                <a
                  href={BUSINESS_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Telegram: {BUSINESS_CONFIG.telegramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 space-y-2 text-xs text-slate-400">
          <p>{t.footer.regionLine}</p>
          <p>
            © {year} {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
