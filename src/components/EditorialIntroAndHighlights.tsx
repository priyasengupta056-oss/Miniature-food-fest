import {
  CARNIVAL_HIGHLIGHTS,
  CARNIVAL_PILLARS,
  FestivalConfig,
  IMAGES,
} from '../data/festivalData';
import { Reveal, SafeEditorialImage } from './EditorialPrimitives';

interface EditorialIntroAndHighlightsProps {
  config: FestivalConfig;
}

export function EditorialIntroAndHighlights({ config }: EditorialIntroAndHighlightsProps) {
  const [featured, ...secondary] = CARNIVAL_HIGHLIGHTS;

  return (
    <section
      id="events"
      className="bg-[#FFF9EE] text-[#201A19] border-b border-[#34231F]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
        {/* Editorial Intro Spread: Asymmetric 7 / 5 split */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center pb-10 sm:pb-14 border-b border-[#34231F]/18">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#EF624B]">
                Editorial Introduction · {config.city}
              </p>
              <h2 className="mt-3 font-editorial font-black text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.06] text-[#201A19] text-balance">
                Why eat one full meal when you can taste sixty kitchens in one night?
              </h2>
              <p className="mt-6 max-w-2xl text-base sm:text-[17px] leading-[1.75] text-[#34231F] first-letter:font-editorial first-letter:text-5xl first-letter:font-black first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[#EF624B]">
                Welcome to Kolkata&apos;s celebration of miniature gastronomy and spring colours.
                Across {config.durationDays} festive nights in {config.monthYear}, {config.stallsTotal}{' '}
                curated food stalls serve beloved regional icons in jewel-sized tasting portions —
                accompanied by {config.singersTotal} iconic Indian singers live under the night sky.
              </p>

              <blockquote className="mt-8 py-5 border-y border-[#34231F]/20 bg-[#F5EBD6]/55 px-5">
                <p
                  lang="bn"
                  className="font-bengali text-xl sm:text-2xl font-bold text-[#EF624B]"
                >
                  “ছোটো ছোটো খাবার, বড়ো বড়ো আনন্দ!”
                </p>
                <p className="mt-1.5 font-editorial italic text-xl sm:text-2xl font-bold text-[#201A19]">
                  “{config.tagline}”
                </p>
                <footer className="mt-2 text-xs sm:text-sm font-medium text-[#34231F]">
                  {config.taglineEnglish} — Small Portions. Unlimited Experiences. Colours Without
                  Limits.
                </footer>
              </blockquote>
            </div>

            {/* Colourful Kolkata Folk Illustration Card */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="bg-[#F5EBD6] border border-[#34231F]/20 p-3 shadow-md">
                <div className="aspect-square w-full overflow-hidden bg-[#FFF9EE]">
                  <SafeEditorialImage
                    src={IMAGES.kolkataFolkFoodArt}
                    alt="Colourful illustrated Kolkata culinary celebration featuring Howrah Bridge, yellow taxi, tram, puchkas, sweets, and Kolkata street food"
                    cursorLabel="Kolkata"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Three Editorial Pillars */}
        <Reveal delayMs={80}>
          <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 pb-12 sm:pb-16 border-b border-[#34231F]/18">
            {CARNIVAL_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.number}
                className={`p-5 sm:p-6 border border-[#34231F]/15 ${
                  idx === 1 ? 'bg-[#F4CE65]/40' : 'bg-[#F5EBD6]/70'
                }`}
              >
                <span className="font-editorial text-lg font-black text-[#EF624B] tabular-nums">
                  {pillar.number}.
                </span>
                <h3 className="mt-2 font-editorial text-xl sm:text-2xl font-bold text-[#201A19] leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#34231F]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Asymmetric Festival Highlights Grid */}
        <div className="mt-10 sm:mt-14">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#EF624B]">
                  Carnival Events &amp; Attractions
                </p>
                <h3 className="mt-2 font-editorial font-black text-[clamp(1.75rem,3.6vw,2.75rem)] leading-tight text-[#201A19]">
                  Four Sides of the Kolkata Mela
                </h3>
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#34231F] max-w-sm">
                {config.timingsStatus}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {/* Marquee Lead Highlight Card: Glowing Miniature Food Cart (7 columns) */}
            <Reveal className="lg:col-span-7 flex">
              <article className="group w-full flex flex-col bg-[#F5EBD6] border border-[#34231F]/18 overflow-hidden">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FFF9EE]">
                  <SafeEditorialImage
                    src={featured.image}
                    alt={featured.imageAlt}
                    cursorLabel="Explore"
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex-1 p-5 sm:p-8 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold tracking-[0.12em] uppercase text-[#EF624B]">
                      {featured.kicker}
                    </p>
                    <h4 className="mt-2 font-editorial text-2xl sm:text-3xl font-bold text-[#201A19] leading-snug">
                      {featured.title}
                    </h4>
                    <p className="mt-2.5 text-sm sm:text-base text-[#34231F] leading-relaxed">
                      {featured.subtitle}
                    </p>
                  </div>
                  <div className="mt-5 sm:mt-6 pt-4 border-t border-[#34231F]/15 flex items-center justify-between text-xs font-bold text-[#34231F]">
                    <span>{config.monthYear} · Kolkata</span>
                    <a
                      href="#food-gallery"
                      className="text-[#EF624B] hover:text-[#201A19] underline underline-offset-4 transition-colors"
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
                  <article className="group w-full grid grid-cols-1 min-[440px]:grid-cols-12 bg-[#F5EBD6] border border-[#34231F]/18 overflow-hidden">
                    <div className="min-[440px]:col-span-5 relative aspect-[16/9] min-[440px]:aspect-auto min-h-[136px] bg-[#FFF9EE] overflow-hidden">
                      {'galleryImages' in item && item.galleryImages ? (
                        <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-0.5 bg-[#FFF9EE]">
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
                      <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#EF624B]">
                        {item.kicker}
                      </p>
                      <h4 className="mt-1 font-editorial text-lg font-bold text-[#201A19] leading-snug">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-xs sm:text-[13px] text-[#34231F] leading-relaxed">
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
