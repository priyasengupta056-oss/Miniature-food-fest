import { useState } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { CARNIVAL_ATTRACTIONS, IMAGES } from '../data/festivalData';
import { SafeEditorialImage } from './EditorialPrimitives';
import { InkRevealFrame, PartialTextHeading, usePortalZoom } from './MotionEffects';

export function CarnivalExperienceSection() {
  const [selectedId, setSelectedId] = useState(CARNIVAL_ATTRACTIONS[0].id);
  const active =
    CARNIVAL_ATTRACTIONS.find((a) => a.id === selectedId) ?? CARNIVAL_ATTRACTIONS[0];
  const { navigateWithPortal } = usePortalZoom();

  return (
    <section
      id="carnival"
      className="border-b border-[#2B1C16]/14 text-[#2B1C16]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2B1C16]/18">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.18em] uppercase text-[#C93635]">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Atmosphere &amp; Culture</span>
            </p>
            <PartialTextHeading
              text="The Kolkata Carnival Experience."
              accentWord="Carnival"
              accentClassName="italic text-[#BD6845]"
              className="mt-2 font-editorial font-black text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.04] text-[#2B1C16]"
            />
            <p className="mt-3 text-sm sm:text-base text-[#4A3329] leading-relaxed max-w-2xl">
              An open-air celebration shaped by bamboo canopies, marigold blooms, warm lantern
              trails, and lively cultural adda—blending Kolkata’s festive heritage with
              contemporary design comfort.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              navigateWithPortal('ground-plan', {
                color: '#BD6845',
                label: 'Festival Ground Plan',
              })
            }
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-xs font-extrabold uppercase tracking-[0.08em] bg-[#2B1C16] hover:bg-[#C93635] text-[#F8EEDB] transition-colors cursor-pointer shrink-0"
          >
            <span>Preview Ground Layout</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <InkRevealFrame className="lg:col-span-7 relative rounded-2xl overflow-hidden border-2 border-[#2B1C16]/18 shadow-xl bg-[#2B1C16] aspect-[16/10] lg:aspect-auto min-h-[300px]">
            <SafeEditorialImage
              key={active.id}
              src={active.image || IMAGES.carnivalGoldenDusk}
              alt={active.imageAlt}
              cursorLabel="Carnival"
              className="animate-dish-kenburns"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B1C16]/90 via-[#2B1C16]/48 to-transparent p-6 sm:p-8 text-[#F8EEDB]">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#F4D77E]">
                {active.category}
              </p>
              <h3 className="mt-1 font-editorial text-2xl sm:text-3xl font-black text-[#F8EEDB]">
                {active.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#F5E8CC] max-w-xl leading-relaxed">
                {active.description}
              </p>
            </div>
          </InkRevealFrame>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
            {CARNIVAL_ATTRACTIONS.map((item, idx) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`text-left p-5 rounded-xl border transition-all cursor-pointer flex items-start gap-4 ${
                    isSelected
                      ? 'bg-[#F8EEDB] border-[#C93635] shadow-md -translate-y-0.5'
                      : 'bg-[#F8EEDB]/75 border-[#2B1C16]/16 hover:border-[#BD6845]'
                  }`}
                >
                  <span
                    className={`font-editorial text-lg font-black tabular-nums shrink-0 ${
                      isSelected ? 'text-[#C93635]' : 'text-[#4A3329]/60'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#BD6845]">
                      {item.category}
                    </p>
                    <h4 className="mt-0.5 font-editorial text-lg font-bold text-[#2B1C16] leading-snug">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs text-[#4A3329] leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
