import { useMemo, useState } from 'react';
import { ArrowRight, Music, Radio } from 'lucide-react';
import { CONCERT_NIGHTS, FestivalConfig, IMAGES } from '../data/festivalData';
import { Reveal, SafeEditorialImage } from './EditorialPrimitives';
import { InkRevealFrame, PartialTextHeading } from './MotionEffects';

interface ConcertAndScheduleSectionProps {
  config: FestivalConfig;
  onConcertEnquiry: () => void;
}

export function ConcertAndScheduleSection({
  config,
  onConcertEnquiry,
}: ConcertAndScheduleSectionProps) {
  const [selectedSlot, setSelectedSlot] = useState(0);

  const visibleSlots = useMemo(() => {
    if (selectedSlot === 0) return config.singers;
    return config.singers.filter((s) => s.nightNumber === selectedSlot);
  }, [config.singers, selectedSlot]);

  return (
    <section
      id="concert"
      className="border-b border-[#2B1C16]/14 text-[#2B1C16]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2B1C16]/18">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.18em] uppercase text-[#C93635]">
              <Music className="w-4 h-4" aria-hidden="true" />
              <span>Open-Air Performance Stage</span>
            </p>
            <PartialTextHeading
              text="Where Music Meets Celebration."
              accentWord="Celebration."
              accentClassName="italic text-[#C93635]"
              className="mt-2 font-editorial font-black text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.04] text-[#2B1C16]"
            />
            <p className="mt-3 text-sm sm:text-base text-[#4A3329] leading-relaxed max-w-2xl">
              As the evening settles over New Town, the central stage fills with live melodies,
              folk rhythm, and soulful acoustic energy. Official performer announcements and exact
              programme timings will be published here once confirmed.
            </p>
          </div>

          <button
            type="button"
            onClick={onConcertEnquiry}
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-xs font-extrabold uppercase tracking-[0.08em] bg-[#C93635] hover:bg-[#a62928] text-[#F8EEDB] transition-colors cursor-pointer shrink-0"
          >
            <span>Concert &amp; Stage Enquiries</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Hero Concert Stage Image with Ink Reveal */}
        <InkRevealFrame className="mt-10 relative rounded-2xl overflow-hidden border-2 border-[#2B1C16]/18 shadow-xl bg-[#2B1C16] aspect-[4/3] sm:aspect-[21/9]">
          <SafeEditorialImage
            src={IMAGES.concertStage}
            alt="Warmly illuminated open-air festival concert stage with welcoming audience under evening sky"
            cursorLabel="Music"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2B1C16]/90 via-[#2B1C16]/32 to-transparent flex items-end p-5 sm:p-10">
            <div className="max-w-2xl text-[#F8EEDB]">
              <p className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#F4D77E]">
                <Radio className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Artist Lineup To Be Announced</span>
              </p>
              <h3 className="mt-1.5 font-editorial text-2xl sm:text-4xl font-black text-[#F8EEDB]">
                Live Music Under the Kolkata Sky
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#F5E8CC]/90 leading-relaxed">
                Dedicated viewing lawn connected seamlessly to both food avenues and evening
                seating courts. Stay tuned as confirmed artists are revealed.
              </p>
            </div>
          </div>
        </InkRevealFrame>

        {/* Programme Filter Tabs */}
        <div className="mt-10 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {CONCERT_NIGHTS.map((tab) => {
            const active = selectedSlot === tab.night;
            return (
              <button
                key={tab.night}
                type="button"
                onClick={() => setSelectedSlot(tab.night)}
                className={`min-h-[42px] px-4 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#2B1C16] text-[#F4D77E] border-[#2B1C16]'
                    : 'bg-[#F8EEDB] text-[#2B1C16] border-[#2B1C16]/18 hover:border-[#C93635]'
                }`}
              >
                {tab.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Honest Artist Lineup Placeholder Cards (Editable via Organizer Editor) */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleSlots.map((slot, idx) => {
            const hasPhoto = Boolean(slot.photoUrl);
            return (
              <Reveal key={slot.id} delayMs={idx * 60}>
                <article className="h-full bg-[#F8EEDB] border border-[#2B1C16]/16 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs">
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#C93635]">
                        {slot.slotLabel}
                      </span>
                      <span className="px-2.5 py-0.5 rounded bg-[#F5E8CC] border border-[#2B1C16]/14 text-[10px] font-bold text-[#4A3329]">
                        {slot.dayLabel}
                      </span>
                    </div>

                    {hasPhoto && (
                      <div className="mt-4 aspect-[16/10] rounded-xl overflow-hidden bg-[#2B1C16]">
                        <img
                          src={slot.photoUrl}
                          alt={slot.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    <h3 className="mt-4 font-editorial text-xl font-black text-[#2B1C16] leading-snug">
                      {slot.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#BD6845]">{slot.genre}</p>
                  </div>

                  <div className="px-6 py-3.5 bg-[#F5E8CC]/70 border-t border-[#2B1C16]/12 flex items-center justify-between gap-2 text-[11px] font-semibold text-[#4A3329]">
                    <span>{slot.statusNote}</span>
                    <Music className="w-3.5 h-3.5 text-[#C93635]" aria-hidden="true" />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
