import React, { useEffect, useRef, useState } from 'react';

interface PlatformLogoItem {
  name: string;
  renderIcon: () => React.ReactNode;
}

const WEB_DESIGN_PLATFORMS: PlatformLogoItem[] = [
  {
    name: 'WordPress',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <circle cx="16" cy="16" r="14.5" fill="#21759B" />
        <circle cx="16" cy="16" r="12" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
        <path
          d="M6.4 16c0 3.7 2.1 6.9 5.2 8.5L7.4 12.9A9.6 9.6 0 0 0 6.4 16zm16.1-.5c0-1.2-.4-2.1-.8-2.7-.5-.8-1-1.5-1-2.3 0-.9.7-1.7 1.6-1.7h.1A9.6 9.6 0 0 0 8.5 11.4h.7c1.1 0 2.7-.1 2.7-.1.5 0 .6.8.1.8 0 0-.6.1-1.2.1l3.7 11 2.2-6.7-1.6-4.3c-.5 0-1-.1-1-.1-.5 0-.5-.8.1-.8 0 0 1.7.1 2.7.1 1.1 0 2.7-.1 2.7-.1.5 0 .6.8.1.8 0 0-.6.1-1.2.1l3.6 10.9 1-3.4c.5-1.4.8-2.5.8-3.5zm-6.3 1.4l-3 8.7a9.7 9.7 0 0 0 5.9-.2l-2.9-8.5zm8.3-4.9c.1.7.1 1.4.1 2.2 0 1.4-.3 2.9-1.1 4.8l-3 8.6a9.6 9.6 0 0 0 4-15.6z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Shopify',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <path
          d="M24.8 8.3c-.1-.2-.3-.3-.5-.3h-2.1c-.4-1.8-1.5-3.4-3.3-3.4-.2 0-.4 0-.6.1-.5-.6-1.2-.9-2-.9-2.5 0-3.8 3.1-4.2 4.7l-3.1 1c-.9.3-1 .3-1.1 1.2L5.2 26.8 21.5 29.8 27.6 28.4 24.8 8.3z"
          fill="#95BF47"
        />
        <path
          d="M24.3 8h-2.1c-.4-1.8-1.5-3.4-3.3-3.4v25.2l6.1-1.4L24.8 8.3c-.1-.2-.3-.3-.5-.3z"
          fill="#5E8E3E"
        />
        <path
          d="M16.3 6.2c.4 0 .8.2 1.1.5-1.3.7-2.2 2.2-2.6 3.7l-1.9.6c.4-1.7 1.4-4.8 3.4-4.8z"
          fill="#FFFFFF"
          opacity="0.35"
        />
        <path
          d="M16.7 14.3c-.5-.3-1.2-.5-1.9-.5-1.5 0-2.5.9-2.5 2.2 0 1.4 1.1 1.9 2.1 2.4.9.4 1.2.8 1.2 1.4 0 .7-.6 1.2-1.5 1.2-.9 0-1.7-.4-2.3-.9l-.8 1.8c.7.6 1.8 1 3 1 2.3 0 3.8-1.2 3.8-3.1 0-1.5-.9-2.2-2.2-2.8-.9-.4-1.2-.7-1.2-1.2 0-.5.4-.9 1.1-.9.7 0 1.3.2 1.8.5l.6-1.7z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'WooCommerce',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <rect x="2" y="6" width="28" height="17" rx="4.5" fill="#7F54B3" />
        <path d="M18 23l5.5 4.2L22 23h-4z" fill="#7F54B3" />
        <path
          d="M6.2 10.6h2l1.2 6.2 1.9-5h1.6l1.7 5 1.4-6.2h2l-2.3 8.8h-1.8l-1.8-5.1-1.9 5.1H8.4l-2.2-8.8zm13.4 4.4c0-2.1 1.3-3.7 3.1-3.7s3 1.5 3 3.6c0 2.1-1.3 3.8-3.1 3.8-1.7 0-3-1.6-3-3.7zm4.3 0c0-1.2-.5-2.1-1.3-2.1s-1.3.9-1.3 2.1.5 2.1 1.3 2.1 1.3-.9 1.3-2.1z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Webflow',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="7" fill="#146EF5" />
        <path
          d="M25.5 9.8l-4.6 12.6h-4.1l1.8-5.2h-.1c-1.5 2.4-3.7 4.1-6.9 5.2v-4.2c1.8-.6 3.1-1.8 3.9-3.3h-3.6V9.8h4.9v4.1h.1l1.9-4.1h3.6v4.1h.1l1.9-4.1h3.1z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Figma',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <path d="M11.5 3h4.5v8.7h-4.5a4.35 4.35 0 1 1 0-8.7z" fill="#F24E1E" />
        <path d="M16 3h4.5a4.35 4.35 0 1 1 0 8.7H16V3z" fill="#FF7262" />
        <path d="M11.5 11.7H16v8.6h-4.5a4.3 4.3 0 1 1 0-8.6z" fill="#A259FF" />
        <circle cx="20.3" cy="16" r="4.3" fill="#1ABCFE" />
        <path
          d="M11.5 20.3H16v4.35a4.35 4.35 0 1 1-4.5-4.35z"
          fill="#0ACF83"
        />
      </svg>
    ),
  },
  {
    name: 'Elementor',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <circle cx="16" cy="16" r="14" fill="#92003B" />
        <rect x="10" y="9.5" width="2.8" height="13" rx="0.6" fill="#FF7BE5" />
        <rect x="15.2" y="9.5" width="7" height="2.6" rx="0.6" fill="#FFFFFF" />
        <rect x="15.2" y="14.7" width="7" height="2.6" rx="0.6" fill="#FFFFFF" />
        <rect x="15.2" y="19.9" width="7" height="2.6" rx="0.6" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'React',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
        <g fill="none" stroke="#61DAFB" strokeWidth="1.65">
          <ellipse cx="16" cy="16" rx="12.5" ry="4.8" />
          <ellipse cx="16" cy="16" rx="12.5" ry="4.8" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="12.5" ry="4.8" transform="rotate(120 16 16)" />
        </g>
      </svg>
    ),
  },
  {
    name: 'Next.js',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <circle cx="16" cy="16" r="13.5" fill="#111827" stroke="#38BDF8" strokeWidth="1.5" />
        <path
          d="M11.2 22V10.4h2.1l8.4 11.4-1.6 1.2-6.8-9.3V22h-2.1zm8.4-11.6h2.1v8.2l-2.1-2.8v-5.4z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <path
          d="M16 9c-3.7 0-6 1.8-6.9 5.5 1.4-1.8 3-2.5 4.8-2 1.1.3 1.8 1 2.7 1.9 1.4 1.4 3 3 6.3 3 3.7 0 6-1.8 6.9-5.5-1.4 1.8-3 2.5-4.8 2-1.1-.3-1.8-1-2.7-1.9C20.9 10.6 19.3 9 16 9zM9.1 17.5c-3.7 0-6 1.8-6.9 5.5 1.4-1.8 3-2.5 4.8-2 1.1.3 1.8 1 2.7 1.9 1.4 1.4 3 3 6.3 3 3.7 0 6-1.8 6.9-5.5-1.4 1.8-3 2.5-4.8 2-1.1-.3-1.8-1-2.7-1.9-1.4-1.4-3-3-6.3-3z"
          fill="#38BDF8"
        />
      </svg>
    ),
  },
  {
    name: 'HTML5',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <path d="M5.5 4h21l-1.9 21.3L16 28l-8.6-2.7L5.5 4z" fill="#E34F26" />
        <path d="M16 5.8v20.3l7-2.2 1.6-18.1H16z" fill="#EF652A" />
        <path
          d="M10.4 9.5h11.2l-.3 2.8h-8l.3 2.9h7.4l-.7 7.1-4.3 1.3-4.3-1.3-.3-3.4h2.8l.2 1.6 1.6.5 1.6-.5.2-2.5h-6.6l-.8-8.5z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'CSS3',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <path d="M5.5 4h21l-1.9 21.3L16 28l-8.6-2.7L5.5 4z" fill="#1572B6" />
        <path d="M16 5.8v20.3l7-2.2 1.6-18.1H16z" fill="#33A9DC" />
        <path
          d="M10.4 9.5h11.2l-.8 8.7-.6 4.1-4.2 1.3-4.3-1.3-.3-3.4h2.8l.2 1.6 1.6.5 1.6-.5.2-2.5h-6.4l-.2-2.8h6.9l.2-2.9h-7.8l-.3-2.8z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <rect x="3" y="3" width="26" height="26" rx="5" fill="#F7DF1E" />
        <path
          d="M15.8 22.8c0 2.4-1.4 3.5-3.4 3.5-1.6 0-2.6-.8-3.1-1.9l1.8-1.1c.3.6.7 1.1 1.4 1.1.7 0 1.2-.3 1.2-1.6v-7.6h2.1v7.6zm6.5 3.5c-2.2 0-3.6-1-4.3-2.4l1.8-1.1c.5.8 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.8-.7-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.7 0-1.9 1.4-3.3 3.6-3.3 1.6 0 2.7.5 3.5 2l-1.8 1.2c-.4-.7-.9-1-1.7-1-.8 0-1.3.5-1.3 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.8 3.5-4 3.5z"
          fill="#111827"
        />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <rect x="3" y="3" width="26" height="26" rx="5" fill="#3178C6" />
        <path
          d="M11.6 17.1H8.4v-2h8.7v2h-3.2v8.8h-2.3v-8.8zm9.6 9c-1.8 0-3.1-.7-3.9-1.8l1.6-1.3c.6.8 1.3 1.2 2.3 1.2 1 0 1.6-.4 1.6-1.1 0-.7-.5-1-1.7-1.4l-.6-.2c-1.7-.6-2.7-1.5-2.7-3.2 0-1.8 1.4-3.1 3.5-3.1 1.5 0 2.6.5 3.4 1.6l-1.5 1.2c-.5-.6-1-.9-1.8-.9-.8 0-1.3.4-1.3 1 0 .6.4.9 1.6 1.3l.6.2c1.9.7 2.9 1.6 2.9 3.4 0 2-1.6 3.1-3.9 3.1z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'PHP',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <ellipse cx="16" cy="16" rx="14" ry="9.5" fill="#777BB4" />
        <text
          x="16"
          y="19.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10"
          fontWeight="800"
          fontFamily="sans-serif"
          fontStyle="italic"
        >
          php
        </text>
      </svg>
    ),
  },
  {
    name: 'Laravel',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <path
          d="M6.5 7.5l5.4-2.8 5.4 2.8v6.2l-5.4 2.8-5.4-2.8V7.5zm12.8 8.3l4.8-2.5 4.8 2.5v5.5l-4.8 2.5-4.8-2.5v-5.5zm-7.4 2.9l5.4-2.8 5.4 2.8v5.8l-5.4 2.8-5.4-2.8v-5.8z"
          fill="none"
          stroke="#FF2D20"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Google Cloud',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <path
          d="M19.8 11.2a6.4 6.4 0 0 0-11.2 1.7l2.9 2.9a3.1 3.1 0 0 1 5.4-.9l2.9-3.7z"
          fill="#EA4335"
        />
        <path
          d="M8.6 12.9A5.4 5.4 0 0 0 5 18c0 3 2.4 5.5 5.4 5.5h3.2v-3.7h-3.2a1.8 1.8 0 0 1 0-3.6h1.1l-2.9-3.3z"
          fill="#FBBC05"
        />
        <path
          d="M13.6 19.8v3.7h9.2a4.8 4.8 0 0 0 4.8-4.8c0-2.1-1.3-3.9-3.3-4.5l-2.8 2.8a1.6 1.6 0 0 1 1.3 1.7c0 .6-.5 1.1-1.1 1.1h-8.1z"
          fill="#34A853"
        />
        <path
          d="M19.8 11.2l-2.9 3.7c.7.4 1.3 1 1.6 1.7l2.9-2.8a6.3 6.3 0 0 0-1.6-2.6z"
          fill="#4285F4"
        />
      </svg>
    ),
  },
  {
    name: 'Stripe',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <rect x="3" y="3" width="26" height="26" rx="6" fill="#635BFF" />
        <path
          d="M14.7 13c0-.8.7-1.1 1.8-1.1 1.6 0 3.6.5 5.2 1.4V8.9c-1.7-.7-3.4-1-5.2-1-4.2 0-7 2.2-7 5.8 0 5.7 7.8 4.8 7.8 7.2 0 .9-.8 1.2-2 1.2-1.7 0-3.9-.7-5.7-1.7v4.5c1.9.8 3.9 1.2 5.7 1.2 4.3 0 7.3-2.1 7.3-5.8-.1-6.1-7.9-5-7.9-7.3z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    name: 'Cloudflare',
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0" aria-hidden="true">
        <path
          d="M23.2 21.8H8.6a4.1 4.1 0 0 1-.4-8.2 6.3 6.3 0 0 1 12.1-1.3 4.8 4.8 0 0 1 2.9 9.5z"
          fill="#F38020"
        />
        <path
          d="M24.2 15.1a3.4 3.4 0 0 1 3.5 3.4c0 1.8-1.4 3.3-3.3 3.3h-3.6l1.7-5.6a3.2 3.2 0 0 1 1.7-1.1z"
          fill="#FAAE40"
        />
      </svg>
    ),
  },
];

