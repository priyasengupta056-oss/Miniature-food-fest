import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import {
  ALL_SECTION_LINKS,
  buildMapsUrl,
  buildWhatsAppUrl,
  CONTACT_TOPICS,
  ContactTopic,
  FestivalConfig,
  FOOD_CATEGORIES,
  IMAGES,
} from '../data/festivalData';
import { Reveal, SafeEditorialImage } from './EditorialPrimitives';

interface VenueContactFooterProps {
  config: FestivalConfig;
  activeEnquiryType: ContactTopic;
  onChangeEnquiryType: (topic: ContactTopic) => void;
  onOpenOrganizerEditor: () => void;
}

export function VenueContactFooter({
  config,
  activeEnquiryType,
  onChangeEnquiryType,
  onOpenOrganizerEditor,
}: VenueContactFooterProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [brandName, setBrandName] = useState('');
  const [cuisine, setCuisine] = useState(FOOD_CATEGORIES[0].name);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<{
    name: string;
    enquiryType: ContactTopic;
  } | null>(null);

  useEffect(() => {
    setSubmitted(null);
  }, [activeEnquiryType]);

  const mapsUrl = buildMapsUrl(config.mapsDestination);

  const contactWhatsApp = buildWhatsAppUrl(
    config.whatsappNumber,
    `Namaskar! I would like to enquire about the Great Indian Miniature Food Festival Kolkata (March 2027) regarding: ${activeEnquiryType}.`,
  );

  const footerWhatsApp = buildWhatsAppUrl(
    config.whatsappNumber,
    'Namaskar! I have an enquiry regarding the Great Indian Miniature Food Festival in Kolkata (March 2027).',
  );

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (phone.replace(/[^0-9]/g, '').length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 6) {
      next.message = 'Please enter a brief message.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  return (
    <>
      {/* VENUE & HOW TO REACH */}
      <section
        id="how-to-reach"
        className="bg-[#F5EBD6] text-[#201A19] border-b border-[#34231F]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
              <div className="lg:col-span-7 bg-[#FFF9EE] border border-[#34231F]/18 p-5 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#EF624B]">
                    How to Reach Us
                  </p>
                  <h2 className="mt-2 font-editorial font-black text-[clamp(2rem,4vw,3.1rem)] leading-tight text-[#201A19]">
                    Come, Let&apos;s Meet in Kolkata!
                  </h2>

                  <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#34231F]/18">
                    <div className="flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase text-[#34231F]/80">
                      <MapPin className="w-4 h-4 text-[#EF624B]" aria-hidden="true" />
                      <span>Kolkata Carnival Venue</span>
                    </div>
                    <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-bold text-[#201A19]">
                      {config.venueName}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base font-medium text-[#34231F]">
                      {config.city} · {config.monthYear} · {config.datesStatus}
                    </p>
                  </div>
                </div>

                <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#34231F]/18 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-bold tracking-[0.08em] uppercase bg-[#EF624B] hover:bg-[#d9513b] text-[#FFF9EE] transition-colors whitespace-nowrap"
                  >
                    <Navigation className="w-4 h-4" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                  <p className="text-xs text-[#34231F]/80 text-center sm:text-left">
                    Opens Google Maps directly for Kolkata navigation.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[280px] overflow-hidden bg-[#FFF9EE] border border-[#34231F]/20">
                <SafeEditorialImage
                  src={IMAGES.miniFoodCartGlow}
                  alt="Glowing miniature food stall pavilion welcoming families in Kolkata"
                  cursorLabel="Venue"
                  className="lg:h-full"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#201A19]/88 via-transparent to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#F4CE65]">
                    South Kolkata · Near South City Mall
                  </p>
                  <p className="mt-1 font-editorial text-lg font-bold text-[#FFF9EE]">
                    Taltala Ground · Easy Metro, Cab &amp; Family Parking Access
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT & REGISTRATION FORM */}
      <section
        id="contact"
        className="bg-[#FFF9EE] text-[#201A19] border-b border-[#34231F]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
          <Reveal>
            <div className="max-w-3xl pb-6 sm:pb-8 border-b border-[#34231F]/18">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#EF624B]">
                Contact &amp; Enquiries
              </p>
              <h2 className="mt-2 font-editorial font-black text-[clamp(2rem,4.4vw,3.3rem)] leading-tight text-[#201A19]">
                Connect With Us
              </h2>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Sunny Butter-Yellow Official Festival Desk */}
              <div className="lg:col-span-5 bg-[#F4CE65] text-[#201A19] border-2 border-[#34231F]/20 p-6 sm:p-8">
                <div className="aspect-[16/9] overflow-hidden bg-[#FFF9EE] border border-[#34231F]/15 mb-6">
                  <SafeEditorialImage
                    src={IMAGES.miniSliderBite}
                    alt="Hand-held miniature slider bite at Kolkata food carnival"
                    cursorLabel="Contact"
                  />
                </div>

                <h3 className="font-editorial text-2xl font-black text-[#201A19]">
                  Official Festival Desk
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-[#34231F]">
                  Kolkata · {config.monthYear}
                </p>

                <dl className="mt-6 space-y-4 text-sm">
                  <div className="pt-4 border-t border-[#34231F]/20">
                    <dt className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.08em] text-[#34231F]">
                      <Phone className="w-4 h-4 text-[#EF624B]" aria-hidden="true" />
                      <span>Phone</span>
                    </dt>
                    <dd className="mt-1 font-bold tabular-nums">{config.contactPhone}</dd>
                  </div>

                  <div className="pt-4 border-t border-[#34231F]/20">
                    <dt className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.08em] text-[#34231F]">
                      <Mail className="w-4 h-4 text-[#EF624B]" aria-hidden="true" />
                      <span>Email</span>
                    </dt>
                    <dd className="mt-1 font-bold break-all">
                      <a
                        href={`mailto:${config.contactEmail}`}
                        className="hover:text-[#EF624B] underline underline-offset-4"
                      >
                        {config.contactEmail}
                      </a>
                    </dd>
                  </div>

                  <div className="pt-4 border-t border-[#34231F]/20 grid grid-cols-1 min-[375px]:grid-cols-2 gap-4">
                    <div>
                      <dt className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#34231F]">
                        Instagram
                      </dt>
                      <dd className="mt-1 text-xs sm:text-sm font-semibold break-all">
                        <a
                          href={config.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#EF624B] underline underline-offset-4"
                        >
                          {config.instagramHandle}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#34231F]">
                        Facebook
                      </dt>
                      <dd className="mt-1 text-xs sm:text-sm font-semibold">
                        <a
                          href={config.facebookUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#EF624B] underline underline-offset-4"
                        >
                          Official Page
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-7 pt-5 border-t border-[#34231F]/20">
                  <a
                    href={contactWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-bold tracking-[0.06em] uppercase bg-[#EF624B] hover:bg-[#d9513b] text-[#FFF9EE] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>

              {/* Right Registration / Contact Form */}
              <div className="lg:col-span-7 bg-[#F5EBD6] border border-[#34231F]/20 p-6 sm:p-8">
                <div
                  role="tablist"
                  aria-label="Enquiry Category"
                  className="flex flex-wrap gap-2"
                >
                  {CONTACT_TOPICS.map((topic) => {
                    const active = activeEnquiryType === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => onChangeEnquiryType(topic)}
                        className={`min-h-[44px] w-full sm:w-auto px-4 py-2 text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#EF624B] text-[#FFF9EE] border-[#EF624B]'
                            : 'bg-[#FFF9EE] text-[#201A19] border-[#34231F]/20 hover:border-[#EF624B]'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3 text-xs text-[#34231F]">
                  For artist management, live stage sponsorships, or VIP music passes, visit our
                  dedicated{' '}
                  <a
                    href="#concert-enquiries"
                    className="font-bold text-[#EF624B] underline underline-offset-4 hover:text-[#201A19]"
                  >
                    Concert Enquiries section
                  </a>
                  .
                </p>

                {submitted ? (
                  <div
                    role="status"
                    className="mt-6 p-6 bg-[#FFF9EE] border border-[#34231F]/25"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-6 h-6 text-[#EF624B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h4 className="font-editorial text-xl font-bold text-[#201A19]">
                          Namaskar, {submitted.name}! Enquiry Received.
                        </h4>
                        <p className="mt-1.5 text-sm text-[#34231F]">
                          Our Kolkata team will reach out shortly regarding{' '}
                          <strong>{submitted.enquiryType}</strong>.
                        </p>
                        <button
                          type="button"
                          onClick={() => setSubmitted(null)}
                          className="mt-5 px-5 py-2.5 text-xs font-bold tracking-[0.06em] uppercase bg-[#EF624B] text-[#FFF9EE] hover:bg-[#d9513b] cursor-pointer transition-colors"
                        >
                          Send Another Enquiry
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!validate()) return;
                      setSubmitted({ name: name.trim(), enquiryType: activeEnquiryType });
                      setName('');
                      setPhone('');
                      setEmail('');
                      setBrandName('');
                      setMessage('');
                      setErrors({});
                    }}
                    noValidate
                    className="mt-6 space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-bold text-[#201A19]"
                        >
                          Name *
                        </label>
                        <input
                          id="contact-name"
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
                          htmlFor="contact-phone"
                          className="block text-xs font-bold text-[#201A19]"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="contact-phone"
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

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold text-[#201A19]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-[#FFF9EE] text-[#201A19] border border-[#34231F]/30 focus:outline-2 focus:outline-[#EF624B]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-semibold text-[#EF624B]">{errors.email}</p>
                      )}
                    </div>

                    {activeEnquiryType === 'Food Stall Registration' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-[#FFF9EE] border border-[#34231F]/20">
                        <div>
                          <label
                            htmlFor="stall-brand"
                            className="block text-xs font-bold text-[#201A19]"
                          >
                            Food Brand / Stall Name
                          </label>
                          <input
                            id="stall-brand"
                            type="text"
                            value={brandName}
                            onChange={(e) => setBrandName(e.target.value)}
                            placeholder="Your kitchen or stall name"
                            className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#FFF9EE] text-[#201A19] border border-[#34231F]/30"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="stall-cuisine"
                            className="block text-xs font-bold text-[#201A19]"
                          >
                            Food Category
                          </label>
                          <select
                            id="stall-cuisine"
                            value={cuisine}
                            onChange={(e) => setCuisine(e.target.value)}
                            className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#FFF9EE] text-[#201A19] border border-[#34231F]/30"
                          >
                            {FOOD_CATEGORIES.map((c) => (
                              <option key={c.id} value={c.name}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-bold text-[#201A19]"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={3}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your message..."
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
                      className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 text-xs sm:text-sm font-bold tracking-[0.08em] uppercase bg-[#EF624B] hover:bg-[#d9513b] text-[#FFF9EE] transition-colors cursor-pointer"
                    >
                      Submit {activeEnquiryType}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WARM CHOCOLATE EDITORIAL FOOTER */}
      <footer className="bg-[#34231F] text-[#FFF9EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <p className="font-editorial text-2xl sm:text-3xl font-black text-[#FFF9EE] leading-tight">
                Great Indian Miniature Food Festival
              </p>
              <p lang="bn" className="mt-2 font-bengali text-base font-bold text-[#F4CE65]">
                খাবার, গান আর বাঙালিয়ানা!
              </p>
              <p className="mt-3 font-editorial italic text-lg text-[#F5EBD6]">
                “{config.tagline}”
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#F5EBD6]/80">
                {config.city} · {config.monthYear} · {config.stallsTotal} Stalls ·{' '}
                {config.singersTotal} Singers
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#F4CE65]">
                Navigation
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                {ALL_SECTION_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex items-center min-h-[36px] text-[#F5EBD6]/90 hover:text-[#FFF9EE] hover:underline underline-offset-4"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#F4CE65]">
                Connect
              </h3>
              <ul className="mt-4 space-y-1 text-sm">
                <li>
                  <a
                    href={config.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[36px] text-[#F5EBD6]/90 hover:text-[#FFF9EE] hover:underline underline-offset-4"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={config.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[36px] text-[#F5EBD6]/90 hover:text-[#FFF9EE] hover:underline underline-offset-4"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href={footerWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[36px] text-[#F5EBD6]/90 hover:text-[#FFF9EE] hover:underline underline-offset-4"
                  >
                    WhatsApp Enquiry
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#F5EBD6]/18 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5EBD6]/80">
            <p>© 2027 Great Indian Miniature Food Festival, Kolkata. All rights reserved.</p>
            <button
              type="button"
              onClick={onOpenOrganizerEditor}
              className="min-h-[36px] text-[#F4CE65] hover:text-[#FFF9EE] underline underline-offset-4 cursor-pointer"
            >
              Update Venue, Artists &amp; Placeholders
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
