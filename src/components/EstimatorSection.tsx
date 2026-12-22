import { Minus, Plus, ArrowRight, Check } from 'lucide-react';
import { ADDONS, calculateEstimate, formatUZS, SERVICES } from '../data/business';
import type { TranslationBundle } from '../data/translations';
import type { AddonId, EstimateInput, PropertyType } from '../types';

interface EstimatorSectionProps {
  t: TranslationBundle;
  estimateInput: EstimateInput;
  onChange: (next: EstimateInput) => void;
  onToggleAddon: (id: AddonId) => void;
  onApplyToBooking: () => void;
}

const PROPERTY_TYPES: PropertyType[] = ['apartment', 'house', 'office'];

export function EstimatorSection({
  t,
  estimateInput,
  onChange,
  onToggleAddon,
  onApplyToBooking,
}: EstimatorSectionProps) {
  const result = calculateEstimate(estimateInput);

  return (
    <section id="estimator" className="w-full py-20 lg:py-24 bg-[#F7F8FA] border-b border-[#E2E7ED]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl space-y-3 mb-12 lg:mb-14">
          <p className="text-xs font-semibold tracking-wide text-[#0F5C6E]">
            {t.estimator.kicker}
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] font-semibold tracking-tight text-[#0E1A24]"
          >
            {t.estimator.title}
          </h2>
          <p className="text-base text-[#4A5968] leading-relaxed">
            {t.estimator.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-white border border-[#E2E7ED] rounded-lg p-6 sm:p-8 space-y-7">
            {/* Core Service Selector */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-[#0E1A24]">
                {t.estimator.serviceLabel}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SERVICES.map((srv) => {
                  const active = estimateInput.serviceId === srv.id;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => onChange({ ...estimateInput, serviceId: srv.id })}
                      aria-pressed={active}
                      className={`text-left px-4 py-3 rounded-md border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E] ${
                        active
                          ? 'border-[#0F5C6E] bg-[#E6F0F2]/55 text-[#0E1A24]'
                          : 'border-[#E2E7ED] bg-white text-[#4A5968] hover:border-[#CBD5E1] hover:text-[#0E1A24]'
                      }`}
                    >
                      <div className="text-sm font-semibold leading-snug">
                        {t.servicesSection.items[srv.id].title}
                      </div>
                      <div className="font-mono text-xs text-[#64748B] tabular-nums mt-0.5">
                        {t.servicesSection.items[srv.id].rateLabel}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Property Type Segmented Control */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-[#0E1A24]">
                {t.estimator.propertyLabel}
              </label>
              <div className="flex flex-wrap gap-1.5 p-1 bg-[#F1F4F7] rounded-md">
                {PROPERTY_TYPES.map((pt) => {
                  const active = estimateInput.propertyType === pt;
                  return (
                    <button
                      key={pt}
                      type="button"
                      onClick={() => onChange({ ...estimateInput, propertyType: pt })}
                      aria-pressed={active}
                      className={`flex-1 min-w-[110px] px-3 py-2 text-xs sm:text-sm font-medium rounded transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E] ${
                        active
                          ? 'bg-white text-[#0E1A24] shadow-xs'
                          : 'text-[#4A5968] hover:text-[#0E1A24]'
                      }`}
                    >
                      {t.estimator.propertyTypes[pt]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Area Slider + Bathrooms Counter */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
              <div className="sm:col-span-7 space-y-3">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="area-range" className="text-sm font-semibold text-[#0E1A24]">
                    {t.estimator.areaLabel}
                  </label>
                  <span className="font-mono text-lg font-medium text-[#0F5C6E] tabular-nums">
                    {estimateInput.areaSqm} m²
                  </span>
                </div>
                <input
                  id="area-range"
                  type="range"
                  min={25}
                  max={360}
                  step={5}
                  value={estimateInput.areaSqm}
                  onChange={(e) =>
                    onChange({ ...estimateInput, areaSqm: Number(e.target.value) })
                  }
                  className="dc-range w-full cursor-pointer"
                />
                <div className="flex justify-between font-mono text-[11px] text-[#64748B] tabular-nums">
                  <span>25 m²</span>
                  <span>180 m²</span>
                  <span>360 m²</span>
                </div>
              </div>

              <div className="sm:col-span-5 space-y-2.5">
                <span className="block text-sm font-semibold text-[#0E1A24]">
                  {t.estimator.bathroomsLabel}
                </span>
                <div className="flex items-center justify-between border border-[#E2E7ED] rounded-md px-2 py-1.5">
                  <button
                    type="button"
                    aria-label="Decrease bathrooms"
                    onClick={() =>
                      onChange({
                        ...estimateInput,
                        bathrooms: Math.max(1, estimateInput.bathrooms - 1),
                      })
                    }
                    className="w-9 h-9 inline-flex items-center justify-center rounded hover:bg-[#F1F4F7] text-[#0E1A24] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-mono text-base font-medium tabular-nums text-[#0E1A24]">
                    {estimateInput.bathrooms}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase bathrooms"
                    onClick={() =>
                      onChange({
                        ...estimateInput,
                        bathrooms: Math.min(6, estimateInput.bathrooms + 1),
                      })
                    }
                    className="w-9 h-9 inline-flex items-center justify-center rounded hover:bg-[#F1F4F7] text-[#0E1A24] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* All 12 Official Add-ons */}
            <div className="space-y-3 pt-1">
              <span className="block text-sm font-semibold text-[#0E1A24]">
                {t.estimator.addonsLabel}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ADDONS.map((addon) => {
                  const selected = estimateInput.addons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => onToggleAddon(addon.id)}
                      aria-pressed={selected}
                      className={`flex items-start justify-between gap-3 text-left px-3.5 py-2.5 rounded-md border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E] ${
                        selected
                          ? 'border-[#0F5C6E] bg-[#E6F0F2]/50 text-[#0E1A24]'
                          : 'border-[#E2E7ED] bg-white text-[#4A5968] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <span className="flex items-start gap-2.5 text-xs sm:text-[13px] font-medium leading-snug">
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-sm flex items-center justify-center shrink-0 border ${
                            selected
                              ? 'bg-[#0F5C6E] border-[#0F5C6E] text-white'
                              : 'border-[#CBD5E1] bg-white'
                          }`}
                        >
                          {selected && <Check className="w-3 h-3" strokeWidth={2.5} />}
                        </span>
                        <span>{t.addonsSection.items[addon.id].title}</span>
                      </span>
                      <span className="font-mono text-[11px] text-[#64748B] tabular-nums shrink-0 mt-0.5">
                        +{Math.round(addon.priceUZS / 1000)}k
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sticky Live Quote Summary Card */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-[#0E1A24] text-white rounded-lg p-6 sm:p-8 space-y-6">
            <div className="space-y-1 border-b border-white/12 pb-4">
              <p className="text-xs font-medium text-[#7EC4D4]">{t.estimator.summaryTitle}</p>
              <h3 className="font-display text-2xl font-semibold text-white">
                {t.servicesSection.items[estimateInput.serviceId].title}
              </h3>
              <p className="text-xs text-slate-300">
                {t.estimator.propertyTypes[estimateInput.propertyType]} · {estimateInput.areaSqm} m²
              </p>
            </div>

            <dl className="space-y-3 text-sm border-b border-white/12 pb-5">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-slate-300">{t.estimator.baseLine}</dt>
                <dd className="font-mono tabular-nums text-white">{formatUZS(result.baseTotalUZS)}</dd>
              </div>
              {result.bathroomFeeUZS > 0 && (
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-slate-300">
                    {t.estimator.bathroomsLine} (×{estimateInput.bathrooms - 1})
                  </dt>
                  <dd className="font-mono tabular-nums text-white">
                    {formatUZS(result.bathroomFeeUZS)}
                  </dd>
                </div>
              )}
              {result.addonsTotalUZS > 0 && (
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-slate-300">
                    {t.estimator.addonsLine} ({estimateInput.addons.length})
                  </dt>
                  <dd className="font-mono tabular-nums text-white">
                    {formatUZS(result.addonsTotalUZS)}
                  </dd>
                </div>
              )}
            </dl>

            <div className="space-y-2">
              <p className="text-xs text-slate-300">{t.estimator.totalRangeLabel}</p>
              <div className="font-mono text-2xl sm:text-[26px] font-medium text-white tabular-nums tracking-tight leading-snug">
                {formatUZS(result.totalLowUZS)} – {formatUZS(result.totalHighUZS)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-white/12">
              <div>
                <div className="text-xs text-slate-400">{t.estimator.teamLabel}</div>
                <div className="font-mono text-sm text-white tabular-nums mt-0.5">
                  {result.teamSize} {t.estimator.specialistsUnit}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-400">{t.estimator.durationLabel}</div>
                <div className="font-mono text-sm text-white tabular-nums mt-0.5">
                  {result.estimatedHoursLow}–{result.estimatedHoursHigh} {t.estimator.hoursUnit}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onApplyToBooking}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 text-sm font-semibold text-[#0E1A24] bg-white hover:bg-[#E6F0F2] rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E1A24] focus-visible:ring-[#7EC4D4]"
            >
              <span>{t.estimator.applyToBooking}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <p className="text-xs text-slate-400 leading-relaxed">{t.estimator.note}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
