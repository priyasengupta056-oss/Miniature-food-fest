import { useState } from 'react';
import { ArrowRight, ChefHat, Sparkles } from 'lucide-react';
import { COOKING_THEMES, IMAGES } from '../data/festivalData';
import { SafeEditorialImage } from './EditorialPrimitives';
import { InkRevealFrame, PartialTextHeading } from './MotionEffects';

interface CookingClassesSectionProps {
  onCookingEnquiry: () => void;
}

export function CookingClassesSection({ onCookingEnquiry }: CookingClassesSectionProps) {
  const [activeThemeId, setActiveThemeId] = useState(COOKING_THEMES[0].id);
  const activeTheme =
    COOKING_THEMES.find((t) => t.id === activeThemeId) ?? COOKING_THEMES[0];

  return (
    <section
      id="cooking-classes"
      className="border-b border-[#2B1C16]/14 text-[#2B1C16]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2B1C16]/18">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.18em] uppercase text-[#286B50]">
              <ChefHat className="w-4 h-4" aria-hidden="true" />
              <span>Interactive Culinary Workshops</span>
            </p>
            <PartialTextHeading
              text="Learn. Cook. Celebrate."
              accentWord="Cook."
              accentClassName="italic text-[#286B50]"
              className="mt-2 font-editorial font-black text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.04] text-[#2B1C16]"
            />
            <p className="mt-3 text-sm sm:text-base text-[#4A3329] leading-relaxed max-w-2xl">
              Step into our open-air workshop pavilion to experience miniature cooking craft,
              regional spice secrets, and plated presentation guided in an inviting, hands-on
              setting. Schedules, guest chefs, and participation details will be announced soon.
            </p>
          </div>

          <button
            type="button"
            onClick={onCookingEnquiry}
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-xs font-extrabold uppercase tracking-[0.08em] bg-[#286B50] hover:bg-[#1f543e] text-[#F8EEDB] transition-colors cursor-pointer shrink-0"
          >
            <span>Register Workshop Interest</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Featured Workshop Hero Spread with Ink Reveal */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <InkRevealFrame className="lg:col-span-7 overflow-hidden rounded-2xl border-2 border-[#2B1C16]/18 shadow-xl bg-[#2B1C16] min-h-[260px]">
            <SafeEditorialImage
              src={IMAGES.cookingWorkshop}
              alt="Warm golden-hour outdoor Indian cooking workshop pavilion with spices and brass cookware"
              cursorLabel="Learn"
              className="transition-transform duration-700 hover:scale-[1.03]"
            />
          </InkRevealFrame>

          <InkRevealFrame
            delayMs={120}
            className="lg:col-span-5 bg-[#F8EEDB] border border-[#2B1C16]/18 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm"
          >
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#BD6845]">
                Workshop Pavilion Preview
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-black text-[#2B1C16]">
                A Closer Look at Kitchen Craft
              </h3>
              <p className="mt-3 text-sm text-[#4A3329] leading-relaxed">
                Designed for curious home cooks, families, and food enthusiasts who want to do
                more than taste—exploring aroma, balance, and storytelling behind every bite.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#2B1C16]/14 grid grid-cols-1 gap-3 text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-2 py-1.5 border-b border-[#2B1C16]/10">
                <span className="font-bold text-[#2B1C16]">Session Schedule</span>
                <span className="text-[#4A3329]">To Be Announced</span>
              </div>
              <div className="flex items-center justify-between gap-2 py-1.5 border-b border-[#2B1C16]/10">
                <span className="font-bold text-[#2B1C16]">Facilitators &amp; Chefs</span>
                <span className="text-[#4A3329]">To Be Announced</span>
              </div>
              <div className="flex items-center justify-between gap-2 py-1.5">
                <span className="font-bold text-[#2B1C16]">Participation Details</span>
                <span className="text-[#286B50] font-semibold">Enquiry Open</span>
              </div>
            </div>
          </InkRevealFrame>
        </div>

        {/* Interactive Learning Theme Tabs */}
        <div className="mt-10 bg-[#F8EEDB] border border-[#2B1C16]/18 rounded-2xl overflow-hidden shadow-sm">
          <div
            role="tablist"
            aria-label="Cooking workshop themes"
            className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#2B1C16]/15 bg-[#F5E8CC]"
          >
            {COOKING_THEMES.map((theme) => {
              const active = theme.id === activeTheme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveThemeId(theme.id)}
                  className={`min-h-[58px] px-4 py-3 text-left transition-colors cursor-pointer border-b-2 ${
                    active
                      ? 'bg-[#F8EEDB] border-[#286B50] text-[#2B1C16]'
                      : 'border-transparent text-[#4A3329] hover:text-[#2B1C16] hover:bg-[#F8EEDB]/60'
                  }`}
                >
                  <span className="block text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#286B50]">
                    {theme.tag}
                  </span>
                  <span className="block mt-0.5 text-xs sm:text-sm font-bold leading-snug line-clamp-1">
                    {theme.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            key={activeTheme.id}
            className="animate-dish-text grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-8 items-center"
          >
            <div className="lg:col-span-5 aspect-[4/3] overflow-hidden rounded-xl border border-[#2B1C16]/15 bg-[#F5E8CC]">
              <SafeEditorialImage
                src={activeTheme.image}
                alt={activeTheme.imageAlt}
                cursorLabel="Explore"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#286B50]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{activeTheme.tag} · Concept Focus</span>
              </p>
              <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-black text-[#2B1C16]">
                {activeTheme.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#4A3329] leading-relaxed">
                {activeTheme.summary}
              </p>

              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeTheme.focusPoints.map((point) => (
                  <li
                    key={point}
                    className="p-3.5 rounded-xl bg-[#F5E8CC] border border-[#2B1C16]/14 text-xs font-semibold text-[#2B1C16] leading-snug"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
