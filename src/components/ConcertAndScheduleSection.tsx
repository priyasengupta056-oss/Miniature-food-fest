import { useState } from 'react';
import { MicVocal, Music } from 'lucide-react';
import { CONCERT_NIGHTS, FestivalConfig, IMAGES } from '../data/festivalData';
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
      className="bg-[#FFF9EE] text-[#201A19] border-b border-[#34231F]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-[#34231F]/18">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#EF624B]">
                Live Night Concert · {config.singersTotal} Indian Singers
              </p>
              <h2 className="mt-2 font-editorial font-black text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] text-[#201A19] text-balance">
                {config.singersTotal} Voices. One Stage. Five Nights of Music.
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm text-[#34231F] leading-relaxed">
                {config.singersTotal} Iconic Indian Singers · Live Under Kolkata&apos;s Night Sky!{' '}
                <strong className="text-[#EF624B]">
                  Performance Dates &amp; Stage Timings Coming Soon.
                </strong>
              </p>
            </div>
          </div>
        </Reveal>

        {/* Wide Stage Editorial Feature */}
        <Reveal delayMs={60}>
          <div className="mt-8 sm:mt-10 relative aspect-[4/3] sm:aspect-[21/9] overflow-hidden bg-[#F5EBD6] border border-[#34231F]/20 shadow-md">
            <SafeEditorialImage
              src={IMAGES.concertStage}
              alt="Open-air evening Indian music and food festival stage glowing with warm amber festoon lanterns and festive colour clouds"
              cursorLabel="Stage"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#201A19]/92 via-[#201A19]/30 to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
              <div>
                <p className="text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase text-[#F4CE65]">
                  Live Stage · Festival of Colours Vibe
                </p>
                <p className="mt-1 font-editorial text-lg sm:text-3xl font-bold text-[#FFF9EE] leading-snug">
                  Five Musical Nights of Singing, Cheers &amp; Colours
                </p>
              </div>
              <button
                type="button"
                onClick={onConcertEnquiry}
                className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 text-xs font-bold tracking-[0.08em] uppercase bg-[#EF624B] hover:bg-[#d9513b] text-[#FFF9EE] transition-colors whitespace-nowrap cursor-pointer"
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
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#EF624B]">
                5-Night Lineup &amp; Schedule
              </p>
              <h3 className="mt-1 font-editorial text-2xl font-bold text-[#201A19]">
                Filter Artists by Musical Evening
              </h3>
            </div>
            <p className="text-xs font-semibold text-[#34231F]/80 tabular-nums">
              Showing {filteredSingers.length} of {config.singersTotal} Artists
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter concert lineup by night"
            className="flex overflow-x-auto no-scrollbar sm:flex-wrap -mx-4 px-4 sm:mx-0 sm:px-0 items-center gap-2 pb-4 border-b border-[#34231F]/15"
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
                  className={`min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                    active
                      ? 'bg-[#EF624B] text-[#FFF9EE] border-[#EF624B]'
                      : 'bg-[#F5EBD6] text-[#201A19] border-[#34231F]/20 hover:border-[#EF624B]'
                  }`}
                >
                  {n.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* 6 Singers Editorial Roster + Voice #7 */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredSingers.map((singer, idx) => (
            <Reveal key={singer.id} delayMs={(idx % 4) * 50}>
              <article className="group h-full flex flex-col justify-between bg-[#F5EBD6] border border-[#34231F]/18 hover:border-[#EF624B] transition-colors overflow-hidden">
                {singer.photoUrl ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFF9EE]">
                    <SafeEditorialImage
                      src={singer.photoUrl}
                      alt={`${singer.name} — ${singer.genre}`}
                      focalPosition="object-top"
                      fallbackTitle={singer.name}
                    />
                  </div>
                ) : (
                  <div className="px-6 pt-5 pb-3 border-b border-[#34231F]/12 flex items-center justify-between bg-[#FFF9EE]/70">
                    <span className="font-editorial text-4xl font-black text-[#EF624B] tabular-nums">
                      {String(singer.id).padStart(2, '0')}
                    </span>
                    <Music className="w-5 h-5 text-[#34231F]/65" aria-hidden="true" />
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold tracking-[0.08em] uppercase text-[#34231F]">
                      <span className="text-[#EF624B]">{singer.slotLabel}</span>
                      <span>{singer.dayLabel}</span>
                    </div>
                    <h4 className="mt-2 font-editorial text-2xl font-bold text-[#201A19] leading-snug">
                      {singer.name}
                    </h4>
                    <p className="mt-1.5 text-sm font-semibold text-[#34231F]">{singer.genre}</p>
                  </div>

                  <p className="mt-5 pt-3 border-t border-[#34231F]/15 text-xs text-[#34231F]/80">
                    {singer.statusNote}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}

          {/* Interactive Voice #7 — Kolkata's Chorus */}
          <Reveal delayMs={120}>
            <article className="h-full flex flex-col justify-between bg-[#F4CE65] text-[#201A19] border-2 border-[#34231F]/25 p-6">
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold tracking-[0.1em] uppercase text-[#34231F]">
                  <span>Voice #{config.singersTotal + 1} · You</span>
                  <span>All 5 Nights</span>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <MicVocal className="w-7 h-7 text-[#EF624B] shrink-0" aria-hidden="true" />
                  <h4 className="font-editorial text-2xl font-black text-[#201A19] leading-tight">
                    Kolkata&apos;s Chorus!
                  </h4>
                </div>
                <p className="mt-2 text-sm font-medium text-[#34231F]">
                  Bites, Beats &amp; Grand Sing-Along under Kolkata&apos;s night sky.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#34231F]/20 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setCheers((c) => c + 1)}
                  className="min-h-[40px] px-3.5 py-2 text-xs font-bold bg-[#EF624B] hover:bg-[#d9513b] text-[#FFF9EE] transition-colors whitespace-nowrap cursor-pointer tabular-nums"
                >
                  {cheers === 0 ? 'Send Cheer ♪' : `Cheered ×${cheers} ♫`}
                </button>
                <button
                  type="button"
                  onClick={onConcertEnquiry}
                  className="min-h-[40px] px-3.5 py-2 text-xs font-bold bg-[#FFF9EE] hover:bg-[#F5EBD6] text-[#201A19] border border-[#34231F]/20 transition-colors whitespace-nowrap cursor-pointer"
                >
                  Concert Desk
                </button>
              </div>
            </article>
          </Reveal>
        </div>

        <p className="mt-10 text-center text-xs sm:text-sm font-medium text-[#34231F]/80 max-w-3xl mx-auto">
          Exact evening schedules, set timings, and gate entry hours for all {config.singersTotal}{' '}
          performances will be announced soon ahead of {config.monthYear}.
        </p>
      </div>
    </section>
  );
}
