import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ALL_SECTION_LINKS, IMAGES, NAV_PRIMARY_LINKS } from '../data/festivalData';

interface NavbarProps {
  onBookTickets: () => void;
}

export function Navbar({ onBookTickets }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#2B0709]/96 backdrop-blur-md border-b-2 border-[#F5B838]/45 shadow-[0_6px_24px_rgba(18,5,4,0.42)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Clean single-line brand lockup with official logo */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD15C]"
        >
          <img
            src={IMAGES.mukhERochokRoundLogo}
            alt="Mukh এ Rochok"
            className="w-10 h-10 object-contain drop-shadow-[0_2px_8px_rgba(255,209,92,0.45)] group-hover:scale-105 transition-transform duration-150"
          />
          <span className="font-editorial text-lg sm:text-xl font-black tracking-tight text-[#FFF8EC] group-hover:text-[#FFD15C] transition-colors">
            Mukh <span className="text-[#FFD15C] font-bengali font-bold">এ</span> Rochok
          </span>
        </a>

        {/* Zone 2: 4-5 crisp single-line text links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#F6E9CE]/92"
        >
          {NAV_PRIMARY_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#FFD15C] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-[#FFD15C] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary golden perforated ticket CTA + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookTickets}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-xs font-black tracking-[0.09em] uppercase bg-gradient-to-b from-[#FFD15C] to-[#E0A324] hover:from-[#FFE08A] hover:to-[#F5B838] text-[#2B0709] carnival-ticket-btn silk-shimmer-btn shadow-[0_0_18px_rgba(245,184,56,0.38)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF8EC]"
          >
            Book Tickets
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#FFF8EC] border border-[#F5B838]/45 hover:border-[#FFD15C] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#240908] border-t border-[#F5B838]/25 px-5 py-5 max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain"
        >
          <div className="grid grid-cols-1 gap-1">
            {ALL_SECTION_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center justify-between text-sm font-semibold text-[#FFF8EC] hover:text-[#F5B838] border-b border-[#F5B838]/15"
              >
                <span>{item.label}</span>
                <span className="text-xs text-[#F5B838]" aria-hidden="true">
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
            className="mt-5 w-full min-h-[46px] flex items-center justify-center px-5 py-3 text-xs font-black tracking-[0.08em] uppercase bg-[#F5B838] text-[#240908] cursor-pointer"
          >
            Book Tickets
          </button>
        </nav>
      )}
    </header>
  );
}
