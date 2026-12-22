import { Check, Plus } from 'lucide-react';
import { ADDONS, formatUZS } from '../data/business';
import type { TranslationBundle } from '../data/translations';
import type { AddonId } from '../types';

interface AddonsSectionProps {
  t: TranslationBundle;
  selectedAddons: AddonId[];
  onToggleAddon: (id: AddonId) => void;
  onOpenEstimator: () => void;
}

export function AddonsSection({
  t,
  selectedAddons,
  onToggleAddon,
  onOpenEstimator,
}: AddonsSectionProps) {
  return (
    <section id="addons" className="w-full py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#D6E1EC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl space-y-3">
            <h2
              style={{ textWrap: 'balance' }}
              className="text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#0D2238]"
            >
              {t.addonsSection.title}
            </h2>
            <p className="text-[16px] leading-[1.6] text-[#42566B]">
              {t.addonsSection.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenEstimator}
            className="text-sm font-semibold text-[#0B63A6] hover:text-[#084E84] underline underline-offset-4 decoration-[#C8D7E6] hover:decoration-[#0B63A6] transition-colors whitespace-nowrap shrink-0 self-start md:self-end py-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63A6] rounded-sm"
          >
            {t.addonsSection.openEstimator}
            {selectedAddons.length > 0 ? ` (${selectedAddons.length})` : ''}
          </button>
        </div>

        {/* Open 2-column hairline directory — no card boxes, no non-sequential numbers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-[#D6E1EC]">
          {ADDONS.map((addon) => {
            const text = t.addonsSection.items[addon.id];
            const isSelected = selectedAddons.includes(addon.id);

            return (
              <div
                key={addon.id}
                className={`flex items-start justify-between gap-6 py-6 border-b border-[#D6E1EC] transition-colors duration-150 ${
                  isSelected ? 'bg-[#E7EFF6]/55 px-4 -mx-4 rounded-lg' : ''
                }`}
              >
                <div className="space-y-1.5 min-w-0">
                  <h3 className="text-[16px] font-semibold text-[#0D2238] leading-snug">
                    {text.title}
                  </h3>
                  <p className="text-sm text-[#42566B] leading-relaxed max-w-[44ch]">
                    {text.description}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-2.5 shrink-0">
                  <span className="text-sm font-medium text-[#0D2238] tabular-nums whitespace-nowrap">
                    +{formatUZS(addon.priceUZS)}
                  </span>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onToggleAddon(addon.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold py-2 px-3 rounded-lg border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63A6] ${
                      isSelected
                        ? 'bg-[#0B63A6] border-[#0B63A6] text-white'
                        : 'bg-white border-[#C8D7E6] text-[#0D2238] hover:border-[#0B63A6] hover:text-[#0B63A6]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                        <span>{t.addonsSection.addedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" strokeWidth={2.2} aria-hidden="true" />
                        <span>{t.addonsSection.addLabel}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
