import { useCallback, useEffect, useState } from 'react';
import { AboutProcessSection } from './components/AboutProcessSection';
import { AddonsSection } from './components/AddonsSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { BookingSection } from './components/BookingSection';
import { EstimatorSection } from './components/EstimatorSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsFaqSection } from './components/TestimonialsFaqSection';
import { TRANSLATIONS } from './data/translations';
import type { AddonId, EstimateInput, Locale, ServiceId } from './types';

export default function App() {
  const [locale, setLocale] = useState<Locale>('en');
  const [estimateInput, setEstimateInput] = useState<EstimateInput>({
    serviceId: 'wet-cleaning',
    propertyType: 'apartment',
    areaSqm: 85,
    bathrooms: 1,
    addons: ['windows'],
  });

  const t = TRANSLATIONS[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectForEstimate = useCallback(
    (serviceId: ServiceId) => {
      setEstimateInput((prev) => ({ ...prev, serviceId }));
      scrollToSection('estimator');
    },
    [scrollToSection]
  );

  const handleToggleAddon = useCallback((id: AddonId) => {
    setEstimateInput((prev) => {
      const exists = prev.addons.includes(id);
      return {
        ...prev,
        addons: exists ? prev.addons.filter((item) => item !== id) : [...prev.addons, id],
      };
    });
  }, []);

  const handleSyncEstimate = useCallback((partial: Partial<EstimateInput>) => {
    setEstimateInput((prev) => ({ ...prev, ...partial }));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#0E1A24]">
      <Header t={t} onNavigate={scrollToSection} />

      <main className="flex-1">
        <Hero
          locale={locale}
          onLocaleChange={setLocale}
          t={t}
          onNavigate={scrollToSection}
        />

        <ServicesSection
          t={t}
          onSelectForEstimate={handleSelectForEstimate}
        />

        <AddonsSection
          t={t}
          selectedAddons={estimateInput.addons}
          onToggleAddon={handleToggleAddon}
          onOpenEstimator={() => scrollToSection('estimator')}
        />

        <BeforeAfterSection t={t} />

        <EstimatorSection
          t={t}
          estimateInput={estimateInput}
          onChange={setEstimateInput}
          onToggleAddon={handleToggleAddon}
          onApplyToBooking={() => scrollToSection('booking')}
        />

        <AboutProcessSection t={t} />

        <TestimonialsFaqSection t={t} />

        <BookingSection
          locale={locale}
          t={t}
          estimateInput={estimateInput}
          onSyncEstimate={handleSyncEstimate}
        />
      </main>

      <Footer
        locale={locale}
        onLocaleChange={setLocale}
        t={t}
        onNavigate={scrollToSection}
        onSelectService={handleSelectForEstimate}
      />
    </div>
  );
}
