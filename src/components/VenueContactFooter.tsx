import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, Phone } from 'lucide-react';
import {
  ALL_SECTION_LINKS,
  buildWhatsAppUrl,
  CONTACT_TOPICS,
  ContactTopic,
  COOKING_THEMES,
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
  const [workshopTheme, setWorkshopTheme] = useState(COOKING_THEMES[0].title);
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
    `Namaskar! I would like to enquire about Mukh এ Rochok — Kolkata regarding: ${activeEnquiryType}.`,
  );

  const footerWhatsApp = buildWhatsAppUrl(
    config.whatsappNumber,
    'Namaskar! I have an enquiry regarding Mukh এ Rochok — Miniature Food, Live Music & Cultural Festival in Kolkata.',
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
        className="bg-[#F8EEDB] text-[#2B1C16] border-b border-[#2B1C16]/14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
          <Reveal>
            <div className="max-w-3xl pb-6 sm:pb-8 border-b border-[#2B1C16]/18">
              <p className="text-xs font-extrabold tracking-[0.18em] uppercase text-[#C93635]">
                Contact &amp; Enquiries
              </p>
              <h2 className="mt-2 font-editorial font-black text-[clamp(2rem,4.4vw,3.3rem)] leading-tight text-[#2B1C16]">
                Connect With Us
              </h2>
            </div>
          </Reveal>

          <Reveal delayMs={70}>
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Butter-Yellow Official Festival Desk */}
              <div className="lg:col-span-5 bg-[#F4D77E] text-[#2B1C16] border border-[#2B1C16]/20 rounded-2xl p-6 sm:p-8 shadow-sm">
                <div className="aspect-[16/9] overflow-hidden rounded-xl bg-[#F8EEDB] border border-[#2B1C16]/15 mb-6">
                  <SafeEditorialImage
                    src={IMAGES.cookingSpices}
                    alt="Warm editorial spice bowls and miniature cooking tools"
                    cursorLabel="Contact"
                  />
                </div>

                <h3 className="font-editorial text-2xl font-black text-[#2B1C16]">
                  Official Festival Desk
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-[#4A3329]">
                  {config.city} · {config.datesStatus}
                </p>

                <dl className="mt-6 space-y-4 text-sm">
                  <div className="pt-4 border-t border-[#2B1C16]/18">
                    <dt className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.08em] text-[#4A3329]">
                      <Phone className="w-4 h-4 text-[#C93635]" aria-hidden="true" />
                      <span>Phone</span>
                    </dt>
                    <dd className="mt-1 font-bold tabular-nums">{config.contactPhone}</dd>
                  </div>

                  <div className="pt-4 border-t border-[#2B1C16]/18">
                    <dt className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.08em] text-[#4A3329]">
                      <Mail className="w-4 h-4 text-[#C93635]" aria-hidden="true" />
                      <span>Email</span>
                    </dt>
                    <dd className="mt-1 font-bold break-all">
                      <a
                        href={`mailto:${config.contactEmail}`}
                        className="hover:text-[#C93635] underline underline-offset-4"
                      >
                        {config.contactEmail}
                      </a>
                    </dd>
                  </div>

                  <div className="pt-4 border-t border-[#2B1C16]/18 grid grid-cols-1 min-[375px]:grid-cols-2 gap-4">
                    <div>
                      <dt className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#4A3329]">
                        Instagram
                      </dt>
                      <dd className="mt-1 text-xs sm:text-sm font-semibold break-all">
                        <a
                          href={config.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#C93635] underline underline-offset-4"
                        >
                          {config.instagramHandle}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#4A3329]">
                        Facebook
                      </dt>
                      <dd className="mt-1 text-xs sm:text-sm font-semibold">
                        <a
                          href={config.facebookUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#C93635] underline underline-offset-4"
                        >
                          Official Page
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-7 pt-5 border-t border-[#2B1C16]/18">
                  <a
                    href={contactWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-bold tracking-[0.06em] uppercase bg-[#C93635] hover:bg-[#a62928] text-[#F8EEDB] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>

              {/* Right Contact / Registration Form */}
              <div className="lg:col-span-7 bg-[#F5E8CC] border border-[#2B1C16]/18 rounded-2xl p-6 sm:p-8 shadow-sm">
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
                        className={`min-h-[42px] px-3.5 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#C93635] text-[#F8EEDB] border-[#C93635]'
                            : 'bg-[#F8EEDB] text-[#2B1C16] border-[#2B1C16]/18 hover:border-[#C93635]'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3 text-xs text-[#4A3329]">
                  For artist management, live stage sponsorships, or VIP music passes, visit our{' '}
                  <a
                    href="#concert-enquiries"
                    className="font-bold text-[#C93635] underline underline-offset-4 hover:text-[#2B1C16]"
                  >
                    Concert Enquiries section
                  </a>
                  .
                </p>

                {submitted ? (
                  <div
                    role="status"
                    className="mt-6 p-6 rounded-xl bg-[#F8EEDB] border border-[#286B50]/35"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-6 h-6 text-[#286B50] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h4 className="font-editorial text-xl font-bold text-[#2B1C16]">
                          Namaskar, {submitted.name}! Enquiry Received.
                        </h4>
                        <p className="mt-1.5 text-sm text-[#4A3329]">
                          Our Kolkata team will reach out shortly regarding{' '}
                          <strong>{submitted.enquiryType}</strong>.
                        </p>
                        <button
                          type="button"
                          onClick={() => setSubmitted(null)}
                          className="mt-5 px-5 py-2.5 rounded-lg text-xs font-bold tracking-[0.06em] uppercase bg-[#C93635] text-[#F8EEDB] hover:bg-[#a62928] cursor-pointer transition-colors"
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
                          className="block text-xs font-bold text-[#2B1C16]"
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
                          className="mt-1.5 w-full min-h-[46px] px-4 py-3 rounded-lg text-sm bg-[#F8EEDB] text-[#2B1C16] border border-[#2B1C16]/25 focus:outline-2 focus:outline-[#C93635]"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs font-semibold text-[#C93635]">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-bold text-[#2B1C16]"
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
                          className="mt-1.5 w-full min-h-[46px] px-4 py-3 rounded-lg text-sm bg-[#F8EEDB] text-[#2B1C16] border border-[#2B1C16]/25 focus:outline-2 focus:outline-[#C93635]"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs font-semibold text-[#C93635]">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold text-[#2B1C16]"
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
                        className="mt-1.5 w-full min-h-[46px] px-4 py-3 rounded-lg text-sm bg-[#F8EEDB] text-[#2B1C16] border border-[#2B1C16]/25 focus:outline-2 focus:outline-[#C93635]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-semibold text-[#C93635]">{errors.email}</p>
                      )}
                    </div>

                    {activeEnquiryType === 'Food Stall Registration' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#F8EEDB] border border-[#2B1C16]/18">
                        <div>
                          <label
                            htmlFor="stall-brand"
                            className="block text-xs font-bold text-[#2B1C16]"
                          >
                            Food Brand / Stall Name
                          </label>
                          <input
                            id="stall-brand"
                            type="text"
                            value={brandName}
                            onChange={(e) => setBrandName(e.target.value)}
                            placeholder="Your kitchen or stall name"
                            className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm bg-[#F5E8CC]/60 text-[#2B1C16] border border-[#2B1C16]/25"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="stall-cuisine"
                            className="block text-xs font-bold text-[#2B1C16]"
                          >
                            Food Category
                          </label>
                          <select
                            id="stall-cuisine"
                            value={cuisine}
                            onChange={(e) => setCuisine(e.target.value)}
                            className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm bg-[#F5E8CC]/60 text-[#2B1C16] border border-[#2B1C16]/25"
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

                    {activeEnquiryType === 'Cooking Class Enquiry' && (
                      <div className="p-4 rounded-xl bg-[#F8EEDB] border border-[#286B50]/28">
                        <label
                          htmlFor="workshop-theme"
                          className="block text-xs font-bold text-[#286B50]"
                        >
                          Preferred Workshop Theme
                        </label>
                        <select
                          id="workshop-theme"
                          value={workshopTheme}
                          onChange={(e) => setWorkshopTheme(e.target.value)}
                          className="mt-1.5 w-full min-h-[44px] px-3.5 py-2.5 rounded-lg text-sm bg-[#F5E8CC]/60 text-[#2B1C16] border border-[#2B1C16]/25"
                        >
                          {COOKING_THEMES.map((t) => (
                            <option key={t.id} value={t.title}>
                              {t.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-bold text-[#2B1C16]"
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
                        className="mt-1.5 w-full px-4 py-3 rounded-lg text-sm bg-[#F8EEDB] text-[#2B1C16] border border-[#2B1C16]/25 focus:outline-2 focus:outline-[#C93635]"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs font-semibold text-[#C93635]">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-xl text-xs sm:text-sm font-extrabold tracking-[0.08em] uppercase bg-[#C93635] hover:bg-[#a62928] text-[#F8EEDB] transition-colors cursor-pointer"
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

      {/* WARM ESPRESSO & CREAM EDITORIAL FOOTER */}
      <footer className="bg-[#2B1C16] text-[#F8EEDB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3.5">
                <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden bg-[#F8EEDB] ring-2 ring-[#E9AE32]/75 shrink-0 block shadow-md">
                  <img
                    src={IMAGES.officialLogo}
                    alt="Mukh এ Rochok official circular logo"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover scale-[1.04]"
                  />
                </span>
                <div>
                  <p className="font-editorial text-2xl sm:text-3xl font-black text-[#F8EEDB] leading-tight">
                    Mukh <span className="text-[#E9AE32]">এ</span> Rochok
                  </p>
                  <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#F5E8CC]/80">
                    Miniature Food, Music &amp; Cultural Carnival
                  </p>
                </div>
              </div>
              <p lang="bn" className="mt-4 font-bengali text-base font-bold text-[#F4D77E]">
                ছোটো ছোটো খাবার, বড়ো বড়ো আনন্দ!
              </p>
              <p className="mt-2 font-editorial italic text-lg text-[#F5E8CC]">
                “{config.tagline}”
              </p>
              <p className="mt-2 text-xs sm:text-sm text-[#F5E8CC]/80">
                {config.city} · {config.datesStatus}
              </p>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#F4D77E]">
                Navigation
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                {ALL_SECTION_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex items-center min-h-[36px] text-[#F5E8CC]/90 hover:text-[#F8EEDB] hover:underline underline-offset-4"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-bold tracking-[0.16em] uppercase text-[#F4D77E]">
                Connect
              </h3>
              <ul className="mt-4 space-y-1 text-sm">
                <li>
                  <a
                    href={config.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[36px] text-[#F5E8CC]/90 hover:text-[#F8EEDB] hover:underline underline-offset-4"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={config.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[36px] text-[#F5E8CC]/90 hover:text-[#F8EEDB] hover:underline underline-offset-4"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href={footerWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[36px] text-[#F5E8CC]/90 hover:text-[#F8EEDB] hover:underline underline-offset-4"
                  >
                    WhatsApp Enquiry
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#F5E8CC]/18 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5E8CC]/80">
            <p>© Mukh এ Rochok — Kolkata. All rights reserved.</p>
            <button
              type="button"
              onClick={onOpenOrganizerEditor}
              className="min-h-[36px] text-[#F4D77E] hover:text-[#F8EEDB] underline underline-offset-4 cursor-pointer"
            >
              Update Venue, Artists &amp; Placeholders
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
