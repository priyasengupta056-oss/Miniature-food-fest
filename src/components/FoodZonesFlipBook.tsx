import { useCallback, useEffect, useMemo, useRef, useState, type TouchEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Maximize2,
  Pause,
  Play,
  Search,
} from 'lucide-react';
import { FOOD_CATEGORIES, type FoodCategory, type FoodSlide } from '../data/festivalData';
import { SafeEditorialImage } from './EditorialPrimitives';

interface FoodZonesFlipBookProps {
  onInspectCategory: (cat: FoodCategory, initialSlideIdx?: number) => void;
}

interface BookSpreadPage {
  id: string;
  cat: FoodCategory;
  slide: FoodSlide;
  slideIdx: number;
  companionSlide: FoodSlide;
  companionSlideIdx: number;
  accentColor: string;
  editorialNote: string;
}

const ZONE_EDITORIAL_NOTES: Record<string, string> = {
  'indian-street-food':
    'Step straight into the liveliest corner of the festival. Crisp hand-filled puchkas, sweet-tangy papdi chaats, flaky shingaras, and rolled snacks are served in nimble tasting portions so you can hop from tangy tamarind to fiery mint without slowing down.',
  'bengali-traditional':
    'A warm tribute to old Kolkata kitchens and Sunday family feasts. Flaky golden luchis, slow-braised kosha mangsho, crisp diamond-cut bhetki fry, and aromatic chingri malai come together on heritage kansa-style platters.',
  'north-indian':
    'Glowing sigri embers, butter-brushed breads, and cheerful sizzling counters anchor the evening aroma trail. Pick up mini smoky skewers, pillowy Amritsari kulchas, and compact street-style sliders as you stroll toward the concert lawn.',
  'mughlai-delights':
    'Slow-steamed saffron dum biryani tucked inside hammered copper handis meets melt-in-the-mouth galouti and seekh kebabs. Crafted in tasting portions so every fragrant grain and royal spice shines through.',
  'south-indian':
    'Crisp lacy dosa cones, fluffy ghee-tossed button idlis, and savoury medu vadas rest neatly on fresh green banana leaves beside bright trios of coconut, tomato, and herb chutneys.',
  'indo-chinese':
    'Inspired by Kolkata’s storied Tangra wok alleys and misty Himalayan stalls. Expect steaming bamboo baskets of hand-pleated momos dipped in roasted sesame jhol alongside crisp, glossy wok-tossed bites.',
  'sweets-desserts':
    'Save room for a jewel-toned finale—piping hot spiral jalebis glistening in cardamom syrup, velvety terracotta saffron mishti doi, nolen gur sandesh, and delicate pastel mini pastries.',
  'beverages-refreshments':
    'Watch steaming brass kettles pour frothy cardamom-ginger masala chai high into earthen matir bhar kulhads, paired with cooling gondhoraj coolers, kesar lassi, and zesty shikanji for relaxed adda breaks.',
};

const ZONE_ACCENT_COLORS = [
  '#C93635',
  '#BD6845',
  '#E9AE32',
  '#9A2B2A',
  '#286B50',
  '#C93635',
  '#BD6845',
  '#286B50',
];

const AUTO_FLIP_MS = 4000;

