import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { SERVICES } from '../data/business';
import type { TranslationBundle } from '../data/translations';
import type { ServiceId } from '../types';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  t: TranslationBundle;
  onSelectForEstimate: (serviceId: ServiceId) => void;
}

export function ServicesSection({ t, onSelectForEstimate }: ServicesSectionProps) {
  const [activeServiceId, setActiveServiceId] = useState<ServiceId | null>(null);

  useEffect(() => {
    if (!activeServiceId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveServiceId(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeServiceId]);

  const activeText = activeServiceId ? t.servicesSection.items[activeServiceId] : null;
  const activeConfig = activeServiceId ? SERVICES.find((s) => s.id === activeServiceId) : null;

  return (
    <section id="services" className="w-full py-20 lg:py-24 bg-white border-b border-[#E2E7ED]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section header */}
        <div className="max-w-2xl space-y-3 mb-12 lg:mb-14">
          <p className="text-xs font-semibold tracking-wide text-[#0F5C6E]">
            {t.servicesSection.kicker}
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] font-semibold tracking-tight text-[#0E1A24]"
          >
            {t.servicesSection.title}
          </h2>
          <p className="text-base text-[#4A5968] leading-relaxed">
            {t.servicesSection.subtitle}
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const text = t.servicesSection.items[service.id];
            const isWide = service.featuredSpan === 'wide';
            const isKitchen = service.id === 'kitchen-deep';
            const isSteam = service.id === 'steam-sanitary';

            return (
              <article
                key={service.id}
                className={`group flex flex-col justify-between bg-[#F7F8FA] border border-[#E2E7ED] rounded-lg overflow-hidden transition-colors duration-200 hover:border-[#0F5C6E]/45 ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                {/* Media or refined typographic visual band */}
                {service.image && (
                  <div className={`w-full overflow-hidden bg-[#E2E7ED] ${isWide ? 'aspect-[16/8]' : 'aspect-[4/3]'}`}>
                    <SafeImage
                      src={service.image}
                      alt={text.title}
                      fallbackTitle={text.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="flex flex-col justify-between flex-1 p-6 sm:p-8 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-baseline justify-between gap-4 border-b border-[#E2E7ED] pb-3">
                      <span className="font-mono text-xs text-[#64748B] tabular-nums">
                        {service.index} · {text.durationHint}
                      </span>
                      <span className="font-mono text-xs font-medium text-[#0E1A24] tabular-nums shrink-0">
                        {text.rateLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-[28px] leading-tight font-semibold text-[#0E1A24]">
                      {text.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#4A5968] max-w-[58ch]">
                      {text.shortDesc}
                    </p>

                    {/* Preview concise checklist items for text-led cards */}
                    {!service.image && (
                      <ul className="pt-2 space-y-2.5">
                        {text.checklist.slice(0, isSteam ? 4 : 3).map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-[#334155]">
                            <Check
                              className="w-4 h-4 text-[#0F5C6E] shrink-0 mt-0.5"
                              strokeWidth={2}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {isKitchen && (
                      <p className="text-xs text-[#64748B] pt-1">
                        Gas stove · Oven · Fridge · Range hood (Vityajka)
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E2E7ED]/80">
                    <button
                      type="button"
                      onClick={() => setActiveServiceId(service.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0E1A24] hover:text-[#0F5C6E] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E] rounded-sm"
                    >
                      <span>{t.servicesSection.viewChecklist}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectForEstimate(service.id)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#0F5C6E] hover:text-[#0A4654] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E] rounded-sm"
                    >
                      <span>{t.servicesSection.estimateThis}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Accessible Checklist Drawer / Modal */}
      {activeServiceId && activeText && activeConfig && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checklist-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0E1A24]/55 backdrop-blur-[2px]"
          onClick={() => setActiveServiceId(null)}
        >
          <div
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-lg border border-[#E2E7ED] shadow-2xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E7ED] pb-4">
              <div className="space-y-1">
                <p className="font-mono text-xs text-[#64748B] tabular-nums">
                  {activeConfig.index} · {activeText.rateLabel}
                </p>
                <h3
                  id="checklist-modal-title"
                  className="font-display text-3xl font-semibold text-[#0E1A24]"
                >
                  {activeText.checklistTitle}
                </h3>
              </div>
              <button
                type="button"
                aria-label={t.servicesSection.close}
                onClick={() => setActiveServiceId(null)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#4A5968] hover:text-[#0E1A24] hover:bg-[#F1F4F7] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#0F5C6E]">
                {t.servicesSection.idealForLabel}
              </p>
              <p className="text-sm text-[#4A5968] leading-relaxed">{activeText.idealFor}</p>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#0E1A24]">
                {t.servicesSection.includedLabel}
              </p>
              <ul className="divide-y divide-[#F1F4F7] border border-[#E2E7ED] rounded-md">
                {activeText.checklist.map((task) => (
                  <li key={task} className="flex items-start gap-3 px-4 py-3 text-sm text-[#334155]">
                    <Check className="w-4 h-4 text-[#0F5C6E] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveServiceId(null)}
                className="px-4 py-2.5 text-sm font-medium text-[#4A5968] hover:text-[#0E1A24] transition-colors cursor-pointer"
              >
                {t.servicesSection.close}
              </button>
              <button
                type="button"
                onClick={() => {
                  const chosen = activeServiceId;
                  setActiveServiceId(null);
                  onSelectForEstimate(chosen);
                }}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F5C6E] hover:bg-[#0A4654] rounded-md transition-colors cursor-pointer"
              >
                {t.servicesSection.estimateThis}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
