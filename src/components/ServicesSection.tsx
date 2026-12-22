import { useState } from 'react';
import { Check } from 'lucide-react';
import { SERVICES } from '../data/business';
import type { TranslationBundle } from '../data/translations';
import type { ServiceId } from '../types';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  t: TranslationBundle;
  onSelectForEstimate: (serviceId: ServiceId) => void;
}

export function ServicesSection({ t, onSelectForEstimate }: ServicesSectionProps) {
  const [selectedId, setSelectedId] = useState<ServiceId>('wet-cleaning');

  const activeConfig = SERVICES.find((s) => s.id === selectedId) ?? SERVICES[0];
  const activeText = t.servicesSection.items[selectedId];

  return (
    <section id="services" className="w-full py-20 lg:py-28 bg-[#F4F7FA] border-b border-[#D6E1EC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl space-y-4 mb-12 lg:mb-16">
          <h2
            style={{ textWrap: 'balance' }}
            className="text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0D2238]"
          >
            {t.servicesSection.title}
          </h2>
          <p className="text-[16px] leading-[1.6] text-[#42566B]">
            {t.servicesSection.subtitle}
          </p>
        </div>

        {/* Open Interactive Master-Detail Layout — no repetitive card wall, no hidden modals */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Clean vertical selector list */}
          <div
            role="tablist"
            aria-label={t.servicesSection.kicker}
            className="lg:col-span-5 divide-y divide-[#D6E1EC] border-y border-[#D6E1EC]"
          >
            {SERVICES.map((service) => {
              const item = t.servicesSection.items[service.id];
              const isSelected = service.id === selectedId;

              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(service.id)}
                  className={`w-full text-left py-5 px-4 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B63A6] ${
                    isSelected
                      ? 'bg-[#E7EFF6] text-[#0D2238]'
                      : 'bg-transparent text-[#42566B] hover:bg-[#FFFFFF]/70 hover:text-[#0D2238]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[17px] font-semibold text-[#0D2238] leading-snug">
                      {item.title}
                    </span>
                    <span className="text-xs font-medium text-[#0B63A6] tabular-nums whitespace-nowrap shrink-0">
                      {item.rateLabel}
                    </span>
                  </div>
                  <p className="text-sm text-[#42566B] leading-relaxed mt-1.5 line-clamp-2">
                    {item.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: Live full service breakdown & checklist */}
          <div
            role="tabpanel"
            className="lg:col-span-7 bg-[#FFFFFF] border border-[#D6E1EC] rounded-2xl overflow-hidden"
          >
            {activeConfig.image && (
              <div className="w-full aspect-[16/8] overflow-hidden bg-[#E7EFF6]">
                <SafeImage
                  src={activeConfig.image}
                  alt={activeText.title}
                  fallbackTitle={activeText.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-9 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#E7EFF6] pb-5">
                <div className="space-y-1.5">
                  <h3 className="text-2xl sm:text-[28px] font-bold tracking-[-0.02em] text-[#0D2238]">
                    {activeText.checklistTitle}
                  </h3>
                  <p className="text-sm text-[#5E7287]">{activeText.idealFor}</p>
                </div>
                <span className="text-sm font-semibold text-[#0B63A6] tabular-nums whitespace-nowrap">
                  {activeText.rateLabel}
                </span>
              </div>

              <ul className="space-y-3">
                {activeText.checklist.map((task) => (
                  <li key={task} className="flex items-start gap-3 text-[15px] leading-snug text-[#0D2238]">
                    <Check
                      className="w-4 h-4 text-[#0B63A6] shrink-0 mt-1"
                      strokeWidth={2.4}
                      aria-hidden="true"
                    />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => onSelectForEstimate(activeConfig.id)}
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#0B63A6] hover:bg-[#084E84] rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B63A6]"
                >
                  {t.servicesSection.estimateThis}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
