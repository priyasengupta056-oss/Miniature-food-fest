import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Utensils,
  X,
} from 'lucide-react';
import {
  FOOD_CATEGORIES,
  FoodCategory,
} from '../data/festivalData';
import { SafeEditorialImage } from './EditorialPrimitives';
import { PartialTextHeading } from './MotionEffects';
import { FoodZonesFlipBook } from './FoodZonesFlipBook';

interface FoodUniverseSectionProps {
  onStallRegistration: () => void;
}

export function FoodUniverseSection({
  onStallRegistration,
}: FoodUniverseSectionProps) {
  const [orbitIndex, setOrbitIndex] = useState(0);
  const [orbitDir, setOrbitDir] = useState<'next' | 'prev'>('next');
  const [orbitPaused, setOrbitPaused] = useState(false);
  const [activeLightbox, setActiveLightbox] = useState<FoodCategory | null>(null);
  const [lightboxSlideIdx, setLightboxSlideIdx] = useState(0);
  const touchStartXRef = useRef<number | null>(null);

  const safeOrbitIndex = orbitIndex % FOOD_CATEGORIES.length;
  const centerCat = FOOD_CATEGORIES[safeOrbitIndex];
  const prevCat =
    FOOD_CATEGORIES[(safeOrbitIndex - 1 + FOOD_CATEGORIES.length) % FOOD_CATEGORIES.length];
  const nextCat = FOOD_CATEGORIES[(safeOrbitIndex + 1) % FOOD_CATEGORIES.length];

  const orbitStep = useCallback((delta: number) => {
    setOrbitDir(delta >= 0 ? 'next' : 'prev');
    setOrbitIndex((prev) => (prev + delta + FOOD_CATEGORIES.length) % FOOD_CATEGORIES.length);
  }, []);

  useEffect(() => {
    if (orbitPaused || activeLightbox) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setOrbitDir('next');
      setOrbitIndex((prev) => (prev + 1) % FOOD_CATEGORIES.length);
    }, 3600);

    return () => window.clearInterval(timer);
  }, [orbitPaused, activeLightbox, orbitIndex]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setOrbitPaused(true);
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current !== null) {
      const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
      const diff = touchStartXRef.current - endX;
      if (Math.abs(diff) > 40) {
        orbitStep(diff > 0 ? 1 : -1);
      }
      touchStartXRef.current = null;
    }
    setOrbitPaused(false);
  };

  const openCategoryLightbox = (cat: FoodCategory, initialSlideIdx = 0) => {
    setActiveLightbox(cat);
    setLightboxSlideIdx(Math.max(0, initialSlideIdx));
  };

  const fadeClass =
    orbitDir === 'next' ? 'animate-orbit-fade-next' : 'animate-orbit-fade-prev';

  return (
    <section
      id="food-gallery"
      className="border-b border-[#2B1C16]/14 text-[#2B1C16]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2B1C16]/18">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.18em] uppercase text-[#C93635]">
              <Utensils className="w-4 h-4" aria-hidden="true" />
              <span>Culinary Exploration</span>
            </p>
            <PartialTextHeading
              text="Spin the Tasting Orbit."
              accentWord="Orbit."
              accentClassName="italic text-[#C93635]"
              className="mt-2 font-editorial font-black text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.04] text-[#2B1C16]"
            />
            <p className="mt-3 text-sm sm:text-base text-[#4A3329] leading-relaxed max-w-2xl">
              Swipe or cycle through our curated regional food clusters—from crispy Kolkata
              puchkas to copper-handi biryani, banana-leaf tiffins, and clay-pot sweets.
            </p>
          </div>

          <button
            type="button"
            onClick={onStallRegistration}
            className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-extrabold uppercase tracking-[0.08em] bg-[#2B1C16] hover:bg-[#C93635] text-[#F8EEDB] transition-colors cursor-pointer shrink-0"
          >
            <span>Food Stall Registration</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* ORBIT SWIPE Interactive Auto-Swipe Carousel */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onMouseEnter={() => setOrbitPaused(true)}
          onMouseLeave={() => setOrbitPaused(false)}
          className="mt-10 relative rounded-3xl bg-[#2B1C16] border border-[#E9AE32]/30 px-4 sm:px-8 pt-8 sm:pt-10 pb-6 sm:pb-8 overflow-hidden shadow-[0_30px_70px_-28px_rgba(43,28,22,0.55)]"
        >
          {/* Auto-swipe hairline progress bar along top edge */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-[#F8EEDB]/12 z-20 overflow-hidden">
            <div
              key={`${centerCat.id}-${orbitPaused}-${Boolean(activeLightbox)}`}
              style={{ animationDuration: '3600ms' }}
              className={`h-full bg-gradient-to-r from-[#E9AE32] via-[#F4D77E] to-[#C93635] ${
                orbitPaused || activeLightbox ? 'w-full opacity-40' : 'animate-book-progress'
              }`}
            />
          </div>

          {/* Dynamic blurred food-colour atmosphere behind entire stage */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              key={`bg-${centerCat.id}`}
              src={centerCat.image}
              alt=""
              className={`${fadeClass} w-full h-full object-cover scale-125 blur-2xl opacity-45`}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#2B1C16]/78 via-[#4A2218]/62 to-[#2B1C16]/86" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(244,215,126,0.22)_0%,transparent_58%)]" />
          </div>

          {/* Layered concentric orbital rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] rounded-full border border-[#F4D77E]/28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[390px] h-[390px] sm:w-[610px] sm:h-[610px] rounded-full border border-dashed border-[#E9AE32]/30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] sm:w-[780px] sm:h-[780px] rounded-full border border-[#F8EEDB]/10"
          />

          {/* Subtle oversized Bengali typographic depth mark */}
          <p
            aria-hidden="true"
            lang="bn"
            className="pointer-events-none select-none font-bengali font-black text-[clamp(5.5rem,18vw,13rem)] leading-none text-[#F4D77E]/[0.07] absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap z-0"
          >
            স্বাদ
          </p>

          {/* Compact top cluster index strip */}
          <div className="relative z-10 flex items-center justify-between gap-3 pb-5 mb-2 border-b border-[#F8EEDB]/14 text-[#F8EEDB]">
            <div className="min-w-0">
              <p className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#F4D77E] truncate">
                {centerCat.clusterLabel}
              </p>
              <p className="text-xs text-[#F5E8CC]/80 truncate">
                {centerCat.tastingLabel}
              </p>
            </div>
            <span className="shrink-0 font-editorial text-sm sm:text-base font-black text-[#F4D77E] tabular-nums">
              {String(safeOrbitIndex + 1).padStart(2, '0')} / {String(FOOD_CATEGORIES.length).padStart(2, '0')}
            </span>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center py-3 sm:py-5">
            {/* Left Satellite Preview Card (Desktop) */}
            <button
              type="button"
              onClick={() => orbitStep(-1)}
              className="hidden lg:flex lg:col-span-3 flex-col items-center text-center group cursor-pointer rounded-2xl bg-[#F8EEDB]/[0.09] hover:bg-[#F8EEDB]/[0.15] border border-[#F4D77E]/25 backdrop-blur-xs p-5 transition-all"
            >
              <div className="w-36 h-36 rounded-full overflow-hidden border-2 border-[#F4D77E]/65 shadow-xl transition-transform duration-300 group-hover:scale-105">
                <SafeEditorialImage
                  key={`prev-${prevCat.id}`}
                  src={prevCat.image}
                  alt={prevCat.imageAlt}
                  className={fadeClass}
                />
              </div>
              <span className="mt-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F4D77E]">
                ← Previous Stop
              </span>
              <span
                key={`prev-label-${prevCat.id}`}
                className="animate-dish-text mt-1 font-editorial text-lg font-black text-[#F8EEDB] leading-snug"
              >
                {prevCat.name}
              </span>
              <span lang="bn" className="mt-0.5 font-bengali text-xs text-[#F5E8CC]/75">
                {prevCat.bengaliSub}
              </span>
            </button>

            {/* Central Focal Platter */}
            <div className="lg:col-span-6 flex flex-col items-center text-center">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => openCategoryLightbox(centerCat)}
                  aria-label={`Inspect ${centerCat.name}`}
                  className="group relative w-[244px] h-[244px] sm:w-[320px] sm:h-[320px] rounded-full overflow-hidden border-[5px] border-[#F8EEDB] ring-4 ring-[#E9AE32]/55 shadow-[0_28px_64px_-16px_rgba(12,6,4,0.68)] block cursor-pointer"
                >
                  <SafeEditorialImage
                    key={centerCat.id}
                    src={centerCat.image}
                    alt={centerCat.imageAlt}
                    cursorLabel="View"
                    className={`${fadeClass} transition-transform duration-500 group-hover:scale-105`}
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#2B1C16]/85 via-[#2B1C16]/35 to-transparent flex items-end justify-center pb-3.5">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F4D77E]">
                      Tap to Inspect · {centerCat.slides.length} Photos
                    </span>
                  </span>
                </button>

                {/* Liquid Glass Controls pinned cleanly beside platter */}
                <button
                  type="button"
                  onClick={() => orbitStep(-1)}
                  aria-label="Orbit previous food category"
                  className="liquid-glass absolute top-1/2 -left-3 sm:-left-6 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center text-[#2B1C16] hover:bg-[#C93635] hover:text-[#F8EEDB] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => orbitStep(1)}
                  aria-label="Orbit next food category"
                  className="liquid-glass absolute top-1/2 -right-3 sm:-right-6 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center text-[#2B1C16] hover:bg-[#C93635] hover:text-[#F8EEDB] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div key={`info-${centerCat.id}`} className={`${fadeClass} mt-6 max-w-lg`}>
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#F4D77E]">
                  {centerCat.indexLabel} · <span lang="bn" className="font-bengali tracking-normal text-sm">{centerCat.bengaliSub}</span>
                </p>
                <h3 className="mt-1 font-editorial text-2xl sm:text-4xl font-black text-[#F8EEDB] leading-tight">
                  {centerCat.name}
                </h3>
                <p className="mt-2 text-sm text-[#F5E8CC]/90 leading-relaxed">
                  {centerCat.shortCaption}
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {centerCat.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-2.5 py-1 rounded-md bg-[#F8EEDB]/14 border border-[#F4D77E]/30 text-[11px] font-semibold text-[#F8EEDB] backdrop-blur-xs"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => openCategoryLightbox(centerCat)}
                    className="min-h-[42px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-[#C93635] hover:bg-[#e14342] text-[#F8EEDB] text-xs font-extrabold uppercase tracking-[0.09em] transition-colors cursor-pointer shadow-md"
                  >
                    <span>Inspect This Zone</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Satellite Preview Card (Desktop) */}
            <button
              type="button"
              onClick={() => orbitStep(1)}
              className="hidden lg:flex lg:col-span-3 flex-col items-center text-center group cursor-pointer rounded-2xl bg-[#F8EEDB]/[0.09] hover:bg-[#F8EEDB]/[0.15] border border-[#F4D77E]/25 backdrop-blur-xs p-5 transition-all"
            >
              <div className="w-36 h-36 rounded-full overflow-hidden border-2 border-[#F4D77E]/65 shadow-xl transition-transform duration-300 group-hover:scale-105">
                <SafeEditorialImage
                  key={`next-${nextCat.id}`}
                  src={nextCat.image}
                  alt={nextCat.imageAlt}
                  className={fadeClass}
                />
              </div>
              <span className="mt-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F4D77E]">
                Up Next →
              </span>
              <span
                key={`next-label-${nextCat.id}`}
                className="animate-dish-text mt-1 font-editorial text-lg font-black text-[#F8EEDB] leading-snug"
              >
                {nextCat.name}
              </span>
              <span lang="bn" className="mt-0.5 font-bengali text-xs text-[#F5E8CC]/75">
                {nextCat.bengaliSub}
              </span>
            </button>
          </div>

          {/* Full-width scrollable food cluster photo strip (phones + desktop) */}
          <div className="relative z-10 mt-6 pt-5 border-t border-[#F8EEDB]/14">
            <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1 sm:justify-center">
              {FOOD_CATEGORIES.map((cat, idx) => {
                const active = idx === safeOrbitIndex;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-label={`Show ${cat.name}`}
                    onClick={() => {
                      setOrbitDir(idx >= safeOrbitIndex ? 'next' : 'prev');
                      setOrbitIndex(idx);
                    }}
                    className={`group shrink-0 inline-flex items-center gap-2.5 pr-3.5 pl-1.5 py-1.5 rounded-full border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#F8EEDB] border-[#F4D77E] text-[#2B1C16] shadow-lg scale-[1.03]'
                        : 'bg-[#F8EEDB]/10 border-[#F8EEDB]/20 text-[#F5E8CC] hover:bg-[#F8EEDB]/20'
                    }`}
                  >
                    <span className="w-8 h-8 rounded-full overflow-hidden border border-[#2B1C16]/20 shrink-0 block">
                      <img
                        src={cat.image}
                        alt={cat.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </span>
                    <span className="text-[11px] font-bold whitespace-nowrap">
                      {cat.name.split('&')[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full-Section 3D Book Flip Experience for All Food Zones */}
        <FoodZonesFlipBook onInspectCategory={openCategoryLightbox} />
      </div>

      {/* Category Detail Lightbox Modal */}
      {activeLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="food-lightbox-title"
          className="fixed inset-0 z-[85] bg-[#2B1C16]/82 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveLightbox(null)}
        >
          <div
            className="bg-[#F8EEDB] text-[#2B1C16] border-2 border-[#2B1C16]/25 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-[#F5E8CC] border-b border-[#2B1C16]/15 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#C93635]">
                  {activeLightbox.clusterLabel} · {activeLightbox.bengaliSub}
                </p>
                <h3
                  id="food-lightbox-title"
                  className="font-editorial text-xl sm:text-2xl font-black text-[#2B1C16]"
                >
                  {activeLightbox.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveLightbox(null)}
                aria-label="Close food zone details"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#2B1C16]/25 hover:bg-[#2B1C16] hover:text-[#F8EEDB] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#2B1C16]">
                <SafeEditorialImage
                  src={activeLightbox.slides[lightboxSlideIdx]?.image ?? activeLightbox.image}
                  alt={activeLightbox.slides[lightboxSlideIdx]?.imageAlt ?? activeLightbox.imageAlt}
                />
                <span className="liquid-glass-dark absolute bottom-3 left-3 px-3 py-1.5 rounded-lg text-xs font-bold text-[#F8EEDB]">
                  {activeLightbox.slides[lightboxSlideIdx]?.servingStyle}
                </span>
              </div>

              {activeLightbox.slides.length > 1 && (
                <div className="flex flex-wrap gap-2">
                  {activeLightbox.slides.map((slide, idx) => (
                    <button
                      key={slide.servingStyle}
                      type="button"
                      onClick={() => setLightboxSlideIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                        idx === lightboxSlideIdx
                          ? 'bg-[#C93635] text-[#F8EEDB] border-[#C93635]'
                          : 'bg-[#F5E8CC] text-[#2B1C16] border-[#2B1C16]/18'
                      }`}
                    >
                      {slide.servingStyle}
                    </button>
                  ))}
                </div>
              )}

              <p className="text-sm text-[#4A3329] leading-relaxed">
                {activeLightbox.shortCaption}
              </p>

              <div className="flex flex-wrap gap-2">
                {activeLightbox.highlights.map((h) => (
                  <span
                    key={h}
                    className="px-3 py-1.5 rounded-lg bg-[#F5E8CC] border border-[#2B1C16]/15 text-xs font-semibold text-[#2B1C16]"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
