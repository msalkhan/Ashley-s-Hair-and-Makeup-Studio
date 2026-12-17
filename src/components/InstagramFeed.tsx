import { useEffect, useState } from 'react';
import { ArrowUpRight, Clock, Heart, Instagram, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  INSTAGRAM_CATEGORIES,
  INSTAGRAM_POSTS,
  type InstagramCategory,
  type InstagramPost,
} from '../data/studioData';
import { StudioImage } from './StudioImage';

interface InstagramFeedProps {
  onBookLook: (serviceId: string, stylist?: string) => void;
}

export function InstagramFeed({ onBookLook }: InstagramFeedProps) {
  const [activeCategory, setActiveCategory] = useState<InstagramCategory>('All');
  const [likedPostIds, setLikedPostIds] = useState<string[]>([]);
  const [activePost, setActivePost] = useState<InstagramPost | null>(null);

  const visiblePosts =
    activeCategory === 'All'
      ? INSTAGRAM_POSTS
      : INSTAGRAM_POSTS.filter((post) => post.category === activeCategory);

  const toggleLike = (postId: string) => {
    setLikedPostIds((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId],
    );
  };

  useEffect(() => {
    if (!activePost) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePost]);

  return (
    <section
      id="instagram-feed"
      className="border-b border-[#111111] bg-white scroll-mt-16"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Masthead */}
        <div className="flex flex-col gap-5 border-b border-[#111111] px-4 py-10 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-12">
          <div>
            <p className="font-mono text-xs tracking-[0.14em] text-[#C83E5B] uppercase">
              05. Studio Social Journal
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#111111]">
              Fresh From The Chair
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#111111]">
              <Instagram className="h-4 w-4 text-[#C83E5B]" strokeWidth={1.8} />
              <span>@ashleyssohostudio</span>
              <span className="text-[#555550] font-normal">· SoHo, New York</span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#555550] lg:text-right">
              Recent transformations, color formulas, and hair styling trends straight from our
              styling floor. Tap any look to inspect the details or book it directly.
            </p>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#111111] bg-[#F4F4F2] px-4 py-3.5 sm:px-6 lg:px-10">
          <div
            role="group"
            aria-label="Filter Instagram gallery by trend"
            className="flex flex-wrap items-center gap-1.5"
          >
            {INSTAGRAM_CATEGORIES.map((category) => {
              const active = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={active}
                  className={`inline-flex h-9 items-center border px-3.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E5B] ${
                    active
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-[#111111]/20 bg-white text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  {category === 'All' ? 'All Looks' : category}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs text-[#555550] tabular-nums">
            Showing <span className="font-semibold text-[#111111]">{visiblePosts.length}</span>{' '}
            recent studio posts
          </p>
        </div>

        {/* Crisp 1px-Divided Visual Instagram Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 bg-[#111111]/15 gap-[1px]">
          {visiblePosts.map((post, idx) => {
            const isLiked = likedPostIds.includes(post.id);
            const displayLikes = post.initialLikes + (isLiked ? 1 : 0);

            return (
              <article
                key={post.id}
                className="group flex flex-col justify-between bg-white"
              >
                {/* Interactive Visual Plate */}
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  aria-label={`Inspect ${post.trendTitle}`}
                  className="relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C83E5B]"
                >
                  <div className="aspect-square w-full overflow-hidden bg-[#F4F4F2]">
                    <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                      <StudioImage
                        src={post.imageUrl}
                        alt={post.imageAlt}
                        caption={post.trendTitle}
                        icon={post.fallbackIcon}
                        className="h-full w-full"
                      />
                    </div>
                  </div>

                  {/* Measured Bottom Gradient Scrim on Hover for Crisp Caption Readability */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-90 transition-opacity duration-200 group-hover:opacity-100"
                  />

                  <div className="absolute right-4 bottom-3.5 left-4 flex items-end justify-between gap-3 text-white">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] tracking-[0.12em] text-white/85 uppercase">
                        0{idx + 1} · {post.category}
                      </p>
                      <h3 className="mt-0.5 font-display text-lg font-bold leading-snug tracking-tight text-white truncate">
                        {post.trendTitle}
                      </h3>
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center bg-[#C83E5B] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                    </span>
                  </div>
                </button>

                {/* Editorial Post Metadata & Actions Bar */}
                <div className="flex flex-col justify-between gap-3 border-t border-[#111111]/15 p-4 sm:p-5">
                  <p className="line-clamp-2 text-xs leading-relaxed text-[#555550]">
                    <span className="font-semibold text-[#111111]">{post.handle}</span>{' '}
                    {post.caption}
                  </p>

                  <div className="flex items-center justify-between gap-3 border-t border-[#111111]/10 pt-3">
                    <div className="flex items-center gap-3 font-mono text-[11px] text-[#555550] tabular-nums">
                      <button
                        type="button"
                        onClick={() => toggleLike(post.id)}
                        aria-pressed={isLiked}
                        aria-label={isLiked ? `Unlike ${post.trendTitle}` : `Like ${post.trendTitle}`}
                        className={`inline-flex items-center gap-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E5B] ${
                          isLiked ? 'font-semibold text-[#C83E5B]' : 'text-[#111111] hover:text-[#C83E5B]'
                        }`}
                      >
                        <Heart
                          className={`h-3.5 w-3.5 ${isLiked ? 'fill-[#C83E5B] text-[#C83E5B]' : ''}`}
                          strokeWidth={2}
                        />
                        <span>{displayLikes}</span>
                      </button>
                      <span aria-hidden="true">·</span>
                      <span>{post.stylistCredit}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onBookLook(post.linkedServiceId, post.preferredStylistOption)}
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#111111] transition-colors hover:text-[#C83E5B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E5B]"
                    >
                      <span>Book Look</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Look Lightbox Modal */}
      <AnimatePresence>
        {activePost && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="instagram-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setActivePost(null)}
              className="fixed inset-0 bg-[#111111]/60 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 grid w-full max-w-4xl grid-cols-1 overflow-hidden border border-[#111111] bg-white md:grid-cols-12"
            >
              {/* Left Full Visual Plate */}
              <div className="aspect-square md:col-span-7 md:aspect-auto md:min-h-[460px] bg-[#F4F4F2]">
                <StudioImage
                  src={activePost.imageUrl}
                  alt={activePost.imageAlt}
                  caption={activePost.trendTitle}
                  icon={activePost.fallbackIcon}
                  className="h-full w-full"
                />
              </div>

              {/* Right Editorial Post Details */}
              <div className="flex flex-col justify-between border-t border-[#111111] p-6 md:col-span-5 md:border-t-0 md:border-l">
                <div>
                  <div className="flex items-start justify-between gap-3 border-b border-[#111111]/15 pb-4">
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#111111]">
                        {activePost.handle}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#555550]">
                        SoHo, New York, NY 10012 · {activePost.postedAgo}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActivePost(null)}
                      aria-label="Close post preview"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#111111]/20 text-[#111111] hover:border-[#111111] hover:bg-[#F4F4F2]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#C83E5B] uppercase">
                    {activePost.category}
                  </p>
                  <h3
                    id="instagram-modal-title"
                    className="mt-1 font-display text-2xl font-extrabold leading-tight text-[#111111]"
                  >
                    {activePost.trendTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#555550]">
                    {activePost.caption}
                  </p>

                  <dl className="mt-5 space-y-2 border-y border-[#111111]/15 py-4 font-mono text-xs tabular-nums">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#555550]">Styled By</dt>
                      <dd className="font-semibold text-[#111111]">{activePost.stylistCredit}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#555550]">Estimated Price</dt>
                      <dd className="font-semibold text-[#111111]">${activePost.priceUsd}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-[#555550]">Session Length</dt>
                      <dd className="inline-flex items-center gap-1 font-semibold text-[#111111]">
                        <Clock className="h-3.5 w-3.5 text-[#C83E5B]" />
                        <span>{activePost.durationLabel}</span>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const targetService = activePost.linkedServiceId;
                      const targetStylist = activePost.preferredStylistOption;
                      setActivePost(null);
                      onBookLook(targetService, targetStylist);
                    }}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 bg-[#C83E5B] px-5 text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#A62F49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                  >
                    <span>Book This Exact Look</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleLike(activePost.id)}
                    className="inline-flex h-10 w-full items-center justify-center gap-2 border border-[#111111]/25 bg-white font-mono text-xs font-semibold text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#F4F4F2] tabular-nums"
                  >
                    <Heart
                      className={`h-3.5 w-3.5 ${
                        likedPostIds.includes(activePost.id)
                          ? 'fill-[#C83E5B] text-[#C83E5B]'
                          : ''
                      }`}
                    />
                    <span>
                      {likedPostIds.includes(activePost.id) ? 'Saved to Favorites' : 'Like Look'} (
                      {activePost.initialLikes + (likedPostIds.includes(activePost.id) ? 1 : 0)})
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
