import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Flame } from 'lucide-react';
import { FOOD_CATEGORIES, FoodCategory, IMAGES } from '../data/festivalData';
import { CarnivalSignboard } from './CarnivalDecor';
import { Reveal, SafeEditorialImage } from './EditorialPrimitives';

interface FoodCardProps {
  category: FoodCategory;
  featured?: boolean;
}

function FoodEditorialCard({ category, featured = false }: FoodCardProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const slides = category.slides;
  const total = slides.length;
  const activeSlide = slides[slideIdx] ?? slides[0];

  const prev = () => setSlideIdx((i) => (i - 1 + total) % total);
  const next = () => setSlideIdx((i) => (i + 1) % total);

  return (
    <article
      className={`group flex flex-col bg-[#FFF8EC] border-2 border-[#2A120E]/18 hover:border-[#C51C1B] hover:-translate-y-1 shadow-md hover:shadow-xl overflow-hidden transition-all duration-200 ${
        featured ? 'md:col-span-2 lg:col-span-2' : ''
      }`}
    >
      {/* Classic red-and-gold striped Indian mela stall awning roof */}
      <div aria-hidden="true" className="h-3 w-full carnival-tent-red-gold border-b border-[#2B0709]/30" />
      {/* Image Viewer with Touch & Button Slide Controls */}
      <div
        className={`relative w-full overflow-hidden bg-[#F6E9CE] select-none ${
          featured ? 'aspect-[16/9]' : 'aspect-[4/3]'
        }`}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null || total <= 1) return;
          const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(delta) > 36) {
            if (delta < 0) next();
            else prev();
          }
        }}
      >
        <SafeEditorialImage
          src={activeSlide.image}
          alt={activeSlide.imageAlt}
          focalPosition={activeSlide.focalPosition ?? category.focalPosition ?? 'object-center'}
          fallbackTitle={category.name}
          cursorLabel="Taste"
          className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />

        {/* Measured bottom scrim for crisp caption legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E0A08]/82 via-[#1E0A08]/10 to-transparent"
        />

        {/* Top Corner Index & Hot Indicator */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-bold tracking-[0.12em] uppercase">
          <span className="bg-[#FFF8EC]/95 text-[#1E0A08] px-2 sm:px-2.5 py-1 tabular-nums">
            {category.indexLabel} · {category.stallsCount} Stalls
          </span>
          {(activeSlide.isHot ?? category.isHot) && (
            <span className="inline-flex items-center gap-1 bg-[#C51C1B] text-[#FFF8EC] px-2 sm:px-2.5 py-1 shrink-0">
              <Flame className="w-3 h-3" aria-hidden="true" />
              <span>Served Hot</span>
            </span>
          )}
        </div>

        {/* Bottom Caption + Slide Controls */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#F5B838]">
              Serving Style {slideIdx + 1}/{total}
            </p>
            <p className="font-editorial text-sm sm:text-base font-bold text-[#FFF8EC] truncate">
              {activeSlide.servingStyle}
            </p>
          </div>

          {total > 1 && (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={prev}
                aria-label={`Previous serving style for ${category.name}`}
                className="w-10 h-10 inline-flex items-center justify-center bg-[#FFF8EC]/92 hover:bg-[#C51C1B] text-[#1E0A08] hover:text-[#FFF8EC] border border-[#2A120E]/20 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={`Next serving style for ${category.name}`}
                className="w-10 h-10 inline-flex items-center justify-center bg-[#FFF8EC]/92 hover:bg-[#C51C1B] text-[#1E0A08] hover:text-[#FFF8EC] border border-[#2A120E]/20 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-xs font-bold tracking-[0.1em] uppercase text-[#C51C1B]">
              {category.bengaliSub}
            </p>
            <p className="text-xs sm:text-sm font-extrabold text-[#1E0A08] tabular-nums shrink-0">
              {category.priceTag}
            </p>
          </div>

          <h3 className="mt-1.5 font-editorial text-xl sm:text-2xl font-bold text-[#1E0A08] leading-snug">
            {category.name}
          </h3>

          <p className="mt-2 text-sm text-[#2A120E] leading-relaxed">
            {category.shortCaption}
          </p>
        </div>

        {/* Unboxed typographic highlights */}
        <div className="mt-5 pt-4 border-t border-[#2A120E]/15 text-xs font-medium text-[#2A120E]/85">
          {category.highlights.join(' · ')}
        </div>
      </div>
    </article>
  );
}

interface FoodUniverseSectionProps {
  onStallRegistration: () => void;
}

export function FoodUniverseSection({ onStallRegistration }: FoodUniverseSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? FOOD_CATEGORIES
      : FOOD_CATEGORIES.filter((cat) => cat.id === activeFilter);

  return (
    <section
      id="food-gallery"
      className="bg-[#F6E9CE] text-[#1E0A08] border-b border-[#2A120E]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
        <Reveal>
          <CarnivalSignboard
            kicker="ছোটো ছোটো খাবার, বড়ো বড়ো আনন্দ · Chhoto Chhoto Khabar"
            title="60 Striped Food Stalls."
            accent="One Grand Carnival."
            subtitle="Smaller, affordable tasting portions crafted so you can explore every corner of the mela — slide each stall card to inspect every serving style."
            tone="maroon"
          />
        </Reveal>

        {/* Three Culinary Value Statements */}
        <Reveal delayMs={60}>
          <div className="grid grid-cols-1 sm:grid-cols-3 border-b border-[#2A120E]/18 divide-y sm:divide-y-0 sm:divide-x divide-[#2A120E]/15">
            <div className="py-5 sm:pr-6">
              <p className="font-editorial text-lg font-bold text-[#1E0A08]">Miniature Portions</p>
              <p className="mt-1 text-xs sm:text-sm text-[#2A120E]/85">
                Tasting-sized plates priced to explore more kitchens in one evening.
              </p>
            </div>
            <div className="py-5 sm:px-6">
              <p className="font-editorial text-lg font-bold text-[#1E0A08]">
                Bangaliana to Street Icons
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#2A120E]/85">
                Bengali classics alongside North, South, Mughlai &amp; Tangra flavours.
              </p>
            </div>
            <div className="py-5 sm:pl-6">
              <p className="font-editorial text-lg font-bold text-[#1E0A08]">
                Fresh Live Counters
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#2A120E]/85">
                Piping-hot grills, handis, festive thandai &amp; earthen kulhad chai.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Interactive Cuisine Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter food categories"
          className="mt-7 sm:mt-8 flex overflow-x-auto no-scrollbar sm:flex-wrap -mx-4 px-4 sm:mx-0 sm:px-0 items-center gap-2 pb-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            onClick={() => setActiveFilter('all')}
            className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
              activeFilter === 'all'
                ? 'bg-[#C51C1B] text-[#FFF8EC] border-[#C51C1B]'
                : 'bg-[#FFF8EC] text-[#1E0A08] border-[#2A120E]/20 hover:border-[#C51C1B]'
            }`}
          >
            All 8 Cuisines (60 Stalls)
          </button>
          {FOOD_CATEGORIES.map((cat) => {
            const active = activeFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(cat.id)}
                className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                  active
                    ? 'bg-[#F5B838] text-[#1E0A08] border-[#1E0A08]'
                    : 'bg-[#FFF8EC] text-[#2A120E] border-[#2A120E]/20 hover:border-[#C51C1B]'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Showcase Grid */}
        <div
          className={`mt-8 grid gap-6 ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-xl mx-auto'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category, idx) => (
            <Reveal key={category.id} delayMs={(idx % 3) * 70}>
              <FoodEditorialCard
                category={category}
                featured={activeFilter === 'all' && idx === 0}
              />
            </Reveal>
          ))}
        </div>

        {/* Grand Glowing Night Mela 60 Food Stalls Pavilion Banner */}
        <Reveal delayMs={80}>
          <div
            id="stalls"
            className="mt-16 relative overflow-hidden bg-[#240908] text-[#FFF8EC] border-2 border-[#F5B838]/60 shadow-2xl"
          >
            {/* Awning top ribbon */}
            <div aria-hidden="true" className="h-3 w-full carnival-awning-stripes" />
            <div className="relative p-6 sm:p-10 lg:p-12">
              <img
                src={IMAGES.carnivalHeroNight}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-28"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1E0A08]/95 via-[#2E0B0A]/85 to-[#1E0A08]/75"
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs font-extrabold tracking-[0.18em] uppercase text-[#F5B838]">
                    60 Food Stalls Pavilion · Kolkata Mela
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl sm:text-4xl font-black text-[#FFF8EC] leading-tight text-balance">
                    Book Your Stall at Kolkata&apos;s Grandest Miniature Carnival
                  </h3>
                  <p className="mt-4 text-xs sm:text-sm font-medium text-[#F6E9CE]/90 leading-relaxed tabular-nums">
                    {FOOD_CATEGORIES.map((c) => `${c.stallsCount} ${c.name}`).join(' · ')}
                  </p>

                  <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
                    <button
                      type="button"
                      onClick={onStallRegistration}
                      className="w-full sm:w-auto min-h-[50px] px-9 py-3.5 text-xs sm:text-sm font-black tracking-[0.09em] uppercase bg-gradient-to-b from-[#FFD15C] to-[#E0A324] hover:from-[#FFE08A] hover:to-[#F5B838] text-[#2B0709] carnival-ticket-btn carnival-ticket-glow silk-shimmer-btn transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Stall Registration
                    </button>
                    <p className="text-xs font-semibold text-[#FDE8A5] text-center sm:text-left">
                      Open for kitchens, home chefs &amp; street icons
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#1E0A08] border-2 border-[#F5B838] shadow-2xl">
                    <SafeEditorialImage
                      src={IMAGES.miniBurgersHand}
                      alt="Miniature sliders held in palm showcasing bite-sized carnival food portions"
                      cursorLabel="Stalls"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
