import { useState } from 'react';
import {
  ArrowRight,
  Compass,
  Handshake,
  Info,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react';
import {
  GROUND_PLAN_ZONES,
  GroundPlanZone,
  SPONSOR_OPPORTUNITIES,
} from '../data/festivalData';
import { Reveal } from './EditorialPrimitives';
import { PartialTextHeading } from './MotionEffects';

interface SponsorsAndGroundPlanProps {
  onSponsorEnquiry: () => void;
}

const ZONE_LEGEND = [
  { color: '#C93635', label: 'Gates & Main Stage' },
  { color: '#E9AE32', label: 'Food Stall Zones' },
  { color: '#469B70', label: 'Cooking Class Pavilion' },
  { color: '#BD6845', label: 'Sponsor & Branding Zones' },
  { color: '#286B50', label: 'Help Desk & First Aid' },
  { color: '#D8C7A6', label: 'Circulation & Safety Route' },
];

export function SponsorsAndGroundPlan({
  onSponsorEnquiry,
}: SponsorsAndGroundPlanProps) {
  const [viewMode, setViewMode] = useState<'visitor' | 'sponsor'>('visitor');
  const [selectedZoneId, setSelectedZoneId] = useState<string>('concert-stage');
  const [zoom, setZoom] = useState(1);

  const selectedZone: GroundPlanZone =
    GROUND_PLAN_ZONES.find((z) => z.id === selectedZoneId) ?? GROUND_PLAN_ZONES[0];

  const adjustZoom = (delta: number) => {
    setZoom((prev) => Math.max(0.9, Math.min(1.85, Number((prev + delta).toFixed(2)))));
  };

  return (
    <>
      {/* SPONSORSHIP & BRAND PARTNERSHIPS */}
      <section
        id="sponsors"
        className="bg-[#F5E8CC] text-[#2B1C16] border-b border-[#2B1C16]/14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2B1C16]/18">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.18em] uppercase text-[#BD6845]">
                <Handshake className="w-4 h-4" aria-hidden="true" />
                <span>Partnerships &amp; Associations</span>
              </p>
              <PartialTextHeading
                text="Partner With Kolkata’s Cultural Table."
                accentWord="Cultural"
                accentClassName="italic text-[#C93635]"
                className="mt-2 font-editorial font-black text-[clamp(2rem,4.4vw,3.3rem)] leading-[1.06] text-[#2B1C16]"
              />
              <p className="mt-3 text-sm sm:text-base text-[#4A3329] leading-relaxed max-w-2xl">
                Connect your brand with families, food enthusiasts, and cultural audiences through
                thoughtful pavilion design, culinary workshops, and live stage associations.
              </p>
            </div>

            {/* Selective Liquid Glass Sponsor Inquiry Card */}
            <div className="liquid-glass-warm rounded-2xl p-5 sm:p-6 max-w-sm w-full">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#C93635]">
                Brand Enquiries Open
              </p>
              <p className="mt-1 text-xs sm:text-sm font-medium text-[#2B1C16] leading-snug">
                Request our partnership deck and discuss tailored pavilion footprints.
              </p>
              <button
                type="button"
                onClick={onSponsorEnquiry}
                className="mt-4 w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs font-extrabold uppercase tracking-[0.08em] bg-[#C93635] hover:bg-[#a62928] text-[#F8EEDB] transition-colors cursor-pointer"
              >
                <span>Enquire About Sponsorship</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {SPONSOR_OPPORTUNITIES.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 70}>
                <article className="h-full bg-[#F8EEDB] border border-[#2B1C16]/16 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-sm">
                  <div>
                    <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#BD6845]">
                      {item.tier}
                    </p>
                    <h3 className="mt-2 font-editorial text-2xl font-black text-[#2B1C16] leading-tight">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#4A3329] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <ul className="mt-6 pt-5 border-t border-[#2B1C16]/12 space-y-2.5">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs sm:text-sm font-medium text-[#2B1C16]"
                      >
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C93635] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Tasteful Partner Logo Placeholders (no invented sponsors) */}
          <div className="mt-10 bg-[#F8EEDB]/75 border border-dashed border-[#2B1C16]/25 rounded-2xl p-6 sm:p-8">
            <p className="text-center text-xs font-extrabold uppercase tracking-[0.16em] text-[#4A3329]">
              Official Partners — Announcements Coming Soon
            </p>
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                'Title Partner Slot',
                'Beverage Partner Slot',
                'Culinary Partner Slot',
                'Radio & Media Slot',
              ].map((slot) => (
                <div
                  key={slot}
                  className="min-h-[76px] rounded-xl border border-[#2B1C16]/14 bg-[#F5E8CC]/70 flex items-center justify-center px-3 text-center"
                >
                  <span className="text-xs font-bold tracking-[0.06em] uppercase text-[#4A3329]/75">
                    {slot}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE PROVISIONAL FESTIVAL GROUND PLAN */}
      <section
        id="ground-plan"
        className="bg-[#F8EEDB] text-[#2B1C16] border-b border-[#2B1C16]/14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#2B1C16]/18">
            <div className="max-w-3xl">
              <div className="inline-flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.16em] uppercase text-[#C93635]">
                  <Compass className="w-4 h-4" aria-hidden="true" />
                  <span>Interactive Layout Preview</span>
                </span>
                <span className="px-2.5 py-1 rounded bg-[#F4D77E] border border-[#2B1C16]/25 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#2B1C16]">
                  Provisional Conceptual Layout
                </span>
              </div>

              <PartialTextHeading
                text="Explore the Festival Ground."
                accentWord="Festival"
                accentClassName="italic text-[#C93635]"
                className="mt-2 font-editorial font-black text-[clamp(2rem,4.6vw,3.4rem)] leading-[1.04] text-[#2B1C16]"
              />
              <p className="mt-3 text-sm sm:text-base text-[#4A3329] leading-relaxed max-w-2xl">
                This provisional architectural sketch illustrates the planned flow between gates,
                food lanes, the concert stage, cooking class pavilion, emergency corridors, and
                partner spaces. Final dimensions will follow site approval at City Square Ground.
              </p>
            </div>

            {/* Selective Liquid Glass Controls: Visitor vs Sponsor-Focused View */}
            <div className="liquid-glass rounded-xl p-1.5 grid grid-cols-2 sm:inline-flex items-center gap-1 w-full sm:w-auto self-start lg:self-end">
              <button
                type="button"
                onClick={() => setViewMode('visitor')}
                className={`min-h-[42px] px-3 sm:px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'visitor'
                    ? 'bg-[#2B1C16] text-[#F8EEDB]'
                    : 'text-[#2B1C16] hover:bg-[#F5E8CC]'
                }`}
              >
                Visitor View
              </button>
              <button
                type="button"
                onClick={() => setViewMode('sponsor')}
                className={`min-h-[42px] px-3 sm:px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'sponsor'
                    ? 'bg-[#C93635] text-[#F8EEDB]'
                    : 'text-[#2B1C16] hover:bg-[#F5E8CC]'
                }`}
              >
                Sponsor View
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Interactive Top-Down SVG Map */}
            <div className="lg:col-span-8 bg-[#F5E8CC] border-2 border-[#2B1C16]/20 rounded-2xl overflow-hidden shadow-lg">
              <div className="px-4 py-2.5 bg-[#2B1C16] text-[#F8EEDB] flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em]">
                  <Maximize2 className="w-3.5 h-3.5 text-[#F4D77E]" aria-hidden="true" />
                  <span>
                    {viewMode === 'sponsor'
                      ? 'Sponsor Branding & Visibility View'
                      : 'Visitor Flow & Zone Overview'}
                  </span>
                </div>

                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => adjustZoom(-0.15)}
                    aria-label="Zoom out ground plan"
                    className="w-8 h-8 inline-flex items-center justify-center rounded bg-[#F8EEDB]/12 hover:bg-[#F8EEDB]/22 text-[#F8EEDB] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] font-bold tabular-nums min-w-[42px] text-center">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustZoom(0.15)}
                    aria-label="Zoom in ground plan"
                    className="w-8 h-8 inline-flex items-center justify-center rounded bg-[#F8EEDB]/12 hover:bg-[#F8EEDB]/22 text-[#F8EEDB] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label="Reset ground plan zoom"
                    className="w-8 h-8 inline-flex items-center justify-center rounded bg-[#F8EEDB]/12 hover:bg-[#F8EEDB]/22 text-[#F8EEDB] cursor-pointer ml-1"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="sm:hidden px-4 py-1.5 bg-[#E7D5AE] text-[10px] font-bold uppercase tracking-[0.12em] text-[#4A3329] text-center">
                Swipe horizontally or zoom to explore every zone →
              </div>
              <div className="overflow-auto p-3 sm:p-5 bg-[#EFE1C2] touch-pan-x touch-pan-y">
                <div
                  style={{
                    transform: `scale(${zoom})`,
                    transformOrigin: 'top left',
                    width: '100%',
                    minWidth: '640px',
                  }}
                  className="transition-transform duration-200"
                >
                  <svg
                    viewBox="0 0 902 580"
                    role="img"
                    aria-label="Provisional conceptual ground plan for Mukh e Rochok showing gates, food stall zones, concert stage, cooking class pavilion, sponsor zones, facilities, and circulation pathways"
                    className="w-full h-auto block rounded-xl border border-[#2B1C16]/25 bg-[#F8EEDB]"
                  >
                    {/* Subtle ground grid */}
                    <defs>
                      <pattern
                        id="groundGrid"
                        width="32"
                        height="32"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 32 0 L 0 0 0 32"
                          fill="none"
                          stroke="#2B1C16"
                          strokeWidth="0.5"
                          opacity="0.08"
                        />
                      </pattern>
                    </defs>
                    <rect x="0" y="0" width="902" height="580" fill="url(#groundGrid)" />

                    {/* Outer site perimeter + emergency corridor dashed border */}
                    <rect
                      x="20"
                      y="20"
                      width="862"
                      height="540"
                      rx="16"
                      fill="none"
                      stroke="#C93635"
                      strokeWidth="2"
                      strokeDasharray="8 6"
                      opacity="0.45"
                    />
                    <text
                      x="451"
                      y="14"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill="#4A3329"
                      letterSpacing="2"
                    >
                      NORTH · EMERGENCY &amp; SERVICE PERIMETER (PROVISIONAL)
                    </text>

                    {/* Render all 12 conceptual zones */}
                    {GROUND_PLAN_ZONES.map((zone) => {
                      const isSelected = zone.id === selectedZone.id;
                      const isSponsorHighlighted =
                        viewMode === 'sponsor' &&
                        (zone.category === 'sponsor' ||
                          zone.category === 'stage' ||
                          zone.category === 'gate');
                      const dimmed =
                        viewMode === 'sponsor' &&
                        !isSponsorHighlighted &&
                        zone.category !== 'workshop';

                      const fillOpacity = dimmed ? 0.32 : isSelected ? 0.96 : 0.84;
                      const textDark =
                        zone.color === '#F4D77E' ||
                        zone.color === '#E9AE32' ||
                        zone.color === '#D8C7A6';

                      return (
                        <g
                          key={zone.id}
                          role="button"
                          tabIndex={0}
                          aria-label={`${zone.label} (${zone.code})`}
                          onClick={() => setSelectedZoneId(zone.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedZoneId(zone.id);
                            }
                          }}
                          style={{ cursor: 'pointer', outline: 'none' }}
                        >
                          <rect
                            x={zone.x}
                            y={zone.y}
                            width={zone.w}
                            height={zone.h}
                            rx="10"
                            fill={zone.color}
                            fillOpacity={fillOpacity}
                            stroke={isSelected || isSponsorHighlighted ? '#2B1C16' : '#2B1C16'}
                            strokeWidth={isSelected ? 3.5 : isSponsorHighlighted ? 2.5 : 1.2}
                          />

                          {/* Individual stall grids inside food zones */}
                          {zone.showSubGrid && zone.subCols && zone.subRows && (
                            <g opacity={dimmed ? 0.3 : 0.72}>
                              {Array.from({ length: zone.subRows }).map((_, r) =>
                                Array.from({ length: zone.subCols! }).map((__, c) => {
                                  const padX = 14;
                                  const topY = 46;
                                  const gap = 8;
                                  const cellW =
                                    (zone.w - padX * 2 - gap * (zone.subCols! - 1)) /
                                    zone.subCols!;
                                  const cellH =
                                    (zone.h - topY - 14 - gap * (zone.subRows! - 1)) /
                                    zone.subRows!;
                                  const cx = zone.x + padX + c * (cellW + gap);
                                  const cy = zone.y + topY + r * (cellH + gap);
                                  return (
                                    <g key={`${zone.id}-${r}-${c}`}>
                                      <rect
                                        x={cx}
                                        y={cy}
                                        width={cellW}
                                        height={cellH}
                                        rx="5"
                                        fill="#F8EEDB"
                                        stroke="#2B1C16"
                                        strokeWidth="1"
                                      />
                                      <text
                                        x={cx + cellW / 2}
                                        y={cy + cellH / 2 + 4}
                                        textAnchor="middle"
                                        fontSize="10"
                                        fontWeight="700"
                                        fill="#4A3329"
                                      >
                                        Stall Bay
                                      </text>
                                    </g>
                                  );
                                }),
                              )}
                            </g>
                          )}

                          <text
                            x={zone.x + zone.w / 2}
                            y={zone.showSubGrid ? zone.y + 22 : zone.y + zone.h / 2 - 4}
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight="800"
                            fill={textDark ? '#2B1C16' : '#F8EEDB'}
                            letterSpacing="0.8"
                          >
                            {zone.code}
                          </text>
                          <text
                            x={zone.x + zone.w / 2}
                            y={zone.showSubGrid ? zone.y + 36 : zone.y + zone.h / 2 + 12}
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight="700"
                            fill={textDark ? '#2B1C16' : '#F8EEDB'}
                          >
                            {zone.shortLabel}
                          </text>
                        </g>
                      );
                    })}

                    {/* Directional flow arrows */}
                    <g
                      fill="none"
                      stroke="#2B1C16"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      opacity="0.58"
                    >
                      {/* Entry arrow */}
                      <path d="M134 480 L134 460 M128 466 L134 460 L140 466" />
                      {/* Exit arrow */}
                      <path d="M775 460 L775 480 M769 474 L775 480 L781 474" />
                      {/* Central flow */}
                      <path d="M276 310 L294 310 M288 304 L294 310 L288 316" />
                      <path d="M644 310 L626 310 M632 304 L626 310 L632 316" />
                    </g>

                    {/* Compass indicator */}
                    <g transform="translate(866, 558)">
                      <circle cx="0" cy="0" r="14" fill="#2B1C16" />
                      <text
                        x="0"
                        y="4"
                        textAnchor="middle"
                        fontSize="10"
                        fontWeight="800"
                        fill="#F4D77E"
                      >
                        N
                      </text>
                    </g>
                  </svg>
                </div>
              </div>

              {/* Compact Legend */}
              <div className="px-4 py-3.5 bg-[#F8EEDB] border-t border-[#2B1C16]/15 flex flex-wrap items-center gap-x-4 gap-y-2">
                {ZONE_LEGEND.map((item) => (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#2B1C16]"
                  >
                    <span
                      className="w-3 h-3 rounded-sm border border-[#2B1C16]/25 shrink-0"
                      style={{ backgroundColor: item.color }}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Selected Zone Detail Drawer */}
            <aside className="lg:col-span-4 space-y-4">
              <div className="liquid-glass-warm rounded-2xl p-6 border border-[#2B1C16]/18">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="px-2.5 py-1 rounded text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#F8EEDB]"
                    style={{
                      backgroundColor:
                        selectedZone.color === '#F4D77E' ||
                        selectedZone.color === '#E9AE32' ||
                        selectedZone.color === '#D8C7A6'
                          ? '#2B1C16'
                          : selectedZone.color,
                    }}
                  >
                    Zone {selectedZone.code}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#4A3329]">
                    Provisional
                  </span>
                </div>

                <h3 className="mt-3 font-editorial text-2xl font-black text-[#2B1C16] leading-tight">
                  {selectedZone.label}
                </h3>

                <p className="mt-3 text-sm text-[#4A3329] leading-relaxed">
                  {viewMode === 'sponsor'
                    ? selectedZone.sponsorNote
                    : selectedZone.visitorNote}
                </p>

                <div className="mt-5 pt-4 border-t border-[#2B1C16]/14">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#2B1C16]">
                    {viewMode === 'sponsor' ? 'Visitor Experience' : 'Sponsor Perspective'}
                  </p>
                  <p className="mt-1 text-xs text-[#4A3329] leading-relaxed">
                    {viewMode === 'sponsor'
                      ? selectedZone.visitorNote
                      : selectedZone.sponsorNote}
                  </p>
                </div>

                {viewMode === 'sponsor' && (
                  <button
                    type="button"
                    onClick={onSponsorEnquiry}
                    className="mt-5 w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-extrabold uppercase tracking-[0.08em] bg-[#C93635] hover:bg-[#a62928] text-[#F8EEDB] transition-colors cursor-pointer"
                  >
                    <span>Discuss This Zone</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="p-4 rounded-xl bg-[#F5E8CC] border border-[#2B1C16]/16 flex items-start gap-2.5 text-xs text-[#4A3329]">
                <Info className="w-4 h-4 text-[#C93635] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  Select any zone on the map to inspect both visitor wayfinding and sponsor
                  branding opportunities. Layout is a provisional conceptual illustration.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
