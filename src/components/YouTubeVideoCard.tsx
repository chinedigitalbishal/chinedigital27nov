import React, { useState } from 'react';
import { ExternalLink, Play, Youtube } from 'lucide-react';
import type { TestimonialVideoItem } from '../data/reviewsAndVideos';

/**
 * Click-to-play YouTube testimonial card supporting 16:9 videos and 9:16 Shorts.
 */
export const YouTubeVideoCard: React.FC<{ video: TestimonialVideoItem }> = ({ video }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(video.thumbnailUrl);
  const isShort = video.kind === 'short';

  return (
    <article className="chine-3d-monolith rounded-2xl overflow-hidden border border-white/10 hover:border-[#00D4FF]/45 transition-colors flex flex-col">
      <div
        className={`relative w-full bg-[#05070D] overflow-hidden ${
          isShort ? 'aspect-[9/16]' : 'aspect-video'
        }`}
      >
        {isPlaying && video.embeddable ? (
          <iframe
            src={video.embedUrl}
            title={video.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full border-0"
          />
        ) : video.embeddable ? (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play ${video.title}`}
            className="group relative w-full h-full block text-left cursor-pointer"
          >
            <img
              src={thumbSrc}
              alt={video.title}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => {
                if (thumbSrc !== video.fallbackThumbnailUrl) {
                  setThumbSrc(video.fallbackThumbnailUrl);
                }
              }}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/90 via-[#05070D]/25 to-[#05070D]/30" />
            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#05070D]/85 border border-white/15 text-[10.5px] font-semibold text-white">
              <Youtube className="w-3.5 h-3.5 text-[#FF0000]" />
              <span>{isShort ? 'YouTube Short' : 'Client Video'}</span>
            </span>
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="w-14 h-14 rounded-2xl bg-[#FF0000]/92 group-hover:bg-[#FF0000] group-hover:scale-110 transition-all shadow-[0_12px_32px_rgba(255,0,0,0.45)] flex items-center justify-center text-white">
                <Play className="w-6 h-6 fill-white ml-0.5" />
              </span>
            </span>
          </button>
        ) : (
          <a
            href={video.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Watch ${video.title} on YouTube`}
            className="group relative w-full h-full block text-left"
          >
            <img
              src={thumbSrc}
              alt={video.title}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => {
                if (thumbSrc !== video.fallbackThumbnailUrl) {
                  setThumbSrc(video.fallbackThumbnailUrl);
                }
              }}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070D]/90 via-[#05070D]/25 to-[#05070D]/30" />
            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#05070D]/85 border border-white/15 text-[10.5px] font-semibold text-white">
              <Youtube className="w-3.5 h-3.5 text-[#FF0000]" />
              <span>YouTube Short</span>
            </span>
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-2">
              <span className="w-14 h-14 rounded-2xl bg-[#FF0000]/92 group-hover:bg-[#FF0000] group-hover:scale-110 transition-all shadow-[0_12px_32px_rgba(255,0,0,0.45)] flex items-center justify-center text-white">
                <Play className="w-6 h-6 fill-white ml-0.5" />
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#05070D]/85 border border-white/15 text-[10.5px] font-semibold text-white">
                Open on YouTube
              </span>
            </span>
          </a>
        )}
      </div>

      <div className="p-4 flex items-center justify-between gap-3 bg-[#091124]/90 border-t border-white/10 mt-auto">
        <h3 className="text-xs sm:text-sm font-semibold text-white line-clamp-2 leading-snug">
          {video.title}
        </h3>
        <a
          href={video.watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${video.title} on YouTube`}
          className="w-8 h-8 rounded-lg bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-400/50 text-[#CBD5E1] hover:text-white flex items-center justify-center shrink-0 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );
};

