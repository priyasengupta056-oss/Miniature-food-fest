import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, MapPin, Music, Ticket } from 'lucide-react';
import {
  FestivalConfig,
  IMAGES,
  MARQUEE_STRIP,
} from '../data/festivalData';
import {
  CarnivalAwningValance,
  CarnivalConfetti,
  CarnivalPennants,
} from './CarnivalDecor';

interface HeroSectionProps {
  config: FestivalConfig;
  onExploreFood: () => void;
  onDiscoverConcert: () => void;
  onBookTickets: () => void;
  onFindUs: () => void;
}

const CREAM_HERO_ART_SRC = '/src/assets/images/cream_carnival_hero_art_1798629025241.jpg';

// Strip price tags/numbers from marquee items inside the hero banner
const HERO_MARQUEE_ITEMS = MARQUEE_STRIP.map((item) => ({
  title: item.title,
  sub: /₹|\d/.test(item.sub) ? 'Crisp & Tangy' : item.sub,
}));

export function HeroSection({
  config,
  onExploreFood,
  onDiscoverConcert,
  onBookTickets,
  onFindUs,
}: HeroSectionProps) {
  const artParallaxRef = useRef<HTMLDivElement>(null);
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
        const dx = (e.clientX / window.innerWidth - 0.5) * -10;
        const dy = (e.clientY / window.innerHeight - 0.5) * -6;
        if (artParallaxRef.current) {
          artParallaxRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        }
      });
    };

    const onLeave = () => {
      if (artParallaxRef.current) {
        artParallaxRef.current.style.transform = 'translate3d(0, 0, 0)';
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
      aria-label="Mukh এ Rochok Carnival Food Festival"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF8] via-[#FFF8EC] to-[#F6E9CE] text-[#1E0A08]"
    >
      {/* Subtle warm radial glow in the cream paper backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 76% 42%, rgba(245, 184, 56, 0.16) 0%, rgba(255, 248, 236, 0) 52%), radial-gradient(circle at 18% 18%, rgba(197, 28, 27, 0.06) 0%, rgba(255, 248, 236, 0) 44%)',
        }}
      />

      {/* Festive swaying bunting along the top cream edge */}
      <CarnivalPennants className="relative z-10 -mt-1 opacity-90" />

      {/* Gentle drifting festive confetti over the cream canvas */}
      <CarnivalConfetti className="opacity-40" />

      {/* Main cream editorial hero grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-8 sm:pb-14 lg:pt-10 lg:pb-16">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center transition-all duration-700 ${
            entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          {/* Left column: clear event identity & details (no promising numbers or prices) */}
          <div className="lg:col-span-5 text-left">
            <p className="text-[11px] sm:text-xs font-extrabold tracking-[0.18em] uppercase text-[#A91214]">
              Kolkata · {config.monthYear} · Festival of Colours
            </p>

            <h1 className="mt-3 font-editorial font-black text-[clamp(2.4rem,5.2vw,4.35rem)] leading-[1.02] tracking-[-0.02em] text-[#1E0A08]">
              Small Bites.
              <span className="block italic text-[#C51C1B]">Grand Carnival.</span>
            </h1>

            <p className="mt-3 font-bengali text-lg sm:text-xl font-bold text-[#7A1B14]">
              ছোটো ছোটো খাবার, বড়ো বড়ো আনন্দ!
            </p>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#2A120E]/85 max-w-lg">
              A joyful celebration of Kolkata and regional Indian street food, live
              music, and spring colours — bite-sized tasting portions served fresh
              under glowing mela lights.
            </p>

            {/* Primary festival CTAs */}
            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <button
                type="button"
                onClick={onBookTickets}
                className="carnival-ticket-btn silk-shimmer-btn min-h-[50px] inline-flex items-center justify-center gap-2.5 px-6 py-3 text-xs sm:text-sm font-black tracking-[0.09em] uppercase bg-gradient-to-b from-[#C51C1B] to-[#8A0F12] text-[#FFF8EC] shadow-[0_10px_24px_-10px_rgba(138,15,18,0.65)] hover:from-[#D42624] hover:to-[#9B1316] transition-all cursor-pointer"
              >
                <Ticket className="w-4 h-4 text-[#FDE8A5] shrink-0" aria-hidden="true" />
                <span>Book Tickets</span>
              </button>

              <button
                type="button"
                onClick={onExploreFood}
                className="carnival-ticket-btn min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-extrabold tracking-[0.08em] uppercase bg-[#FFFDF8] text-[#1E0A08] border border-[#2A120E]/25 hover:border-[#C51C1B] hover:bg-[#FDE8A5]/45 transition-all cursor-pointer"
              >
                <span>Explore Stalls</span>
                <ArrowDownRight className="w-4 h-4 text-[#C51C1B] shrink-0" aria-hidden="true" />
              </button>
            </div>

            {/* Quiet detail links */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-bold text-[#2A120E]/85">
              <button
                type="button"
                onClick={onDiscoverConcert}
                className="inline-flex items-center gap-1.5 hover:text-[#C51C1B] underline decoration-[#C51C1B]/45 underline-offset-4 transition-colors cursor-pointer"
              >
                <Music className="w-3.5 h-3.5 text-[#C51C1B]" aria-hidden="true" />
                <span>Live Singers Lineup</span>
              </button>

              <button
                type="button"
                onClick={onFindUs}
                className="inline-flex items-center gap-1.5 hover:text-[#C51C1B] underline decoration-[#2A120E]/35 underline-offset-4 transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#C51C1B]" aria-hidden="true" />
                <span>City Square Ground, New Town</span>
              </button>
            </div>

            {/* Hairline qualitative festival details (zero numbers/prices) */}
            <div className="mt-7 pt-5 border-t border-[#2A120E]/15 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.12em] text-[#A91214]">
                  Food
                </p>
                <p className="mt-1 text-xs sm:text-[13px] font-semibold text-[#1E0A08]/90 leading-snug">
                  Miniature regional bites
                </p>
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.12em] text-[#A91214]">
                  Music
                </p>
                <p className="mt-1 text-xs sm:text-[13px] font-semibold text-[#1E0A08]/90 leading-snug">
                  Live stage evenings
                </p>
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.12em] text-[#A91214]">
                  Vibe
                </p>
                <p className="mt-1 text-xs sm:text-[13px] font-semibold text-[#1E0A08]/90 leading-snug">
                  Family mela &amp; colours
                </p>
              </div>
            </div>
          </div>

          {/* Right column: clean cream carnival illustration paired with the official circular logo seal */}
          <div className="lg:col-span-7 relative">
            <div
              ref={artParallaxRef}
              className="relative mx-auto max-w-[680px] transition-transform duration-500 ease-out will-change-transform"
            >
              <div className="relative rounded-2xl overflow-hidden border border-[#2A120E]/12 bg-[#FAF3E3] shadow-[0_24px_54px_-28px_rgba(42,18,14,0.38)]">
                <img
                  src={CREAM_HERO_ART_SRC}
                  alt="Illustrated Kolkata miniature food carnival on a warm cream backdrop with Victoria Memorial, striped food stalls, Ferris wheel, yellow taxi, tram, puchkas, biryani, momos, vada pav sliders, jalebis, and kulhad chai."
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block object-cover animate-hero-drift select-none"
                  draggable={false}
                />

                {/* Soft cream edge vignette so the illustration melts cleanly into the section */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    boxShadow: 'inset 0 0 28px 6px rgba(250, 243, 227, 0.72)',
                  }}
                />
              </div>

              {/* Official Mukh এ Rochok round emblem anchored at top-right */}
              <button
                type="button"
                onClick={onExploreFood}
                aria-label="Explore Mukh এ Rochok food stalls"
                className="group absolute -top-4 -right-2 sm:-top-6 sm:-right-4 w-20 h-20 sm:w-28 sm:h-28 rounded-full p-1 bg-[#FFFDF8] border-2 border-[#C51C1B]/25 shadow-[0_14px_30px_-10px_rgba(42,18,14,0.35)] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C51C1B] transition-transform duration-300 cursor-pointer"
              >
                <img
                  src={IMAGES.mukhERochokRoundLogo}
                  alt="Mukh এ Rochok official round festival emblem"
                  referrerPolicy="no-referrer"
                  className="w-full h-full rounded-full object-cover"
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Cream & Butter-Gold Scrolling Carnival Marquee (no prices or counts) */}
      <div className="relative z-20 bg-gradient-to-r from-[#F6E9CE] via-[#FDE8A5] to-[#F6E9CE] text-[#2A120E] border-y border-[#2A120E]/20 py-3 overflow-hidden">
        <div className="flex w-max animate-editorial-marquee items-center">
          {[...HERO_MARQUEE_ITEMS, ...HERO_MARQUEE_ITEMS].map((item, idx) => (
            <button
              key={`${item.title}-${idx}`}
              type="button"
              onClick={onExploreFood}
              className="inline-flex items-center gap-3 mx-5 text-xs sm:text-sm font-black tracking-[0.07em] uppercase whitespace-nowrap cursor-pointer hover:text-[#A91214] transition-colors"
            >
              <span>{item.title}</span>
              <span className="text-[#7A1B14] font-bold normal-case tracking-normal">
                {item.sub}
              </span>
              <span aria-hidden="true" className="ml-2 text-[#C51C1B]/70">
                ◆
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Red-and-Cream Scalloped Indian Mela Tent Awning Valance */}
      <CarnivalAwningValance bottomBg="#FFF8EC" variant="red-cream" className="relative z-20" />
    </section>
  );
}
