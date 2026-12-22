import { useState, type FormEvent } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { buildMapsUrl, FestivalConfig } from '../data/festivalData';

interface OrganizerEditorModalProps {
  config: FestivalConfig;
  onSave: (next: FestivalConfig) => void;
  onReset: () => void;
  onClose: () => void;
}

export function OrganizerEditorModal({
  config,
  onSave,
  onReset,
  onClose,
}: OrganizerEditorModalProps) {
  const [draft, setDraft] = useState<FestivalConfig>(config);
  const [tab, setTab] = useState<'general' | 'artists'>('general');

  const updateSinger = (
    idx: number,
    field: 'name' | 'genre' | 'photoUrl',
    value: string,
  ) => {
    setDraft((prev) => ({
      ...prev,
      singers: prev.singers.map((s, i) => (i === idx ? { ...s, [field]: value } : s)),
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="organizer-editor-title"
      className="fixed inset-0 z-[80] bg-[#201A19]/80 flex items-center justify-center p-3 sm:p-5"
    >
      <div className="bg-[#FFF9EE] text-[#201A19] border-2 border-[#34231F] w-full max-w-3xl max-h-[92dvh] flex flex-col shadow-2xl">
        <div className="px-5 sm:px-6 py-4 bg-[#F5EBD6] border-b border-[#34231F]/20 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h2
              id="organizer-editor-title"
              className="font-editorial text-xl font-bold text-[#201A19]"
            >
              Update Festival Placeholders
            </h2>
            <p className="text-xs text-[#34231F]/80 mt-0.5">
              Edit venue, Google Maps destination, ticketing link, contacts, and the{' '}
              {draft.singers.length} singer profiles as announcements are finalised.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center border border-[#34231F]/25 text-[#201A19] hover:bg-[#34231F] hover:text-[#FFF9EE] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 sm:px-6 py-3 flex flex-wrap gap-2 border-b border-[#34231F]/15 bg-[#FFF9EE]">
          <button
            type="button"
            onClick={() => setTab('general')}
            className={`min-h-[40px] px-4 py-2 text-xs font-bold border cursor-pointer transition-colors ${
              tab === 'general'
                ? 'bg-[#201A19] text-[#F4CE65] border-[#201A19]'
                : 'bg-[#F5EBD6] text-[#34231F] border-[#34231F]/20'
            }`}
          >
            Venue, Tickets &amp; Contact
          </button>
          <button
            type="button"
            onClick={() => setTab('artists')}
            className={`min-h-[40px] px-4 py-2 text-xs font-bold border cursor-pointer transition-colors ${
              tab === 'artists'
                ? 'bg-[#201A19] text-[#F4CE65] border-[#201A19]'
                : 'bg-[#F5EBD6] text-[#34231F] border-[#34231F]/20'
            }`}
          >
            {draft.singers.length} Concert Artists
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
          {tab === 'general' ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#201A19]">
                    Confirmed Venue Display Name
                  </label>
                  <input
                    type="text"
                    value={draft.venueName}
                    onChange={(e) => setDraft({ ...draft, venueName: e.target.value })}
                    className="mt-1.5 w-full min-h-[42px] px-3 py-2 text-base sm:text-sm border border-[#34231F]/30 bg-[#FFF9EE]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#201A19]">
                    Google Maps Destination (Editable)
                  </label>
                  <input
                    type="text"
                    value={draft.mapsDestination}
                    onChange={(e) => setDraft({ ...draft, mapsDestination: e.target.value })}
                    className="mt-1.5 w-full min-h-[42px] px-3 py-2 text-base sm:text-sm border border-[#34231F]/30 bg-[#FFF9EE]"
                  />
                  <p className="mt-1 text-[11px] text-[#34231F]/70 break-all">
                    Link: {buildMapsUrl(draft.mapsDestination)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#201A19]">
                    Event Dates &amp; Timings Text
                  </label>
                  <input
                    type="text"
                    value={draft.datesStatus}
                    onChange={(e) => setDraft({ ...draft, datesStatus: e.target.value })}
                    className="mt-1.5 w-full min-h-[42px] px-3 py-2 text-base sm:text-sm border border-[#34231F]/30 bg-[#FFF9EE]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#201A19]">
                    Official Ticket Partner Name
                  </label>
                  <input
                    type="text"
                    value={draft.ticketPartnerName}
                    onChange={(e) => setDraft({ ...draft, ticketPartnerName: e.target.value })}
                    className="mt-1.5 w-full min-h-[42px] px-3 py-2 text-base sm:text-sm border border-[#34231F]/30 bg-[#FFF9EE]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block text-xs font-bold text-[#201A19]">
                    Official Ticket Booking Website URL
                  </label>
                  <input
                    type="url"
                    value={draft.ticketPartnerUrl}
                    onChange={(e) => setDraft({ ...draft, ticketPartnerUrl: e.target.value })}
                    placeholder="https://tickets.example.com/..."
                    className="mt-1.5 w-full min-h-[42px] px-3 py-2 text-base sm:text-sm border border-[#34231F]/30 bg-[#FFF9EE]"
                  />
                </div>
                <label className="flex items-center gap-2.5 text-base sm:text-sm font-medium text-[#201A19] pt-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={draft.ticketsLive}
                    onChange={(e) => setDraft({ ...draft, ticketsLive: e.target.checked })}
                    className="w-4 h-4 accent-[#EF624B]"
                  />
                  <span>Activate Ticket Booking Portal (Live)</span>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#34231F]/15">
                <div>
                  <label className="block text-xs font-bold text-[#201A19]">Contact Phone</label>
                  <input
                    type="text"
                    value={draft.contactPhone}
                    onChange={(e) => setDraft({ ...draft, contactPhone: e.target.value })}
                    className="mt-1.5 w-full min-h-[42px] px-3 py-2 text-base sm:text-sm border border-[#34231F]/30 bg-[#FFF9EE]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#201A19]">Official Email</label>
                  <input
                    type="email"
                    value={draft.contactEmail}
                    onChange={(e) => setDraft({ ...draft, contactEmail: e.target.value })}
                    className="mt-1.5 w-full min-h-[42px] px-3 py-2 text-base sm:text-sm border border-[#34231F]/30 bg-[#FFF9EE]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#201A19]">
                    WhatsApp Number (digits)
                  </label>
                  <input
                    type="text"
                    value={draft.whatsappNumber}
                    onChange={(e) => setDraft({ ...draft, whatsappNumber: e.target.value })}
                    className="mt-1.5 w-full min-h-[42px] px-3 py-2 text-base sm:text-sm border border-[#34231F]/30 bg-[#FFF9EE]"
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-3">
              {draft.singers.map((singer, idx) => (
                <div
                  key={singer.id}
                  className="p-4 bg-[#F5EBD6] border border-[#34231F]/20 grid grid-cols-1 sm:grid-cols-3 gap-3"
                >
                  <div>
                    <label className="block text-[11px] font-bold text-[#EF624B]">
                      {singer.slotLabel} — Artist Name
                    </label>
                    <input
                      type="text"
                      value={singer.name}
                      onChange={(e) => updateSinger(idx, 'name', e.target.value)}
                      className="mt-1 w-full min-h-[40px] px-3 py-2 text-base sm:text-sm bg-[#FFF9EE] border border-[#34231F]/25"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#201A19]">
                      Music Genre
                    </label>
                    <input
                      type="text"
                      value={singer.genre}
                      onChange={(e) => updateSinger(idx, 'genre', e.target.value)}
                      className="mt-1 w-full min-h-[40px] px-3 py-2 text-base sm:text-sm bg-[#FFF9EE] border border-[#34231F]/25"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#201A19]">
                      Photo URL (optional)
                    </label>
                    <input
                      type="url"
                      value={singer.photoUrl ?? ''}
                      onChange={(e) => updateSinger(idx, 'photoUrl', e.target.value)}
                      placeholder="https://..."
                      className="mt-1 w-full min-h-[40px] px-3 py-2 text-base sm:text-sm bg-[#FFF9EE] border border-[#34231F]/25"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="pt-4 border-t border-[#34231F]/18 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-[#34231F] border border-[#34231F]/30 hover:bg-[#F5EBD6] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Defaults</span>
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] px-5 py-2.5 text-xs font-bold text-[#201A19] border border-[#34231F]/30 hover:bg-[#F5EBD6] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[42px] px-6 py-2.5 text-xs font-bold tracking-[0.06em] uppercase bg-[#EF624B] hover:bg-[#d9513b] text-[#FFF9EE] cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
