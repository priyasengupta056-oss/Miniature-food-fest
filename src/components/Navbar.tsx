import { useEffect, useState } from 'react';
import { Menu, Ticket, X } from 'lucide-react';
import { ALL_SECTION_LINKS, IMAGES, NAV_PRIMARY_LINKS } from '../data/festivalData';
import { usePortalZoom } from './MotionEffects';

interface NavbarProps {
  onBookTickets: () => void;
}

export function Navbar({ onBookTickets }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { navigateWithPortal } = usePortalZoom();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 140);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string, label: string) => {
    const id = href.replace('#', '');
    const colorMap: Record<string, string> = {
      events: '#C93635',
      'food-gallery': '#E9AE32',
      concert: '#2B1C16',
      'cooking-classes': '#286B50',
      sponsors: '#BD6845',
      'how-to-reach': '#C93635',
    };
    navigateWithPortal(id, { color: colorMap[id] ?? '#C93635', label });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'translate-y-0 opacity-100 pointer-events-auto liquid-glass border-b border-[#2B1C16]/12'
          : 'sm:-translate-y-full sm:opacity-0 sm:pointer-events-none bg-gradient-to-r from-[#310807] via-[#46110D] to-[#2E0706] border-b border-[#F4D77E]/18'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[78px] flex items-center justify-between gap-4 sm:gap-6">
        {/* Official circular emblem + single-line wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            navigateWithPortal('home', { color: '#F5E8CC', label: 'Mukh এ Rochok' });
          }}
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 outline-none focus:outline-none focus-visible:outline-none"
        >
          <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-[#F4D77E]/65 bg-[#F8EEDB] shrink-0 block shadow-xs">
            <img
              src={IMAGES.officialLogo}
              alt="Mukh এ Rochok Official Logo"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-[1.04]"
            />
          </span>
          <span
            className={`font-editorial text-lg sm:text-2xl font-black tracking-tight ${
              scrolled || mobileOpen ? 'text-[#2B1C16]' : 'text-[#F8EEDB]'
            }`}
          >
            Mukh{' '}
            <span
              className={`font-bengali font-bold ${
                scrolled || mobileOpen ? 'text-[#C93635]' : 'text-[#F4D77E]'
              }`}
            >
              এ
            </span>{' '}
            Rochok
          </span>
        </a>

        {/* Clean single-line editorial nav links (visible once scrolled past hero) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-[15px] font-semibold text-[#4A3329]"
        >
          {NAV_PRIMARY_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href, item.label);
              }}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#C93635] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-[#C93635] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 outline-none focus:outline-none"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookTickets}
            style={{ WebkitTapHighlightColor: 'transparent' }}
            className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-2 sm:py-3 rounded-lg text-[10px] sm:text-[13px] font-extrabold tracking-[0.06em] sm:tracking-[0.08em] uppercase bg-[#F4BE37] sm:bg-[#C93635] hover:bg-[#F7CB54] sm:hover:bg-[#a62928] text-[#2B1C16] sm:text-[#F8EEDB] shadow-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer outline-none focus:outline-none"
          >
            <Ticket className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
            <span className="sm:hidden">Book</span>
            <span className="hidden sm:inline">Book Tickets</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors cursor-pointer ${
              scrolled || mobileOpen
                ? 'text-[#2B1C16] border-[#2B1C16]/20 bg-[#F8EEDB]/80'
                : 'text-[#F8EEDB] border-[#F4D77E]/45 bg-[#2B1C16]/50'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#F8EEDB] border-t border-[#2B1C16]/15 px-5 py-5 max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain shadow-xl"
        >
          <div className="grid grid-cols-1 gap-1">
            {ALL_SECTION_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  handleNavClick(item.href, item.label);
                }}
                className="min-h-[44px] flex items-center justify-between text-sm font-semibold text-[#2B1C16] hover:text-[#C93635] border-b border-[#2B1C16]/10"
              >
                <span>{item.label}</span>
                <span className="text-xs text-[#C93635]" aria-hidden="true">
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
            className="mt-5 w-full min-h-[46px] flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-xs font-extrabold tracking-[0.08em] uppercase bg-[#C93635] hover:bg-[#a62928] text-[#F8EEDB] cursor-pointer"
          >
            <Ticket className="w-4 h-4" aria-hidden="true" />
            <span>Book Tickets</span>
          </button>
        </nav>
      )}
    </header>
  );
}
