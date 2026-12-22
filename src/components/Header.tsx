import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../data/business';
import type { TranslationBundle } from '../data/translations';

interface HeaderProps {
  t: TranslationBundle;
  onNavigate: (sectionId: string) => void;
}

export function Header({ t, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'services', label: t.nav.services },
    { id: 'addons', label: t.nav.addons },
    { id: 'results', label: t.nav.results },
    { id: 'estimator', label: t.nav.estimator },
    { id: 'about', label: t.nav.about },
  ];

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#D6E1EC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileOpen(false);
          }}
          className="text-[19px] font-bold tracking-[-0.025em] text-[#0D2238] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63A6] rounded-sm"
        >
          {BUSINESS_CONFIG.brandName}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#42566B]"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0B63A6] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63A6] rounded-sm"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('booking')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-[14px] font-semibold text-white bg-[#0B63A6] hover:bg-[#084E84] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0B63A6]"
          >
            {t.nav.bookCta}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0D2238] hover:bg-[#E7EFF6] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B63A6]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-[#D6E1EC] px-5 py-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="w-full text-left py-3 px-2 text-base font-medium text-[#0D2238] border-b border-[#E7EFF6] last:border-b-0 hover:text-[#0B63A6] cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3">
            <button
              type="button"
              onClick={() => handleLinkClick('booking')}
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0B63A6] hover:bg-[#084E84] rounded-lg transition-colors cursor-pointer"
            >
              {t.nav.bookCta}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
