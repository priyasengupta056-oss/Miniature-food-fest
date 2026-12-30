import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  QrCode,
  Ticket,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CONCERT_ENQUIRY_TOPICS,
  CONCERT_NIGHTS,
  FestivalConfig,
  IMAGES,
  TICKET_HIGHLIGHTS,
} from '../data/festivalData';
import { CarnivalSignboard } from './CarnivalDecor';
import { Reveal, SafeEditorialImage } from './EditorialPrimitives';

interface ConcertEnquiriesAndTicketsProps {
  config: FestivalConfig;
  onNotifyMe: () => void;
}

export function ConcertEnquiriesAndTickets({
  config,
  onNotifyMe,
}: ConcertEnquiriesAndTicketsProps) {
  // Concert Enquiries State
  const [topic, setTopic] = useState<string>(CONCERT_ENQUIRY_TOPICS[0].id);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [night, setNight] = useState(CONCERT_NIGHTS[0].label);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<{
    name: string;
    topic: string;
    night: string;
  } | null>(null);

  // Tickets State
  const [showComingSoonNote, setShowComingSoonNote] = useState(false);

  const ticketsLive = config.ticketsLive && Boolean(config.ticketPartnerUrl.trim());

  const whatsappConcertUrl = buildWhatsAppUrl(
    config.whatsappNumber,
    `Namaskar! I have a Concert Enquiry for the Great Indian Miniature Food Festival Kolkata (March 2027) regarding: ${topic}.`,
  );

  const mailtoSubject = encodeURIComponent(
    `Concert Enquiry (${topic}) — Great Indian Miniature Food Festival 2027`,
  );

  const validateConcertForm = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (phone.replace(/[^0-9]/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 6) {
      nextErrors.message = 'Please share a few details about your concert enquiry.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  return (
    <>
      {/* CONCERT ENQUIRIES DESK */}
      <section
        id="concert-enquiries"
        className="bg-[#F6E9CE] text-[#1E0A08] border-b border-[#2A120E]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-6 sm:pb-8 border-b border-[#2A120E]/18">
              <div className="lg:col-span-8">
                <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#C51C1B]">
                  Dedicated Concert &amp; Live Stage Desk · {config.monthYear}
                </p>
                <h2 className="mt-2 font-editorial font-black text-[clamp(2rem,4.4vw,3.3rem)] leading-tight text-[#1E0A08]">
                  Concert Enquiries
                </h2>
              </div>
              <div className="lg:col-span-4">
                <p className="text-sm text-[#2A120E] leading-relaxed">
                  Artist management, live stage sponsorships, VIP group passes &amp; concert
                  production — Kolkata, {config.monthYear}.
                </p>
              </div>
            </div>
          </Reveal>

          {/* 4 Concert Enquiry Category Tabs */}
          <div
            role="tablist"
            aria-label="Concert Enquiry Type"
            className="mt-6 sm:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3"
          >
            {CONCERT_ENQUIRY_TOPICS.map((item) => {
              const active = topic === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setTopic(item.id);
                    setSubmitted(null);
                  }}
                  className={`text-left p-3 sm:p-4 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#F5B838] text-[#1E0A08] border-[#1E0A08]'
                      : 'bg-[#FFF8EC] text-[#1E0A08] border-[#2A120E]/20 hover:border-[#C51C1B]'
                  }`}
                >
                  <p className="font-editorial text-sm sm:text-lg font-bold leading-snug">
                    {item.shortLabel}
                  </p>
                  <p className="mt-1 text-[11px] sm:text-xs leading-relaxed text-[#2A120E]/85">
                    {item.caption}
                  </p>
                </button>
              );
            })}
          </div>

          <Reveal delayMs={60}>
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Coordination Info Column (Sunny Cream + Butter accents) */}
              <div className="lg:col-span-5 bg-[#FFF8EC] border border-[#2A120E]/20 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#C51C1B]">
                    {config.singersTotal} Singers · {config.durationDays} Musical Nights
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-bold text-[#1E0A08]">
                    Live Music &amp; Artist Coordination
                  </h3>
                  <p className="mt-2.5 text-sm text-[#2A120E] leading-relaxed">
                    Reach our Kolkata concert programming desk directly for performer
                    coordination, stage branding, or group passes.
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2 text-xs">
                    {[
                      'Night 1 · Gala',
                      'Night 2 · Folk',
                      'Night 3 · Melody',
                      'Night 4 · Live',
                      'Night 5 · Grand Finale',
                    ].map((label, idx) => (
                      <div
                        key={label}
                        className={`px-3 py-2 bg-[#F6E9CE] border border-[#2A120E]/18 text-[#1E0A08] font-bold text-center ${
                          idx === 4 ? 'col-span-2 bg-[#F5B838]/55' : ''
                        }`}
                      >
                        {label}
                      </div>
                    ))}
                  </div>

                  <dl className="mt-6 space-y-4 text-sm">
                    <div className="pt-4 border-t border-[#2A120E]/15">
                      <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#C51C1B]">
                        <Phone className="w-4 h-4" aria-hidden="true" />
                        <span>Concert Desk Hotline</span>
                      </dt>
                      <dd className="mt-1 font-bold tabular-nums text-[#1E0A08]">
                        {config.contactPhone}
                      </dd>
                    </div>
                    <div className="pt-4 border-t border-[#2A120E]/15">
                      <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#C51C1B]">
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Concert Enquiries Email</span>
                      </dt>
                      <dd className="mt-1 font-semibold break-all">
                        <a
                          href={`mailto:${config.contactEmail}?subject=${mailtoSubject}`}
                          className="text-[#1E0A08] hover:text-[#C51C1B] underline underline-offset-4"
                        >
                          {config.contactEmail}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 pt-5 border-t border-[#2A120E]/15">
                  <a
                    href={whatsappConcertUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-bold tracking-[0.06em] uppercase bg-[#F5B838] hover:bg-[#E0A324] text-[#1E0A08] border border-[#2A120E]/20 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Concert Desk</span>
                  </a>
                </div>
              </div>

              {/* Right Concert Enquiry Form */}
              <div className="lg:col-span-7 bg-[#FFF8EC] text-[#1E0A08] border border-[#2A120E]/20 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#2A120E]/18">
                  <div>
                    <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C51C1B]">
                      Selected Category
                    </p>
                    <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#1E0A08]">
                      {topic}
                    </h3>
                  </div>
                  <p className="text-xs font-bold text-[#2A120E]">Mar 2027 · Kolkata</p>
                </div>

                {submitted ? (
                  <div
                    role="status"
                    className="mt-6 p-6 bg-[#F6E9CE] border border-[#2A120E]/25"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-6 h-6 text-[#C51C1B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h4 className="font-editorial text-xl font-bold text-[#1E0A08]">
                          Namaskar, {submitted.name}! Concert Enquiry Received.
                        </h4>
                        <p className="mt-1.5 text-sm text-[#2A120E]">
                          Our live concert programming team in Kolkata will respond shortly
                          regarding <strong>{submitted.topic}</strong> ({submitted.night}).
                        </p>
                        <button
                          type="button"
                          onClick={() => setSubmitted(null)}
                          className="mt-5 px-5 py-2.5 text-xs font-bold tracking-[0.06em] uppercase bg-[#C51C1B] text-[#FFF8EC] hover:bg-[#9E1413] cursor-pointer transition-colors"
                        >
                          Send Another Concert Enquiry
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!validateConcertForm()) return;
                      setSubmitted({ name: name.trim(), topic, night });
                      setName('');
                      setPhone('');
                      setEmail('');
                      setOrg('');
                      setMessage('');
                      setErrors({});
                    }}
                    noValidate
                    className="mt-6 space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="concert-name"
                          className="block text-xs font-bold text-[#1E0A08]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="concert-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          className="mt-1.5 w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-[#FFF8EC] text-[#1E0A08] border border-[#2A120E]/30 focus:outline-2 focus:outline-[#C51C1B]"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs font-semibold text-[#C51C1B]">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="concert-phone"
                          className="block text-xs font-bold text-[#1E0A08]"
                        >
                          Phone / WhatsApp Number *
                        </label>
                        <input
                          id="concert-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98300 XXXXX"
                          className="mt-1.5 w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-[#FFF8EC] text-[#1E0A08] border border-[#2A120E]/30 focus:outline-2 focus:outline-[#C51C1B]"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs font-semibold text-[#C51C1B]">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="concert-email"
                          className="block text-xs font-bold text-[#1E0A08]"
                        >
                          Email Address *
                        </label>
                        <input
                          id="concert-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-[#FFF8EC] text-[#1E0A08] border border-[#2A120E]/30 focus:outline-2 focus:outline-[#C51C1B]"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs font-semibold text-[#C51C1B]">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="concert-org"
                          className="block text-xs font-bold text-[#1E0A08]"
                        >
                          Agency / Brand / Group Name
                        </label>
                        <input
                          id="concert-org"
                          type="text"
                          value={org}
                          onChange={(e) => setOrg(e.target.value)}
                          placeholder="Artist agency, sponsor or group"
                          className="mt-1.5 w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-[#FFF8EC] text-[#1E0A08] border border-[#2A120E]/30 focus:outline-2 focus:outline-[#C51C1B]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="concert-night"
                        className="block text-xs font-bold text-[#1E0A08]"
                      >
                        Preferred Concert Evening
                      </label>
                      <select
                        id="concert-night"
                        value={night}
                        onChange={(e) => setNight(e.target.value)}
                        className="mt-1.5 w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-[#FFF8EC] text-[#1E0A08] border border-[#2A120E]/30 focus:outline-2 focus:outline-[#C51C1B]"
                      >
                        {CONCERT_NIGHTS.map((n) => (
                          <option key={n.label} value={n.label}>
                            {n.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="concert-message"
                        className="block text-xs font-bold text-[#1E0A08]"
                      >
                        Concert Enquiry Details *
                      </label>
                      <textarea
                        id="concert-message"
                        rows={3}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share artist details, sponsorship interest, group size, or stage requirements..."
                        className="mt-1.5 w-full px-4 py-3 text-base sm:text-sm bg-[#FFF8EC] text-[#1E0A08] border border-[#2A120E]/30 focus:outline-2 focus:outline-[#C51C1B]"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs font-semibold text-[#C51C1B]">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 text-xs sm:text-sm font-bold tracking-[0.08em] uppercase bg-[#C51C1B] hover:bg-[#9E1413] text-[#FFF8EC] transition-colors cursor-pointer whitespace-nowrap"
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

      {/* FESTIVAL PASSES & TICKETS SECTION */}
      <section
        id="tickets"
        className="bg-[#FFF8EC] text-[#1E0A08] border-b border-[#2A120E]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
          <Reveal>
            <CarnivalSignboard
              kicker={`Festival Passes · ${config.monthYear}`}
              title="Your Entry to Five Nights"
              accent="of Happiness!"
              subtitle={config.ticketPriceNote}
              tone="maroon"
            />
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-8 sm:mt-10 overflow-hidden carnival-signboard-frame bg-[#F6E9CE]">
              <div aria-hidden="true" className="h-3 w-full carnival-tent-red-gold" />
              <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Pass Details */}
              <div className="lg:col-span-7 p-5 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C51C1B]">
                    {config.city} · {config.durationDays} Festive Nights
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-bold text-[#1E0A08]">
                    Food, Music &amp; Carnival Access
                  </h3>

                  <div className="mt-5 relative aspect-[16/10] sm:aspect-[16/8] overflow-hidden bg-[#FFF8EC] border border-[#2A120E]/15">
                    <SafeEditorialImage
                      src={IMAGES.miniPastriesPastel}
                      alt="Colourful miniature desserts and tasting treats showcased during five festive nights"
                      cursorLabel="Pass"
                    />
                  </div>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {TICKET_HIGHLIGHTS.map((item) => (
                      <div key={item.title} className="pt-3 border-t border-[#2A120E]/18">
                        <h4 className="font-editorial text-lg font-bold text-[#1E0A08]">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs sm:text-sm text-[#2A120E]/85">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-8 pt-4 border-t border-[#2A120E]/18 text-xs sm:text-sm text-[#2A120E]">
                  <strong className="text-[#1E0A08]">Official Ticket Partner:</strong>{' '}
                  {config.ticketPartnerName}
                </p>
              </div>

              {/* Right Authentic Perforated Carnival Admission Ticket Stub */}
              <div className="carnival-ticket-stub lg:col-span-5 bg-gradient-to-br from-[#F5B838] via-[#EFA828] to-[#D99416] text-[#240908] p-6 sm:p-10 flex flex-col justify-between border-t-2 lg:border-t-0 lg:border-l-2 border-dashed border-[#240908]/45">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-dashed border-[#240908]/35">
                    <div className="flex items-center gap-2 text-[#240908]">
                      <Ticket className="w-5 h-5 text-[#8A0F12]" aria-hidden="true" />
                      <span className="text-xs font-black tracking-[0.16em] uppercase">
                        Carnival Entry Pass
                      </span>
                    </div>
                    <QrCode className="w-6 h-6 text-[#240908]" aria-hidden="true" />
                  </div>

                  <div className="mt-8">
                    <p className="text-[11px] font-black tracking-[0.16em] uppercase text-[#8A0F12]">
                      Admit One · City Square Ground
                    </p>
                    <p className="mt-1 font-editorial text-3xl sm:text-4xl font-black text-[#240908]">
                      {ticketsLive ? 'Booking Live Now' : 'Tickets Coming Soon'}
                    </p>
                    <p className="mt-3 text-sm font-semibold text-[#2A120E] leading-relaxed">
                      {ticketsLive
                        ? 'Book your digital QR pass on our official partner portal.'
                        : 'Online QR-code bookings & affordable family prices will be announced shortly.'}
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  {ticketsLive ? (
                    <a
                      href={config.ticketPartnerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-4 text-xs sm:text-sm font-black tracking-[0.08em] uppercase bg-[#8A0F12] hover:bg-[#C51C1B] text-[#FFF8EC] silk-shimmer-btn transition-colors whitespace-nowrap shadow-md"
                    >
                      <span>Book Tickets</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowComingSoonNote(true)}
                      className="w-full min-h-[48px] inline-flex items-center justify-center px-6 py-4 text-xs sm:text-sm font-black tracking-[0.08em] uppercase bg-[#8A0F12] hover:bg-[#C51C1B] text-[#FFF8EC] silk-shimmer-btn transition-colors whitespace-nowrap cursor-pointer shadow-md"
                    >
                      Book Tickets
                    </button>
                  )}

                  {showComingSoonNote && !ticketsLive && (
                    <div
                      role="status"
                      className="p-4 bg-[#FFF8EC] border border-[#2A120E]/25 text-xs sm:text-sm"
                    >
                      <p className="font-bold text-[#C51C1B]">Tickets Coming Soon!</p>
                      <p className="mt-1 text-[#2A120E]">
                        Register below to get notified the moment bookings open.
                      </p>
                      <button
                        type="button"
                        onClick={onNotifyMe}
                        className="mt-3 text-xs font-bold text-[#1E0A08] underline underline-offset-4 hover:text-[#C51C1B] cursor-pointer"
                      >
                        Get Ticket Release Alert →
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
