import { useCallback, useState } from 'react';
import { MapPin, Ticket, Utensils } from 'lucide-react';
import {
  ContactTopic,
  FestivalConfig,
  loadConfig,
  resetConfig,
  saveConfig,
} from './data/festivalData';
import { CustomCursor } from './components/EditorialPrimitives';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EditorialIntroAndHighlights } from './components/EditorialIntroAndHighlights';
import { AllIndiaFlavoursSection } from './components/AllIndiaFlavoursSection';
import { FoodUniverseSection } from './components/FoodUniverseSection';
import { ConcertAndScheduleSection } from './components/ConcertAndScheduleSection';
import { ConcertEnquiriesAndTickets } from './components/ConcertEnquiriesAndTickets';
import { VenueContactFooter } from './components/VenueContactFooter';
import { OrganizerEditorModal } from './components/OrganizerEditorModal';

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function App() {
  const [config, setConfig] = useState<FestivalConfig>(() => loadConfig());
  const [activeEnquiryType, setActiveEnquiryType] = useState<ContactTopic>(
    'Food Stall Registration',
  );
  const [editorOpen, setEditorOpen] = useState(false);

  const handleSaveConfig = useCallback((next: FestivalConfig) => {
    setConfig(next);
    saveConfig(next);
  }, []);

  const handleResetConfig = useCallback(() => {
    const fresh = resetConfig();
    setConfig(fresh);
  }, []);

  const openContactWithTopic = useCallback((topic: ContactTopic) => {
    setActiveEnquiryType(topic);
    scrollToSection('contact');
  }, []);

  const handleBookTickets = useCallback(() => scrollToSection('tickets'), []);
  const handleExploreFood = useCallback(() => scrollToSection('food-gallery'), []);
  const handleDiscoverConcert = useCallback(() => scrollToSection('concert'), []);
  const handleConcertEnquiry = useCallback(() => scrollToSection('concert-enquiries'), []);
  const handleVenueJump = useCallback(() => scrollToSection('how-to-reach'), []);
  const handleStallRegistration = useCallback(
    () => openContactWithTopic('Food Stall Registration'),
    [openContactWithTopic],
  );
  const handleNotifyMe = useCallback(
    () => openContactWithTopic('General Visitor Support'),
    [openContactWithTopic],
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FFF9EE] text-[#201A19] flex flex-col">
      <CustomCursor />
      <Navbar onBookTickets={handleBookTickets} />

      <main className="flex-1 min-w-0">
        <HeroSection
          config={config}
          onExploreFood={handleExploreFood}
          onDiscoverConcert={handleDiscoverConcert}
          onBookTickets={handleBookTickets}
        />

        <EditorialIntroAndHighlights config={config} />

        <AllIndiaFlavoursSection />

        <FoodUniverseSection onStallRegistration={handleStallRegistration} />

        <ConcertAndScheduleSection
          config={config}
          onConcertEnquiry={handleConcertEnquiry}
        />

        <ConcertEnquiriesAndTickets config={config} onNotifyMe={handleNotifyMe} />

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
          className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FFF9EE]/95 backdrop-blur-md border-t border-[#34231F]/20 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] grid grid-cols-3 gap-2 shadow-[0_-4px_20px_rgba(32,26,25,0.08)]"
        >
          <button
            type="button"
            onClick={handleExploreFood}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-2 py-2 text-xs font-bold text-[#201A19] bg-[#F5EBD6] border border-[#34231F]/20 cursor-pointer"
          >
            <Utensils className="w-3.5 h-3.5 text-[#EF624B] shrink-0" aria-hidden="true" />
            <span>Stalls</span>
          </button>
          <button
            type="button"
            onClick={handleVenueJump}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-2 py-2 text-xs font-bold text-[#201A19] bg-[#F5EBD6] border border-[#34231F]/20 cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5 text-[#EF624B] shrink-0" aria-hidden="true" />
            <span>Venue</span>
          </button>
          <button
            type="button"
            onClick={handleBookTickets}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-2 py-2 text-xs font-bold text-[#FFF9EE] bg-[#EF624B] cursor-pointer"
          >
            <Ticket className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Tickets</span>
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
