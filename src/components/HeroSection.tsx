import { ArrowDownRight, ArrowUpRight, Clock, MapPin, Star } from 'lucide-react';
import { MARQUEE_ITEMS, STUDIO_IMAGES, STUDIO_INFO } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface HeroSectionProps {
  onOpenBooking: () => void;
  onQuickSelectStylists: () => void;
}

export function HeroSection({ onOpenBooking, onQuickSelectStylists }: HeroSectionProps) {
  return (
    <section id="top" className="bg-white">
      {/* Editorial Masthead Band */}
      <div className="mx-auto max-w-[1440px] px-4 pt-6 pb-7 sm:px-6 lg:px-10 lg:pt-9 lg:pb-9">
        {/* Clean unboxed monospace metadata rail */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-[#111111]/15 pb-3 font-mono text-[11px] sm:text-xs tracking-[0.12em] text-[#555550] uppercase tabular-nums">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-[#111111]">
              {STUDIO_INFO.rating}★ / {STUDIO_INFO.reviewCount} REVIEWS
            </span>
            <span aria-hidden="true">•</span>
            <span>SOHO, NEW YORK</span>
            <span aria-hidden="true">•</span>
            <span className="text-[#C83E5B] font-medium">OPEN UNTIL 10 PM</span>
          </div>
          <div className="hidden sm:block text-[#555550]">
            SOHO, NEW YORK, NY 10012
          </div>
        </div>

        {/* Full-Width Oversized Contemporary Display Headline */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="font-display text-[clamp(2.35rem,5.4vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-[#111111]">
            ASHLEY&apos;S <span className="text-[#C83E5B]">·</span> HAIR &amp; MAKEUP STUDIO
          </h1>
          <p className="max-w-xs font-mono text-xs leading-relaxed text-[#555550] lg:text-right">
            Precision color, Hair Botox &amp; radiant Hydra Facials in the heart of SoHo.
          </p>
        </div>
      </div>

      {/* Full-Width Kinetic Marquee Ticker Strip */}
      <div
        aria-label="Studio signature services ticker"
        className="overflow-hidden border-y border-[#111111] bg-[#111111] py-3 text-white"
      >
        <div className="animate-studio-marquee">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex shrink-0 items-center font-mono text-xs tracking-[0.18em] uppercase"
            >
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${dupIndex}-${item}`} className="inline-flex items-center">
                  <span className="px-5">{item}</span>
                  <span className="text-[#C83E5B]" aria-hidden="true">
                    •
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Sharp Dual-Column Architectural Hero */}
      <div className="mx-auto max-w-[1440px] border-b border-[#111111]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Editorial Statement & Instant Booking Column */}
          <div className="flex flex-col justify-between border-b border-[#111111] bg-white p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0 lg:p-10">
            <div className="space-y-6">
              {/* Architectural Studio Stamp: Women-Owned · 4.9★ Google Rating */}
              <div className="inline-flex items-center gap-4 border border-[#111111] bg-[#F4F4F2] px-4 py-3">
                <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center border border-[#111111] bg-white">
                  <span className="font-display text-base font-extrabold leading-none text-[#111111] tabular-nums">
                    4.9
                  </span>
                  <Star
                    className="mt-0.5 h-3 w-3 fill-[#C83E5B] text-[#C83E5B]"
                    strokeWidth={1.5}
                  />
                </div>
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#C83E5B] uppercase">
                    Women-Owned Business
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#111111] tabular-nums">
                    4.9★ Google Rating · 85 Reviews
                  </p>
                </div>
              </div>

              <h2 className="font-display text-[clamp(1.75rem,2.7vw,2.65rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#111111]">
                High-fashion hair color, restorative Hair Botox, and warm SoHo hospitality.
              </h2>

              <p className="max-w-[46ch] text-base leading-relaxed text-[#555550]">
                Step into our light-filled sanctuary in SoHo, New York for bespoke money-piece
                highlights, deep-smoothing Hair Botox by Senior Stylists{' '}
                <button
                  type="button"
                  onClick={onQuickSelectStylists}
                  className="font-semibold text-[#111111] underline decoration-[#C83E5B] decoration-2 underline-offset-4 transition-colors hover:text-[#C83E5B]"
                >
                  Ashley Carter &amp; Megan Brooks
                </button>
                , glow-inducing Hydra Facials, and late-evening appointments until 10:00 PM.
              </p>

              {/* Primary CTA + Direct Menu Anchor */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex h-12 items-center gap-2.5 bg-[#C83E5B] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A62F49] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                >
                  <span>Book Appointment</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </button>
                <a
                  href="#services"
                  className="inline-flex h-12 items-center gap-2 border border-[#111111] bg-white px-5 text-sm font-semibold text-[#111111] transition-colors duration-150 hover:bg-[#F4F4F2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E5B]"
                >
                  <span>Explore Service Menu</span>
                  <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </div>
            </div>

            {/* Clean Architectural Footer Strip inside Hero Column */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#111111]/15 pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C83E5B]" strokeWidth={1.75} />
                <div className="text-xs leading-relaxed text-[#555550]">
                  <p className="font-semibold text-[#111111]">{STUDIO_INFO.addressLine1}</p>
                  <p>{STUDIO_INFO.addressLine2}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C83E5B]" strokeWidth={1.75} />
                <div className="text-xs leading-relaxed text-[#555550]">
                  <p className="font-semibold text-[#111111]">Open Daily Until 10:00 PM</p>
                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="font-mono tabular-nums hover:text-[#111111]"
                  >
                    {STUDIO_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Dual-Plate Editorial Photography Diptych */}
          <div className="grid grid-cols-1 sm:grid-cols-12 lg:col-span-7 bg-[#F4F4F2]">
            {/* Primary Vertical Beauty Plate */}
            <figure className="flex flex-col border-b border-[#111111] sm:col-span-7 sm:border-r sm:border-b-0">
              <div className="relative flex-1 min-h-[340px] sm:min-h-[460px]">
                <StudioImage
                  src={STUDIO_IMAGES.heroColor.url}
                  alt={STUDIO_IMAGES.heroColor.alt}
                  caption="Money-Piece & Dimensional Color"
                  icon="scissors"
                  priority
                  className="h-full w-full"
                />
              </div>
              <figcaption className="flex items-center justify-between border-t border-[#111111] bg-white px-4 py-3 font-mono text-[11px] tracking-[0.08em] text-[#555550] uppercase">
                <span className="font-medium text-[#111111]">01. Money-Piece &amp; Color</span>
                <span>Signature Look</span>
              </figcaption>
            </figure>

            {/* Secondary Interior & Late-Hours Column */}
            <div className="flex flex-col sm:col-span-5">
              <figure className="flex flex-1 flex-col">
                <div className="relative flex-1 min-h-[240px] sm:min-h-[280px]">
                  <StudioImage
                    src={STUDIO_IMAGES.heroInterior.url}
                    alt={STUDIO_IMAGES.heroInterior.alt}
                    caption="SoHo Studio Sanctuary"
                    icon="sparkles"
                    priority
                    className="h-full w-full"
                  />
                </div>
                <figcaption className="flex items-center justify-between border-t border-[#111111] bg-white px-4 py-3 font-mono text-[11px] tracking-[0.08em] text-[#555550] uppercase">
                  <span className="font-medium text-[#111111]">02. The SoHo Floor</span>
                  <span>NY 10012</span>
                </figcaption>
              </figure>

              {/* Editorial Studio Promise Callout Block */}
              <div className="border-t border-[#111111] bg-[#F4F4F2] p-5">
                <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#C83E5B] uppercase">
                  Evening Appointments Welcome
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#111111]">
                  Working late or prepping for a Manhattan evening? Book Hair Botox, Hydra Facials,
                  or glam slots open daily right up to{' '}
                  <span className="font-mono font-semibold tabular-nums">10:00 PM</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