export function FoodZonesFlipBook({ onInspectCategory }: FoodZonesFlipBookProps) {
  const [query, setQuery] = useState('');
  const [pageIdx, setPageIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [progressTick, setProgressTick] = useState(0);
  const [flipState, setFlipState] = useState<{
    dir: 'next' | 'prev';
    leaving: BookSpreadPage;
    key: number;
  } | null>(null);

  const touchStartXRef = useRef<number | null>(null);
  const flipTimerRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Flatten every food zone & every unique photo slide into sequential book spreads
  const allSpreads = useMemo<BookSpreadPage[]>(() => {
    const spreads: BookSpreadPage[] = [];
    FOOD_CATEGORIES.forEach((cat, cIdx) => {
      const accentColor = ZONE_ACCENT_COLORS[cIdx % ZONE_ACCENT_COLORS.length];
      const editorialNote = ZONE_EDITORIAL_NOTES[cat.id] ?? cat.shortCaption;
      const slides = cat.slides.length > 0
        ? cat.slides
        : [
            {
              image: cat.image,
              imageAlt: cat.imageAlt,
              servingStyle: cat.tastingLabel,
              focalPosition: cat.focalPosition,
            },
          ];

      slides.forEach((slide, sIdx) => {
        const companionSlideIdx = (sIdx + 1) % slides.length;
        spreads.push({
          id: `${cat.id}-spread-${sIdx}`,
          cat,
          slide,
          slideIdx: sIdx,
          companionSlide: slides[companionSlideIdx],
          companionSlideIdx,
          accentColor,
          editorialNote,
        });
      });
    });
    return spreads;
  }, []);

  const filteredSpreads = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allSpreads;
    return allSpreads.filter(
      (sp) =>
        sp.cat.name.toLowerCase().includes(q) ||
        sp.cat.bengaliSub.toLowerCase().includes(q) ||
        sp.cat.clusterLabel.toLowerCase().includes(q) ||
        sp.cat.shortCaption.toLowerCase().includes(q) ||
        sp.slide.servingStyle.toLowerCase().includes(q) ||
        sp.editorialNote.toLowerCase().includes(q) ||
        sp.cat.highlights.some((h) => h.toLowerCase().includes(q)),
    );
  }, [allSpreads, query]);

  const total = filteredSpreads.length;
  const safeIdx = total > 0 ? pageIdx % total : 0;
  const currentSpread = total > 0 ? filteredSpreads[safeIdx] : null;

  useEffect(() => {
    setPageIdx(0);
    setProgressTick((t) => t + 1);
  }, [query]);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    };
  }, []);

  const triggerFlip = useCallback(
    (nextIdx: number, dir: 'next' | 'prev') => {
      if (total <= 1 || !currentSpread) return;
      const wrapped = (nextIdx + total) % total;
      if (wrapped === safeIdx) return;

      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
      setFlipState({
        dir,
        leaving: currentSpread,
        key: Date.now(),
      });
      setPageIdx(wrapped);
      setProgressTick((t) => t + 1);

      flipTimerRef.current = window.setTimeout(() => {
        setFlipState(null);
      }, 700);
    },
    [total, currentSpread, safeIdx],
  );

  const flipNext = useCallback(() => triggerFlip(safeIdx + 1, 'next'), [triggerFlip, safeIdx]);
  const flipPrev = useCallback(() => triggerFlip(safeIdx - 1, 'prev'), [triggerFlip, safeIdx]);

  // Automatic smooth book page flipping across every image & description
  const shouldAutoFlip = autoPlay && !isHovered && !reducedMotion && total > 1;

  useEffect(() => {
    if (!shouldAutoFlip) return;
    const id = window.setTimeout(() => {
      flipNext();
    }, AUTO_FLIP_MS);
    return () => window.clearTimeout(id);
  }, [shouldAutoFlip, safeIdx, flipNext]);

  // Keyboard arrow navigation when book is in view
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
      if (!inView) return;
      if (e.key === 'ArrowRight') flipNext();
      if (e.key === 'ArrowLeft') flipPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [flipNext, flipPrev]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const diff = touchStartXRef.current - endX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) flipNext();
      else flipPrev();
    }
    touchStartXRef.current = null;
  };

  const jumpToCategory = (catId: string) => {
    const targetIdx = filteredSpreads.findIndex((sp) => sp.cat.id === catId);
    if (targetIdx === -1) return;
    triggerFlip(targetIdx, targetIdx >= safeIdx ? 'next' : 'prev');
  };

  const visibleCategories = useMemo(() => {
    const seen = new Set<string>();
    return filteredSpreads
      .map((sp) => sp.cat)
      .filter((cat) => {
        if (seen.has(cat.id)) return false;
        seen.add(cat.id);
        return true;
      });
  }, [filteredSpreads]);

  return (
    <div id="stalls" ref={containerRef} className="mt-14 pt-12">
      {/* Section Header & Minimal Search Strip */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#C93635]">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Auto-Flipping Tasting Book</span>
          </p>
          <h3 className="mt-1.5 font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-[#2B1C16] leading-[1.06]">
            Every Flavour Turns a Page.
          </h3>
          <p className="text-sm sm:text-base text-[#4A3329] mt-2 max-w-2xl leading-relaxed">
            Watch every food zone and photograph turn seamlessly like an open recipe book—hover to
            pause, click any page to flip manually, or inspect any plate up close.
          </p>
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search
            className="w-4 h-4 text-[#4A3329]/70 absolute left-3.5 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find puchka, dosa, chai…"
            aria-label="Search food book pages"
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-full bg-[#F8EEDB]/90 text-sm text-[#2B1C16] placeholder:text-[#4A3329]/55 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C93635]/40"
          />
        </div>
      </div>

      {/* BORDERLESS FULL-SECTION AUTO-FLIPPING OPEN BOOK */}
      {total === 0 || !currentSpread ? (
        <div className="rounded-2xl bg-[#F8EEDB]/90 px-6 py-16 text-center shadow-lg">
          <p className="font-editorial text-2xl font-bold text-[#2B1C16]">
            No matching pages for &ldquo;{query}&rdquo;
          </p>
          <p className="mt-2 text-sm text-[#4A3329]">
            Try searching for chaat, Bengali, biryani, dosa, momos, mishti, or chai.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-5 min-h-[42px] px-5 py-2 rounded-full bg-[#C93635] text-[#F8EEDB] text-xs font-extrabold uppercase tracking-[0.08em] cursor-pointer"
          >
            Show All Pages
          </button>
        </div>
      ) : (
        <div
          className="book-stage relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Seamless Open Paper Book Covering the Section (zero thick border lines) */}
          <div className="relative">
            {/* Soft layered paper pages depth underneath left & right */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 inset-x-2.5 sm:inset-x-3 h-4 rounded-b-2xl bg-[#E7D5AE]/80 shadow-[0_18px_40px_-14px_rgba(43,28,22,0.34)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 inset-x-1 sm:inset-x-1.5 h-3 rounded-b-xl bg-[#F0E1BE]/90"
            />

            {/* Main Seamless Two-Page Open Spread */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative rounded-2xl overflow-hidden bg-[#F8EEDB] shadow-[0_30px_70px_-26px_rgba(43,28,22,0.38)]"
            >
              {/* Whisper-thin auto-flip progress line gliding across top edge */}
              <div
                aria-hidden="true"
                className="relative z-30 h-[3px] w-full bg-[#2B1C16]/8 overflow-hidden"
              >
                {shouldAutoFlip && (
                  <div
                    key={`prog-${progressTick}-${safeIdx}`}
                    style={{
                      animationDuration: `${AUTO_FLIP_MS}ms`,
                      backgroundColor: currentSpread.accentColor,
                    }}
                    className="h-full w-full animate-book-progress"
                  />
                )}
              </div>

              {/* Center Book Gutter Spine Shadow & Crimson Bookmark Ribbon */}
              <div
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 z-20 w-8 h-full bg-gradient-to-r from-transparent via-[#2B1C16]/12 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[3px] right-6 lg:right-auto lg:left-1/2 lg:-translate-x-1/2 z-20 w-2.5 lg:w-3 h-8 lg:h-11 bg-[#C93635] shadow-md"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%)' }}
              />

              {/* Underlying Active Two-Page Spread */}
              <div
                key={`active-${currentSpread.id}`}
                className="animate-book-spread grid grid-cols-1 lg:grid-cols-2 lg:min-h-[600px]"
              >
                {/* LEFT PAGE: Full-Bleed Archival Dish Photograph + Caption */}
                <div className="book-spine-left relative bg-[#F5E8CC] p-5 sm:p-8 lg:p-11 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className="text-[11px] font-extrabold uppercase tracking-[0.16em]"
                        style={{ color: currentSpread.accentColor }}
                      >
                        Zone {currentSpread.cat.indexLabel} · {currentSpread.cat.clusterLabel}
                      </span>
                      <span className="text-[11px] font-bold tabular-nums text-[#4A3329]/75">
                        Photo {currentSpread.slideIdx + 1} / {currentSpread.cat.slides.length}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onInspectCategory(currentSpread.cat, currentSpread.slideIdx)
                      }
                      aria-label={`Inspect ${currentSpread.slide.servingStyle}`}
                      className="group relative w-full aspect-[4/3] overflow-hidden rounded-xl shadow-[0_22px_48px_-16px_rgba(43,28,22,0.34)] bg-[#2B1C16] block cursor-pointer text-left"
                    >
                      <SafeEditorialImage
                        key={currentSpread.id}
                        src={currentSpread.slide.image}
                        alt={currentSpread.slide.imageAlt}
                        focalPosition={
                          currentSpread.slide.focalPosition ?? currentSpread.cat.focalPosition
                        }
                        cursorLabel="Inspect"
                        className="animate-splash-freeze transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E130F]/85 via-[#1E130F]/30 to-transparent px-4 py-4 flex items-end justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#F4D77E]">
                            Now Turning
                          </p>
                          <p className="text-base sm:text-lg font-bold text-[#F8EEDB] leading-snug">
                            {currentSpread.slide.servingStyle}
                          </p>
                        </div>
                        <span className="liquid-glass-dark shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-[0.08em] text-[#F8EEDB]">
                          <Maximize2 className="w-3 h-3" aria-hidden="true" />
                          <span>Zoom</span>
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Left Page Footer (clean, borderless) */}
                  <div className="mt-6 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={flipPrev}
                      disabled={total <= 1}
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.1em] text-[#4A3329] hover:text-[#C93635] disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Prev Page</span>
                    </button>

                    <span className="font-editorial italic text-sm text-[#4A3329]">
                      {currentSpread.cat.bengaliSub}
                    </span>

                    <span className="text-[11px] font-extrabold tabular-nums text-[#4A3329]/75">
                      p. {String(safeIdx * 2 + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                {/* RIGHT PAGE: Rich Story Description, Companion Photo & Signature Highlights */}
                <div className="book-spine-right relative bg-[#F8EEDB] p-5 sm:p-8 lg:p-11 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className="text-[11px] font-extrabold uppercase tracking-[0.18em]"
                        style={{ color: currentSpread.accentColor }}
                      >
                        Chapter {currentSpread.cat.indexLabel} · {currentSpread.cat.tastingLabel}
                      </span>
                      <span className="text-[11px] font-extrabold tabular-nums text-[#4A3329]/70">
                        {String(safeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                      </span>
                    </div>

                    <h4 className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-[#2B1C16] leading-[1.04]">
                      {currentSpread.cat.name}
                    </h4>

                    <p className="mt-3 font-editorial italic text-base sm:text-lg text-[#4A3329] leading-snug">
                      {currentSpread.cat.shortCaption}
                    </p>

                    <p className="mt-3 text-sm sm:text-[15px] text-[#4A3329] leading-relaxed">
                      {currentSpread.editorialNote}
                    </p>

                    {/* Companion Next-Photo Inset Preview */}
                    <button
                      type="button"
                      onClick={flipNext}
                      className="mt-6 w-full group flex items-center gap-4 rounded-xl bg-[#F2E3C2]/80 hover:bg-[#EEDBB0] p-2.5 transition-colors cursor-pointer text-left"
                    >
                      <div className="w-24 sm:w-28 aspect-[4/3] rounded-lg overflow-hidden shrink-0 shadow-sm bg-[#2B1C16]">
                        <SafeEditorialImage
                          src={currentSpread.companionSlide.image}
                          alt={currentSpread.companionSlide.imageAlt}
                          focalPosition={
                            currentSpread.companionSlide.focalPosition ??
                            currentSpread.cat.focalPosition
                          }
                          className="transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p
                          className="text-[10px] font-extrabold uppercase tracking-[0.14em]"
                          style={{ color: currentSpread.accentColor }}
                        >
                          Next in This Chapter
                        </p>
                        <p className="mt-0.5 font-editorial text-base sm:text-lg font-bold text-[#2B1C16] leading-tight line-clamp-1">
                          {currentSpread.companionSlide.servingStyle}
                        </p>
                        <p className="mt-1 text-[11px] font-semibold text-[#4A3329]/80 inline-flex items-center gap-1">
                          <span>Turn page now</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </p>
                      </div>
                    </button>

                    {/* Signature Highlights */}
                    <div className="mt-6">
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#4A3329]/75 mb-2.5">
                        Signature Tasting Notes
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-5">
                        {currentSpread.cat.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-sm font-semibold text-[#2B1C16]"
                          >
                            <span
                              aria-hidden="true"
                              className="w-2 h-2 rounded-full shrink-0"
                              style={{ backgroundColor: currentSpread.accentColor }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Page Footer (Auto-Play toggle + Flip Next) */}
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setAutoPlay((prev) => !prev)}
                        aria-label={autoPlay ? 'Pause auto page flip' : 'Resume auto page flip'}
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2B1C16] hover:bg-[#C93635] text-[#F8EEDB] text-xs font-bold transition-colors cursor-pointer"
                      >
                        {autoPlay ? (
                          <>
                            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Auto Flip On</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Resume Auto</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onInspectCategory(currentSpread.cat, currentSpread.slideIdx)
                        }
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F2E3C2] hover:bg-[#E7D5AE] text-[#2B1C16] text-xs font-bold transition-colors cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Gallery</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-[11px] font-extrabold tabular-nums text-[#4A3329]/75">
                        p. {String(safeIdx * 2 + 2).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={flipNext}
                        disabled={total <= 1}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.1em] text-[#C93635] hover:text-[#2B1C16] disabled:opacity-40 cursor-pointer"
                      >
                        <span>Next Page</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3D Animated Turning Page Leaf Sweeping Over Spine (Phone + Desktop) */}
              {flipState && (
                <div
                  key={flipState.key}
                  aria-hidden="true"
                  className={`flex pointer-events-none absolute top-0 bottom-0 w-full lg:w-1/2 z-30 flex-col justify-between p-5 sm:p-8 lg:p-11 ${
                    flipState.dir === 'next'
                      ? 'right-0 bg-gradient-to-l from-[#F8EEDB] via-[#F5E8CC] to-[#E6D2A8] book-leaf-next'
                      : 'left-0 bg-gradient-to-r from-[#F5E8CC] via-[#F8EEDB] to-[#E6D2A8] book-leaf-prev'
                  }`}
                >
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#C93635]">
                      Zone {flipState.leaving.cat.indexLabel} · {flipState.leaving.cat.clusterLabel}
                    </p>
                    <p className="mt-2 font-editorial text-2xl sm:text-3xl font-black text-[#2B1C16]">
                      {flipState.leaving.cat.name}
                    </p>
                    <p className="mt-1 font-editorial italic text-sm sm:text-base text-[#4A3329]">
                      {flipState.leaving.slide.servingStyle}
                    </p>
                  </div>
                  <div className="aspect-[16/10] rounded-xl overflow-hidden shadow-md">
                    <img
                      src={flipState.leaving.slide.image}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs font-semibold text-[#4A3329]/80">
                    {flipState.leaving.cat.bengaliSub}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Minimal Borderless Chapter Bookmarks Below the Book */}
          <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-1">
            {visibleCategories.map((cat) => {
              const active = cat.id === currentSpread.cat.id;
              return (
                <button
                  key={`chap-${cat.id}`}
                  type="button"
                  onClick={() => jumpToCategory(cat.id)}
                  className={`shrink-0 min-h-[38px] px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                    active
                      ? 'bg-[#2B1C16] text-[#F8EEDB] shadow-md'
                      : 'bg-[#F8EEDB]/80 text-[#4A3329] hover:bg-[#F8EEDB] hover:text-[#C93635]'
                  }`}
                >
                  <span
                    className={`text-[10px] font-extrabold ${
                      active ? 'text-[#F4D77E]' : 'text-[#BD6845]'
                    }`}
                  >
                    {cat.indexLabel}
                  </span>
                  <span className="whitespace-nowrap">{cat.name.split('&')[0].trim()}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
