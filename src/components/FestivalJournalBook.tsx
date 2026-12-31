import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { JOURNAL_PAGES } from '../data/festivalData';
import { SafeEditorialImage } from './EditorialPrimitives';
import { usePortalZoom } from './MotionEffects';

export function FestivalJournalBook() {
  const [pageIdx, setPageIdx] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const touchStartXRef = useRef<number | null>(null);
  const { navigateWithPortal } = usePortalZoom();

  const total = JOURNAL_PAGES.length;
  const page = JOURNAL_PAGES[pageIdx];

  const goNext = useCallback(() => {
    setDirection('next');
    setPageIdx((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setDirection('prev');
    setPageIdx((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const diff = touchStartXRef.current - endX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartXRef.current = null;
  };

  return (
    <div className="book-stage" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      <div className="relative bg-[#F8EEDB] border-2 border-[#2B1C16]/18 rounded-2xl overflow-hidden shadow-[0_24px_60px_-24px_rgba(43,28,22,0.28)]">
        {/* Book Top Header Strip */}
        <div className="px-5 sm:px-7 py-3.5 bg-[#F5E8CC] border-b border-[#2B1C16]/15 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#2B1C16]">
            <BookOpen className="w-4 h-4 text-[#C93635]" aria-hidden="true" />
            <span>Interactive Festival Journal</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous journal page"
              className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#2B1C16]/25 bg-[#F8EEDB] hover:bg-[#2B1C16] hover:text-[#F8EEDB] text-[#2B1C16] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold tabular-nums text-[#4A3329] min-w-[54px] text-center">
              0{pageIdx + 1} / 0{total}
            </span>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next journal page"
              className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#2B1C16]/25 bg-[#F8EEDB] hover:bg-[#C93635] hover:border-[#C93635] hover:text-[#F8EEDB] text-[#2B1C16] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3D Animated Open Spread */}
        <div
          key={`${page.id}-${direction}`}
          className={`book-sheet grid grid-cols-1 lg:grid-cols-12 ${
            direction === 'next' ? 'animate-page-next' : 'animate-page-prev'
          }`}
        >
          {/* Left Illustrated / Photo Page */}
          <div className="lg:col-span-6 relative bg-[#F5E8CC] lg:border-r lg:border-[#2B1C16]/15 p-5 sm:p-8 flex flex-col justify-between">
            <div className="aspect-[16/11] overflow-hidden rounded-xl border border-[#2B1C16]/20 shadow-md bg-[#2B1C16]">
              <SafeEditorialImage
                src={page.image}
                alt={page.imageAlt}
                cursorLabel="Journal"
                className="transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

            <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#2B1C16]/14 pt-4">
              <span
                lang="bn"
                className="font-bengali text-lg sm:text-xl font-bold"
                style={{ color: page.accentColor }}
              >
                {page.bengaliWord}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A3329]">
                Flip spread to explore
              </span>
            </div>
          </div>

          {/* Right Editorial Story Page */}
          <div className="lg:col-span-6 p-6 sm:p-9 lg:p-11 flex flex-col justify-between bg-[#F8EEDB]">
            <div>
              <p
                className="text-xs font-extrabold uppercase tracking-[0.16em]"
                style={{ color: page.accentColor }}
              >
                {page.chapter}
              </p>

              <h3 className="mt-2 font-editorial text-2xl sm:text-4xl font-black text-[#2B1C16] leading-[1.06]">
                {page.title}
              </h3>

              <p className="mt-3 font-editorial italic text-base sm:text-lg text-[#4A3329] leading-snug">
                {page.lead}
              </p>

              <p className="mt-4 text-sm sm:text-[15px] text-[#4A3329] leading-relaxed">
                {page.body}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-[#2B1C16]/14 pt-5">
                {page.details.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-[#2B1C16]"
                  >
                    <span
                      className="mt-1.5 w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: page.accentColor }}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-5 border-t border-[#2B1C16]/14 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() =>
                  navigateWithPortal(page.targetSection, {
                    color: page.accentColor,
                    label: page.ctaLabel,
                  })
                }
                style={{ backgroundColor: page.accentColor }}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-[0.08em] text-[#F8EEDB] hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span>{page.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              {/* Chapter page dots */}
              <div className="flex items-center gap-2">
                {JOURNAL_PAGES.map((jp, idx) => (
                  <button
                    key={jp.id}
                    type="button"
                    aria-label={`Jump to chapter ${idx + 1}: ${jp.title}`}
                    onClick={() => {
                      setDirection(idx >= pageIdx ? 'next' : 'prev');
                      setPageIdx(idx);
                    }}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === pageIdx
                        ? 'w-7 bg-[#2B1C16]'
                        : 'w-2.5 bg-[#2B1C16]/25 hover:bg-[#C93635]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
