import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { FestivalConfig, IMAGES, MARQUEE_STRIP } from '../data/festivalData';

interface HeroSectionProps {
  config: FestivalConfig;
  onExploreFood: () => void;
  onDiscoverConcert: () => void;
  onBookTickets: () => void;
  onFindUs: () => void;
  onNotifyMe: () => void;
}

interface PreviewDish {
  id: string;
  title: string;
  price: string;
  category: string;
  description: string;
  image: string;
  alt: string;
  left: string;
  width: string;
}

const DISH_HOTSPOTS: PreviewDish[] = [
  {
    id: 'papdi-chaat',
    title: 'Basket Papdi Chaat',
    price: '₹30',
    category: 'All-India Street',
    description: 'Tiny woven basket brimming with sweet curd, tangy tamarind chutney & crisp sev.',
    image: IMAGES.miniChaatFlatlay,
    alt: 'Colourful miniature basket papdi chaat with chutneys and spice bowls',
    left: '61.3%',
    width: '4.6%',
  },
  {
    id: 'chana-chaat',
    title: 'Golden Chana Chaat',
    price: '₹25',
    category: 'Kolkata Goli',
    description: 'Spiced chickpea & crisp puchka bites tossed fresh with lemon and green chilli.',
    image: IMAGES.indiaSpicy,
    alt: 'Fiery Kolkata puchka shots and tangy chaat platter',
    left: '66.1%',
    width: '4.5%',
  },
  {
    id: 'mela-platter',
    title: 'Mela Chaat Platter',
    price: '₹30',
    category: 'Evening Stall',
    description: 'Assorted tasting bowls of tangy chaat, sauces and crunchy street favourites.',
    image: IMAGES.miniFoodCartGlow,
    alt: 'Warmly lit miniature street food cart with evening snacks',
    left: '70.8%',
    width: '4.8%',
  },
  {
    id: 'mini-pastries',
    title: 'Mini Pastry Bites',
    price: '₹35',
    category: 'Sweet Corner',
    description: 'Jewel-sized layered cream cakes and festive desserts for quick tasting.',
    image: IMAGES.miniPastriesPastel,
    alt: 'Assorted pastel miniature cakes and layered festive pastries',
    left: '75.8%',
    width: '4.7%',
  },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function HeroSection({
  config,
  onExploreFood,
  onDiscoverConcert,
  onBookTickets,
  onFindUs,
}: HeroSectionProps) {
  const [selectedDish, setSelectedDish] = useState<PreviewDish | null>(null);

  const hotspotClass =
    'absolute z-20 cursor-pointer rounded-md bg-transparent transition-all duration-150 hover:bg-[#F5B942]/18 hover:ring-2 hover:ring-[#F5B942]/85 focus-visible:outline-none focus-visible:bg-[#F5B942]/20 focus-visible:ring-2 focus-visible:ring-[#F5B942]';

  return (
    <section
      id="home"
      className="relative flex flex-col md:min-h-[calc(100svh-4rem)] overflow-hidden bg-[#4A0D12] text-[#201A19] border-b border-[#34231F]/15"
    >
      {/* Subtle Bengali crimson & saffron top accent hairline */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#7A1215] via-[#B91C1C] via-55% to-[#E89B1A]"
      />

      {/* Soft warm parchment backdrop grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #34231F 1px, transparent 1px), linear-gradient(to bottom, #34231F 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />

      {/* Selected Section (section#home > div:nth-of-type(3)) with full interactive hotspots */}
      <div className="relative z-10 w-full flex-1 flex flex-col bg-[#4A0D12]">
        <div className="relative w-full md:flex-1 md:h-[min(calc(100svh-7.25rem),52vw)]">
          <img
            src="/assets/aistudio/Mukh_Rochok_Carnival_Food_Festival_95235b9e.png"
            alt="Mukh এ Rochok — Miniature Food & Live Music Carnival in Kolkata"
            referrerPolicy="no-referrer"
            className="w-full h-auto md:absolute md:inset-0 md:h-full block object-fill select-none"
          />

          {/* ===== TOP IN-IMAGE NAVBAR HOTSPOTS ===== */}
          <button
            type="button"
            onClick={() => scrollToId('home')}
            aria-label="Mukh এ Rochok Home"
            title="Mukh এ Rochok — Home"
            style={{ left: '19.1%', top: '1.2%', width: '11.4%', height: '6.3%' }}
            className={hotspotClass}
          />
          <button
            type="button"
            onClick={() => scrollToId('events')}
            aria-label="Carnival highlights"
            title="Carnival"
            style={{ left: '39.9%', top: '1.4%', width: '4.2%', height: '5.8%' }}
            className={hotspotClass}
          />
          <button
            type="button"
            onClick={onExploreFood}
            aria-label="Food Stalls"
            title="Food Stalls"
            style={{ left: '44.5%', top: '1.4%', width: '5.0%', height: '5.8%' }}
            className={hotspotClass}
          />
          <button
            type="button"
            onClick={onDiscoverConcert}
            aria-label="Concert lineup"
            title="Concert"
            style={{ left: '49.8%', top: '1.4%', width: '4.0%', height: '5.8%' }}
            className={hotspotClass}
          />
          <button
            type="button"
            onClick={onBookTickets}
            aria-label="Festival Passes"
            title="Passes"
            style={{ left: '54.1%', top: '1.4%', width: '3.6%', height: '5.8%' }}
            className={hotspotClass}
          />
          <button
            type="button"
            onClick={onFindUs}
            aria-label="Find Us and Venue Map"
            title="Find Us"
            style={{ left: '58.0%', top: '1.4%', width: '3.8%', height: '5.8%' }}
            className={hotspotClass}
          />
          <button
            type="button"
            onClick={() => scrollToId('contact')}
            aria-label="Contact & Enquiries"
            title="Contact"
            style={{ left: '62.0%', top: '1.4%', width: '4.0%', height: '5.8%' }}
            className={hotspotClass}
          />
          <button
            type="button"
            onClick={onBookTickets}
            aria-label="Book Tickets (top bar)"
            title="Book Tickets"
            style={{ left: '75.2%', top: '1.5%', width: '8.5%', height: '5.5%' }}
            className={hotspotClass}
          />

          {/* ===== MAIN HERO CTA HOTSPOTS ===== */}
          <button
            type="button"
            onClick={onBookTickets}
            aria-label="Book Tickets"
            title="Book Tickets"
            style={{ left: '19.5%', top: '65.3%', width: '11.2%', height: '8.5%' }}
            className={hotspotClass}
          />
          <button
            type="button"
            onClick={onExploreFood}
            aria-label={`Explore ${config.stallsTotal} Food Stalls`}
            title={`Explore ${config.stallsTotal} Stalls`}
            style={{ left: '31.2%', top: '65.8%', width: '12.5%', height: '7.9%' }}
            className={hotspotClass}
          />
          <button
            type="button"
            onClick={onDiscoverConcert}
            aria-label={`${config.singersTotal} Live Singers`}
            title={`${config.singersTotal} Live Singers`}
            style={{ left: '44.6%', top: '66.4%', width: '6.3%', height: '6.6%' }}
            className={hotspotClass}
          />

          {/* ===== BOTTOM MAROON HIGHLIGHTS BAR HOTSPOTS ===== */}
          <button
            type="button"
            onClick={onExploreFood}
            aria-label={`${config.stallsTotal} Miniature Stalls`}
            title="Explore 60 Miniature Stalls"
            style={{ left: '16.8%', top: '80.6%', width: '10.3%', height: '15.0%' }}
            className={hotspotClass}
          />
          <button
            type="button"
            onClick={onExploreFood}
            aria-label="Bite-sized plates starting from ₹25"
            title="From ₹25 — Bite-Sized Plates"
            style={{ left: '27.4%', top: '80.6%', width: '9.9%', height: '15.0%' }}
            className={hotspotClass}
          />
          <button
            type="button"
            onClick={onDiscoverConcert}
            aria-label={`${config.singersTotal} Live Indian Singers`}
            title="6 Live Indian Singers"
            style={{ left: '37.6%', top: '80.6%', width: '9.8%', height: '15.0%' }}
            className={hotspotClass}
          />
          <button
            type="button"
            onClick={() => scrollToId('events')}
            aria-label={`${config.durationDays} Nights of Music and Colours`}
            title="5 Nights — Music & Colours"
            style={{ left: '47.7%', top: '80.6%', width: '12.5%', height: '15.0%' }}
            className={hotspotClass}
          />

          {/* ===== RIGHT DISH CARD HEADER, MENU LINK & 4 THUMBNAILS ===== */}
          <button
            type="button"
            onClick={() => setSelectedDish(DISH_HOTSPOTS[0])}
            aria-label="View Basket Papdi Chaat ₹30 details"
            title="Basket Papdi Chaat · ₹30"
            style={{ left: '61.2%', top: '73.2%', width: '15.8%', height: '6.8%' }}
            className={hotspotClass}
          />
          <button
            type="button"
            onClick={onExploreFood}
            aria-label="Open Full Food Menu"
            title="Open Full Menu"
            style={{ left: '77.4%', top: '73.2%', width: '4.6%', height: '5.5%' }}
            className={hotspotClass}
          />
          {DISH_HOTSPOTS.map((dish) => (
            <button
              key={dish.id}
              type="button"
              onClick={() => setSelectedDish(dish)}
              aria-label={`Preview ${dish.title} (${dish.price})`}
              title={`${dish.title} · ${dish.price}`}
              style={{ left: dish.left, top: '81.1%', width: dish.width, height: '12.6%' }}
              className={`${hotspotClass} ${
                selectedDish?.id === dish.id ? 'ring-2 ring-[#F5B942] bg-[#F5B942]/12' : ''
              }`}
            />
          ))}
        </div>

        {/* Interactive Dish Quick-Preview Drawer (opens when clicking Basket Papdi Chaat or any thumbnail) */}
        {selectedDish && (
          <div
            role="region"
            aria-label={`${selectedDish.title} quick preview`}
            className="bg-[#4A0D12] border-t border-[#F5B942]/50 text-[#FFF9EE] px-4 sm:px-6 lg:px-8 py-4"
          >
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src={selectedDish.image}
                  alt={selectedDish.alt}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 sm:w-20 sm:h-16 rounded-lg object-cover border border-[#F5B942]/70 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#F5B942]">
                    {selectedDish.category}
                  </p>
                  <p className="font-editorial text-lg sm:text-xl font-bold leading-snug">
                    {selectedDish.title}{' '}
                    <span className="text-[#F5B942] tabular-nums">{selectedDish.price}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-[#FFF4DC]/90 leading-snug">
                    {selectedDish.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={onExploreFood}
                  className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-extrabold uppercase tracking-[0.06em] bg-[#F5B942] hover:bg-[#e5a830] text-[#2B0C0E] cursor-pointer whitespace-nowrap"
                >
                  <span>Full Menu</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDish(null)}
                  aria-label="Close dish preview"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#FFF4DC]/30 text-[#FFF9EE] hover:bg-[#7A1215] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mobile-friendly accessible button strip so every option is easy to tap on small screens */}
        <div className="sm:hidden bg-[#4A0D12] border-t border-[#F5B942]/30 px-3 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={onBookTickets}
            className="min-h-[38px] px-3.5 rounded-md text-[11px] font-extrabold uppercase tracking-[0.06em] bg-[#F5B942] text-[#2B0C0E] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Tickets
          </button>
          <button
            type="button"
            onClick={onExploreFood}
            className="min-h-[38px] px-3.5 rounded-md text-[11px] font-bold uppercase tracking-[0.05em] bg-[#B91C1C] text-[#FFF9EE] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Explore Stalls
          </button>
          <button
            type="button"
            onClick={onDiscoverConcert}
            className="min-h-[38px] px-3 rounded-md text-[11px] font-bold text-[#FFF9EE] border border-[#F5B942]/45 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Live Singers
          </button>
          <button
            type="button"
            onClick={onExploreFood}
            className="min-h-[38px] px-3 rounded-md text-[11px] font-bold text-[#F5B942] border border-[#F5B942]/45 whitespace-nowrap shrink-0 cursor-pointer"
          >
            From ₹25 · Menu
          </button>
          <button
            type="button"
            onClick={() => scrollToId('events')}
            className="min-h-[38px] px-3 rounded-md text-[11px] font-bold text-[#FFF9EE] border border-[#FFF4DC]/30 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Carnival
          </button>
          <button
            type="button"
            onClick={onBookTickets}
            className="min-h-[38px] px-3 rounded-md text-[11px] font-bold text-[#FFF9EE] border border-[#FFF4DC]/30 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Passes
          </button>
          <button
            type="button"
            onClick={onFindUs}
            className="min-h-[38px] px-3 rounded-md text-[11px] font-bold text-[#FFF9EE] border border-[#FFF4DC]/30 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Find Us
          </button>
          <button
            type="button"
            onClick={() => scrollToId('contact')}
            className="min-h-[38px] px-3 rounded-md text-[11px] font-bold text-[#FFF9EE] border border-[#FFF4DC]/30 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact
          </button>
        </div>
      </div>

      {/* Subtle Butter-Yellow Culinary & Music Ticker fused seamlessly beneath the image */}
      <div className="relative z-10 shrink-0 w-full bg-[#F4CE65] text-[#201A19] border-t border-[#F5B942]/70 py-3 overflow-hidden">
        <div className="flex w-max animate-editorial-marquee items-center">
          {[...MARQUEE_STRIP, ...MARQUEE_STRIP].map((item, idx) => (
            <button
              key={`${item.title}-${idx}`}
              type="button"
              onClick={onExploreFood}
              className="inline-flex items-center gap-2.5 mx-5 text-xs sm:text-sm font-bold tracking-[0.04em] whitespace-nowrap cursor-pointer hover:text-[#7A1215] transition-colors"
            >
              <span>{item.title}</span>
              <span className="text-[#7A1215] font-semibold">({item.sub})</span>
              <span aria-hidden="true" className="ml-2 text-[#34231F]/35">
                ·
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
