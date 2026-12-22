import { ArrowRight, Check, Plus } from 'lucide-react';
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
    <section id="addons" className="w-full py-20 lg:py-24 bg-[#F7F8FA] border-b border-[#E2E7ED]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#0F5C6E]">
              {t.addonsSection.kicker}
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] font-semibold tracking-tight text-[#0E1A24]"
            >
              {t.addonsSection.title}
            </h2>
            <p className="text-base text-[#4A5968] leading-relaxed">
              {t.addonsSection.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenEstimator}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F5C6E] hover:text-[#0A4654] transition-colors whitespace-nowrap shrink-0 self-start lg:self-end cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E] rounded-sm py-1"
          >
            <span>
              {t.addonsSection.openEstimator}
              {selectedAddons.length > 0 ? ` (${selectedAddons.length})` : ''}
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Clean 12-item hairline grid — zero nested pill clutter */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E2E7ED] border border-[#E2E7ED] rounded-lg overflow-hidden">
          {ADDONS.map((addon, idx) => {
            const text = t.addonsSection.items[addon.id];
            const isSelected = selectedAddons.includes(addon.id);
            const num = String(idx + 1).padStart(2, '0');

            return (
              <div
                key={addon.id}
                className={`flex flex-col justify-between p-6 gap-5 transition-colors duration-150 ${
                  isSelected ? 'bg-[#EBF3F5]' : 'bg-white hover:bg-[#FAFBFD]'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-xs text-[#64748B] tabular-nums">{num}.</span>
                    <span className="font-mono text-xs font-medium text-[#0E1A24] tabular-nums">
                      +{formatUZS(addon.priceUZS)}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#0E1A24] leading-snug">
                    {text.title}
                  </h3>
                  <p className="text-sm text-[#4A5968] leading-relaxed">{text.description}</p>
                </div>

                <div>
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onToggleAddon(addon.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold py-2 px-3 rounded-md border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C6E] ${
                      isSelected
                        ? 'bg-[#0F5C6E] border-[#0F5C6E] text-white'
                        : 'bg-white border-[#CBD5E1] text-[#0E1A24] hover:border-[#0F5C6E] hover:text-[#0F5C6E]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                        <span>{t.addonsSection.addedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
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
