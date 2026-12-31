import { CARNIVAL_PILLARS, FestivalConfig } from '../data/festivalData';
import { Reveal } from './EditorialPrimitives';
import { FestivalJournalBook } from './FestivalJournalBook';
import { PartialTextHeading } from './MotionEffects';

interface EditorialIntroAndHighlightsProps {
  config: FestivalConfig;
}

export function EditorialIntroAndHighlights({
  config,
}: EditorialIntroAndHighlightsProps) {
  return (
    <section
      id="events"
      className="bg-[#F8EEDB] text-[#2B1C16] border-b border-[#2B1C16]/14"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2B1C16]/18">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold tracking-[0.18em] uppercase text-[#C93635]">
              About the Celebration · {config.datesStatus}
            </p>
            <PartialTextHeading
              text="A Tasting Carnival Made for Kolkata."
              accentWord="Kolkata."
              accentClassName="italic text-[#C93635]"
              className="mt-2 font-editorial font-black text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.04] text-[#2B1C16]"
            />
            <p className="mt-3 text-sm sm:text-base text-[#4A3329] leading-relaxed max-w-2xl">
              Flip through our interactive festival journal to discover how miniature food lanes,
              live open-air music, hands-on cooking classes, and warm cultural hospitality come
              together at City Square Ground, New Town.
            </p>
          </div>
          <p lang="bn" className="font-bengali text-lg font-bold text-[#BD6845] shrink-0">
            খাবার, সুর ও আড্ডার উৎসব
          </p>
        </div>

        {/* 3D BOOK FLIP Interactive Festival Journal */}
        <div className="mt-10">
          <FestivalJournalBook />
        </div>

        {/* Editorial Three Pillars (honest, no unconfirmed numbers) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {CARNIVAL_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.number} delayMs={idx * 70}>
              <article className="h-full bg-[#F5E8CC] border border-[#2B1C16]/16 rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <span className="font-editorial text-3xl font-black text-[#C93635] tabular-nums">
                    {pillar.number}
                  </span>
                  <h3 className="mt-3 font-editorial text-xl sm:text-2xl font-black text-[#2B1C16] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A3329] leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
