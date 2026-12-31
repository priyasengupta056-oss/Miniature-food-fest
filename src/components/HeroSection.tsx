import { useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import {
  ArrowRight,
  ChefHat,
  Compass,
  MapPin,
  Music,
  Ticket,
  Utensils,
  X,
} from 'lucide-react';
import { FestivalConfig, IMAGES, MARQUEE_STRIP } from '../data/festivalData';
import {
  HERO_DISH_BY_ID,
  HERO_FEATURED_DISHES,
  HERO_INTERACTIVE_REGIONS,
  type HeroDishDetail,
  type HeroInteractiveRegion,
} from '../data/heroHotspots';
import { usePortalZoom } from './MotionEffects';

const HERO_IMAGE = '/assets/aistudio/Mukh_Rochok_Carnival_Food_Festival__1__6fdd2da4.png';

interface HeroSectionProps {
  config: FestivalConfig;
  onExploreFood: () => void;
  onDiscoverConcert: () => void;
  onCookingClasses: () => void;
  onFindUs: () => void;
}

const INVISIBLE_HOTSPOT_CLASS =
  'absolute cursor-pointer bg-transparent border-0 outline-none ring-0 shadow-none focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 active:bg-transparent active:outline-none active:ring-0 select-none';

const BOTTOM_CARD_THUMBS = HERO_FEATURED_DISHES.slice(0, 4);

const HERO_TOP_NAV = [
  { label: 'Carnival', target: 'carnival', color: '#BD6845' },
  { label: 'Food Stalls', target: 'food-gallery', color: '#E9AE32' },
  { label: 'Concert', target: 'concert', color: '#2B1C16' },
  { label: 'Passes', target: 'tickets', color: '#C93635' },
  { label: 'Find Us', target: 'how-to-reach', color: '#286B50' },
  { label: 'Contact', target: 'contact', color: '#C93635' },
];

// Exact tungsten festoon string lights tracing the sweeping bulbs along the top of the original photograph
const FESTOON_LIGHTS = [
  { left: '4.7%', top: '7.4%', delay: '0s', core: 2.2, halo: 8.5 },
  { left: '9.8%', top: '9.5%', delay: '0.8s', core: 2.0, halo: 7.5 },
  { left: '12.6%', top: '10.6%', delay: '1.4s', core: 2.3, halo: 9.0 },
  { left: '17.2%', top: '10.2%', delay: '0.4s', core: 2.1, halo: 8.0 },
  { left: '22.8%', top: '11.4%', delay: '1.8s', core: 1.9, halo: 7.2 },
  { left: '26.2%', top: '11.6%', delay: '0.9s', core: 1.8, halo: 6.8 },
  { left: '29.2%', top: '11.8%', delay: '2.1s', core: 2.0, halo: 7.5 },
  { left: '34.5%', top: '11.2%', delay: '0.5s', core: 2.1, halo: 7.8 },
  { left: '40.8%', top: '12.4%', delay: '1.6s', core: 2.2, halo: 8.6 },
  { left: '46.3%', top: '13.4%', delay: '0.2s', core: 2.2, halo: 8.6 },
  { left: '51.5%', top: '13.6%', delay: '1.2s', core: 2.5, halo: 9.5 },
  { left: '55.1%', top: '13.0%', delay: '2.3s', core: 2.2, halo: 8.4 },
  { left: '58.4%', top: '12.4%', delay: '0.7s', core: 2.2, halo: 8.4 },
  { left: '62.2%', top: '11.2%', delay: '1.9s', core: 2.0, halo: 7.4 },
  { left: '65.2%', top: '10.2%', delay: '1.1s', core: 2.0, halo: 7.6 },
  { left: '81.6%', top: '11.4%', delay: '0.3s', core: 2.2, halo: 8.5 },
  { left: '84.5%', top: '12.8%', delay: '1.5s', core: 2.0, halo: 7.8 },
  { left: '87.4%', top: '13.8%', delay: '2.0s', core: 2.3, halo: 8.8 },
  { left: '91.2%', top: '12.4%', delay: '0.6s', core: 2.1, halo: 8.0 },
  { left: '94.8%', top: '10.6%', delay: '1.3s', core: 2.2, halo: 8.6 },
];

// Ambient tungsten lantern light pools matching the stalls, awnings, horizon carousel, and Ferris wheel in the original photograph
const AMBIENT_TUNGSTEN_POOLS = [
  { left: '12%', top: '53%', w: 22, h: 32, delay: '0s' },
  { left: '52%', top: '56%', w: 28, h: 28, delay: '1.8s' },
  { left: '91.6%', top: '33.6%', w: 24, h: 42, delay: '0.9s' },
  { left: '95%', top: '48%', w: 18, h: 24, delay: '2.4s' },
  { left: '77.8%', top: '3.5%', w: 16, h: 9, delay: '1.2s' },
];

// Flock entering from the far left-hand corner, gliding through "Small Bites." (19.6–43.2%, 22–30.4%),
// and disappearing right behind the circular Mukh এ Rochok logo crest (center 71.2%, 39.1%).
const SKY_BIRDS = [
  // Primary V-formation flock
  { top: '12.5%', left: '-3.5%', size: 28, duration: '15s', delay: '0s', flap: '0.74s', opacity: 0.72, midX: '32vw', midY: '6.2vw', endX: '64vw', endY: '11.4vw', vanishX: '74vw', vanishY: '13.2vw' },
  { top: '14.8%', left: '-5.0%', size: 24, duration: '15s', delay: '0.35s', flap: '0.86s', opacity: 0.66, midX: '33vw', midY: '5.5vw', endX: '65vw', endY: '10.6vw', vanishX: '75vw', vanishY: '12.2vw' },
  { top: '11.0%', left: '-4.2%', size: 21, duration: '15s', delay: '0.68s', flap: '0.78s', opacity: 0.6, midX: '31vw', midY: '7.4vw', endX: '63vw', endY: '13.0vw', vanishX: '74vw', vanishY: '14.8vw' },
  { top: '16.5%', left: '-6.0%', size: 19, duration: '15s', delay: '1.0s', flap: '0.7s', opacity: 0.56, midX: '35vw', midY: '4.6vw', endX: '67vw', endY: '9.4vw', vanishX: '77vw', vanishY: '11.2vw' },
  { top: '13.6%', left: '-6.8%', size: 17, duration: '15s', delay: '1.35s', flap: '0.9s', opacity: 0.5, midX: '34vw', midY: '6.6vw', endX: '66vw', endY: '11.8vw', vanishX: '76vw', vanishY: '13.4vw' },
  { top: '18.0%', left: '-4.5%', size: 15, duration: '15s', delay: '1.75s', flap: '0.82s', opacity: 0.45, midX: '33vw', midY: '4.2vw', endX: '64vw', endY: '8.8vw', vanishX: '75vw', vanishY: '10.2vw' },
  // Second trailing flock for continuous cinematic motion
  { top: '13.0%', left: '-4.0%', size: 22, duration: '17s', delay: '7.2s', flap: '0.82s', opacity: 0.58, midX: '32vw', midY: '6.4vw', endX: '64vw', endY: '11.5vw', vanishX: '75vw', vanishY: '13.4vw' },
  { top: '15.8%', left: '-5.6%', size: 18, duration: '17s', delay: '7.7s', flap: '0.75s', opacity: 0.52, midX: '34vw', midY: '5.2vw', endX: '66vw', endY: '10.2vw', vanishX: '76vw', vanishY: '12.0vw' },
  { top: '11.8%', left: '-5.2%', size: 15, duration: '17s', delay: '8.2s', flap: '0.92s', opacity: 0.44, midX: '32vw', midY: '7.0vw', endX: '64vw', endY: '12.4vw', vanishX: '75vw', vanishY: '14.0vw' },
  { top: '17.4%', left: '-6.4%', size: 13, duration: '17s', delay: '8.6s', flap: '0.84s', opacity: 0.38, midX: '35vw', midY: '4.8vw', endX: '67vw', endY: '9.6vw', vanishX: '77vw', vanishY: '11.0vw' },
];

export function HeroSection({
  config,
  onExploreFood,
  onDiscoverConcert,
  onCookingClasses,
  onFindUs,
}: HeroSectionProps) {
  const { navigateWithPortal } = usePortalZoom();
  const sectionRef = useRef<HTMLElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [sunsetProgress, setSunsetProgress] = useState(0);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const [activeDish, setActiveDish] = useState<HeroDishDetail | null>(null);
  const [activeInfo, setActiveInfo] = useState<HeroInteractiveRegion | null>(null);

  // Compute 18 orbiting marquee light bulbs around the exact circular crest center (71.2%, 39.2%)
  const marqueeBulbs = useMemo(() => {
    const cx = 71.2;
    const cy = 39.1;
    const rx = 10.6;
    const ry = 21.8;
    const count = 18;
    return Array.from({ length: count }).map((_, i) => {
      const angle = (i / count) * Math.PI * 2;
      return {
        left: `${(cx + Math.cos(angle) * rx).toFixed(2)}%`,
        top: `${(cy + Math.sin(angle) * ry).toFixed(2)}%`,
        delay: `${(i * 0.13).toFixed(2)}s`,
      };
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDish(null);
        setActiveInfo(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rafId = 0;
    const onScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, -rect.top / (rect.height || 600)));
        setSunsetProgress(progress);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 12, y: ny * 9 });
  };

  const handleRegionClick = (region: HeroInteractiveRegion) => {
    if (region.action === 'dish' && region.dishId && HERO_DISH_BY_ID[region.dishId]) {
      setActiveInfo(null);
      setActiveDish(HERO_DISH_BY_ID[region.dishId]);
      return;
    }
    if (region.action === 'info' && region.note) {
      setActiveDish(null);
      setActiveInfo(region);
      return;
    }
    setActiveDish(null);
    setActiveInfo(null);
    navigateWithPortal(region.target, { color: region.color, label: region.label });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative w-full bg-[#3A0C0B] overflow-x-clip pt-16 sm:pt-0 touch-pan-y"
    >
      {/* FULL-BLEED CARNIVAL HERO CANVAS WITH MULTI-LAYER LIVE GRAPHICS & ANIMATIONS */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          setParallax({ x: 0, y: 0 });
          setHoveredLabel(null);
        }}
        className="relative w-full select-none overflow-hidden touch-pan-y"
      >
        {/* Slightly Taller Seamless Title Bar Matching Original Burgundy Header */}
        <header
          aria-label="Festival Header"
          className="hidden sm:flex relative z-30 w-full h-[78px] md:h-[84px] lg:h-[90px] items-center border-b border-[#F4D77E]/15 bg-gradient-to-r from-[#310807] via-[#46110D] to-[#2E0706]"
        >
          <div className="w-full max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10 flex items-center justify-between gap-3 md:gap-6">
            <button
              type="button"
              onClick={() => navigateWithPortal('home', { color: '#F5E8CC', label: 'Mukh এ Rochok' })}
              style={{ WebkitTapHighlightColor: 'transparent' }}
              className="inline-flex items-center gap-2 md:gap-3 whitespace-nowrap shrink-0 cursor-pointer outline-none focus:outline-none focus-visible:outline-none"
            >
              <span className="w-9 h-9 md:w-11 md:h-11 lg:w-12 lg:h-12 rounded-full overflow-hidden border border-[#F4D77E]/70 bg-[#F8EEDB] shrink-0 block shadow-sm">
                <img
                  src={IMAGES.officialLogo}
                  alt="Mukh এ Rochok Official Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-[1.04]"
                />
              </span>
              <span className="font-editorial text-lg md:text-2xl lg:text-[26px] font-black tracking-tight text-[#F8EEDB]">
                Mukh <span className="font-bengali font-bold text-[#F4D77E]">এ</span> Rochok
              </span>
            </button>

            <nav aria-label="Hero Navigation" className="hidden md:flex items-center gap-5 lg:gap-8">
              {HERO_TOP_NAV.map((item) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() =>
                    navigateWithPortal(item.target, { color: item.color, label: item.label })
                  }
                  style={{ WebkitTapHighlightColor: 'transparent' }}
                  className="text-[14px] lg:text-[16px] font-semibold text-[#F8EEDB]/92 hover:text-[#F4D77E] whitespace-nowrap transition-colors cursor-pointer outline-none focus:outline-none focus-visible:outline-none"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <button
              type="button"
              onClick={() =>
                navigateWithPortal('tickets', { color: '#E9AE32', label: 'Book Tickets' })
              }
              style={{ WebkitTapHighlightColor: 'transparent' }}
              className="relative overflow-hidden inline-flex items-center justify-center gap-2 px-4 md:px-5 lg:px-7 py-2.5 lg:py-3 rounded-lg bg-[#F4BE37] hover:bg-[#F7CB54] text-[#2B1C16] text-xs lg:text-[13px] font-extrabold tracking-[0.08em] uppercase shadow-[0_0_22px_rgba(244,190,55,0.45)] transition-colors whitespace-nowrap shrink-0 cursor-pointer outline-none focus:outline-none focus-visible:outline-none"
            >
              <Ticket className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Book Tickets</span>
              <span
                aria-hidden="true"
                className="hero-btn-shine pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#FFF6D6]/65 to-transparent"
              />
            </button>
          </div>
        </header>

        {/* Original Hero Image + All Synchronized Light, Sunset & Hotspot Layers */}
        <div className="relative w-full -mt-[3.71%]">
          <img
            src={HERO_IMAGE}
            alt="Mukh এ Rochok — Small Bites. Grand Carnival. Kolkata food festival with lively crowds, floating puchka and chaat bowls, illuminated circular logo, Ferris wheel, and glowing food stalls"
            loading="eager"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-auto block"
          />

          {/* Delicate Bottom Floor Feather Blending ONLY the Lower Floor Into Quick-Action Strip */}
          <div
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(180deg, rgba(43, 12, 8, 0) 0%, rgba(43, 12, 8, 0.35) 55%, rgba(43, 12, 8, 0.85) 88%, #2B0C08 100%)',
            }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[6.5%] z-10"
          />

        {/* LAYER 1: Cinematic Sunset Scroll Transition (100% transparent at top so original hero stays untouched) */}
        <div
          aria-hidden="true"
          style={{
            opacity: Math.min(1, sunsetProgress * 1.15) * 0.62,
            background:
              'linear-gradient(180deg, rgba(96, 26, 48, 0.56) 0%, rgba(196, 72, 42, 0.52) 42%, rgba(238, 138, 52, 0.44) 72%, rgba(42, 14, 18, 0.72) 100%)',
          }}
          className="pointer-events-none absolute inset-0 mix-blend-multiply"
        />
        {/* Sinking Warm Horizon Sun Glow as You Scroll Down */}
        <div
          aria-hidden="true"
          style={{
            opacity: Math.min(1, sunsetProgress * 1.4) * 0.58,
            transform: `translate3d(-50%, ${(sunsetProgress * 34).toFixed(1)}%, 0)`,
            left: '48%',
            top: '22%',
            width: '72%',
            aspectRatio: '16 / 9',
            background:
              'radial-gradient(ellipse at center, rgba(255, 198, 92, 0.78) 0%, rgba(236, 98, 42, 0.42) 40%, rgba(142, 34, 48, 0.14) 70%, transparent 100%)',
            filter: 'blur(26px)',
          }}
          className="pointer-events-none absolute rounded-full mix-blend-screen"
        />

        {/* LAYER 1B: Birds Entering From Left Corner, Gliding Through "Small Bites." Background & Vanishing Behind the Logo Crest */}
        <div
          aria-hidden="true"
          style={{
            // Carve out an exact feathered ellipse right over the giant circular Mukh এ Rochok logo (71.2%, 39.1%)
            // so every bird vanishes cleanly *behind* the logo on all screen sizes.
            maskImage:
              'radial-gradient(ellipse 11.4% 23.2% at 71.2% 39.1%, transparent 0%, transparent 90%, black 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 11.4% 23.2% at 71.2% 39.1%, transparent 0%, transparent 90%, black 100%)',
          }}
          className="pointer-events-none absolute inset-0 overflow-hidden z-[6]"
        >
          {/* Subtle secondary softening right over bright "Small Bites." headline letters so birds read behind the text */}
          <div
            style={{
              maskImage:
                'radial-gradient(ellipse 13.5% 5.5% at 31.4% 26.2%, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.45) 68%, rgba(0,0,0,1) 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 13.5% 5.5% at 31.4% 26.2%, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.45) 68%, rgba(0,0,0,1) 100%)',
            }}
            className="relative w-full h-full"
          >
            {SKY_BIRDS.map((bird, idx) => (
              <div
                key={`bird-${idx}`}
                style={
                  {
                    top: bird.top,
                    left: bird.left,
                    width: `${bird.size}px`,
                    height: `${Math.round(bird.size * 0.55)}px`,
                    '--bird-duration': bird.duration,
                    '--bird-peak-opacity': bird.opacity,
                    '--flap-speed': bird.flap,
                    '--bird-mid-x': bird.midX,
                    '--bird-mid-y': bird.midY,
                    '--bird-end-x': bird.endX,
                    '--bird-end-y': bird.endY,
                    '--bird-vanish-x': bird.vanishX,
                    '--bird-vanish-y': bird.vanishY,
                    animationDelay: bird.delay,
                  } as CSSProperties
                }
                className="sky-bird-flight absolute"
              >
                <svg
                  viewBox="0 0 40 22"
                  fill="none"
                  className="w-full h-full overflow-visible"
                  aria-hidden="true"
                >
                  {/* Left wing */}
                  <path
                    d="M20 13 C15 6, 8 4, 2 8 C7 9, 13 11, 19.5 14.5 Z"
                    fill="#2C1210"
                    className="sky-bird-wing-l"
                  />
                  {/* Right wing */}
                  <path
                    d="M20 13 C25 6, 32 4, 38 8 C33 9, 27 11, 20.5 14.5 Z"
                    fill="#2C1210"
                    className="sky-bird-wing-r"
                  />
                  {/* Subtle dusk body silhouette */}
                  <ellipse cx="20" cy="14" rx="2.6" ry="1.3" fill="#2C1210" />
                </svg>
              </div>
            ))}
          </div>
        </div>

        {/* LAYER 2: Real Photographic Tungsten Halation Pools (Stalls, Carousel, Ferris Wheel & Button Backlight) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {AMBIENT_TUNGSTEN_POOLS.map((pool, i) => (
            <span
              key={`pool-${i}`}
              style={
                {
                  left: pool.left,
                  top: pool.top,
                  width: `${pool.w}%`,
                  height: `${pool.h}%`,
                  animationDelay: pool.delay,
                  background:
                    'radial-gradient(ellipse at center, rgba(255, 224, 138, 0.34) 0%, rgba(255, 168, 56, 0.16) 44%, transparent 74%)',
                  filter: 'blur(18px)',
                } as CSSProperties
              }
              className="hero-warm-bloom absolute rounded-full mix-blend-screen"
            />
          ))}
        </div>

        {/* LAYER 3: Subtle Rotating Tungsten Bloom on Ferris Wheel Spokes */}
        <div
          aria-hidden="true"
          style={{
            left: '91.6%',
            top: '33.6%',
            width: '16.2%',
            aspectRatio: '1 / 1',
            background:
              'repeating-conic-gradient(from 0deg, rgba(255,238,176,0.28) 0deg 5deg, transparent 5deg 22.5deg)',
            filter: 'blur(5px)',
          }}
          className="hero-ferris-spin pointer-events-none absolute rounded-full mix-blend-screen"
        />

        {/* LAYER 4: Dual-Layer Incandescent Bulb Glow Across All Top Festoon String Lights */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {FESTOON_LIGHTS.map((bulb, i) => (
            <div key={`bulb-${i}`}>
              {/* Wide atmospheric amber halation (Pro-Mist lens bloom) */}
              <span
                style={
                  {
                    left: bulb.left,
                    top: bulb.top,
                    width: `${bulb.halo}%`,
                    aspectRatio: '1 / 1',
                    animationDelay: bulb.delay,
                    background:
                      'radial-gradient(circle, rgba(255, 214, 112, 0.56) 0%, rgba(255, 152, 42, 0.22) 38%, transparent 72%)',
                    filter: 'blur(6px)',
                  } as CSSProperties
                }
                className="hero-bulb-twinkle absolute rounded-full mix-blend-screen"
              />
              {/* Crisp hot incandescent filament core */}
              <span
                style={
                  {
                    left: bulb.left,
                    top: bulb.top,
                    width: `${bulb.core}%`,
                    aspectRatio: '1 / 1',
                    animationDelay: bulb.delay,
                    background:
                      'radial-gradient(circle, rgba(255, 253, 240, 0.98) 0%, rgba(255, 232, 150, 0.72) 42%, transparent 75%)',
                    filter: 'blur(1.2px)',
                  } as CSSProperties
                }
                className="hero-bulb-twinkle absolute rounded-full mix-blend-screen"
              />
            </div>
          ))}
        </div>

        {/* LAYER 5: Rich Tungsten Halo & Dual-Layer Marquee Bulb Glow Around the Original Circular Logo */}
        <div
          aria-hidden="true"
          style={{
            left: '71.2%',
            top: '39.1%',
            width: '28%',
            aspectRatio: '1 / 1',
            background:
              'radial-gradient(circle, transparent 54%, rgba(255, 216, 112, 0.48) 68%, rgba(255, 148, 42, 0.22) 82%, transparent 100%)',
            filter: 'blur(12px)',
          }}
          className="hero-logo-halo pointer-events-none absolute rounded-full mix-blend-screen"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {marqueeBulbs.map((bulb, idx) => (
            <div key={`mq-${idx}`}>
              <span
                style={
                  {
                    left: bulb.left,
                    top: bulb.top,
                    width: '3.6%',
                    aspectRatio: '1 / 1',
                    animationDelay: bulb.delay,
                    background:
                      'radial-gradient(circle, rgba(255, 210, 102, 0.65) 0%, rgba(255, 145, 36, 0.22) 45%, transparent 74%)',
                    filter: 'blur(4px)',
                  } as CSSProperties
                }
                className="hero-marquee-chase absolute rounded-full mix-blend-screen"
              />
              <span
                style={
                  {
                    left: bulb.left,
                    top: bulb.top,
                    width: '1.25%',
                    aspectRatio: '1 / 1',
                    animationDelay: bulb.delay,
                    background:
                      'radial-gradient(circle, rgba(255, 254, 244, 0.98) 0%, rgba(255, 232, 146, 0.78) 46%, transparent 78%)',
                  } as CSSProperties
                }
                className="hero-marquee-chase absolute rounded-full mix-blend-screen"
              />
            </div>
          ))}
        </div>

        {/* LAYER 6: Subtle Warm Light Sweep Across Both BOOK TICKETS Buttons */}
        <div
          aria-hidden="true"
          style={{ left: '73.1%', top: '1.1%', width: '9.3%', height: '4.8%' }}
          className="pointer-events-none absolute rounded-md overflow-hidden hidden sm:block"
        >
          <span className="hero-btn-shine absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#FFF6D6]/65 to-transparent" />
        </div>
        <div
          aria-hidden="true"
          style={{ left: '19.3%', top: '55.4%', width: '11.7%', height: '6.2%' }}
          className="pointer-events-none absolute rounded-lg overflow-hidden"
        >
          <span
            style={{ animationDelay: '2.2s' }}
            className="hero-btn-shine absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#FFF6D6]/60 to-transparent"
          />
        </div>

        {/* LAYER 8: Complete Invisible Functional Layer Over Every Word, Letter, Dish, Icon & Scene Element */}
        <div className="absolute inset-0 z-20">
          {HERO_INTERACTIVE_REGIONS.map((region) => (
            <button
              key={region.id}
              type="button"
              aria-label={region.label}
              title={region.label}
              onMouseEnter={() => setHoveredLabel(region.label)}
              onMouseLeave={() => setHoveredLabel(null)}
              onFocus={() => setHoveredLabel(region.label)}
              onBlur={() => setHoveredLabel(null)}
              onClick={() => handleRegionClick(region)}
              style={{
                left: region.left,
                top: region.top,
                width: region.width,
                height: region.height,
                WebkitTapHighlightColor: 'transparent',
              }}
              className={`${INVISIBLE_HOTSPOT_CLASS} ${region.rounded ?? 'rounded'}`}
            />
          ))}

          {/* Interactive 4 Dish Preview Thumbnails Inside the Bottom-Right Card */}
          {BOTTOM_CARD_THUMBS.map((dish) => (
            <button
              key={dish.id}
              type="button"
              aria-label={`Preview ${dish.title}`}
              title={`Preview ${dish.title}`}
              onMouseEnter={() => setHoveredLabel(`${dish.title} — Preview`)}
              onMouseLeave={() => setHoveredLabel(null)}
              onFocus={() => setHoveredLabel(`${dish.title} — Preview`)}
              onBlur={() => setHoveredLabel(null)}
              onClick={() => {
                setActiveInfo(null);
                setActiveDish(dish);
              }}
              style={{
                left: dish.left,
                top: dish.top,
                width: dish.width,
                height: dish.height,
                WebkitTapHighlightColor: 'transparent',
              }}
              className={`${INVISIBLE_HOTSPOT_CLASS} rounded-md`}
            />
          ))}
        </div>
        </div>

        {/* Liquid Glass Live Dish Preview Popover When Clicking Any Dish/Thumbnail */}
        {activeDish && (
          <div className="liquid-glass-dark animate-splash-freeze fixed sm:absolute inset-x-3 bottom-[4.75rem] sm:inset-x-auto sm:bottom-4 sm:right-4 z-[60] sm:z-30 w-auto sm:w-[325px] rounded-2xl p-3.5 text-[#F8EEDB] shadow-2xl">
            <div className="flex items-start gap-3">
              <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-[#F4D77E]/45">
                <img
                  src={activeDish.image}
                  alt={activeDish.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#F4D77E]">
                    {activeDish.tag}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveDish(null)}
                    aria-label="Close dish preview"
                    className="text-[#F5E8CC]/80 hover:text-[#F8EEDB] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="font-editorial text-base font-bold leading-tight text-[#F8EEDB]">
                  {activeDish.title}
                </p>
                <p className="mt-1 text-[11px] text-[#F5E8CC]/85 leading-snug">
                  {activeDish.note}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const target = activeDish.target;
                    const label = activeDish.title;
                    setActiveDish(null);
                    navigateWithPortal(target, { color: '#C93635', label });
                  }}
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[#F4D77E] hover:underline underline-offset-4 cursor-pointer"
                >
                  <span>{activeDish.ctaLabel ?? 'Explore Dish'}</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Liquid Glass Interactive Story / Word / Letter / Image Detail Card */}
        {activeInfo && !activeDish && (
          <div className="liquid-glass-dark animate-splash-freeze fixed sm:absolute inset-x-3 bottom-[4.75rem] sm:inset-x-auto sm:bottom-4 sm:right-4 z-[60] sm:z-30 w-auto sm:w-[330px] rounded-2xl p-4 text-[#F8EEDB] shadow-2xl border border-[#F4D77E]/30">
            <div className="flex items-start justify-between gap-2">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#F4D77E]">
                {activeInfo.tag ?? 'Mukh এ Rochok'}
              </p>
              <button
                type="button"
                onClick={() => setActiveInfo(null)}
                aria-label="Close detail card"
                className="text-[#F5E8CC]/80 hover:text-[#F8EEDB] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="mt-1 font-editorial text-lg font-bold leading-snug text-[#F8EEDB]">
              {activeInfo.label}
            </p>
            {activeInfo.note && (
              <p className="mt-1.5 text-xs text-[#F5E8CC]/88 leading-relaxed">
                {activeInfo.note}
              </p>
            )}
            <button
              type="button"
              onClick={() => {
                const target = activeInfo.target;
                const color = activeInfo.color;
                const label = activeInfo.ctaLabel ?? activeInfo.label;
                setActiveInfo(null);
                navigateWithPortal(target, { color, label });
              }}
              className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4D77E] hover:bg-[#E9AE32] text-[#2B1C16] text-[11px] font-extrabold uppercase tracking-[0.06em] transition-colors cursor-pointer"
            >
              <span>{activeInfo.ctaLabel ?? 'Explore Section'}</span>
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Subtle Liquid Glass Hover Label */}
        {hoveredLabel && !activeDish && !activeInfo && (
          <div
            aria-hidden="true"
            className="hidden sm:flex pointer-events-none fixed bottom-6 right-6 z-40 liquid-glass-dark px-4 py-2 rounded-full items-center gap-2 text-xs font-bold tracking-[0.06em] text-[#F8EEDB]"
          >
            <span className="w-2 h-2 rounded-full bg-[#F4D77E]" />
            <span>{hoveredLabel}</span>
          </div>
        )}
      </div>

      {/* Seamless Blended Quick-Action Strip — Every Option Always Visible */}
      <div className="relative -mt-[1px] z-20 bg-gradient-to-b from-[#2B0C08] via-[#34110C] to-[#2B120D] px-3 sm:px-4 pt-3 pb-4 sm:py-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="w-full lg:w-auto grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() =>
                navigateWithPortal('events', { color: '#C93635', label: 'Explore the Festival' })
              }
              className="min-h-[40px] inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-full bg-[#F4D77E] hover:bg-[#E9AE32] text-[#2B1C16] font-extrabold shadow-[0_4px_14px_rgba(244,215,126,0.22)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Festival</span>
              <span className="hidden sm:inline">Festival Journal</span>
            </button>
            <button
              type="button"
              onClick={onExploreFood}
              className="min-h-[40px] inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-full bg-[#F8EEDB]/12 hover:bg-[#C93635] text-[#F8EEDB] backdrop-blur-sm border border-[#F4D77E]/25 font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Utensils className="w-3.5 h-3.5 text-[#F4D77E] shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Food</span>
              <span className="hidden sm:inline">Discover Food</span>
            </button>
            <button
              type="button"
              onClick={onDiscoverConcert}
              className="min-h-[40px] inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-full bg-[#F8EEDB]/12 hover:bg-[#C93635] text-[#F8EEDB] backdrop-blur-sm border border-[#F4D77E]/25 font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Music className="w-3.5 h-3.5 text-[#F4D77E] shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Music</span>
              <span className="hidden sm:inline">Live Music</span>
            </button>
            <button
              type="button"
              onClick={onCookingClasses}
              className="min-h-[40px] inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-full bg-[#F8EEDB]/12 hover:bg-[#286B50] text-[#F8EEDB] backdrop-blur-sm border border-[#F4D77E]/25 font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <ChefHat className="w-3.5 h-3.5 text-[#F4D77E] shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Classes</span>
              <span className="hidden sm:inline">Cooking Classes</span>
            </button>
            <button
              type="button"
              onClick={onFindUs}
              className="min-h-[40px] inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-full bg-[#F8EEDB]/12 hover:bg-[#BD6845] text-[#F8EEDB] backdrop-blur-sm border border-[#F4D77E]/25 font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 text-[#F4D77E] shrink-0" aria-hidden="true" />
              <span>Directions</span>
            </button>
            <button
              type="button"
              onClick={() =>
                navigateWithPortal('tickets', { color: '#C93635', label: 'Festival Passes' })
              }
              className="min-h-[40px] inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-full bg-[#C93635] hover:bg-[#a62928] text-[#F8EEDB] font-extrabold shadow-[0_4px_14px_rgba(201,54,53,0.3)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Ticket className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Passes</span>
            </button>
          </div>
          <p className="text-[11px] font-medium text-[#F5E8CC]/80 text-center lg:text-right">
            {config.venueName.split('(')[0].trim()}, New Town, Kolkata
          </p>
        </div>
      </div>

      {/* Cream-on-Espresso Marquee Strip */}
      <div className="bg-[#F5E8CC] text-[#2B1C16] border-y border-[#2B1C16]/14 overflow-hidden py-3">
        <div className="animate-editorial-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_STRIP, ...MARQUEE_STRIP].map((item, idx) => (
            <div key={`${item.title}-${idx}`} className="inline-flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C93635]" aria-hidden="true" />
              <span className="font-editorial text-sm sm:text-base font-bold text-[#2B1C16]">
                {item.title}
              </span>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#BD6845] font-semibold">
                {item.sub}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
