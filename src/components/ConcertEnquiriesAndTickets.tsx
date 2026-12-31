import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Music,
  Ticket,
} from 'lucide-react';
import {
  BOOKING_STEPS,
  CONCERT_ENQUIRY_TOPICS,
  FestivalConfig,
  TICKET_HIGHLIGHTS,
} from '../data/festivalData';
import { Reveal } from './EditorialPrimitives';

interface ConcertEnquiriesAndTicketsProps {
  config: FestivalConfig;
  onNotifyMe: () => void;
}

export function ConcertEnquiriesAndTickets({
  config,
  onNotifyMe,
}: ConcertEnquiriesAndTicketsProps) {
  const [selectedTopic, setSelectedTopic] = useState<string>(CONCERT_ENQUIRY_TOPICS[0].id);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleConcertSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setSubmitted(true);
    setName('');
    setContact('');
    setDetails('');
  };

  return (
    <>
      {/* CONCERT ENQUIRIES */}
      <section
        id="concert-enquiries"
        className="bg-[#F5E8CC] text-[#2B1C16] border-b border-[#2B1C16]/14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.18em] uppercase text-[#C93635]">
                  <Music className="w-4 h-4" aria-hidden="true" />
                  <span>Concert &amp; Artist Desk</span>
                </p>
                <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-black text-[#2B1C16] leading-tight">
                  Stage, Artist &amp; Production Enquiries
                </h2>
                <p className="mt-3 text-sm text-[#4A3329] leading-relaxed">
                  Reach our live programming desk regarding performer bookings, sound &amp; stage
                  production, or corporate group music hospitality.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                  {CONCERT_ENQUIRY_TOPICS.map((topic) => {
                    const active = selectedTopic === topic.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => {
                          setSelectedTopic(topic.id);
                          setSubmitted(false);
                        }}
                        className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#2B1C16] text-[#F8EEDB] border-[#2B1C16]'
                            : 'bg-[#F8EEDB] text-[#2B1C16] border-[#2B1C16]/16 hover:border-[#C93635]'
                        }`}
                      >
                        <p className="text-xs font-extrabold uppercase tracking-[0.08em]">
                          {topic.shortLabel}
                        </p>
                        <p
                          className={`mt-0.5 text-xs ${
                            active ? 'text-[#F4D77E]' : 'text-[#4A3329]'
                          }`}
                        >
                          {topic.caption}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#F8EEDB] border border-[#2B1C16]/18 rounded-2xl p-6 sm:p-8 shadow-sm">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#BD6845]">
                  Topic: {selectedTopic}
                </p>

                {submitted ? (
                  <div className="mt-5 p-6 rounded-xl bg-[#F5E8CC] border border-[#286B50]/35 flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#286B50] shrink-0" />
                    <div>
                      <h3 className="font-editorial text-xl font-bold text-[#2B1C16]">
                        Concert enquiry noted
                      </h3>
                      <p className="mt-1 text-sm text-[#4A3329]">
                        Our programming coordinator will get back to you regarding {selectedTopic}.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-4 px-4 py-2 rounded-lg bg-[#2B1C16] text-[#F8EEDB] text-xs font-bold uppercase tracking-[0.08em] cursor-pointer"
                      >
                        Send Another Note
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleConcertSubmit} className="mt-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="concert-name"
                          className="block text-xs font-bold text-[#2B1C16]"
                        >
                          Full Name / Organisation *
                        </label>
                        <input
                          id="concert-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name or agency"
                          className="mt-1.5 w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#F5E8CC]/60 border border-[#2B1C16]/25 text-sm text-[#2B1C16] focus:outline-2 focus:outline-[#C93635]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="concert-contact"
                          className="block text-xs font-bold text-[#2B1C16]"
                        >
                          Phone or Email *
                        </label>
                        <input
                          id="concert-contact"
                          type="text"
                          required
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="+91... or email@domain.com"
                          className="mt-1.5 w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#F5E8CC]/60 border border-[#2B1C16]/25 text-sm text-[#2B1C16] focus:outline-2 focus:outline-[#C93635]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="concert-details"
                        className="block text-xs font-bold text-[#2B1C16]"
                      >
                        Brief Details
                      </label>
                      <textarea
                        id="concert-details"
                        rows={3}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="Share requirements, availability, or collaboration idea…"
                        className="mt-1.5 w-full px-4 py-2.5 rounded-lg bg-[#F5E8CC]/60 border border-[#2B1C16]/25 text-sm text-[#2B1C16] focus:outline-2 focus:outline-[#C93635]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="min-h-[48px] px-7 py-3 rounded-lg bg-[#C93635] hover:bg-[#a62928] text-[#F8EEDB] text-xs font-extrabold uppercase tracking-[0.08em] transition-colors cursor-pointer"
                    >
                      Submit Concert Enquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TICKETS & HOW TO BOOK — Selective Liquid Glass Ticket Card */}
      <section
        id="tickets"
        className="bg-[#F8EEDB] text-[#2B1C16] border-b border-[#2B1C16]/14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Liquid Glass Ticket Stub */}
            <div className="lg:col-span-5 liquid-glass-warm rounded-3xl p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#C93635]">
                  <Ticket className="w-4 h-4" aria-hidden="true" />
                  <span>Festival Passes</span>
                </div>
                <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-black text-[#2B1C16] leading-tight">
                  {config.ticketsLive ? 'Tickets Are Now Live' : 'Passes Opening Soon'}
                </h2>
                <p className="mt-3 text-sm text-[#4A3329] leading-relaxed">
                  {config.ticketPriceNote}. {config.datesStatus}.
                </p>

                <div className="mt-6 pt-5 border-t border-dashed border-[#2B1C16]/30 space-y-2 text-xs sm:text-sm font-medium text-[#2B1C16]">
                  <p>
                    <strong className="font-bold">Partner:</strong> {config.ticketPartnerName}
                  </p>
                  <p>
                    <strong className="font-bold">Venue:</strong>{' '}
                    {config.venueName.split('(')[0].trim()}, New Town
                  </p>
                </div>
              </div>

              <div className="mt-7">
                {config.ticketsLive && config.ticketPartnerUrl ? (
                  <a
                    href={config.ticketPartnerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#C93635] hover:bg-[#a62928] text-[#F8EEDB] text-xs font-extrabold uppercase tracking-[0.08em] transition-colors"
                  >
                    <span>Book on Official Partner</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onNotifyMe}
                    className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#C93635] hover:bg-[#a62928] text-[#F8EEDB] text-xs font-extrabold uppercase tracking-[0.08em] transition-colors cursor-pointer"
                  >
                    <span>Notify Me When Tickets Open</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Right: 3-Step Booking Process & Highlights */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {BOOKING_STEPS.map((s) => (
                  <div
                    key={s.step}
                    className="bg-[#F5E8CC] border border-[#2B1C16]/16 rounded-2xl p-5"
                  >
                    <span className="font-editorial text-2xl font-black text-[#C93635] tabular-nums">
                      {s.step}
                    </span>
                    <h3 className="mt-2 font-editorial text-lg font-bold text-[#2B1C16] leading-snug">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#4A3329] leading-relaxed">{s.detail}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TICKET_HIGHLIGHTS.map((h) => (
                  <div
                    key={h.title}
                    className="p-4 rounded-xl bg-[#F5E8CC]/65 border border-[#2B1C16]/14 flex items-start gap-3"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#286B50] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold text-[#2B1C16]">{h.title}</p>
                      <p className="text-xs text-[#4A3329] mt-0.5">{h.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
