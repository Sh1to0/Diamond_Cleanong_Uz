import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { IMAGES } from '../data/business';
import type { TranslationBundle } from '../data/translations';
import { SafeImage } from './SafeImage';

interface BeforeAfterSectionProps {
  t: TranslationBundle;
}

export function BeforeAfterSection({ t }: BeforeAfterSectionProps) {
  const [sliderPos, setSliderPos] = useState(50);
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
    <section id="results" className="w-full py-20 lg:py-28 bg-[#0D2238] text-white">
      <div className="max-w-[1040px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Centered Calm Title above the single showcase centerpiece */}
        <div className="max-w-2xl space-y-3">
          <h2
            style={{ textWrap: 'balance' }}
            className="text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-bold tracking-[-0.03em] text-white"
          >
            {t.resultsSection.title}
          </h2>
          <p className="text-[16px] text-[#C8D7E6] leading-[1.6]">
            {t.resultsSection.subtitle}
          </p>
        </div>

        {/* Dedicated full-width interactive transformation frame */}
        <div className="space-y-4">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-2xl select-none touch-none cursor-ew-resize bg-[#16324F]"
          >
            <SafeImage
              src={IMAGES.afterKitchenExact}
              alt={t.resultsSection.afterLabel}
              className="w-full h-full object-cover pointer-events-none"
              fallbackTitle="After cleaning"
            />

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

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0D2238]/80 via-[#0D2238]/25 to-transparent" />

            <span className="pointer-events-none absolute bottom-5 left-5 text-sm font-medium text-white">
              {t.resultsSection.beforeLabel}
            </span>
            <span className="pointer-events-none absolute bottom-5 right-5 text-sm font-medium text-white">
              {t.resultsSection.afterLabel}
            </span>

            <div
              className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_16px_rgba(0,0,0,0.45)] pointer-events-none"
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
                className="pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white text-[#0D2238] shadow-xl flex items-center justify-center focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#7DBEEB]"
              >
                <MoveHorizontal className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[#B3C7DC]">
            <p>{t.resultsSection.casePrimary.title}</p>
            <p>{t.resultsSection.sliderHint}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
