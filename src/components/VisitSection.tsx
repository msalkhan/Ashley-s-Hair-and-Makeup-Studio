import { useState } from 'react';
import { ArrowUpRight, Check, Clock, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { STUDIO_IMAGES, STUDIO_INFO } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface VisitSectionProps {
  onOpenBooking: () => void;
}

export function VisitSection({ onOpenBooking }: VisitSectionProps) {
  const [copiedField, setCopiedField] = useState<'address' | 'phone' | 'email' | null>(null);

  const handleCopy = async (value: string, field: 'address' | 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    }
  };

  return (
    <footer id="visit" className="bg-white scroll-mt-16">
      {/* SoHo Visit Card */}
      <div className="mx-auto max-w-[1440px] border-b border-[#111111]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Studio Details Column */}
          <div className="flex flex-col justify-between border-b border-[#111111] p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0 lg:p-12">
            <div>
              <p className="font-mono text-xs tracking-[0.14em] text-[#C83E5B] uppercase">
                06. Visit the Studio · SoHo, New York
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,3.1rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#111111]">
                SoHo, New York, NY 10012
              </h2>
              <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-[#555550]">
                Situated in the heart of SoHo with late-evening studio hours every single day until
                10:00 PM. Reserve your preferred chair online or call our reception desk directly.
              </p>

              {/* Architectural Information Table */}
              <dl className="mt-8 divide-y divide-[#111111]/15 border-y border-[#111111]/15">
                <div className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C83E5B]" strokeWidth={1.75} />
                    <div>
                      <dt className="font-mono text-[11px] tracking-[0.1em] text-[#555550] uppercase">
                        Neighborhood
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#111111]">
                        {STUDIO_INFO.addressLine1}
                      </dd>
                      <dd className="text-sm text-[#555550]">{STUDIO_INFO.addressLine2}</dd>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(STUDIO_INFO.fullAddress, 'address')}
                    className="inline-flex h-9 items-center gap-1.5 self-start border border-[#111111]/20 bg-[#F4F4F2] px-3 font-mono text-[11px] font-medium text-[#111111] transition-colors hover:border-[#111111] sm:self-center whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#C83E5B]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Location</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C83E5B]" strokeWidth={1.75} />
                    <div>
                      <dt className="font-mono text-[11px] tracking-[0.1em] text-[#555550] uppercase">
                        Studio Reception Desk
                      </dt>
                      <dd className="mt-1 font-mono text-sm font-semibold text-[#111111] tabular-nums">
                        <a href={STUDIO_INFO.phoneHref} className="hover:text-[#C83E5B]">
                          {STUDIO_INFO.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(STUDIO_INFO.phoneDisplay, 'phone')}
                    className="inline-flex h-9 items-center gap-1.5 self-start border border-[#111111]/20 bg-[#F4F4F2] px-3 font-mono text-[11px] font-medium text-[#111111] transition-colors hover:border-[#111111] sm:self-center whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#C83E5B]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Number</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C83E5B]" strokeWidth={1.75} />
                    <div>
                      <dt className="font-mono text-[11px] tracking-[0.1em] text-[#555550] uppercase">
                        Concierge Email
                      </dt>
                      <dd className="mt-1 font-mono text-sm font-semibold text-[#111111]">
                        <a href={STUDIO_INFO.emailHref} className="hover:text-[#C83E5B]">
                          {STUDIO_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(STUDIO_INFO.email, 'email')}
                    className="inline-flex h-9 items-center gap-1.5 self-start border border-[#111111]/20 bg-[#F4F4F2] px-3 font-mono text-[11px] font-medium text-[#111111] transition-colors hover:border-[#111111] sm:self-center whitespace-nowrap shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#C83E5B]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-3 py-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C83E5B]" strokeWidth={1.75} />
                  <div>
                    <dt className="font-mono text-[11px] tracking-[0.1em] text-[#555550] uppercase">
                      Daily Studio Hours
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#111111]">
                      {STUDIO_INFO.hoursRange}
                    </dd>
                    <dd className="text-xs text-[#C83E5B] font-medium mt-0.5">
                      Late-evening appointments available until 10:00 PM
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Action Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex h-12 items-center gap-2 bg-[#C83E5B] px-6 text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors duration-150 hover:bg-[#A62F49] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                <span>Book Appointment</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </button>
              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex h-12 items-center gap-2 border border-[#111111] bg-white px-5 text-xs font-semibold tracking-[0.08em] text-[#111111] uppercase transition-colors duration-150 hover:bg-[#F4F4F2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E5B]"
              >
                <Phone className="h-3.5 w-3.5" strokeWidth={1.8} />
                <span>Call to Reserve</span>
              </a>
              <a
                href={STUDIO_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-1.5 px-2 font-mono text-xs font-semibold text-[#555550] transition-colors hover:text-[#111111] whitespace-nowrap shrink-0"
              >
                <span>View SoHo Map</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Architectural SoHo Map Schematic & Interior Plate */}
          <div className="flex flex-col bg-[#F4F4F2] lg:col-span-6">
            {/* Minimalist Architectural Grid Map of SoHo, New York, NY 10012 */}
            <div className="relative border-b border-[#111111] bg-white p-6 sm:p-8">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] tracking-[0.1em] text-[#555550] uppercase">
                <span className="font-semibold text-[#111111]">SoHo Neighborhood Locator</span>
                <span className="tabular-nums">40.7233° N · 74.0030° W</span>
              </div>

              <div className="relative overflow-hidden border border-[#111111]/20 bg-[#F4F4F2]">
                <svg
                  viewBox="0 0 640 250"
                  role="img"
                  aria-label="Architectural map schematic centered on SoHo, New York, NY 10012"
                  className="block h-[210px] w-full sm:h-[235px]"
                >
                  {/* Subtle Architectural Grid */}
                  <defs>
                    <pattern id="sohoGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                      <path
                        d="M 32 0 L 0 0 0 32"
                        fill="none"
                        stroke="#111111"
                        strokeOpacity="0.08"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="640" height="250" fill="url(#sohoGrid)" />

                  {/* Main SoHo Cast-Iron District Streets */}
                  <line x1="0" y1="68" x2="640" y2="68" stroke="#111111" strokeWidth="2.5" strokeOpacity="0.25" />
                  <line x1="0" y1="188" x2="640" y2="188" stroke="#111111" strokeWidth="2" strokeOpacity="0.2" />
                  <line x1="168" y1="0" x2="168" y2="250" stroke="#111111" strokeWidth="2.5" strokeOpacity="0.25" />
                  <line x1="472" y1="0" x2="472" y2="250" stroke="#111111" strokeWidth="2" strokeOpacity="0.2" />

                  {/* Street Labels */}
                  <text
                    x="18"
                    y="58"
                    fill="#555550"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                    letterSpacing="1.2"
                  >
                    SPRING ST CORRIDOR
                  </text>
                  <text
                    x="18"
                    y="206"
                    fill="#555550"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                    letterSpacing="1.2"
                  >
                    BROOME ST · SOHO, NEW YORK NY 10012
                  </text>
                  <text
                    x="484"
                    y="26"
                    fill="#555550"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                    letterSpacing="1.2"
                  >
                    BROADWAY
                  </text>

                  {/* SoHo Neighborhood Block Footprint */}
                  <rect
                    x="252"
                    y="92"
                    width="154"
                    height="72"
                    fill="#FFFFFF"
                    stroke="#111111"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="262"
                    y="102"
                    width="54"
                    height="52"
                    fill="#F4F4F2"
                    stroke="#111111"
                    strokeOpacity="0.2"
                  />

                  {/* Neighborhood Pin */}
                  <circle cx="348" cy="128" r="18" fill="#C83E5B" fillOpacity="0.16" />
                  <circle cx="348" cy="128" r="7" fill="#C83E5B" stroke="#FFFFFF" strokeWidth="2" />

                  {/* Callout Tag */}
                  <rect x="372" y="104" width="218" height="48" fill="#111111" />
                  <text
                    x="384"
                    y="124"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    ASHLEY&apos;S STUDIO · SOHO
                  </text>
                  <text
                    x="384"
                    y="141"
                    fill="#C83E5B"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    NEW YORK, NY 10012
                  </text>
                </svg>
              </div>
            </div>

            {/* Studio Floor Image Preview */}
            <div className="relative flex-1 min-h-[210px]">
              <StudioImage
                src={STUDIO_IMAGES.heroInterior.url}
                alt={STUDIO_IMAGES.heroInterior.alt}
                caption="SoHo, New York, NY 10012"
                icon="sparkles"
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quiet Architectural Footer */}
      <div className="mx-auto max-w-[1440px] px-4 pt-8 pb-24 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-base font-extrabold tracking-tight text-[#111111]">
              {STUDIO_INFO.name}
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-[#555550]">
              {STUDIO_INFO.ownership} · {STUDIO_INFO.addressLine1} · {STUDIO_INFO.email}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-[#555550]">
            <a href="#transformation-lab" className="hover:text-[#111111]">
              Transformations
            </a>
            <a href="#stylists" className="hover:text-[#111111]">
              Ashley &amp; Megan
            </a>
            <a href="#services" className="hover:text-[#111111]">
              Services
            </a>
            <a href="#reviews" className="hover:text-[#111111]">
              4.9★ Reviews
            </a>
            <a href={STUDIO_INFO.phoneHref} className="text-[#111111] tabular-nums hover:text-[#C83E5B]">
              {STUDIO_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Transparent Portfolio Showcase Notice */}
        <div className="mt-6 border-t border-[#111111]/12 pt-5 text-center sm:text-left">
          <p className="font-mono text-[11px] tracking-[0.04em] text-[#555550]">
            Concept Website Build by [Your Name] • Demo Portfolio Project
          </p>
        </div>
      </div>
    </footer>
  );
}
