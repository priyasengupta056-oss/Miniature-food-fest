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
          className="mt-10 relative rounded-3xl bg-[#F8EEDB]/85 border border-[#2B1C16]/16 px-4 sm:px-8 py-10 overflow-hidden"
        >
          {/* Decorative orbital rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[540px] sm:h-[540px] rounded-full border border-dashed border-[#BD6845]/35"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Satellite Preview */}
            <button
              type="button"
              onClick={() => orbitStep(-1)}
              className="hidden lg:flex lg:col-span-3 flex-col items-center text-center group cursor-pointer opacity-75 hover:opacity-100 transition-opacity"
            >
              <div className="w-36 h-36 rounded-full overflow-hidden border-2 border-[#2B1C16]/20 shadow-md transition-transform duration-300 group-hover:scale-105">
                <SafeEditorialImage
                  key={`prev-${prevCat.id}`}
                  src={prevCat.image}
                  alt={prevCat.imageAlt}
                  className={fadeClass}
                />
              </div>
              <span className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#BD6845]">
                ← Previous
              </span>
              <span
                key={`prev-label-${prevCat.id}`}
                className="animate-dish-text mt-0.5 font-editorial text-lg font-bold text-[#2B1C16]"
              >
                {prevCat.name}
              </span>
            </button>

            {/* Central Focal Platter */}
            <div className="lg:col-span-6 flex flex-col items-center text-center">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => openCategoryLightbox(centerCat)}
                  aria-label={`Inspect ${centerCat.name}`}
                  className="group relative w-[228px] h-[228px] sm:w-[300px] sm:h-[300px] rounded-full overflow-hidden border-4 border-[#F8EEDB] ring-2 ring-[#C93635]/45 shadow-[0_26px_54px_-18px_rgba(43,28,22,0.34)] block cursor-pointer"
                >
                  <SafeEditorialImage
                    key={centerCat.id}
                    src={centerCat.image}
                    alt={centerCat.imageAlt}
                    cursorLabel="View"
                    className={`${fadeClass} transition-transform duration-500 group-hover:scale-105`}
                  />
                </button>

                {/* Liquid Glass Controls pinned cleanly beside platter */}
                <button
                  type="button"
                  onClick={() => orbitStep(-1)}
                  aria-label="Orbit previous food category"
                  className="liquid-glass absolute top-1/2 -left-2 sm:-left-6 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center text-[#2B1C16] hover:bg-[#C93635] hover:text-[#F8EEDB] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => orbitStep(1)}
                  aria-label="Orbit next food category"
                  className="liquid-glass absolute top-1/2 -right-2 sm:-right-6 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center text-[#2B1C16] hover:bg-[#C93635] hover:text-[#F8EEDB] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div key={`info-${centerCat.id}`} className={`${fadeClass} mt-6 max-w-md`}>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#C93635]">
                  {centerCat.indexLabel} · {centerCat.bengaliSub}
                </p>
                <h3 className="mt-1 font-editorial text-2xl sm:text-3xl font-black text-[#2B1C16]">
                  {centerCat.name}
                </h3>
                <p className="mt-2 text-sm text-[#4A3329] leading-relaxed">
                  {centerCat.shortCaption}
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {centerCat.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-2.5 py-1 rounded-md bg-[#F5E8CC] border border-[#2B1C16]/14 text-[11px] font-semibold text-[#2B1C16]"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              {/* Minimal Auto-Swipe Progress Dots */}
              <div className="mt-6 flex items-center justify-center gap-1.5">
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
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        active
                          ? 'w-7 bg-[#C93635]'
                          : 'w-1.5 bg-[#2B1C16]/25 hover:bg-[#2B1C16]/45'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Right Satellite Preview */}
            <button
              type="button"
              onClick={() => orbitStep(1)}
              className="hidden lg:flex lg:col-span-3 flex-col items-center text-center group cursor-pointer opacity-75 hover:opacity-100 transition-opacity"
            >
              <div className="w-36 h-36 rounded-full overflow-hidden border-2 border-[#2B1C16]/20 shadow-md transition-transform duration-300 group-hover:scale-105">
                <SafeEditorialImage
                  key={`next-${nextCat.id}`}
                  src={nextCat.image}
                  alt={nextCat.imageAlt}
                  className={fadeClass}
                />
              </div>
              <span className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#BD6845]">
                Next →
              </span>
              <span
                key={`next-label-${nextCat.id}`}
                className="animate-dish-text mt-0.5 font-editorial text-lg font-bold text-[#2B1C16]"
              >
                {nextCat.name}
              </span>
            </button>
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
