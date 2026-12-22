import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { IMAGES } from '../data/business';
import type { TranslationBundle } from '../data/translations';
import { SafeImage } from './SafeImage';

interface BeforeAfterSectionProps {
  t: TranslationBundle;
}

export function BeforeAfterSection({ t }: BeforeAfterSectionProps) {
  const [sliderPos, setSliderPos] = useState(52);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setSliderPos(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((p) => Math.min(96, p + 4));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSliderPos(4);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSliderPos(96);
    }
  };

  return (
    <section id="results" className="w-full py-20 lg:py-24 bg-[#0E1A24] text-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#7EC4D4]">
              {t.resultsSection.kicker}
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.1] font-semibold tracking-tight text-white"
            >
              {t.resultsSection.title}
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-slate-300 max-w-md leading-relaxed">
            {t.resultsSection.subtitle}
          </p>
        </div>

        {/* Primary Comparison Frame + Case Study adjacent */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative w-full aspect-[4/3] overflow-hidden rounded-lg select-none touch-none cursor-ew-resize bg-[#162633]"
            >
              {/* After Layer (Base) */}
              <SafeImage
                src={IMAGES.afterKitchenExact}
                alt={t.resultsSection.afterLabel}
                className="w-full h-full object-cover pointer-events-none"
                fallbackTitle="After cleaning"
              />

              {/* Before Layer (Clipped) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <SafeImage
                  src={IMAGES.beforeKitchen}
                  alt={t.resultsSection.beforeLabel}
                  className="w-full h-full object-cover"
                  fallbackTitle="Before cleaning"
                />
              </div>

              {/* Subtle bottom scrims for crisp readable labels */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

              <span className="pointer-events-none absolute bottom-4 left-4 text-xs font-medium text-white tracking-wide">
                {t.resultsSection.beforeLabel}
              </span>
              <span className="pointer-events-none absolute bottom-4 right-4 text-xs font-medium text-white tracking-wide">
                {t.resultsSection.afterLabel}
              </span>

              {/* Divider Line & Handle */}
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-white/95 shadow-[0_0_12px_rgba(0,0,0,0.45)] pointer-events-none"
                style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
              >
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label={t.resultsSection.sliderHint}
                  aria-valuemin={4}
                  aria-valuemax={96}
                  aria-valuenow={Math.round(sliderPos)}
                  onKeyDown={handleKeyDown}
                  className="pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white text-[#0E1A24] shadow-lg flex items-center justify-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#7EC4D4]"
                >
                  <MoveHorizontal className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-400">{t.resultsSection.sliderHint}</p>
          </div>

          {/* Adjacent Quantified Proof Notes */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l border-white/12 pt-8 lg:pt-0 lg:pl-10">
            <div className="space-y-5">
              <p className="text-xs font-medium text-[#7EC4D4] tracking-wide">
                {t.resultsSection.casePrimary.meta}
              </p>
              <h3 className="font-display text-3xl font-semibold leading-tight text-white">
                {t.resultsSection.casePrimary.title}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-300">
                {t.resultsSection.casePrimary.summary}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/12">
                {t.resultsSection.casePrimary.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-mono text-xl font-medium text-white tabular-nums">
                      {m.value}
                    </div>
                    <div className="text-xs text-slate-400 mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Secondary Completed Showcase */}
            <div className="pt-6 border-t border-white/12 grid grid-cols-12 gap-4 items-center">
              <div className="col-span-5 aspect-[4/3] overflow-hidden rounded-md bg-[#162633]">
                <SafeImage
                  src={IMAGES.completedKitchenShowcase}
                  alt={t.resultsSection.caseSecondary.title}
                  className="w-full h-full object-cover"
                  fallbackTitle="Completed kitchen"
                />
              </div>
              <div className="col-span-7 space-y-1.5">
                <p className="text-xs text-[#7EC4D4]">{t.resultsSection.caseSecondary.meta}</p>
                <h4 className="text-sm font-semibold text-white leading-snug">
                  {t.resultsSection.caseSecondary.title}
                </h4>
                <p className="font-mono text-xs text-slate-300 tabular-nums">
                  {t.resultsSection.caseSecondary.metrics.map((m) => m.value).join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
