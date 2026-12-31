import { useCallback, useState } from 'react';
import { ChefHat, MapPin, Navigation, Ticket, Utensils } from 'lucide-react';
import {
  buildMapsUrl,
  ContactTopic,
  FestivalConfig,
  loadConfig,
  resetConfig,
  saveConfig,
} from './data/festivalData';
import { CustomCursor } from './components/EditorialPrimitives';
import {
  GlobalSunsetScrollLayer,
  PortalZoomProvider,
  SunsetScrollBand,
  usePortalZoom,
} from './components/MotionEffects';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EditorialIntroAndHighlights } from './components/EditorialIntroAndHighlights';
import { AllIndiaFlavoursSection } from './components/AllIndiaFlavoursSection';
import { FoodUniverseSection } from './components/FoodUniverseSection';
import { CookingClassesSection } from './components/CookingClassesSection';
import { CarnivalExperienceSection } from './components/CarnivalExperienceSection';
import { ConcertAndScheduleSection } from './components/ConcertAndScheduleSection';
import { ConcertEnquiriesAndTickets } from './components/ConcertEnquiriesAndTickets';
import { SponsorsAndGroundPlan } from './components/SponsorsAndGroundPlan';
import { HowToReachSection } from './components/HowToReachSection';
import { VenueContactFooter } from './components/VenueContactFooter';
import { OrganizerEditorModal } from './components/OrganizerEditorModal';

