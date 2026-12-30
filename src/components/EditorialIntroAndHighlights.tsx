import {
  CARNIVAL_HIGHLIGHTS,
  CARNIVAL_PILLARS,
  FestivalConfig,
  IMAGES,
} from '../data/festivalData';
import { CarnivalPennants, CarnivalSignboard } from './CarnivalDecor';
import { Reveal, SafeEditorialImage } from './EditorialPrimitives';

interface EditorialIntroAndHighlightsProps {
  config: FestivalConfig;
}

export function EditorialIntroAndHighlights({ config }: EditorialIntroAndHighlightsProps) {
  const [featured, ...secondary] = CARNIVAL_HIGHLIGHTS;

  return (
    <section
      id="events"
      className="relative overflow-hidden bg-[#FFF8EC] text-[#1E0A08] border-b border-[#2A120E]/15"
    >
      <CarnivalPennants className="-mt-1 opacity-85" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-10 sm:pb-24">
        {/* Editorial Intro Spread: Asymmetric 7 / 5 split */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center pb-10 sm:pb-14 border-b border-[#2A120E]/18">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#C51C1B]">
                Editorial Introduction · {config.city}
              </p>
              <h2 className="mt-3 font-editorial font-black text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.06] text-[#1E0A08] text-balance">
                Why eat one full meal when you can taste sixty kitchens in one night?
              </h2>
              <p className="mt-6 max-w-2xl text-base sm:text-[17px] leading-[1.75] text-[#2A120E] first-letter:font-editorial first-letter:text-5xl first-letter:font-black first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[#C51C1B]">
                Welcome to Kolkata&apos;s celebration of miniature gastronomy and spring colours.
                Across {config.durationDays} festive nights in {config.monthYear}, {config.stallsTotal}{' '}
                curated food stalls serve beloved regional icons in jewel-sized tasting portions —
                accompanied by {config.singersTotal} iconic Indian singers live under the night sky.
              </p>

              <blockquote className="mt-8 py-5 border-y border-[#2A120E]/20 bg-[#F6E9CE]/55 px-5">
                <p
                  lang="bn"
                  className="font-bengali text-xl sm:text-2xl font-bold text-[#C51C1B]"
                >
                  “ছোটো ছোটো খাবার, বড়ো বড়ো আনন্দ!”
                </p>
                <p className="mt-1.5 font-editorial italic text-xl sm:text-2xl font-bold text-[#1E0A08]">
                  “{config.tagline}”
                </p>
                <footer className="mt-2 text-xs sm:text-sm font-medium text-[#2A120E]">
                  {config.taglineEnglish} — Small Portions. Unlimited Experiences. Colours Without
                  Limits.
                </footer>
              </blockquote>
            </div>

            {/* Colourful Kolkata Folk Illustration Card framed as vintage signboard */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="bg-[#2B0709] carnival-signboard-frame rounded-sm overflow-hidden">
                <div aria-hidden="true" className="h-3 w-full carnival-tent-red-gold" />
                <div className="p-3 bg-[#FFF8EC]">
                  <div className="aspect-square w-full overflow-hidden bg-[#FFF8EC] border border-[#2A120E]/15">
                    <SafeEditorialImage
                      src={IMAGES.kolkataFolkFoodArt}
                      alt="Colourful illustrated Kolkata culinary celebration featuring Howrah Bridge, yellow taxi, tram, puchkas, sweets, and Kolkata street food"
                      cursorLabel="Kolkata"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Three Editorial Pillars */}
        <Reveal delayMs={80}>
          <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 pb-12 sm:pb-16 border-b border-[#2A120E]/18">
            {CARNIVAL_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.number}
                className={`p-5 sm:p-6 border border-[#2A120E]/15 ${
                  idx === 1 ? 'bg-[#F5B838]/40' : 'bg-[#F6E9CE]/70'
                }`}
              >
                <span className="font-editorial text-lg font-black text-[#C51C1B] tabular-nums">
                  {pillar.number}.
                </span>
                <h3 className="mt-2 font-editorial text-xl sm:text-2xl font-bold text-[#1E0A08] leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#2A120E]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Asymmetric Festival Highlights Grid */}
        <div className="mt-10 sm:mt-14">
          <Reveal>
            <div className="mb-7 sm:mb-9">
              <CarnivalSignboard
                kicker="Carnival Events & Attractions"
                title="Four Sides of the"
                accent="Kolkata Mela"
                subtitle={config.timingsStatus}
                tone="maroon"
              />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {/* Marquee Lead Highlight Card: Glowing Miniature Food Cart (7 columns) */}
            <Reveal className="lg:col-span-7 flex">
              <article className="group w-full flex flex-col bg-[#FFF8EC] border-2 border-[#D95D14]/40 shadow-lg overflow-hidden">
                <div aria-hidden="true" className="h-2.5 w-full carnival-tent-red-gold" />
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FFF8EC]">
                  <SafeEditorialImage
                    src={featured.image}
                    alt={featured.imageAlt}
                    cursorLabel="Explore"
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex-1 p-5 sm:p-8 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#C51C1B]">
                      {featured.kicker}
                    </p>
                    <h4 className="mt-2 font-editorial text-2xl sm:text-3xl font-bold text-[#1E0A08] leading-snug">
                      {featured.title}
                    </h4>
                    <p className="mt-2.5 text-sm sm:text-base text-[#2A120E] leading-relaxed">
                      {featured.subtitle}
                    </p>
                  </div>
                  <div className="mt-5 sm:mt-6 pt-4 border-t border-[#2A120E]/15 flex items-center justify-between text-xs font-bold text-[#2A120E]">
                    <span>{config.monthYear} · Kolkata</span>
                    <a
                      href="#food-gallery"
                      className="text-[#C51C1B] hover:text-[#1E0A08] underline underline-offset-4 transition-colors"
                    >
                      Inspect 60 Stalls →
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Stacked Editorial Secondary Highlights (5 columns) */}
            <div className="lg:col-span-5 flex flex-col gap-4 sm:gap-5">
              {secondary.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 70} className="flex-1 flex">
                  <article className="group w-full grid grid-cols-1 min-[440px]:grid-cols-12 bg-[#F6E9CE] border border-[#2A120E]/18 overflow-hidden">
                    <div className="min-[440px]:col-span-5 relative aspect-[16/9] min-[440px]:aspect-auto min-h-[136px] bg-[#FFF8EC] overflow-hidden">
                      {'galleryImages' in item && item.galleryImages ? (
                        <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-0.5 bg-[#FFF8EC]">
                          {item.galleryImages.map((img) => (
                            <div key={img.src} className="relative w-full h-full overflow-hidden">
                              <SafeEditorialImage
                                src={img.src}
                                alt={img.alt}
                                cursorLabel="View"
                                className="transition-transform duration-700 ease-out group-hover:scale-105"
                              />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <SafeEditorialImage
                          src={item.image}
                          alt={item.imageAlt}
                          cursorLabel="View"
                          className="transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="min-[440px]:col-span-7 p-4 sm:p-5 flex flex-col justify-center">
                      <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#C51C1B]">
                        {item.kicker}
                      </p>
                      <h4 className="mt-1 font-editorial text-lg font-bold text-[#1E0A08] leading-snug">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-xs sm:text-[13px] text-[#2A120E] leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
