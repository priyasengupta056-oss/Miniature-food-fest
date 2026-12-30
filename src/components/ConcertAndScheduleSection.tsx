import { useState } from 'react';
import { MicVocal, Music } from 'lucide-react';
import { CONCERT_NIGHTS, FestivalConfig, IMAGES } from '../data/festivalData';
import {
  CarnivalAwningValance,
  CarnivalConfetti,
  CarnivalPennants,
  CarnivalSignboard,
  FestoonLights,
} from './CarnivalDecor';
import { Reveal, SafeEditorialImage } from './EditorialPrimitives';

interface ConcertAndScheduleSectionProps {
  config: FestivalConfig;
  onConcertEnquiry: () => void;
}

export function ConcertAndScheduleSection({
  config,
  onConcertEnquiry,
}: ConcertAndScheduleSectionProps) {
  const [selectedNight, setSelectedNight] = useState<number>(0);
  const [cheers, setCheers] = useState<number>(0);

  const filteredSingers =
    selectedNight === 0
      ? config.singers
      : config.singers.filter((s) => s.nightNumber === selectedNight);

  return (
    <section
      id="concert"
      className="relative overflow-hidden bg-[#1E0A08] text-[#FFF8EC]"
    >
      {/* Top scalloped crimson-ivory carnival awning divider transitioning from sunlit stalls */}
      <CarnivalAwningValance bottomBg="#1E0A08" />

      {/* Festive bunting & warm twinkling stage lights */}
      <div className="relative z-10 pointer-events-none">
        <FestoonLights className="-mt-2 opacity-95" />
        <CarnivalPennants className="-mt-4 opacity-85" />
      </div>

      {/* Subtle velvet carnival tent stripe backdrop + floating confetti */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 carnival-velvet-stripes opacity-40" />
      <CarnivalConfetti className="z-10 opacity-55" />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pt-10 sm:pb-24">
        <Reveal>
          <CarnivalSignboard
            kicker={`Evening Carnival Concert · ${config.singersTotal} Indian Singers`}
            title={`${config.singersTotal} Voices. One Stage.`}
            accent="Five Glowing Nights."
            subtitle={`${config.singersTotal} Iconic Indian Singers live under New Town's starry sky! Performance dates & stage timings coming soon.`}
            tone="maroon"
          />
        </Reveal>

        {/* Dramatic Illuminated Carnival Concert Stage Banner */}
        <Reveal delayMs={60}>
          <div className="mt-8 sm:mt-10 relative aspect-[4/3] sm:aspect-[21/9] overflow-hidden bg-[#2A0B0A] border-2 border-[#F5B838]/45 shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
            <SafeEditorialImage
              src={IMAGES.concertStage}
              alt="Open-air evening Indian music and food festival stage glowing with warm amber festoon lanterns and festive colour clouds"
              cursorLabel="Stage"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E0A08]/95 via-[#1E0A08]/35 to-[#1E0A08]/15"
            />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
              <div>
                <p className="text-[11px] sm:text-xs font-extrabold tracking-[0.16em] uppercase text-[#F5B838]">
                  Main Stage · Festival of Colours Vibe
                </p>
                <p className="mt-1 font-editorial text-lg sm:text-3xl font-bold text-[#FFF8EC] leading-snug">
                  Five Musical Nights of Singing, Cheers &amp; Spring Gulal
                </p>
              </div>
              <button
                type="button"
                onClick={onConcertEnquiry}
                className="w-full sm:w-auto min-h-[46px] px-6 py-2.5 text-xs font-black tracking-[0.08em] uppercase bg-[#F5B838] hover:bg-[#FDE8A5] text-[#240908] rounded-sm silk-shimmer-btn transition-colors whitespace-nowrap cursor-pointer"
              >
                Concert Enquiries
              </button>
            </div>
          </div>
        </Reveal>

        {/* Interactive 5-Night Schedule Filter Bar */}
        <div className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-extrabold tracking-[0.16em] uppercase text-[#F5B838]">
                5-Night Lineup &amp; Schedule
              </p>
              <h3 className="mt-1 font-editorial text-2xl font-bold text-[#FFF8EC]">
                Filter Artists by Musical Evening
              </h3>
            </div>
            <p className="text-xs font-semibold text-[#F6E9CE]/80 tabular-nums">
              Showing {filteredSingers.length} of {config.singersTotal} Artists
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter concert lineup by night"
            className="flex overflow-x-auto no-scrollbar sm:flex-wrap -mx-4 px-4 sm:mx-0 sm:px-0 items-center gap-2 pb-4 border-b border-[#F5B838]/20"
          >
            {CONCERT_NIGHTS.map((n) => {
              const active = selectedNight === n.night;
              return (
                <button
                  key={n.night}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedNight(n.night)}
                  className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer rounded-sm border transition-colors ${
                    active
                      ? 'bg-[#F5B838] text-[#240908] border-[#F5B838]'
                      : 'bg-[#2C0F0D] text-[#FFF8EC] border-[#F5B838]/30 hover:border-[#F5B838]'
                  }`}
                >
                  {n.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* 6 Singers Velvet & Gold Roster + Voice #7 */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredSingers.map((singer, idx) => (
            <Reveal key={singer.id} delayMs={(idx % 4) * 50}>
              <article className="group h-full flex flex-col justify-between bg-[#2C0F0D] border border-[#F5B838]/30 hover:border-[#F5B838] transition-colors overflow-hidden shadow-lg">
                {singer.photoUrl ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1E0A08]">
                    <SafeEditorialImage
                      src={singer.photoUrl}
                      alt={`${singer.name} — ${singer.genre}`}
                      focalPosition="object-top"
                      fallbackTitle={singer.name}
                    />
                  </div>
                ) : (
                  <div className="px-6 pt-5 pb-3 border-b border-[#F5B838]/20 flex items-center justify-between bg-[#3A1210]">
                    <span className="font-editorial text-4xl font-black text-[#F5B838] tabular-nums">
                      {String(singer.id).padStart(2, '0')}
                    </span>
                    <Music className="w-5 h-5 text-[#FDE8A5]/70" aria-hidden="true" />
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold tracking-[0.08em] uppercase text-[#F6E9CE]/80">
                      <span className="text-[#F5B838]">{singer.slotLabel}</span>
                      <span>{singer.dayLabel}</span>
                    </div>
                    <h4 className="mt-2 font-editorial text-2xl font-bold text-[#FFF8EC] leading-snug">
                      {singer.name}
                    </h4>
                    <p className="mt-1.5 text-sm font-semibold text-[#FDE8A5]">{singer.genre}</p>
                  </div>

                  <p className="mt-5 pt-3 border-t border-[#F5B838]/20 text-xs text-[#F6E9CE]/75">
                    {singer.statusNote}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}

          {/* Interactive Voice #7 — Kolkata's Chorus */}
          <Reveal delayMs={120}>
            <article className="h-full flex flex-col justify-between bg-gradient-to-br from-[#F5B838] to-[#D99B1E] text-[#240908] border-2 border-[#FFF8EC]/60 p-6 shadow-xl">
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold tracking-[0.1em] uppercase text-[#240908]/85">
                  <span>Voice #{config.singersTotal + 1} · You</span>
                  <span>All 5 Nights</span>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <MicVocal className="w-7 h-7 text-[#8A0F12] shrink-0" aria-hidden="true" />
                  <h4 className="font-editorial text-2xl font-black text-[#240908] leading-tight">
                    Kolkata&apos;s Chorus!
                  </h4>
                </div>
                <p className="mt-2 text-sm font-semibold text-[#2A120E]">
                  Bites, Beats &amp; Grand Sing-Along under Kolkata&apos;s glowing sky.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#240908]/20 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setCheers((c) => c + 1)}
                  className="min-h-[40px] px-3.5 py-2 text-xs font-black bg-[#8A0F12] hover:bg-[#C51C1B] text-[#FFF8EC] transition-colors whitespace-nowrap cursor-pointer tabular-nums"
                >
                  {cheers === 0 ? 'Send Cheer ♪' : `Cheered ×${cheers} ♫`}
                </button>
                <button
                  type="button"
                  onClick={onConcertEnquiry}
                  className="min-h-[40px] px-3.5 py-2 text-xs font-bold bg-[#FFF8EC] hover:bg-[#F6E9CE] text-[#240908] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Concert Desk
                </button>
              </div>
            </article>
          </Reveal>
        </div>

        <p className="mt-10 text-center text-xs sm:text-sm font-medium text-[#F6E9CE]/75 max-w-3xl mx-auto">
          Exact evening schedules, set timings, and gate entry hours for all {config.singersTotal}{' '}
          performances will be announced soon ahead of {config.monthYear}.
        </p>
      </div>

      {/* Bottom scalloped transition back to warm parchment enquiries */}
      <CarnivalAwningValance bottomBg="#F6E9CE" />
    </section>
  );
}
