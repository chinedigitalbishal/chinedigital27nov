import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  PlayCircle,
  Star,
} from 'lucide-react';
import { BRAND_INFO } from '../data/brandInfo';
import { GOOGLE_REVIEWS, type GoogleReviewItem } from '../data/reviewsAndVideos';
import type { PageRoute } from '../types';

export const GoogleGLogo: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.3 0 6.08-1.09 8.11-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.23 1.18-3.25 0-6.01-2.19-6.99-5.15H1.01v3.14C3.03 21.18 7.21 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.01 14.02c-.25-.74-.39-1.53-.39-2.34 0-.81.14-1.6.39-2.34V6.2H1.01A11.96 11.96 0 0 0 0 11.68c0 1.93.46 3.76 1.01 5.48l4-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.8 0 3.41.62 4.68 1.84l3.51-3.51C18.07 1.19 15.3 0 12 0 7.21 0 3.03 2.82 1.01 6.2l4 3.14c.98-2.96 3.74-4.59 6.99-4.59Z"
    />
  </svg>
);

interface GoogleReviewCardProps {
  review: GoogleReviewItem;
  compact?: boolean;
  className?: string;
}

export const GoogleReviewCard: React.FC<GoogleReviewCardProps> = ({
  review,
  compact = false,
  className = '',
}) => {
  const [expanded, setExpanded] = useState(false);
  const needsTruncate = compact && review.text.length > 225;
  const initials = review.author
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  return (
    <article
      className={`chine-3d-monolith rounded-2xl p-6 flex flex-col justify-between gap-5 border border-white/10 hover:border-[#00D4FF]/45 transition-colors ${className}`}
    >
      <div className="space-y-4">
        {/* Top Row: Google Logo + 5 Stars + Timestamp */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-white flex items-center justify-center shadow-sm shrink-0">
              <GoogleGLogo className="w-4 h-4" />
            </span>
            <div>
              <div className="flex items-center gap-1 text-[#FBBC05]" aria-label="5 out of 5 stars">
                {Array.from({ length: review.rating }).map((_, sIdx) => (
                  <Star key={sIdx} className="w-3.5 h-3.5 fill-[#FBBC05] text-[#FBBC05]" />
                ))}
              </div>
              <div className="text-[10.5px] text-[#94A3B8] mt-0.5 flex items-center gap-1.5">
                <span>{review.timeAgo}</span>
                {review.isNew && (
                  <span className="px-1.5 py-0.2 rounded bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 font-semibold text-[9.5px]">
                    New
                  </span>
                )}
              </div>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10.5px] font-medium text-[#CBD5E1] shrink-0">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>Google</span>
          </span>
        </div>

        {/* Original Review Text */}
        <div className="space-y-2">
          <p
            className={`text-sm text-[#E2E8F0] leading-relaxed whitespace-pre-line ${
              needsTruncate && !expanded ? 'line-clamp-5' : ''
            }`}
          >
            &ldquo;{review.text}&rdquo;
          </p>
          {needsTruncate && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="text-xs font-semibold text-[#00D4FF] hover:text-white transition-colors cursor-pointer"
            >
              {expanded ? 'Show less' : 'Read full review'}
            </button>
          )}
        </div>
      </div>

      {/* Reviewer Identity Footer */}
      <footer className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#1677FF] to-[#00D4FF] text-white text-xs font-bold flex items-center justify-center shrink-0">
            {initials || 'G'}
          </span>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-bold text-white truncate">
              {review.author}
            </div>
            <div className="text-[11px] text-[#94A3B8] truncate">{review.authorMeta}</div>
          </div>
        </div>
        <GoogleGLogo className="w-4 h-4 shrink-0 opacity-90" />
      </footer>
    </article>
  );
};

interface GoogleReviewsSectionProps {
  onNavigate?: (route: PageRoute) => void;
  variant?: 'strip' | 'grid';
  showActionLinks?: boolean;
  sectionId?: string;
  className?: string;
}

/**
 * Reusable Verified Google Reviews section displaying all 7 original 5-star reviews
 * with Google "G" branding across every page.
 */
export const GoogleReviewsSection: React.FC<GoogleReviewsSectionProps> = ({
  onNavigate,
  variant = 'strip',
  showActionLinks = true,
  sectionId,
  className = '',
}) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 380, behavior: 'smooth' });
  };

  return (
    <section
      id={sectionId}
      className={`py-14 sm:py-16 border-t border-white/10 bg-[#080E1E]/95 relative overflow-hidden w-full max-w-full ${className}`}
    >
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 space-y-8 relative z-10">
        {/* Header Bar with Google Rating Summary */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0D162C] border border-white/15 text-xs font-semibold text-white">
              <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center">
                <GoogleGLogo className="w-3.5 h-3.5" />
              </span>
              <span className="text-[#FBBC05] font-bold">5.0</span>
              <span className="flex items-center gap-0.5 text-[#FBBC05]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="w-3 h-3 fill-[#FBBC05] text-[#FBBC05]" />
                ))}
              </span>
              <span className="text-[#CBD5E1]">Verified Google Reviews</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Outfit'] tracking-tight text-white">
              Original 5-Star{' '}
              <span className="chine-gradient-text">Google Client Reviews</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {showActionLinks && onNavigate && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('reviews')}
                  className="px-4 py-2.5 rounded-xl bg-[#0D162C] border border-[#1677FF]/45 hover:border-[#00D4FF] text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Reviews Page</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#00D4FF]" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('testimonials')}
                  className="px-4 py-2.5 rounded-xl bg-[#0D162C] border border-red-500/35 hover:border-red-400 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <PlayCircle className="w-3.5 h-3.5 text-red-400" />
                  <span>Video Testimonials</span>
                </button>
              </>
            )}

            <a
              href={BRAND_INFO.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl chine-btn-primary text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <span className="w-4 h-4 rounded-full bg-white flex items-center justify-center">
                <GoogleGLogo className="w-3 h-3" />
              </span>
              <span>Google Reviews</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            {variant === 'strip' && (
              <div className="hidden sm:flex items-center gap-1.5 ml-1">
                <button
                  type="button"
                  onClick={() => scrollTrack(-1)}
                  aria-label="Scroll Google reviews left"
                  className="w-9 h-9 rounded-xl bg-[#0D162C] border border-white/15 hover:border-[#00D4FF] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack(1)}
                  aria-label="Scroll Google reviews right"
                  className="w-9 h-9 rounded-xl bg-[#0D162C] border border-white/15 hover:border-[#00D4FF] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Review Cards */}
        {variant === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GOOGLE_REVIEWS.map((review, idx) => (
              <GoogleReviewCard
                key={review.id}
                review={review}
                className={
                  idx === GOOGLE_REVIEWS.length - 1 && GOOGLE_REVIEWS.length % 3 === 1
                    ? 'md:col-span-2 lg:col-span-3'
                    : ''
                }
              />
            ))}
          </div>
        ) : (
          <div
            ref={trackRef}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar"
          >
            {GOOGLE_REVIEWS.map((review) => (
              <GoogleReviewCard
                key={review.id}
                review={review}
                compact
                className="w-[86%] sm:w-[360px] lg:w-[395px] shrink-0 snap-start"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

