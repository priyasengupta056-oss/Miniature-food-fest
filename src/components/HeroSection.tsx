import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Ticket } from 'lucide-react';
import {
  FestivalConfig,
  IMAGES,
  MARQUEE_STRIP,
  MINIATURE_GALLERY_STRIP,
} from '../data/festivalData';
import {
  MiniatureHandiIllustration,
  MiniatureJalebiIllustration,
  MiniatureKulhadIllustration,
  MiniaturePuchkaIllustration,
  SafeEditorialImage,
} from './EditorialPrimitives';

interface HeroSectionProps {
  config: FestivalConfig;
  onExploreFood: () => void;
  onDiscoverConcert: () => void;
  onBookTickets: () => void;
}

const CIRCLE_SQUARE_ROWS = [
  [
    {
      id: 'tile-chaat',
      order: 1,
      src: IMAGES.miniChaatFlatlay,
      alt: 'Colourful miniature Indian street chaat baskets and bright spice bowls',
    },
    {
      id: 'tile-burgers',
      order: 2,
      src: IMAGES.miniBurgersHand,
      alt: 'Hand holding a tiny cheeseburger above colourful miniature sliders',
    },
  ],
  [
    {
      id: 'tile-cart',
      order: 3,
      src: IMAGES.miniFoodCartGlow,
      alt: 'Glowing miniature street food cart with warm lights and snacks',
    },
    {
      id: 'tile-calcutta',
      order: 4,
      src: IMAGES.kolkataFolkFoodArt,
      alt: 'Kolkata culinary folk illustration with Howrah Bridge and miniature dishes',
    },
    {
      id: 'tile-pastries',
      order: 5,
      src: IMAGES.miniPastriesPastel,
      alt: 'Pastel studio display of jewel-like miniature desserts and cakes',
    },
  ],
  [
    {
      id: 'tile-puchka',
      order: 6,
      src: IMAGES.heroPuchka,
      alt: 'Crisp royal Kolkata puchkas topped with pomegranate and mint chutney',
    },
    {
      id: 'tile-slider',
      order: 7,
      src: IMAGES.miniSliderBite,
      alt: 'Fingertip miniature gourmet burger slider',
    },
  ],
];

const TOTAL_CIRCLE_TILES = 7;
const FILL_CYCLE_STEPS = 14; // 0 = blank, 1..7 = slow fill, 8..13 = hold full

