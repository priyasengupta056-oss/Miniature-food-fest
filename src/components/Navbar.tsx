import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ALL_SECTION_LINKS, IMAGES, NAV_PRIMARY_LINKS } from '../data/festivalData';

interface NavbarProps {
  onBookTickets: () => void;
}

export function Navbar({ onBookTickets }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FFF9EE]/96 backdrop-blur-sm border-b border-[#34231F]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Official circular emblem + single-line wordmark */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B91C1C]"
        >
          <span className="w-9 h-9 rounded-full overflow-hidden border border-[#B91C1C]/40 bg-[#FFF9EE] shrink-0 block">
            <img
              src={IMAGES.officialLogo}
              alt="Mukh এ Rochok Official Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-[1.04]"
            />
          </span>
          <span className="font-editorial text-lg sm:text-xl font-black tracking-tight text-[#201A19]">
            Mukh <span className="font-bengali font-bold text-[#B91C1C]">এ</span> Rochok
          </span>
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#34231F]"
        >
          {NAV_PRIMARY_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#B91C1C] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-[#B91C1C] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookTickets}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-[0.06em] uppercase bg-[#B91C1C] hover:bg-[#7A1215] text-[#FFF9EE] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#201A19]"
          >
            Book Tickets
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#201A19] border border-[#34231F]/20 hover:border-[#B91C1C] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#FFF9EE] border-t border-[#34231F]/15 px-5 py-5 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain"
        >
          <div className="grid grid-cols-1 gap-1">
            {ALL_SECTION_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center justify-between text-sm font-semibold text-[#201A19] hover:text-[#B91C1C] border-b border-[#34231F]/10"
              >
                <span>{item.label}</span>
                <span className="text-xs text-[#B91C1C]" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookTickets();
            }}
            className="mt-5 w-full min-h-[46px] flex items-center justify-center px-5 py-3 text-xs font-bold tracking-[0.08em] uppercase bg-[#B91C1C] hover:bg-[#7A1215] text-[#FFF9EE] cursor-pointer"
          >
            Book Tickets
          </button>
        </nav>
      )}
    </header>
  );
}
