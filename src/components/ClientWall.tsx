import { ArrowUpRight, Star } from 'lucide-react';
import { CLIENT_REVIEWS, STUDIO_INFO } from '../data/studioData';

interface ClientWallProps {
  onBookReviewService: (serviceId: string, stylist?: string) => void;
}

const PRAISED_HIGHLIGHTS = [
  'Money-Piece & Custom Hair Color',
  'Hair Botox & Highlights',
  'Signature Hydra Facials',
  'Clean Mani-Pedi Care',
  'Warm, Friendly Studio Vibe',
];

export function ClientWall({ onBookReviewService }: ClientWallProps) {
  return (
    <section
      id="reviews"
      className="border-b border-[#111111] bg-[#F4F4F2] py-12 sm:py-16 lg:py-20 scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Aggregate Proof Header */}
        <div className="flex flex-col gap-6 border-b border-[#111111] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.14em] text-[#C83E5B] uppercase">
              04. Verified Client Reviews
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#111111]">
              Loved Across New York
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 border border-[#111111] bg-white px-5 py-4">
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-4xl font-extrabold leading-none tracking-tight text-[#111111] tabular-nums">
                {STUDIO_INFO.rating}
              </span>
              <span className="font-mono text-xs text-[#555550]">/ 5.0</span>
            </div>
            <div className="h-9 w-[1px] bg-[#111111]/15" aria-hidden="true" />
            <div>
              <div className="flex items-center gap-1" aria-label="4.9 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-[#C83E5B] text-[#C83E5B]"
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <p className="mt-1 font-mono text-xs text-[#555550] tabular-nums">
                {STUDIO_INFO.reviewCount} Verified Client Reviews · {STUDIO_INFO.ownership}
              </p>
            </div>
          </div>
        </div>

        {/* Sharp Monochrome & Rose Review Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {CLIENT_REVIEWS.map((review, index) => (
            <article
              key={review.id}
              className="flex flex-col justify-between border border-[#111111] bg-white p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[#111111]/12 pb-4">
                  <span className="font-mono text-[11px] tracking-[0.12em] text-[#555550] uppercase tabular-nums">
                    0{index + 1} · {review.verifiedSource}
                  </span>
                  <div className="flex items-center gap-0.5" aria-label="5 stars">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-[#C83E5B] text-[#C83E5B]"
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-[#111111]">
                  {review.highlightPhrase}
                </h3>

                <blockquote className="mt-3 text-sm leading-relaxed text-[#555550]">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 border-t border-[#111111]/12 pt-4">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-display text-base font-bold text-[#111111]">{review.author}</p>
                  {review.stylistMention && (
                    <span className="font-mono text-[11px] font-medium text-[#C83E5B]">
                      {review.stylistMention}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 font-mono text-[11px] text-[#555550]">
                  {review.serviceLabel}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    onBookReviewService(
                      review.linkedServiceId,
                      review.stylistMention
                        ? 'Ashley Carter or Megan Brooks (Senior Hair Stylists)'
                        : undefined,
                    )
                  }
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#111111] transition-colors hover:text-[#C83E5B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E5B]"
                >
                  <span>Book this exact treatment</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Clean Unboxed Client Consensus Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#111111]/15 pt-6 font-mono text-xs text-[#555550]">
          <span className="font-semibold text-[#111111] uppercase tracking-[0.1em]">
            Most Praised in Reviews:
          </span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            {PRAISED_HIGHLIGHTS.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-3">
                <span>{item}</span>
                {idx < PRAISED_HIGHLIGHTS.length - 1 && (
                  <span className="text-[#C83E5B]" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
