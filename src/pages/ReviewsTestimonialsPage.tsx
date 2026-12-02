import React, { useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Sparkles,
  Star,
  Youtube,
} from 'lucide-react';
import { BRAND_INFO } from '../data/brandInfo';
import {
  GOOGLE_REVIEWS,
  TESTIMONIAL_VIDEOS,
} from '../data/reviewsAndVideos';
import { GoogleGLogo, GoogleReviewsSection } from '../components/GoogleReviewsSection';
import { YouTubeVideoCard } from '../components/YouTubeVideoCard';
import type { PageRoute } from '../types';

interface ReviewsTestimonialsPageProps {
  initialFocus?: 'reviews' | 'testimonials';
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

type VideoFilter = 'all' | 'video' | 'short';

/**
 * Dedicated Client Google Reviews & YouTube Video Testimonials page supporting
 * both /reviews (Reviews first) and /testimonials (Video Testimonials first).
 */
export const ReviewsTestimonialsPage: React.FC<ReviewsTestimonialsPageProps> = ({
  initialFocus = 'reviews',
  onNavigate,
  onOpenEstimator,
}) => {
  const [videoFilter, setVideoFilter] = useState<VideoFilter>('all');

  const standardVideos = TESTIMONIAL_VIDEOS.filter((v) => v.kind === 'video');
  const shortVideos = TESTIMONIAL_VIDEOS.filter((v) => v.kind === 'short');

  const videosSection = (
    <section
      id="video-testimonials"
      className="py-14 sm:py-16 border-t border-white/10 bg-[#060A17] relative overflow-hidden w-full max-w-full"
    >
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D162C] border border-red-500/35 text-xs font-semibold text-white">
              <Youtube className="w-4 h-4 text-[#FF0000]" />
              <span>YouTube Client Testimonials · {TESTIMONIAL_VIDEOS.length} Videos</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Outfit'] tracking-tight text-white">
              Watch Real Client{' '}
              <span className="chine-gradient-text">Video Testimonials</span>
            </h2>
            <p className="text-sm text-[#AAB5C8] leading-relaxed">
              Hear directly from business owners across Gold Coast, Brisbane, Melbourne, and
              Australia who partner with Chine Digital for web design, SEO, and growth.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: `All (${TESTIMONIAL_VIDEOS.length})` },
                { id: 'video', label: `Client Stories (${standardVideos.length})` },
                { id: 'short', label: `YouTube Shorts (${shortVideos.length})` },
              ] as const
            ).map((tab) => {
              const active = videoFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setVideoFilter(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1677FF] border-[#00D4FF] text-white'
                      : 'bg-[#0D162C] border-white/10 text-[#AAB5C8] hover:text-white hover:border-white/25'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {(videoFilter === 'all' || videoFilter === 'video') && (
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#00D4FF]">
              Featured Client Video Reviews ({standardVideos.length})
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {standardVideos.map((video) => (
                <YouTubeVideoCard key={video.id} video={video} />
              ))}
            </div>
          </div>
        )}

        {(videoFilter === 'all' || videoFilter === 'short') && (
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#00D4FF]">
              Client Testimonial Shorts ({shortVideos.length})
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
              {shortVideos.map((video) => (
                <YouTubeVideoCard key={video.id} video={video} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );

  const reviewsSection = (
    <GoogleReviewsSection
      variant="grid"
      showActionLinks={false}
      sectionId="google-reviews"
      className="!bg-[#070B14]"
    />
  );

  return (
    <div className="bg-[#070B14] text-white w-full max-w-full overflow-x-clip">
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#05070D] py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 55% at 50% 0%, rgba(22, 119, 255, 0.22) 0%, rgba(7, 19, 41, 0.45) 45%, #05070D 100%)',
          }}
        />
        <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D162C] border border-white/15 text-xs font-semibold text-white">
              <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center">
                <GoogleGLogo className="w-3.5 h-3.5" />
              </span>
              <span className="text-[#FBBC05]">5.0</span>
              <Star className="w-3.5 h-3.5 fill-[#FBBC05] text-[#FBBC05]" />
              <span>{GOOGLE_REVIEWS.length} Original Google Reviews</span>
            </span>

            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D162C] border border-red-500/35 text-xs font-semibold text-white">
              <Youtube className="w-4 h-4 text-[#FF0000]" />
              <span>{TESTIMONIAL_VIDEOS.length} YouTube Testimonials</span>
            </span>
          </div>

          {initialFocus === 'testimonials' && (
            <div className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#00D4FF]">
              Our Testimonials
            </div>
          )}

          <h1 className="text-3xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight text-white max-w-4xl mx-auto leading-[1.08]">
            {initialFocus === 'testimonials' ? (
              <>
                Watch Our <span className="chine-gradient-text">Satisfied Client</span> Testimonials
              </>
            ) : (
              <>
                Verified <span className="chine-gradient-text">5-Star Google Reviews</span> &amp;{' '}
                Client Testimonials
              </>
            )}
          </h1>

          <p className="text-sm sm:text-base text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
            Real feedback from long-term Australian and international business owners who trust
            Chine Digital for web design, custom software, SEO, and digital marketing.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href={BRAND_INFO.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-[#0D162C] border border-white/15 hover:border-[#00D4FF] text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2 transition-colors"
            >
              <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center">
                <GoogleGLogo className="w-3.5 h-3.5" />
              </span>
              <span>View on Google</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#00D4FF]" />
            </a>

            <a
              href={BRAND_INFO.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-[#0D162C] border border-red-500/35 hover:border-red-400 text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-2 transition-colors"
            >
              <Youtube className="w-4 h-4 text-[#FF0000]" />
              <span>Chine Digital YouTube</span>
              <ExternalLink className="w-3.5 h-3.5 text-red-400" />
            </a>

            <button
              type="button"
              onClick={onOpenEstimator}
              className="chine-btn-primary px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Start Your Project</span>
            </button>
          </div>
        </div>
      </section>

      {/* Primary & Secondary Content Ordered by Route Focus */}
      {initialFocus === 'testimonials' ? (
        <>
          {videosSection}
          {reviewsSection}
        </>
      ) : (
        <>
          {reviewsSection}
          {videosSection}
        </>
      )}

      {/* Bottom CTA */}
      <section className="py-14 sm:py-16 border-t border-white/10 bg-[#05070D]">
        <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="chine-3d-monolith rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-wider text-[#00D4FF]">
                Ready for Results Like These?
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-white">
                Let&apos;s Build Your Website, SEO &amp; Software Growth Engine
              </h2>
              <p className="text-sm text-[#AAB5C8]">
                Request a tailored project estimate or speak directly with Neil and our Gold Coast
                team on {BRAND_INFO.phoneDisplay}.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="chine-btn-primary px-6 py-3 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 py-3 rounded-xl bg-[#0D162C] border border-white/15 hover:border-[#00D4FF] text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReviewsTestimonialsPage;

