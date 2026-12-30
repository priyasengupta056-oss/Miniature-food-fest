import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, MapPin, Ticket } from 'lucide-react';
import {
  FestivalConfig,
  MARQUEE_STRIP,
} from '../data/festivalData';
import {
  CarnivalAwningValance,
  CarnivalConfetti,
} from './CarnivalDecor';

interface HeroSectionProps {
  config: FestivalConfig;
  onExploreFood: () => void;
  onDiscoverConcert: () => void;
  onBookTickets: () => void;
  onFindUs: () => void;
}

const HERO_ARTWORK_SRC = '/src/assets/images/food_hero_novictoria_1798630399305.jpg';

// Sparkles mapped to the illuminated logo on the LEFT, fairy lights across the dusk sky, and food stall lanterns
const HERO_SPARKLES = [
  // Illuminated logo rim bulbs on the left
  { left: '4.2%', top: '34%', size: 12, duration: '2.5s', delay: '0.1s' },
  { left: '7.8%', top: '20%', size: 13, duration: '3.1s', delay: '0.7s' },
  { left: '13.5%', top: '14%', size: 14, duration: '2.4s', delay: '1.2s' },
  { left: '19.8%', top: '21%', size: 13, duration: '3.6s', delay: '0.4s' },
  { left: '23.4%', top: '35%', size: 13, duration: '2.8s', delay: '1.6s' },
  { left: '20.2%', top: '49%', size: 12, duration: '3.2s', delay: '0.9s' },
  { left: '6.8%', top: '48%', size: 12, duration: '2.9s', delay: '0.3s' },
  // Fairy lights hanging across the dusk Kolkata sky
  { left: '30%', top: '9.5%', size: 11, duration: '3.4s', delay: '0.5s' },
  { left: '39%', top: '12%', size: 12, duration: '2.7s', delay: '1.1s' },
  { left: '49%', top: '13%', size: 11, duration: '3.3s', delay: '0.2s' },
  { left: '59%', top: '11.5%', size: 12, duration: '2.9s', delay: '1.4s' },
  { left: '69%', top: '9%', size: 11, duration: '3.5s', delay: '0.6s' },
  { left: '79%', top: '10.5%', size: 12, duration: '2.8s', delay: '1.3s' },
  { left: '89%', top: '12%', size: 11, duration: '3.2s', delay: '0.8s' },
  // Food stall warm lanterns on the right
  { left: '43%', top: '63%', size: 12, duration: '3.1s', delay: '0.4s' },
  { left: '59.5%', top: '53.5%', size: 13, duration: '2.6s', delay: '1.0s' },
  { left: '75.5%', top: '50%', size: 13, duration: '3.0s', delay: '0.2s' },
];

// Strip any promising price numbers from the marquee strip in the hero section
const HERO_MARQUEE_ITEMS = MARQUEE_STRIP.map((item) => ({
  title: item.title,
  sub: item.sub.includes('₹') ? 'Crisp & Tangy' : item.sub,
}));

