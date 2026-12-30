import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react';
import { ALL_INDIA_DISHES } from '../data/festivalData';
import { CarnivalAwningValance, CarnivalSignboard } from './CarnivalDecor';
import { Reveal, SafeEditorialImage } from './EditorialPrimitives';

export function AllIndiaFlavoursSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);

  const total = ALL_INDIA_DISHES.length;
  const activeDish = ALL_INDIA_DISHES[activeIndex] ?? ALL_INDIA_DISHES[0];
  const isPaused = hoverPaused || manualPaused;

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      isPaused
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 2800);

    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused, total]);

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="flavours-of-india"
      className="relative bg-gradient-to-b from-[#FCE9BC] via-[#F9DE9C] to-[#F6E9CE] text-[#1E0A08] border-b border-[#2A120E]/15 overflow-x-clip"
    >
      <CarnivalAwningValance bottomBg="#FCE9BC" variant="red-cream" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <Reveal>
          <CarnivalSignboard
            kicker={`All-India Culinary Feast · ${total} Signature Flavours`}
            title="Every Corner of India,"
            accent="Popped Into One Mela"
            subtitle="From buttery Punjabi kulchas and Bengali kosha-mishti-doi to Himalayan jhol momos, Mumbai vada pav, South Indian dosa, spicy chaat & steaming kulhad chai."
            tone="cream"
          />
        </Reveal>

        {/* Featured Smooth Pop-Out Dish Showcase Stage */}
        <div
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          className="mt-7 sm:mt-9 bg-[#FFF8EC] carnival-signboard-frame shadow-2xl overflow-hidden"
        >
          <div aria-hidden="true" className="h-2.5 w-full carnival-tent-red-gold" />
          {/* Animated Dish Transition Progress Bar */}
          <div className="h-1.5 w-full bg-[#F6E9CE] overflow-hidden">
            {!isPaused && (
              <div
                key={`progress-${activeDish.id}`}
                className="h-full w-full bg-[#C51C1B] animate-dish-progress"
              />
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Pop-Out Dish Photograph */}
            <div className="lg:col-span-6 p-3 sm:p-5 bg-[#F6E9CE]/70 flex items-center justify-center overflow-hidden">
              <div
                key={`photo-${activeDish.id}`}
                className="animate-circle-fade relative w-52 h-52 sm:w-68 sm:h-68 aspect-square rounded-full overflow-hidden bg-[#FFF8EC] border-4 border-[#C51C1B] shadow-2xl mx-auto"
              >
                <SafeEditorialImage
                  src={activeDish.image}
                  alt={activeDish.imageAlt}
                  eager
                  cursorLabel={activeDish.regionTag}
                  className={!isPaused ? 'animate-dish-kenburns' : ''}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E0A08]/45 via-transparent to-transparent"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 bg-[#C51C1B] text-[#FFF8EC] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] shadow">
                    <Sparkles className="w-3.5 h-3.5 text-[#F5B838]" aria-hidden="true" />
                    <span>{activeDish.regionTag}</span>
                  </span>
                </div>
                <span className="absolute bottom-3 right-3 bg-[#FFF8EC]/95 text-[#1E0A08] px-2.5 py-1 text-xs font-bold tabular-nums">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* Pop-Out Dish Editorial Details & Controls */}
            <div className="lg:col-span-6 p-5 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#FFF8EC]">
              <div key={`text-${activeDish.id}`} className="animate-dish-text">
                <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#C51C1B]">
                  <span>Now Popping Forward</span>
                  <span aria-hidden="true" className="text-[#2A120E]/35">
                    ·
                  </span>
                  <span className="text-[#2A120E]">{activeDish.flavourNote}</span>
                </div>

                <h3 className="mt-3 font-editorial text-2xl sm:text-4xl font-black text-[#1E0A08] leading-[1.1]">
                  {activeDish.dishTitle}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#2A120E] leading-relaxed max-w-xl">
                  {activeDish.tastingNote}
                </p>

                <div className="mt-5 pt-4 border-t border-[#2A120E]/15 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-[#2A120E]/80">
                  <span>Region: {activeDish.regionTag}</span>
                  <span aria-hidden="true">·</span>
                  <span>Served Hot &amp; Miniature at City Square Ground, New Town</span>
                </div>
              </div>

              {/* Controls Row */}
              <div className="mt-6 pt-5 border-t border-[#2A120E]/15 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous dish"
                    className="w-10 h-10 inline-flex items-center justify-center bg-[#F6E9CE] hover:bg-[#C51C1B] text-[#1E0A08] hover:text-[#FFF8EC] border border-[#2A120E]/20 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setManualPaused((p) => !p)}
                    aria-label={manualPaused ? 'Play dish transitions' : 'Pause dish transitions'}
                    className="h-10 px-3.5 inline-flex items-center gap-1.5 bg-[#F5B838] hover:bg-[#E0A324] text-[#1E0A08] border border-[#2A120E]/20 text-xs font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer"
                  >
                    {manualPaused ? (
                      <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Play</span>
                      </>
                    ) : (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next dish"
                    className="w-10 h-10 inline-flex items-center justify-center bg-[#F6E9CE] hover:bg-[#C51C1B] text-[#1E0A08] hover:text-[#FFF8EC] border border-[#2A120E]/20 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#2A120E]/70">
                  Tap any cuisine below to pop it up
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Smooth Pop-Out 11-Cuisine Mosaic */}
        <div
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5"
        >
          {ALL_INDIA_DISHES.map((dish, idx) => {
            const isPopped = idx === activeIndex;
            return (
              <Reveal key={dish.id} delayMs={(idx % 4) * 65}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isPopped}
                  className={`group relative w-full h-full flex flex-col text-left bg-[#FFF8EC] overflow-hidden cursor-pointer border-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isPopped
                      ? '-translate-y-2.5 sm:-translate-y-3.5 scale-[1.04] sm:scale-[1.06] z-20 border-[#C51C1B] ring-2 ring-[#F5B838] shadow-[0_24px_48px_-10px_rgba(197,28,27,0.38)] opacity-100'
                      : 'translate-y-0 scale-100 border-[#2A120E]/18 shadow-sm opacity-92 hover:opacity-100 hover:-translate-y-2 hover:scale-[1.03] hover:z-10 hover:border-[#D95D14] hover:shadow-lg'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6E9CE]">
                    <SafeEditorialImage
                      src={dish.image}
                      alt={dish.imageAlt}
                      cursorLabel={dish.regionTag}
                      className={`transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isPopped ? 'scale-[1.1]' : 'scale-100 group-hover:scale-[1.08]'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E0A08]/65 via-transparent to-transparent"
                    />
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                      <span
                        className={`px-2 py-0.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.1em] transition-colors duration-500 ${
                          isPopped
                            ? 'bg-[#C51C1B] text-[#FFF8EC]'
                            : 'bg-[#FFF8EC]/95 text-[#1E0A08]'
                        }`}
                      >
                        {dish.regionTag}
                      </span>
                      {isPopped && (
                        <Sparkles
                          className="w-4 h-4 text-[#F5B838] drop-shadow animate-pulse"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </div>

                  <div className="flex-1 p-3 sm:p-4 flex flex-col justify-between">
                    <div>
                      <h3 className="font-editorial text-sm sm:text-base font-bold text-[#1E0A08] leading-snug">
                        {dish.dishTitle}
                      </h3>
                      <p className="mt-1 text-[11px] sm:text-xs text-[#2A120E]/85 leading-relaxed line-clamp-2">
                        {dish.tastingNote}
                      </p>
                    </div>
                    <p className="mt-2.5 pt-2 border-t border-[#2A120E]/12 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.08em] text-[#C51C1B]">
                      {dish.flavourNote}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
