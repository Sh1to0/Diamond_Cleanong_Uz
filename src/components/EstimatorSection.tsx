import { Minus, Plus, Check } from 'lucide-react';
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
    <section id="estimator" className="w-full py-20 lg:py-28 bg-[#F4F7FA] border-b border-[#D6E1EC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl space-y-3 mb-12 lg:mb-14">
          <h2
            style={{ textWrap: 'balance' }}
            className="text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0D2238]"
          >
            {t.estimator.title}
          </h2>
          <p className="text-[16px] leading-[1.6] text-[#42566B]">
            {t.estimator.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-white border border-[#D6E1EC] rounded-2xl p-6 sm:p-8 space-y-8">
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-[#0D2238]">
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
                      className={`text-left px-4 py-3.5 rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63A6] ${
                        active
                          ? 'border-[#0B63A6] bg-[#E7EFF6] text-[#0D2238]'
                          : 'border-[#D6E1EC] bg-white text-[#42566B] hover:border-[#9EB7D0] hover:text-[#0D2238]'
                      }`}
                    >
                      <div className="text-sm font-semibold leading-snug text-[#0D2238]">
                        {t.servicesSection.items[srv.id].title}
                      </div>
                      <div className="text-xs text-[#5E7287] tabular-nums mt-1">
                        {t.servicesSection.items[srv.id].rateLabel}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-sm font-semibold text-[#0D2238]">
                {t.estimator.propertyLabel}
              </label>
              <div className="flex flex-wrap gap-1.5 p-1 bg-[#E7EFF6] rounded-xl">
                {PROPERTY_TYPES.map((pt) => {
                  const active = estimateInput.propertyType === pt;
                  return (
                    <button
                      key={pt}
                      type="button"
                      onClick={() => onChange({ ...estimateInput, propertyType: pt })}
                      aria-pressed={active}
                      className={`flex-1 min-w-[110px] px-3 py-2.5 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63A6] ${
                        active
                          ? 'bg-white text-[#0D2238] shadow-xs'
                          : 'text-[#42566B] hover:text-[#0D2238]'
                      }`}
                    >
                      {t.estimator.propertyTypes[pt]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
              <div className="sm:col-span-7 space-y-3">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="area-range" className="text-sm font-semibold text-[#0D2238]">
                    {t.estimator.areaLabel}
                  </label>
                  <span className="text-lg font-bold text-[#0B63A6] tabular-nums">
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
                <div className="flex justify-between text-xs text-[#5E7287] tabular-nums">
                  <span>25 m²</span>
                  <span>180 m²</span>
                  <span>360 m²</span>
                </div>
              </div>

              <div className="sm:col-span-5 space-y-2.5">
                <span className="block text-sm font-semibold text-[#0D2238]">
                  {t.estimator.bathroomsLabel}
                </span>
                <div className="flex items-center justify-between border border-[#D6E1EC] rounded-xl px-2 py-1.5">
                  <button
                    type="button"
                    aria-label="Decrease bathrooms"
                    onClick={() =>
                      onChange({
                        ...estimateInput,
                        bathrooms: Math.max(1, estimateInput.bathrooms - 1),
                      })
                    }
                    className="w-9 h-9 inline-flex items-center justify-center rounded-lg hover:bg-[#E7EFF6] text-[#0D2238] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-base font-semibold tabular-nums text-[#0D2238]">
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
                    className="w-9 h-9 inline-flex items-center justify-center rounded-lg hover:bg-[#E7EFF6] text-[#0D2238] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <span className="block text-sm font-semibold text-[#0D2238]">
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
                      className={`flex items-start justify-between gap-3 text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63A6] ${
                        selected
                          ? 'border-[#0B63A6] bg-[#E7EFF6] text-[#0D2238]'
                          : 'border-[#D6E1EC] bg-white text-[#42566B] hover:border-[#9EB7D0]'
                      }`}
                    >
                      <span className="flex items-start gap-2.5 text-[13px] font-medium leading-snug text-[#0D2238]">
                        <span
                          className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                            selected
                              ? 'bg-[#0B63A6] border-[#0B63A6] text-white'
                              : 'border-[#C8D7E6] bg-white'
                          }`}
                        >
                          {selected && <Check className="w-3 h-3" strokeWidth={2.5} />}
                        </span>
                        <span>{t.addonsSection.items[addon.id].title}</span>
                      </span>
                      <span className="text-xs text-[#5E7287] tabular-nums shrink-0 mt-0.5">
                        +{Math.round(addon.priceUZS / 1000)}k
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sticky Live Quote Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-[#0D2238] text-white rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1.5 border-b border-white/14 pb-5">
              <p className="text-sm font-medium text-[#8DC2EA]">{t.estimator.summaryTitle}</p>
              <h3 className="text-2xl font-bold tracking-[-0.02em] text-white">
                {t.servicesSection.items[estimateInput.serviceId].title}
              </h3>
              <p className="text-sm text-[#B3C7DC]">
                {t.estimator.propertyTypes[estimateInput.propertyType]}, {estimateInput.areaSqm} m²
              </p>
            </div>

            <dl className="space-y-3 text-sm border-b border-white/14 pb-5">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#C8D7E6]">{t.estimator.baseLine}</dt>
                <dd className="font-medium tabular-nums text-white">{formatUZS(result.baseTotalUZS)}</dd>
              </div>
              {result.bathroomFeeUZS > 0 && (
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#C8D7E6]">
                    {t.estimator.bathroomsLine} (×{estimateInput.bathrooms - 1})
                  </dt>
                  <dd className="font-medium tabular-nums text-white">
                    {formatUZS(result.bathroomFeeUZS)}
                  </dd>
                </div>
              )}
              {result.addonsTotalUZS > 0 && (
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#C8D7E6]">
                    {t.estimator.addonsLine} ({estimateInput.addons.length})
                  </dt>
                  <dd className="font-medium tabular-nums text-white">
                    {formatUZS(result.addonsTotalUZS)}
                  </dd>
                </div>
              )}
            </dl>

            <div className="space-y-1.5">
              <p className="text-xs text-[#B3C7DC]">{t.estimator.totalRangeLabel}</p>
              <div className="text-2xl sm:text-[28px] font-bold text-white tabular-nums tracking-[-0.02em] leading-snug">
                {formatUZS(result.totalLowUZS)} – {formatUZS(result.totalHighUZS)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/14">
              <div>
                <div className="text-xs text-[#B3C7DC]">{t.estimator.teamLabel}</div>
                <div className="text-sm font-semibold text-white tabular-nums mt-0.5">
                  {result.teamSize} {t.estimator.specialistsUnit}
                </div>
              </div>
              <div>
                <div className="text-xs text-[#B3C7DC]">{t.estimator.durationLabel}</div>
                <div className="text-sm font-semibold text-white tabular-nums mt-0.5">
                  {result.estimatedHoursLow}–{result.estimatedHoursHigh} {t.estimator.hoursUnit}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onApplyToBooking}
              className="w-full py-3.5 px-5 text-sm font-semibold text-[#0D2238] bg-white hover:bg-[#E7EFF6] rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D2238] focus-visible:ring-[#8DC2EA]"
            >
              {t.estimator.applyToBooking}
            </button>

            <p className="text-xs text-[#9BB4CC] leading-relaxed">{t.estimator.note}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