export function HeroSection({
  config,
  onExploreFood,
  onDiscoverConcert,
  onBookTickets,
  onFindUs,
}: HeroSectionProps) {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }

    let rafId = 0;
    const onMove = (e: MouseEvent) => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const dx = (e.clientX / window.innerWidth - 0.5) * -14;
        const dy = (e.clientY / window.innerHeight - 0.5) * -8;
        if (parallaxRef.current) {
          parallaxRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        }
      });
    };

    const onLeave = () => {
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = 'translate3d(0, 0, 0)';
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="home"
      aria-label="Mukh এ Rochok Kolkata Food Festival"
      className="relative overflow-hidden bg-[#2B0709] text-[#FFF8EC]"
    >
      {/* Semantic accessible heading */}
      <h1 className="sr-only">
        Mukh এ Rochok — Grand Flavours of Kolkata Food Festival. {config.monthYear}, Kolkata.
      </h1>

      {/* Full-section animated food festival panorama (cropped cleanly below top bar so only live navbar appears) */}
      <div className="relative w-full aspect-[16/8.8] min-h-[260px] max-h-[84svh] overflow-hidden bg-[#2B0709]">
        {/* Pointer-parallax layer */}
        <div
          ref={parallaxRef}
          className="absolute -inset-2 transition-transform duration-500 ease-out will-change-transform"
        >
          {/* Ambient slow drift + entrance transition */}
          <div className="absolute inset-0 animate-hero-enter">
            <img
              src={HERO_ARTWORK_SRC}
              alt="Mukh এ Rochok Kolkata food festival with illuminated round logo on the left, authentic food stalls, steaming Indian street food counters, glowing sunset dusk sky, and evening fairy lights."
              referrerPolicy="no-referrer"
              className="absolute left-0 w-full max-w-none -top-[6.4%] h-[106.8%] object-cover object-center animate-hero-drift select-none"
              draggable={false}
            />
          </div>

          {/* Warm golden light sweep transitioning periodically across the dusk sky */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-[38%] animate-hero-sweep"
            style={{
              background:
                'linear-gradient(90deg, rgba(255,209,92,0) 0%, rgba(255,232,165,0.22) 48%, rgba(255,209,92,0) 100%)',
              mixBlendMode: 'screen',
            }}
          />

          {/* Soft golden radial ambient glow pulse behind the illuminated logo sign on the LEFT */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full silk-carnival-glow opacity-55"
            style={{
              left: '3.5%',
              top: '12%',
              width: '21%',
              height: '50%',
              mixBlendMode: 'screen',
            }}
          />

          {/* Twinkling warm fairy-light & logo sparkles */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {HERO_SPARKLES.map((s, i) => (
              <span
                key={i}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full animate-hero-sparkle"
                style={
                  {
                    left: s.left,
                    top: s.top,
                    width: `${s.size}px`,
                    height: `${s.size}px`,
                    background:
                      'radial-gradient(circle, rgba(255,248,220,0.95) 0%, rgba(255,209,92,0.55) 38%, rgba(217,93,20,0) 72%)',
                    mixBlendMode: 'screen',
                    '--sparkle-duration': s.duration,
                    '--sparkle-delay': s.delay,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          {/* Gentle floating festive confetti drifting over the festival grounds */}
          <CarnivalConfetti className="opacity-55" />
        </div>

        {/* Soft bottom vignette blending smoothly into the scrolling marquee ribbon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 sm:h-20 bg-gradient-to-t from-[#2B0709]/80 via-[#2B0709]/25 to-transparent"
        />

        {/* Smooth transparent interactive hotspots aligned to the new artwork layout (tablet & desktop) */}
        <div
          className={`hidden sm:block absolute inset-0 z-20 transition-opacity duration-700 ${
            entered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Logo sign on the LEFT: tap to explore food stalls */}
          <button
            type="button"
            onClick={onExploreFood}
            aria-label="Explore Mukh এ Rochok food stalls"
            className="absolute rounded-full cursor-pointer bg-[#FFD15C]/0 hover:bg-[#FFD15C]/10 hover:shadow-[0_0_32px_rgba(255,209,92,0.42)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD15C] transition-all duration-300"
            style={{ left: '2.8%', top: '10.5%', width: '21.5%', height: '49%' }}
          />

          {/* Book Tickets button directly below the logo on the LEFT */}
          <button
            type="button"
            onClick={onBookTickets}
            aria-label="Book Tickets"
            className="absolute rounded-lg cursor-pointer animate-hero-hotspot bg-[#FFD15C]/0 hover:bg-[#FFD15C]/22 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD15C] transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
            style={{ left: '7.2%', top: '54.5%', width: '12.4%', height: '7.8%' }}
          />

          {/* Center food stalls & cooking counters: tap to explore stalls */}
          <button
            type="button"
            onClick={onExploreFood}
            aria-label="Explore food stalls and tasting counters"
            className="absolute rounded-lg cursor-pointer bg-[#FFF8EC]/0 hover:bg-[#FFF8EC]/10 hover:shadow-[0_0_24px_rgba(255,209,92,0.38)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD15C] transition-all duration-200"
            style={{ left: '41%', top: '48%', width: '38%', height: '44%' }}
          />

          {/* Food Menu card on the right: tap to inspect food gallery */}
          <button
            type="button"
            onClick={onExploreFood}
            aria-label="Open food festival menu"
            className="absolute rounded-lg cursor-pointer bg-[#FFD15C]/0 hover:bg-[#FFD15C]/15 hover:shadow-[0_0_20px_rgba(255,209,92,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD15C] transition-all duration-200"
            style={{ left: '83.2%', top: '42%', width: '14.5%', height: '35%' }}
          />
        </div>
      </div>

      {/* Mobile action bar beneath the panorama with zero promising numbers */}
      <div className="sm:hidden bg-[#2B0709] px-4 py-4 border-t border-[#F5B838]/35">
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onBookTickets}
            className="carnival-ticket-btn carnival-ticket-glow silk-shimmer-btn min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-black tracking-[0.09em] uppercase bg-gradient-to-b from-[#FFD15C] via-[#F5B838] to-[#D99416] text-[#2B0709] cursor-pointer"
          >
            <Ticket className="w-4 h-4 text-[#8A0F12] shrink-0" aria-hidden="true" />
            <span>Book Tickets</span>
          </button>
          <button
            type="button"
            onClick={onExploreFood}
            className="carnival-ticket-btn min-h-[48px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-extrabold tracking-[0.08em] uppercase bg-gradient-to-b from-[#C51C1B] to-[#8A0F12] text-[#FFF8EC] border border-[#F5B838]/70 cursor-pointer"
          >
            <span>Explore Stalls</span>
            <ArrowDownRight className="w-4 h-4 text-[#FFD15C]" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-2.5 flex items-center justify-between text-[11px] font-bold text-[#FDE8A5]">
          <button
            type="button"
            onClick={onDiscoverConcert}
            className="underline underline-offset-4 cursor-pointer"
          >
            Live Music &amp; Singers
          </button>
          <button
            type="button"
            onClick={onFindUs}
            className="inline-flex items-center gap-1 text-[#FFD15C] underline underline-offset-4 cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            <span>City Square Ground Map</span>
          </button>
        </div>
      </div>

      {/* Royal Gold & Burnt-Orange Silk Scrolling Carnival Marquee (prices/counts stripped) */}
      <div className="relative z-20 bg-gradient-to-r from-[#C88A16] via-[#FFD15C] to-[#D95D14] text-[#2B0709] border-y-2 border-[#FFF8EC]/60 py-3 overflow-hidden shadow-inner">
        <div className="flex w-max animate-editorial-marquee items-center">
          {[...HERO_MARQUEE_ITEMS, ...HERO_MARQUEE_ITEMS].map((item, idx) => (
            <button
              key={`${item.title}-${idx}`}
              type="button"
              onClick={onExploreFood}
              className="inline-flex items-center gap-3 mx-5 text-xs sm:text-sm font-black tracking-[0.07em] uppercase whitespace-nowrap cursor-pointer hover:text-[#FFF8EC] transition-colors"
            >
              <span>{item.title}</span>
              <span className="text-[#4D0A0E] font-bold normal-case tracking-normal">
                {item.sub}
              </span>
              <span aria-hidden="true" className="ml-2 text-[#4D0A0E]/75">
                ◆
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Red-and-Gold Scalloped Indian Mela Tent Awning Valance */}
      <CarnivalAwningValance bottomBg="#FFF8EC" variant="red-gold" className="relative z-20" />
    </section>
  );
}