export const WebPlatformsMarquee: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Web design and development platforms"
      className={`relative border-y border-white/10 bg-[#0A101E] overflow-hidden ${
        inView ? '' : 'chine-paused'
      }`}
    >
      {/* Edge fade gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#0A101E] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#0A101E] to-transparent"
      />

      <div className="py-5 sm:py-6">
        <div className="chine-logo-marquee flex w-max items-center">
          {/* Track 1 */}
          <div className="flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12">
            {WEB_DESIGN_PLATFORMS.map((platform) => (
              <div
                key={`t1-${platform.name}`}
                className="flex items-center gap-3 shrink-0 group transition-transform duration-200 hover:-translate-y-0.5"
              >
                {platform.renderIcon()}
                <span className="font-display text-sm sm:text-[15px] font-semibold text-white/90 group-hover:text-white whitespace-nowrap">
                  {platform.name}
                </span>
              </div>
            ))}
          </div>

          {/* Track 2 (Identical duplicate for seamless infinite scroll) */}
          <div
            aria-hidden="true"
            className="flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12"
          >
            {WEB_DESIGN_PLATFORMS.map((platform) => (
              <div
                key={`t2-${platform.name}`}
                className="flex items-center gap-3 shrink-0 group transition-transform duration-200 hover:-translate-y-0.5"
              >
                {platform.renderIcon()}
                <span className="font-display text-sm sm:text-[15px] font-semibold text-white/90 group-hover:text-white whitespace-nowrap">
                  {platform.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
