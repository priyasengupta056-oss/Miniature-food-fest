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
        className="bg-[#F5EBD6] text-[#201A19] border-b border-[#34231F]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-6 sm:pb-8 border-b border-[#34231F]/18">
              <div className="lg:col-span-8">
                <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#EF624B]">
                  Dedicated Concert &amp; Live Stage Desk · {config.monthYear}
                </p>
                <h2 className="mt-2 font-editorial font-black text-[clamp(2rem,4.4vw,3.3rem)] leading-tight text-[#201A19]">
                  Concert Enquiries
                </h2>
              </div>
              <div className="lg:col-span-4">
                <p className="text-sm text-[#34231F] leading-relaxed">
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
                      ? 'bg-[#F4CE65] text-[#201A19] border-[#201A19]'
                      : 'bg-[#FFF9EE] text-[#201A19] border-[#34231F]/20 hover:border-[#EF624B]'
                  }`}
                >
                  <p className="font-editorial text-sm sm:text-lg font-bold leading-snug">
                    {item.shortLabel}
                  </p>
                  <p className="mt-1 text-[11px] sm:text-xs leading-relaxed text-[#34231F]/85">
                    {item.caption}
                  </p>
                </button>
              );
            })}
          </div>

          <Reveal delayMs={60}>
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Coordination Info Column (Sunny Cream + Butter accents) */}
              <div className="lg:col-span-5 bg-[#FFF9EE] border border-[#34231F]/20 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#EF624B]">
                    {config.singersTotal} Singers · {config.durationDays} Musical Nights
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-bold text-[#201A19]">
                    Live Music &amp; Artist Coordination
                  </h3>
                  <p className="mt-2.5 text-sm text-[#34231F] leading-relaxed">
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
                        className={`px-3 py-2 bg-[#F5EBD6] border border-[#34231F]/18 text-[#201A19] font-bold text-center ${
                          idx === 4 ? 'col-span-2 bg-[#F4CE65]/55' : ''
                        }`}
                      >
                        {label}
                      </div>
                    ))}
                  </div>

                  <dl className="mt-6 space-y-4 text-sm">
                    <div className="pt-4 border-t border-[#34231F]/15">
                      <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#EF624B]">
                        <Phone className="w-4 h-4" aria-hidden="true" />
                        <span>Concert Desk Hotline</span>
                      </dt>
                      <dd className="mt-1 font-bold tabular-nums text-[#201A19]">
                        {config.contactPhone}
                      </dd>
                    </div>
                    <div className="pt-4 border-t border-[#34231F]/15">
                      <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#EF624B]">
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Concert Enquiries Email</span>
                      </dt>
                      <dd className="mt-1 font-semibold break-all">
                        <a
                          href={`mailto:${config.contactEmail}?subject=${mailtoSubject}`}
                          className="text-[#201A19] hover:text-[#EF624B] underline underline-offset-4"
                        >
                          {config.contactEmail}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 pt-5 border-t border-[#34231F]/15">
                  <a
                    href={whatsappConcertUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-bold tracking-[0.06em] uppercase bg-[#F4CE65] hover:bg-[#e5be53] text-[#201A19] border border-[#34231F]/20 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Concert Desk</span>
                  </a>
                </div>
              </div>

              {/* Right Concert Enquiry Form */}
              <div className="lg:col-span-7 bg-[#FFF9EE] text-[#201A19] border border-[#34231F]/20 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#34231F]/18">
                  <div>
                    <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#EF624B]">
                      Selected Category
                    </p>
                    <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#201A19]">
                      {topic}
                    </h3>
                  </div>
                  <p className="text-xs font-bold text-[#34231F]">Mar 2027 · Kolkata</p>
                </div>

                {submitted ? (
                  <div
                    role="status"
                    className="mt-6 p-6 bg-[#F5EBD6] border border-[#34231F]/25"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-6 h-6 text-[#EF624B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h4 className="font-editorial text-xl font-bold text-[#201A19]">
                          Namaskar, {submitted.name}! Concert Enquiry Received.
                        </h4>
                        <p className="mt-1.5 text-sm text-[#34231F]">
                          Our live concert programming team in Kolkata will respond shortly
                          regarding <strong>{submitted.topic}</strong> ({submitted.night}).
                        </p>
                        <button
                          type="button"
                          onClick={() => setSubmitted(null)}
                          className="mt-5 px-5 py-2.5 text-xs font-bold tracking-[0.06em] uppercase bg-[#EF624B] text-[#FFF9EE] hover:bg-[#d9513b] cursor-pointer transition-colors"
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
                          className="block text-xs font-bold text-[#201A19]"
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
                          className="mt-1.5 w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-[#FFF9EE] text-[#201A19] border border-[#34231F]/30 focus:outline-2 focus:outline-[#EF624B]"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs font-semibold text-[#EF624B]">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="concert-phone"
                          className="block text-xs font-bold text-[#201A19]"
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
                          className="mt-1.5 w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-[#FFF9EE] text-[#201A19] border border-[#34231F]/30 focus:outline-2 focus:outline-[#EF624B]"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs font-semibold text-[#EF624B]">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="concert-email"
                          className="block text-xs font-bold text-[#201A19]"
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
                          className="mt-1.5 w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-[#FFF9EE] text-[#201A19] border border-[#34231F]/30 focus:outline-2 focus:outline-[#EF624B]"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs font-semibold text-[#EF624B]">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="concert-org"
                          className="block text-xs font-bold text-[#201A19]"
                        >
                          Agency / Brand / Group Name
                        </label>
                        <input
                          id="concert-org"
                          type="text"
                          value={org}
                          onChange={(e) => setOrg(e.target.value)}
                          placeholder="Artist agency, sponsor or group"
                          className="mt-1.5 w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-[#FFF9EE] text-[#201A19] border border-[#34231F]/30 focus:outline-2 focus:outline-[#EF624B]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="concert-night"
                        className="block text-xs font-bold text-[#201A19]"
                      >
                        Preferred Concert Evening
                      </label>
                      <select
                        id="concert-night"
                        value={night}
                        onChange={(e) => setNight(e.target.value)}
                        className="mt-1.5 w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-[#FFF9EE] text-[#201A19] border border-[#34231F]/30 focus:outline-2 focus:outline-[#EF624B]"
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
                        className="block text-xs font-bold text-[#201A19]"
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
                        className="mt-1.5 w-full px-4 py-3 text-base sm:text-sm bg-[#FFF9EE] text-[#201A19] border border-[#34231F]/30 focus:outline-2 focus:outline-[#EF624B]"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs font-semibold text-[#EF624B]">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 text-xs sm:text-sm font-bold tracking-[0.08em] uppercase bg-[#EF624B] hover:bg-[#d9513b] text-[#FFF9EE] transition-colors cursor-pointer whitespace-nowrap"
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
        className="bg-[#FFF9EE] text-[#201A19] border-b border-[#34231F]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#EF624B]">
                Festival Passes · {config.monthYear}
              </p>
              <h2 className="mt-2 font-editorial font-black text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.06] text-[#201A19] text-balance">
                Your Entry to Five Nights of Happiness!
              </h2>
              <p className="mt-3 text-base sm:text-lg font-medium text-[#34231F]">
                {config.ticketPriceNote}
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 border-2 border-[#34231F]/20 bg-[#F5EBD6]">
              {/* Left Pass Details */}
              <div className="lg:col-span-7 p-5 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#EF624B]">
                    {config.city} · {config.durationDays} Festive Nights
                  </p>
                  <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-bold text-[#201A19]">
                    Food, Music &amp; Carnival Access
                  </h3>

                  <div className="mt-5 relative aspect-[16/10] sm:aspect-[16/8] overflow-hidden bg-[#FFF9EE] border border-[#34231F]/15">
                    <SafeEditorialImage
                      src={IMAGES.miniPastriesPastel}
                      alt="Colourful miniature desserts and tasting treats showcased during five festive nights"
                      cursorLabel="Pass"
                    />
                  </div>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {TICKET_HIGHLIGHTS.map((item) => (
                      <div key={item.title} className="pt-3 border-t border-[#34231F]/18">
                        <h4 className="font-editorial text-lg font-bold text-[#201A19]">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs sm:text-sm text-[#34231F]/85">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-8 pt-4 border-t border-[#34231F]/18 text-xs sm:text-sm text-[#34231F]">
                  <strong className="text-[#201A19]">Official Ticket Partner:</strong>{' '}
                  {config.ticketPartnerName}
                </p>
              </div>

              {/* Right Sunny Butter-Yellow Ticket Stub */}
              <div className="lg:col-span-5 bg-[#F4CE65] text-[#201A19] p-6 sm:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l-2 border-dashed border-[#34231F]/35">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-dashed border-[#34231F]/30">
                    <div className="flex items-center gap-2 text-[#201A19]">
                      <Ticket className="w-5 h-5 text-[#EF624B]" aria-hidden="true" />
                      <span className="text-xs font-extrabold tracking-[0.16em] uppercase">
                        Carnival Pass
                      </span>
                    </div>
                    <QrCode className="w-6 h-6 text-[#34231F]" aria-hidden="true" />
                  </div>

                  <div className="mt-8">
                    <p className="font-editorial text-3xl sm:text-4xl font-black text-[#201A19]">
                      {ticketsLive ? 'Booking Live Now' : 'Tickets Coming Soon'}
                    </p>
                    <p className="mt-3 text-sm font-medium text-[#34231F] leading-relaxed">
                      {ticketsLive
                        ? 'Book your digital QR pass on our official partner portal.'
                        : 'Online QR-code bookings & affordable prices will be announced shortly.'}
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-4">
                  {ticketsLive ? (
                    <a
                      href={config.ticketPartnerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-4 text-xs sm:text-sm font-bold tracking-[0.08em] uppercase bg-[#EF624B] hover:bg-[#d9513b] text-[#FFF9EE] transition-colors whitespace-nowrap shadow-sm"
                    >
                      <span>Book Tickets</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowComingSoonNote(true)}
                      className="w-full min-h-[48px] inline-flex items-center justify-center px-6 py-4 text-xs sm:text-sm font-bold tracking-[0.08em] uppercase bg-[#EF624B] hover:bg-[#d9513b] text-[#FFF9EE] transition-colors whitespace-nowrap cursor-pointer shadow-sm"
                    >
                      Book Tickets
                    </button>
                  )}

                  {showComingSoonNote && !ticketsLive && (
                    <div
                      role="status"
                      className="p-4 bg-[#FFF9EE] border border-[#34231F]/25 text-xs sm:text-sm"
                    >
                      <p className="font-bold text-[#EF624B]">Tickets Coming Soon!</p>
                      <p className="mt-1 text-[#34231F]">
                        Register below to get notified the moment bookings open.
                      </p>
                      <button
                        type="button"
                        onClick={onNotifyMe}
                        className="mt-3 text-xs font-bold text-[#201A19] underline underline-offset-4 hover:text-[#EF624B] cursor-pointer"
                      >
                        Get Ticket Release Alert →
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
