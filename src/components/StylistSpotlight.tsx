import { ArrowUpRight, Star } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface StylistSpotlightProps {
  onRequestStylist: (stylistPreference: string, suggestedServiceId?: string) => void;
}

const SENIOR_STYLISTS = [
  {
    name: 'Ashley Carter',
    role: 'Senior Hair Stylist',
    specialties: 'Hair Botox · Dimensional Balayage · Precision Cuts',
    bio: 'Known across SoHo for disciplined color formulation, damage-conscious lightening, and silky Hair Botox finishes that hold their polish for months.',
    preferenceValue: 'Ashley Carter (Senior Hair Stylist)',
  },
  {
    name: 'Megan Brooks',
    role: 'Senior Hair Stylist',
    specialties: 'Money-Piece Framing · Hair Botox · Restorative Smoothing',
    bio: 'Celebrated by clients for warm, attentive consultations, custom face-framing placement, and meticulous shine-restoring treatments tailored to hair texture.',
    preferenceValue: 'Megan Brooks (Senior Hair Stylist)',
  },
];

export function StylistSpotlight({ onRequestStylist }: StylistSpotlightProps) {
  return (
    <section
      id="stylists"
      className="border-b border-[#111111] bg-[#F4F4F2] py-12 sm:py-16 lg:py-20 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Magazine-Framed Architectural Split Container */}
        <div className="border border-[#111111] bg-white">
          {/* Editorial Top Caption Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#111111] px-5 py-3.5 font-mono text-[11px] tracking-[0.14em] text-[#555550] uppercase sm:px-8">
            <span className="font-semibold text-[#C83E5B]">02. Senior Stylist Spotlight</span>
            <span>Ashley Carter &amp; Megan Brooks · Hair Botox &amp; Custom Color Specialists</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Framed Photography Column */}
            <div className="flex flex-col border-b border-[#111111] bg-[#F4F4F2] lg:col-span-5 lg:border-r lg:border-b-0">
              <div className="relative flex-1 min-h-[340px] lg:min-h-[520px]">
                <StudioImage
                  src={STUDIO_IMAGES.stylists.url}
                  alt={STUDIO_IMAGES.stylists.alt}
                  caption="Senior Stylists Ashley Carter & Megan Brooks"
                  icon="scissors"
                  className="h-full w-full"
                />
              </div>
              <div className="border-t border-[#111111] bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#555550]">
                  <span className="font-semibold text-[#111111]">Client Praise · Claire Bennett</span>
                  <span className="inline-flex items-center gap-0.5 text-[#C83E5B]" aria-label="5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-[#C83E5B] text-[#C83E5B]" />
                    ))}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#111111]">
                  &ldquo;Visited for a Hair Botox and highlight treatment. Senior Hair Stylists
                  Ashley Carter and Megan Brooks provided exceptional service and results I
                  couldn&apos;t be happier with.&rdquo;
                </p>
              </div>
            </div>

            {/* Right Editorial Profile & Booking Column */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div>
                <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#111111]">
                  Meet Senior Hair Stylists Ashley Carter &amp; Megan Brooks
                </h2>
                <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#555550]">
                  Great hair transformations start with listening. Ashley Carter and Megan Brooks
                  lead our hair color and Hair Botox floor in SoHo, pairing editorial precision
                  with unhurried, personalized care so every highlight and smoothing treatment
                  leaves your hair healthier than when you walked in.
                </p>

                {/* Two-Column Hairline Stylist Dossiers */}
                <div className="mt-8 grid grid-cols-1 border border-[#111111]/20 sm:grid-cols-2">
                  {SENIOR_STYLISTS.map((stylist, index) => (
                    <div
                      key={stylist.name}
                      className={`flex flex-col justify-between p-6 ${
                        index === 0
                          ? 'border-b border-[#111111]/20 sm:border-r sm:border-b-0'
                          : ''
                      }`}
                    >
                      <div>
                        <p className="font-mono text-[11px] tracking-[0.12em] text-[#C83E5B] uppercase">
                          {stylist.role}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-bold text-[#111111]">
                          {stylist.name}
                        </h3>
                        <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#555550]">
                          {stylist.specialties}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-[#111111]/85">
                          {stylist.bio}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#111111]/10">
                        <button
                          type="button"
                          onClick={() =>
                            onRequestStylist(stylist.preferenceValue, 'srv-botox-highlights')
                          }
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#111111] transition-colors hover:text-[#C83E5B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E5B]"
                        >
                          <span>Book with {stylist.name.split(' ')[0]}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Primary Combined Booking Bar */}
              <div className="mt-8 flex flex-col gap-4 border-t border-[#111111] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#111111] uppercase tracking-[0.08em]">
                    Most-Booked Pairing · $380
                  </p>
                  <p className="mt-1 text-sm text-[#555550]">
                    Hair Botox &amp; Balayage Duo · Late-evening slots available
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onRequestStylist(
                      'Ashley Carter or Megan Brooks (Senior Hair Stylists)',
                      'srv-botox-highlights',
                    )
                  }
                  className="inline-flex h-12 items-center justify-center gap-2 bg-[#C83E5B] px-6 text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors duration-150 hover:bg-[#A62F49] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                >
                  <span>Book Appointment</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