function FestivalAppShell() {
  const [config, setConfig] = useState<FestivalConfig>(() => loadConfig());
  const [activeEnquiryType, setActiveEnquiryType] = useState<ContactTopic>(
    'Food Stall Registration',
  );
  const [editorOpen, setEditorOpen] = useState(false);
  const { navigateWithPortal } = usePortalZoom();

  const handleSaveConfig = useCallback((next: FestivalConfig) => {
    setConfig(next);
    saveConfig(next);
  }, []);

  const handleResetConfig = useCallback(() => {
    const fresh = resetConfig();
    setConfig(fresh);
  }, []);

  const openContactWithTopic = useCallback(
    (topic: ContactTopic) => {
      setActiveEnquiryType(topic);
      navigateWithPortal('contact', { color: '#C93635', label: topic });
    },
    [navigateWithPortal],
  );

  const handleBookTickets = useCallback(
    () => navigateWithPortal('tickets', { color: '#E9AE32', label: 'Festival Passes' }),
    [navigateWithPortal],
  );
  const handleExploreFood = useCallback(
    () => navigateWithPortal('food-gallery', { color: '#E9AE32', label: 'Discover Food' }),
    [navigateWithPortal],
  );
  const handleDiscoverConcert = useCallback(
    () => navigateWithPortal('concert', { color: '#2B1C16', label: 'Live Concert' }),
    [navigateWithPortal],
  );
  const handleCookingClasses = useCallback(
    () => navigateWithPortal('cooking-classes', { color: '#286B50', label: 'Cooking Classes' }),
    [navigateWithPortal],
  );
  const handleConcertEnquiry = useCallback(
    () => navigateWithPortal('concert-enquiries', { color: '#BD6845', label: 'Concert Enquiries' }),
    [navigateWithPortal],
  );
  const handleVenueJump = useCallback(
    () => navigateWithPortal('how-to-reach', { color: '#C93635', label: 'Get Directions' }),
    [navigateWithPortal],
  );
  const handleStallRegistration = useCallback(
    () => openContactWithTopic('Food Stall Registration'),
    [openContactWithTopic],
  );
  const handleCookingEnquiry = useCallback(
    () => openContactWithTopic('Cooking Class Enquiry'),
    [openContactWithTopic],
  );
  const handleSponsorEnquiry = useCallback(
    () => openContactWithTopic('Sponsorship Opportunities'),
    [openContactWithTopic],
  );
  const handleNotifyMe = useCallback(
    () => openContactWithTopic('General Visitor Support'),
    [openContactWithTopic],
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F5E8CC] text-[#2B1C16] flex flex-col">
      <GlobalSunsetScrollLayer />
      <CustomCursor />
      <Navbar onBookTickets={handleBookTickets} />

      <main className="flex-1 min-w-0">
        <HeroSection
          config={config}
          onExploreFood={handleExploreFood}
          onDiscoverConcert={handleDiscoverConcert}
          onCookingClasses={handleCookingClasses}
          onFindUs={handleVenueJump}
        />

        <EditorialIntroAndHighlights config={config} />

        <AllIndiaFlavoursSection />

        {/* SUNSET SCROLL: Daylight ivory -> golden-hour warmth */}
        <SunsetScrollBand mode="day-to-gold">
          <FoodUniverseSection onStallRegistration={handleStallRegistration} />
          <CookingClassesSection onCookingEnquiry={handleCookingEnquiry} />
        </SunsetScrollBand>

        {/* SUNSET SCROLL: Golden hour -> warm evening dusk */}
        <SunsetScrollBand mode="gold-to-dusk">
          <CarnivalExperienceSection />
          <ConcertAndScheduleSection
            config={config}
            onConcertEnquiry={handleConcertEnquiry}
          />
        </SunsetScrollBand>

        <ConcertEnquiriesAndTickets config={config} onNotifyMe={handleNotifyMe} />

        <SponsorsAndGroundPlan onSponsorEnquiry={handleSponsorEnquiry} />

        <HowToReachSection config={config} />

        <VenueContactFooter
          config={config}
          activeEnquiryType={activeEnquiryType}
          onChangeEnquiryType={setActiveEnquiryType}
          onOpenOrganizerEditor={() => setEditorOpen(true)}
        />
      </main>

      {/* Phone-first thumb-friendly bottom quick-action bar */}
      {!editorOpen && (
        <nav
          aria-label="Mobile Quick Actions"
          className="sm:hidden fixed bottom-0 inset-x-0 z-40 liquid-glass border-t border-[#2B1C16]/18 px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] grid grid-cols-5 gap-1"
        >
          <button
            type="button"
            onClick={handleExploreFood}
            className="min-h-[44px] inline-flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold text-[#2B1C16] bg-[#F8EEDB]/85 border border-[#2B1C16]/16 rounded-lg cursor-pointer"
          >
            <Utensils className="w-3.5 h-3.5 text-[#C93635]" aria-hidden="true" />
            <span>Food</span>
          </button>
          <button
            type="button"
            onClick={handleCookingClasses}
            className="min-h-[44px] inline-flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold text-[#2B1C16] bg-[#F8EEDB]/85 border border-[#2B1C16]/16 rounded-lg cursor-pointer"
          >
            <ChefHat className="w-3.5 h-3.5 text-[#286B50]" aria-hidden="true" />
            <span>Classes</span>
          </button>
          <button
            type="button"
            onClick={handleVenueJump}
            className="min-h-[44px] inline-flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold text-[#2B1C16] bg-[#F8EEDB]/85 border border-[#2B1C16]/16 rounded-lg cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-[#C93635]" aria-hidden="true" />
            <span>Map</span>
          </button>
          <a
            href={buildMapsUrl(config.mapsDestination)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex flex-col items-center justify-center gap-0.5 text-[10px] font-extrabold text-[#2B1C16] bg-[#F4D77E] border border-[#2B1C16]/20 rounded-lg"
          >
            <Navigation className="w-3.5 h-3.5 text-[#C93635]" aria-hidden="true" />
            <span>Go</span>
          </a>
          <button
            type="button"
            onClick={handleBookTickets}
            className="min-h-[44px] inline-flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold text-[#F8EEDB] bg-[#C93635] hover:bg-[#a62928] rounded-lg cursor-pointer"
          >
            <Ticket className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Passes</span>
          </button>
        </nav>
      )}

      {editorOpen && (
        <OrganizerEditorModal
          config={config}
          onSave={handleSaveConfig}
          onReset={handleResetConfig}
          onClose={() => setEditorOpen(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <PortalZoomProvider>
      <FestivalAppShell />
    </PortalZoomProvider>
  );
}
