import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Phone } from 'lucide-react';
import {
  ALL_SECTION_LINKS,
  buildWhatsAppUrl,
  CONTACT_TOPICS,
  ContactTopic,
  FestivalConfig,
  FOOD_CATEGORIES,
  IMAGES,
} from '../data/festivalData';
import { CarnivalAwningValance, FestoonLights } from './CarnivalDecor';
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
      {/* CONTACT & REGISTRATION FORM */}
      <section
        id="contact"
        className="bg-[#FFF8EC] text-[#1E0A08] border-b border-[#2A120E]/15"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24">
          <Reveal>
            <div className="max-w-3xl pb-6 sm:pb-8 border-b border-[#2A120E]/18">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#C51C1B]">
                Contact &amp; Enquiries
              </p>
              <h2 className="mt-2 font-editorial font-black text-[clamp(2rem,4.4vw,3.3rem)] leading-tight text-[#1E0A08]">
                Connect With Us
              </h2>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Golden-Crimson Official Festival Desk Card */}
              <div className="lg:col-span-5 bg-gradient-to-b from-[#FFD15C] via-[#F5B838] to-[#E5A222] text-[#2B0709] carnival-signboard-frame overflow-hidden">
                <div aria-hidden="true" className="h-3 w-full carnival-tent-red-gold" />
                <div className="p-6 sm:p-8">
                <div className="aspect-[16/9] overflow-hidden bg-[#FFF8EC] border-2 border-[#2B0709]/25 mb-6 shadow-md">
                  <SafeEditorialImage
                    src={IMAGES.miniSliderBite}
                    alt="Hand-held miniature slider bite at Kolkata food carnival"
                    cursorLabel="Contact"
                  />
                </div>

                <h3 className="font-editorial text-2xl font-black text-[#1E0A08]">
                  Official Festival Desk
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-[#2A120E]">
                  Kolkata · {config.monthYear}
                </p>

                <dl className="mt-6 space-y-4 text-sm">
                  <div className="pt-4 border-t border-[#2A120E]/20">
                    <dt className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.08em] text-[#2A120E]">
                      <Phone className="w-4 h-4 text-[#C51C1B]" aria-hidden="true" />
                      <span>Phone</span>
                    </dt>
                    <dd className="mt-1 font-bold tabular-nums">{config.contactPhone}</dd>
                  </div>

                  <div className="pt-4 border-t border-[#2A120E]/20">
                    <dt className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.08em] text-[#2A120E]">
                      <Mail className="w-4 h-4 text-[#C51C1B]" aria-hidden="true" />
                      <span>Email</span>
                    </dt>
                    <dd className="mt-1 font-bold break-all">
                      <a
                        href={`mailto:${config.contactEmail}`}
                        className="hover:text-[#C51C1B] underline underline-offset-4"
                      >
                        {config.contactEmail}
                      </a>
                    </dd>
                  </div>

                  <div className="pt-4 border-t border-[#2A120E]/20 grid grid-cols-1 min-[375px]:grid-cols-2 gap-4">
                    <div>
                      <dt className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#2A120E]">
                        Instagram
                      </dt>
                      <dd className="mt-1 text-xs sm:text-sm font-semibold break-all">
                        <a
                          href={config.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#C51C1B] underline underline-offset-4"
                        >
                          {config.instagramHandle}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#2A120E]">
                        Facebook
                      </dt>
                      <dd className="mt-1 text-xs sm:text-sm font-semibold">
                        <a
                          href={config.facebookUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#C51C1B] underline underline-offset-4"
                        >
                          Official Page
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-7 pt-5 border-t border-[#2A120E]/20">
                  <a
                    href={contactWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-black tracking-[0.07em] uppercase bg-[#8A0F12] hover:bg-[#C51C1B] text-[#FFF8EC] carnival-ticket-btn transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#FFD15C]" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
                </div>
              </div>

              {/* Right Registration / Contact Form */}
              <div className="lg:col-span-7 bg-[#F6E9CE] border border-[#2A120E]/20 p-6 sm:p-8">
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
                            ? 'bg-[#C51C1B] text-[#FFF8EC] border-[#C51C1B]'
                            : 'bg-[#FFF8EC] text-[#1E0A08] border-[#2A120E]/20 hover:border-[#C51C1B]'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3 text-xs text-[#2A120E]">
                  For artist management, live stage sponsorships, or VIP music passes, visit our
                  dedicated{' '}
                  <a
                    href="#concert-enquiries"
                    className="font-bold text-[#C51C1B] underline underline-offset-4 hover:text-[#1E0A08]"
                  >
                    Concert Enquiries section
                  </a>
                  .
                </p>

                {submitted ? (
                  <div
                    role="status"
                    className="mt-6 p-6 bg-[#FFF8EC] border border-[#2A120E]/25"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-6 h-6 text-[#C51C1B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h4 className="font-editorial text-xl font-bold text-[#1E0A08]">
                          Namaskar, {submitted.name}! Enquiry Received.
                        </h4>
                        <p className="mt-1.5 text-sm text-[#2A120E]">
                          Our Kolkata team will reach out shortly regarding{' '}
                          <strong>{submitted.enquiryType}</strong>.
                        </p>
                        <button
                          type="button"
                          onClick={() => setSubmitted(null)}
                          className="mt-5 px-5 py-2.5 text-xs font-bold tracking-[0.06em] uppercase bg-[#C51C1B] text-[#FFF8EC] hover:bg-[#9E1413] cursor-pointer transition-colors"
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
                          className="block text-xs font-bold text-[#1E0A08]"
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
                          className="mt-1.5 w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-[#FFF8EC] text-[#1E0A08] border border-[#2A120E]/30 focus:outline-2 focus:outline-[#C51C1B]"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs font-semibold text-[#C51C1B]">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-bold text-[#1E0A08]"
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
                          className="mt-1.5 w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-[#FFF8EC] text-[#1E0A08] border border-[#2A120E]/30 focus:outline-2 focus:outline-[#C51C1B]"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs font-semibold text-[#C51C1B]">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold text-[#1E0A08]"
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
                        className="mt-1.5 w-full min-h-[46px] px-4 py-3 text-base sm:text-sm bg-[#FFF8EC] text-[#1E0A08] border border-[#2A120E]/30 focus:outline-2 focus:outline-[#C51C1B]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-semibold text-[#C51C1B]">{errors.email}</p>
                      )}
                    </div>

                    {activeEnquiryType === 'Food Stall Registration' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-[#FFF8EC] border border-[#2A120E]/20">
                        <div>
                          <label
                            htmlFor="stall-brand"
                            className="block text-xs font-bold text-[#1E0A08]"
                          >
                            Food Brand / Stall Name
                          </label>
                          <input
                            id="stall-brand"
                            type="text"
                            value={brandName}
                            onChange={(e) => setBrandName(e.target.value)}
                            placeholder="Your kitchen or stall name"
                            className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#FFF8EC] text-[#1E0A08] border border-[#2A120E]/30"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="stall-cuisine"
                            className="block text-xs font-bold text-[#1E0A08]"
                          >
                            Food Category
                          </label>
                          <select
                            id="stall-cuisine"
                            value={cuisine}
                            onChange={(e) => setCuisine(e.target.value)}
                            className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm bg-[#FFF8EC] text-[#1E0A08] border border-[#2A120E]/30"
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
                        className="block text-xs font-bold text-[#1E0A08]"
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
                      className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 text-xs sm:text-sm font-bold tracking-[0.08em] uppercase bg-[#C51C1B] hover:bg-[#9E1413] text-[#FFF8EC] transition-colors cursor-pointer"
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

      {/* EVENING CARNIVAL MAROON FOOTER */}
      <footer className="relative overflow-hidden bg-[#2B0709] text-[#FFF8EC]">
        <CarnivalAwningValance bottomBg="#2B0709" variant="red-gold" />
        <FestoonLights className="-mt-3 opacity-90" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24 sm:pt-8 sm:pb-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5">
                <img
                  src={IMAGES.mukhERochokRoundLogo}
                  alt="Mukh এ Rochok Official Logo"
                  className="w-16 h-16 object-contain drop-shadow-[0_4px_12px_rgba(245,184,56,0.35)] shrink-0"
                />
                <div>
                  <p className="font-editorial text-2xl sm:text-3xl font-black text-[#FFF8EC] leading-tight">
                    Mukh <span className="text-[#F5B838] font-bengali font-bold">এ</span> Rochok
                  </p>
                  <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#F5B838] mt-0.5">
                    Miniature Food Carnival
                  </p>
                </div>
              </div>
              <p lang="bn" className="mt-4 font-bengali text-base font-bold text-[#FDE8A5]">
                খাবার, গান আর বাঙালিয়ানা!
              </p>
              <p className="mt-2 font-editorial italic text-lg text-[#F6E9CE]">
                “{config.tagline}”
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#F6E9CE]/80">
                {config.city} · {config.monthYear} · {config.stallsTotal} Stalls ·{' '}
                {config.singersTotal} Singers
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#F5B838]">
                Navigation
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                {ALL_SECTION_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex items-center min-h-[36px] text-[#F6E9CE]/90 hover:text-[#FFF8EC] hover:underline underline-offset-4"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#F5B838]">
                Connect
              </h3>
              <ul className="mt-4 space-y-1 text-sm">
                <li>
                  <a
                    href={config.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[36px] text-[#F6E9CE]/90 hover:text-[#FFF8EC] hover:underline underline-offset-4"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={config.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[36px] text-[#F6E9CE]/90 hover:text-[#FFF8EC] hover:underline underline-offset-4"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href={footerWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[36px] text-[#F6E9CE]/90 hover:text-[#FFF8EC] hover:underline underline-offset-4"
                  >
                    WhatsApp Enquiry
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#F6E9CE]/18 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F6E9CE]/80">
            <p>© 2027 Mukh এ Rochok — Miniature Food Carnival, Kolkata. All rights reserved.</p>
            <button
              type="button"
              onClick={onOpenOrganizerEditor}
              className="min-h-[36px] text-[#F5B838] hover:text-[#FFF8EC] underline underline-offset-4 cursor-pointer"
            >
              Update Venue, Artists &amp; Placeholders
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