export function HeroSection({
  config,
  onExploreFood,
  onDiscoverConcert,
  onBookTickets,
}: HeroSectionProps) {
  const plateRef = useRef<HTMLDivElement>(null);
  const sideCardRef = useRef<HTMLDivElement>(null);
  const [fillStep, setFillStep] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return TOTAL_CIRCLE_TILES;
    }
    return 1;
  });
  const [isCircleHovered, setIsCircleHovered] = useState(false);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      isCircleHovered
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setFillStep((prev) => (prev + 1) % FILL_CYCLE_STEPS);
    }, 900);

    return () => window.clearInterval(timer);
  }, [isCircleHovered]);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const y = Math.min(window.scrollY, 900);
        if (plateRef.current) {
          plateRef.current.style.transform = `translate3d(0, ${Math.round(y * 0.06)}px, 0)`;
        }
        if (sideCardRef.current) {
          sideCardRef.current.style.transform = `translate3d(0, ${Math.round(y * -0.04)}px, 0)`;
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F5EBD6] text-[#201A19] border-b border-[#34231F]/15"
    >
      {/* Sunny editorial grid pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #34231F 1px, transparent 1px), linear-gradient(to bottom, #34231F 1px, transparent 1px)',
          backgroundSize: '84px 84px',
        }}
      />

      {/* Playful Floating Miniature Food SVG Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute top-16 right-[5%] w-20 h-20 animate-float-slow z-20"
      >
        <MiniaturePuchkaIllustration className="w-full h-full" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute top-[52%] left-[2%] w-18 h-18 animate-float-alt z-20"
      >
        <MiniatureKulhadIllustration className="w-full h-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-10 sm:pt-12 sm:pb-16">
        {/* Top Editorial Issue Line */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 pb-4 sm:pb-5 border-b border-[#34231F]/15 text-[11px] sm:text-[13px] tracking-[0.06em] uppercase text-[#34231F]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-extrabold text-[#EF624B]">{config.name}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="font-semibold hidden sm:inline">Festival of Colours</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold">{config.city}</span>
            <span aria-hidden="true">·</span>
            <span className="font-bold text-[#201A19]">{config.monthYear}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span lang="bn" className="hidden sm:inline font-bengali normal-case tracking-normal text-sm font-bold text-[#EF624B]">
              খাবার, গান আর রঙের উৎসব
            </span>
          </div>
        </div>

        {/* Bright TasteCraft-inspired Hero Split */}
        <div className="mt-6 sm:mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 items-center">
          {/* Left Sunlit Typographic Column */}
          <div className="lg:col-span-6 relative z-20">
            <p className="text-[11px] sm:text-sm font-bold tracking-[0.16em] uppercase text-[#EF624B]">
              The Little Food Universe · {config.monthYear}
            </p>

            <h1 className="mt-2.5 sm:mt-3 font-editorial font-black text-[clamp(2.4rem,9vw,5.4rem)] leading-[0.95] tracking-[-0.02em] text-[#EF624B] text-balance">
              SMALL BITES.{' '}
              <span className="block text-[#201A19] italic font-black mt-1">
                BIG MAGIC.
              </span>
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-lg font-extrabold tracking-[0.06em] uppercase text-[#201A19]">
              A WORLD OF FOOD, JUST A LITTLE SMALLER.
            </p>

            <p className="mt-3 sm:mt-3.5 max-w-xl text-sm sm:text-base leading-relaxed text-[#34231F]">
              Small Portions. Unlimited Experiences. Colours Without Limits.{' '}
              <strong className="text-[#201A19]">
                {config.tagline} ({config.taglineEnglish})
              </strong>
            </p>

            {/* Primary & Secondary Action Row */}
            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              <button
                type="button"
                onClick={onBookTickets}
                className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-bold tracking-[0.08em] uppercase bg-[#EF624B] hover:bg-[#d9513b] text-[#FFF9EE] shadow-md transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <Ticket className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Book Tickets</span>
              </button>

              <button
                type="button"
                onClick={onExploreFood}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-bold tracking-[0.08em] uppercase bg-[#F4CE65] hover:bg-[#e5be53] text-[#201A19] border border-[#34231F]/20 transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Explore 60 Food Stalls</span>
                <ArrowDownRight className="w-4 h-4 text-[#201A19]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onDiscoverConcert}
                className="min-h-[48px] inline-flex items-center justify-center px-4 py-3 text-xs sm:text-sm font-bold text-[#34231F] hover:text-[#EF624B] border border-[#34231F]/20 bg-[#FFF9EE] sm:border-0 sm:bg-transparent sm:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                {config.singersTotal} Singers Concert
              </button>
            </div>

            {/* Event Venue & Dates Bar */}
            <p className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-[#34231F]/15 text-xs sm:text-[13px] text-[#34231F] leading-relaxed">
              <span className="font-bold text-[#201A19]">Venue:</span> {config.venueName}
              <span className="mx-2 text-[#EF624B]" aria-hidden="true">
                ·
              </span>
              <span>{config.datesStatus}</span>
            </p>
          </div>

          {/* Right Bright Joyful Culinary Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative flex flex-col items-center lg:items-end">
              {/* Tilted Sunny Note Card (TasteCraft-inspired editorial detail) */}
              <div className="hidden sm:block absolute -top-4 left-2 lg:left-6 z-30 bg-[#FFF9EE] border border-[#34231F]/20 px-4 py-3 shadow-lg -rotate-3 max-w-[205px]">
                <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#EF624B]">
                  {config.monthYear} · Kolkata
                </p>
                <p className="mt-1 text-xs font-semibold text-[#201A19] leading-snug">
                  5 Festive Nights · {config.stallsTotal} Miniature Stalls · Pocket-friendly entry
                </p>
              </div>

              {/* Blank Hero Circle Slowly Filled by Square Miniature Food Images */}
              <div
                ref={plateRef}
                onMouseEnter={() => setIsCircleHovered(true)}
                onMouseLeave={() => setIsCircleHovered(false)}
                className="relative w-[min(84vw,330px)] h-[min(84vw,330px)] sm:w-[400px] sm:h-[400px] lg:w-[440px] lg:h-[440px] rounded-full p-2 sm:p-2.5 bg-[#FFF9EE] border-4 border-[#F4CE65] shadow-2xl overflow-hidden"
              >
                <div className="relative w-full h-full rounded-full overflow-hidden bg-[#FFF9EE] border border-[#34231F]/10 flex flex-col items-center justify-center gap-1.5 sm:gap-2 p-1">
                  {CIRCLE_SQUARE_ROWS.map((row, rowIdx) => (
                    <div
                      key={rowIdx}
                      className="w-full flex items-center justify-center gap-1.5 sm:gap-2"
                    >
                      {row.map((tile) => {
                        const isVisible = tile.order <= fillStep;
                        return (
                          <button
                            key={tile.id}
                            type="button"
                            onClick={onExploreFood}
                            aria-label={`Explore ${tile.alt}`}
                            style={{ transitionDuration: '850ms' }}
                            className={`group/tile w-[31%] aspect-square shrink-0 p-0.5 sm:p-1 bg-[#FFF9EE] border border-[#34231F]/18 shadow-sm hover:border-[#EF624B] transition-all ease-out cursor-pointer ${
                              isVisible
                                ? 'opacity-100 scale-100'
                                : 'opacity-0 scale-90 pointer-events-none'
                            }`}
                          >
                            <div className="w-full h-full overflow-hidden bg-[#F5EBD6]">
                              <SafeEditorialImage
                                src={tile.src}
                                alt={tile.alt}
                                eager
                                cursorLabel="Taste"
                                className="transition-transform duration-500 ease-out group-hover/tile:scale-105"
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              {/* Overlapping Bright Fingertip Miniature Slider Card */}
              <div
                ref={sideCardRef}
                className="mt-5 sm:mt-0 sm:absolute sm:-bottom-6 sm:left-0 lg:-left-4 z-30 w-[min(84vw,290px)] sm:w-56 bg-[#FFF9EE] border-2 border-[#34231F]/20 p-2 shadow-xl"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#F5EBD6]">
                  <SafeEditorialImage
                    src={IMAGES.miniTrayMeal}
                    alt="Fingers holding a tiny wooden tray with a miniature double slider burger and fries"
                    eager
                    cursorLabel="Zoom"
                    className="transition-transform duration-500 ease-out hover:scale-105"
                  />
                </div>
                <div className="pt-2 px-1 flex items-center justify-between text-[11px] font-bold text-[#201A19]">
                  <span className="text-[#EF624B]">True Miniature Scale</span>
                  <span>Bite-Sized</span>
                </div>
              </div>

              {/* Floating SVG Vignettes */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-8 right-6 w-16 h-16 animate-float-alt pointer-events-none z-30"
              >
                <MiniatureJalebiIllustration className="w-full h-full" />
              </div>
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-10 -right-3 w-16 h-16 animate-float-slow pointer-events-none z-30"
              >
                <MiniatureHandiIllustration className="w-full h-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Sunny 4-Column Festival Metrics Strip */}
        <div className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 bg-[#FFF9EE] border border-[#34231F]/20">
          <div className="p-4 sm:p-6 border-b lg:border-b-0 border-r border-[#34231F]/15">
            <p className="font-editorial text-2xl sm:text-4xl font-black text-[#EF624B] tabular-nums">
              {config.stallsTotal}
            </p>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-[#34231F]">
              Miniature Food Stalls
            </p>
          </div>
          <div className="p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#34231F]/15">
            <p className="font-editorial text-2xl sm:text-4xl font-black text-[#201A19] tabular-nums">
              {config.singersTotal}
            </p>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-[#34231F]">
              Indian Singers (Live)
            </p>
          </div>
          <div className="p-4 sm:p-6 border-r border-[#34231F]/15 bg-[#F4CE65]/35">
            <p className="font-editorial text-2xl sm:text-4xl font-black text-[#201A19] tabular-nums">
              {config.durationDays} Nights
            </p>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-[#34231F]">
              Live Carnival &amp; Colour Vibes
            </p>
          </div>
          <div className="p-4 sm:p-6">
            <p className="font-editorial text-xl sm:text-3xl font-black text-[#EF624B]">
              {config.monthYear}
            </p>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-[#34231F]">
              Kolkata · Coming Soon
            </p>
          </div>
        </div>

        {/* Joyful Home-Page Photo Gallery Strip showcasing all user-shared miniature scenes */}
        <div className="mt-8 sm:mt-10">
          <div className="flex items-baseline justify-between gap-4 mb-3.5 sm:mb-4">
            <p className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase text-[#EF624B]">
              Inside The Little Food Universe
            </p>
            <button
              type="button"
              onClick={onExploreFood}
              className="text-xs font-bold text-[#201A19] hover:text-[#EF624B] underline underline-offset-4 cursor-pointer shrink-0"
            >
              See all 60 stalls →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3.5">
            {MINIATURE_GALLERY_STRIP.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={onExploreFood}
                className="group flex flex-col text-left bg-[#FFF9EE] border border-[#34231F]/18 overflow-hidden cursor-pointer hover:border-[#EF624B] transition-colors"
              >
                <div
                  className={`${
                    item.hideCaption ? 'flex-1 min-h-0' : 'aspect-square'
                  } w-full overflow-hidden bg-[#F5EBD6]`}
                >
                  <SafeEditorialImage
                    src={item.image}
                    alt={item.alt}
                    eager
                    cursorLabel="View"
                    className="transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                {!item.hideCaption && (item.title || item.caption) && (
                  <div className="p-2 sm:p-2.5">
                    <p className="font-editorial text-xs sm:text-sm font-bold text-[#201A19] leading-snug truncate">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-[#34231F]/80 truncate mt-0.5">
                      {item.caption}
                    </p>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Joyful Butter-Yellow & Coral Scrolling Marquee */}
      <div className="bg-[#F4CE65] text-[#201A19] border-t border-[#34231F]/20 py-3 overflow-hidden">
        <div className="flex w-max animate-editorial-marquee items-center">
          {[...MARQUEE_STRIP, ...MARQUEE_STRIP].map((item, idx) => (
            <button
              key={`${item.title}-${idx}`}
              type="button"
              onClick={onExploreFood}
              className="inline-flex items-center gap-3 mx-5 text-xs sm:text-sm font-extrabold tracking-[0.06em] uppercase whitespace-nowrap cursor-pointer hover:text-[#EF624B] transition-colors"
            >
              <span>{item.title}</span>
              <span className="text-[#EF624B] font-bold normal-case tracking-normal">
                ({item.sub})
              </span>
              <span aria-hidden="true" className="ml-2 text-[#34231F]/40">
                ◆
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
