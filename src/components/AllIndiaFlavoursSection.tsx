import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { ALL_INDIA_DISHES } from '../data/festivalData';
import { SafeEditorialImage } from './EditorialPrimitives';
import { PartialTextHeading } from './MotionEffects';

export function AllIndiaFlavoursSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const touchStartXRef = useRef<number | null>(null);
  const total = ALL_INDIA_DISHES.length;
  const activeDish = ALL_INDIA_DISHES[activeIndex];

  useEffect(() => {
    if (!autoPlay) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [autoPlay, total]);

  const goPrev = () => {
    setAutoPlay(false);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setAutoPlay(false);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const diff = touchStartXRef.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartXRef.current = null;
  };

  return (
    <section
      id="flavours-of-india"
      className="bg-[#F5E8CC] text-[#2B1C16] border-b border-[#2B1C16]/14"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2B1C16]/18">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold tracking-[0.18em] uppercase text-[#C93635]">
              All-India Miniature Showcase
            </p>
            <PartialTextHeading
              text="Discover the Flavours."
              accentWord="Flavours."
              accentClassName="italic text-[#C93635]"
              className="mt-2 font-editorial font-black text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.04] text-[#2B1C16]"
            />
            <p className="mt-3 text-sm sm:text-base text-[#4A3329] leading-relaxed max-w-2xl">
              From royal Bengali thalis and street chaat to crisp banana-leaf dosas and steaming
              Himalayan momos—explore regional Indian culinary craft through expressive bite-sized
              portions.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous regional dish"
              className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-[#2B1C16]/25 bg-[#F8EEDB] hover:bg-[#2B1C16] hover:text-[#F8EEDB] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              aria-label={autoPlay ? 'Pause dish reel' : 'Play dish reel'}
              className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-[#2B1C16]/25 bg-[#F4D77E] hover:bg-[#E9AE32] text-[#2B1C16] transition-colors cursor-pointer"
            >
              {autoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next regional dish"
              className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-[#2B1C16]/25 bg-[#F8EEDB] hover:bg-[#C93635] hover:border-[#C93635] hover:text-[#F8EEDB] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* SPLASH FREEZE Reveal Stage */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 relative">
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative aspect-[4/3] sm:aspect-[16/11] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#E7D5AE] border-2 border-[#2B1C16]/16 shadow-[0_24px_56px_-22px_rgba(43,28,22,0.3)] flex items-center justify-center"
            >
              <div
                key={activeDish.id}
                className="animate-splash-freeze w-full h-full"
              >
                <SafeEditorialImage
                  src={activeDish.image}
                  alt={activeDish.imageAlt}
                  cursorLabel="Taste"
                />
              </div>

              {/* Liquid Glass tasting overlay tag */}
              <div className="liquid-glass-dark absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-[#F8EEDB] max-w-sm">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#F4D77E]">
                  {activeDish.regionTag} · {activeDish.flavourNote}
                </p>
                <p className="mt-0.5 font-editorial text-base sm:text-lg font-bold leading-tight">
                  {activeDish.dishTitle}
                </p>
              </div>
            </div>

            {/* Subtle Autoplay Progress */}
            <div className="mt-3 h-1 w-full bg-[#2B1C16]/12 rounded-full overflow-hidden">
              <div
                key={`${activeDish.id}-${autoPlay}`}
                className={`h-full bg-[#C93635] ${
                  autoPlay ? 'animate-dish-progress' : 'w-full opacity-35'
                }`}
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <div key={`text-${activeDish.id}`} className="animate-dish-text">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#BD6845]">
                Regional Spotlight · {String(activeIndex + 1).padStart(2, '0')} / {total}
              </p>
              <h3 className="mt-2 font-editorial text-3xl sm:text-4xl font-black text-[#2B1C16] leading-tight">
                {activeDish.dishTitle}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#4A3329] leading-relaxed">
                {activeDish.tastingNote}
              </p>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-[#286B50]">
                Profile: {activeDish.flavourNote}
              </p>
            </div>

            {/* Regional Quick-Selector Chips */}
            <div className="mt-8 pt-6 border-t border-[#2B1C16]/16 flex flex-wrap gap-2">
              {ALL_INDIA_DISHES.map((dish, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => {
                      setAutoPlay(false);
                      setActiveIndex(idx);
                    }}
                    className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#C93635] text-[#F8EEDB] border-[#C93635]'
                        : 'bg-[#F8EEDB] text-[#2B1C16] border-[#2B1C16]/18 hover:border-[#C93635]'
                    }`}
                  >
                    {dish.regionTag}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
