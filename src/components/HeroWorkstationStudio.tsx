import React, { useEffect, useRef, useState } from 'react';
import { PageRoute } from '../types';
import workstationHeroImg from '../assets/images/home2-workstation-hero.webp';
import { FLOATING_TECH_LOGOS, TechId } from './heroTechIcons';

interface HeroWorkstationStudioProps {
  onNavigate: (route: PageRoute) => void;
}

interface HeroTechOrbitItem {
  id: TechId;
  posClass: string;
  sizeClass: string;
  delay: string;
}

/**
 * Six subtle floating technology icons arcing cleanly above the workstation:
 * WordPress, Shopify, Laravel, React, JavaScript, and PHP.
 */
const WORKSTATION_TECH_ORBIT: HeroTechOrbitItem[] = [
  {
    id: 'javascript',
    posClass: 'top-[15%] left-[2%] sm:top-[16%] sm:left-[4%] lg:top-[17%] lg:left-[5%]',
    sizeClass: 'w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 -rotate-6',
    delay: '0s',
  },
  {
    id: 'wordpress',
    posClass: 'top-[7%] left-[17%] sm:top-[7%] sm:left-[18%] lg:top-[8%] lg:left-[19%]',
    sizeClass: 'w-10 h-10 sm:w-12 sm:h-12 lg:w-[52px] lg:h-[52px] -rotate-3',
    delay: '0.65s',
  },
  {
    id: 'shopify',
    posClass: 'top-[1%] left-[34%] sm:top-[1%] sm:left-[34%] lg:top-[2%] lg:left-[35%]',
    sizeClass: 'w-10 h-10 sm:w-12 sm:h-12 lg:w-[52px] lg:h-[52px] -rotate-2',
    delay: '1.3s',
  },
  {
    id: 'laravel',
    posClass: 'top-[0%] left-[52%] sm:top-[0%] sm:left-[51%] lg:top-[1%] lg:left-[52%]',
    sizeClass: 'w-10 h-10 sm:w-12 sm:h-12 lg:w-[54px] lg:h-[54px] rotate-2',
    delay: '1.9s',
  },
  {
    id: 'react',
    posClass: 'top-[4%] right-[18%] sm:top-[4%] sm:right-[19%] lg:top-[5%] lg:right-[18%]',
    sizeClass: 'w-10 h-10 sm:w-12 sm:h-12 lg:w-[52px] lg:h-[52px] rotate-3',
    delay: '2.5s',
  },
  {
    id: 'php',
    posClass: 'top-[13%] right-[3%] sm:top-[13%] sm:right-[4%] lg:top-[14%] lg:right-[4%]',
    sizeClass: 'w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rotate-6',
    delay: '0.35s',
  },
];

const WORKSTATION_PARTICLES = [
  { left: '12%', top: '26%', size: 4, color: '#18D5FF', delay: '0s', duration: '7.2s' },
  { left: '28%', top: '14%', size: 3, color: '#60A5FA', delay: '1.1s', duration: '8.4s' },
  { left: '44%', top: '20%', size: 5, color: '#38BDF8', delay: '2.2s', duration: '9.1s' },
  { left: '61%', top: '11%', size: 3, color: '#B44DFF', delay: '0.7s', duration: '7.8s' },
  { left: '76%', top: '24%', size: 4, color: '#18D5FF', delay: '1.8s', duration: '8.8s' },
  { left: '89%', top: '18%', size: 3, color: '#60A5FA', delay: '2.9s', duration: '7.5s' },
  { left: '22%', top: '44%', size: 3, color: '#38BDF8', delay: '1.5s', duration: '9.6s' },
  { left: '72%', top: '38%', size: 4, color: '#8155FF', delay: '0.4s', duration: '8.1s' },
];

/**
 * Cinematic photorealistic agency workstation visual for /home2:
 * - Blended seamlessly into the dark hero backdrop (#05070D / #060A17)
 * - Slow-floating WordPress, Shopify, Laravel, React, JavaScript & PHP icons
 * - Gentle pulsing blue ambient light & external monitor cyan edge glow
 * - Subtle pointer + scroll parallax and drifting background particles
 */
export const HeroWorkstationStudio: React.FC<HeroWorkstationStudioProps> = ({
  onNavigate,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const parallaxTargetRef = useRef<HTMLDivElement | null>(null);
  const pointerOffsetRef = useRef({ x: 0, y: 0 });
  const scrollOffsetRef = useRef(0);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const stageEl = stageRef.current;
    const targetEl = parallaxTargetRef.current;
    if (!stageEl || !targetEl) return;

    let rafId = 0;

    const applyTransform = () => {
      rafId = 0;
      const { x, y } = pointerOffsetRef.current;
      const scrollY = scrollOffsetRef.current;
      targetEl.style.transform = `translate3d(${x.toFixed(2)}px, ${(y + scrollY).toFixed(2)}px, 0)`;
    };

    const scheduleTransform = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyTransform);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = stageEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const normX = (e.clientX - rect.left) / rect.width - 0.5;
      const normY = (e.clientY - rect.top) / rect.height - 0.5;
      pointerOffsetRef.current = {
        x: Math.max(-10, Math.min(10, normX * 14)),
        y: Math.max(-8, Math.min(8, normY * 10)),
      };
      scheduleTransform();
    };

    const handlePointerLeave = () => {
      pointerOffsetRef.current = { x: 0, y: 0 };
      scheduleTransform();
    };

    const handleScroll = () => {
      const clampedScroll = Math.max(0, Math.min(480, window.scrollY));
      scrollOffsetRef.current = -(clampedScroll * 0.025);
      scheduleTransform();
    };

    stageEl.addEventListener('pointermove', handlePointerMove, { passive: true });
    stageEl.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      stageEl.removeEventListener('pointermove', handlePointerMove);
      stageEl.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className={`relative w-full min-h-[340px] sm:min-h-[450px] lg:min-h-[540px] flex items-end justify-center pt-16 sm:pt-20 lg:pt-24 overflow-visible ${
        inView ? '' : 'chine-paused'
      }`}
    >
      {/* 1. Gentle Pulsing Electric-Blue & Cyan Ambient Backlighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[6%] top-[10%] bottom-[6%] rounded-full blur-3xl chine-arc-glow"
        style={{
          background:
            'radial-gradient(ellipse at 56% 48%, rgba(8, 124, 255, 0.28) 0%, rgba(24, 213, 255, 0.16) 42%, rgba(129, 85, 255, 0.1) 68%, transparent 100%)',
        }}
      />

      {/* 2. Soft Floating Background Particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-10">
        {WORKSTATION_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="chine-particle-drift absolute rounded-full"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              boxShadow: `0 0 10px ${p.color}`,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* 3. Subtle Luminous Orbital Arc Above Workstation */}
      <svg
        viewBox="0 0 720 220"
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-[3%] sm:top-[2%] inset-x-0 w-full h-auto z-10 chine-arc-glow opacity-80"
      >
        <defs>
          <linearGradient id="home2OrbitGlow" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#087CFF" stopOpacity="0.1" />
            <stop offset="30%" stopColor="#18D5FF" stopOpacity="0.72" />
            <stop offset="58%" stopColor="#8155FF" stopOpacity="0.68" />
            <stop offset="86%" stopColor="#238BFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#087CFF" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <path
          d="M 55 170 Q 360 -8 665 155"
          fill="none"
          stroke="url(#home2OrbitGlow)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      {/* 4. Subtle Floating Technology Icons (WordPress, Shopify, Laravel, React, JavaScript, PHP) */}
      {WORKSTATION_TECH_ORBIT.map((slot) => {
        const tech = FLOATING_TECH_LOGOS.find((item) => item.id === slot.id);
        if (!tech) return null;
        return (
          <div key={tech.id} className={`absolute z-30 ${slot.posClass}`}>
            <button
              type="button"
              onClick={() => onNavigate(tech.route)}
              title={`${tech.name} — ${tech.ctaLabel}`}
              aria-label={`Explore ${tech.name} services`}
              className={`chine-float-3d ${slot.sizeClass} rounded-2xl flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18D5FF]`}
              style={{
                animationDelay: slot.delay,
                background: tech.surfaceBg,
                border: `1.5px solid ${tech.border}`,
                boxShadow: `0 10px 26px -6px ${tech.glow}, inset 0 1px 0 rgba(255,255,255,0.22)`,
              }}
            >
              {tech.renderSvg()}
            </button>
          </div>
        );
      })}

      {/* 5. Photorealistic Digital Agency Workstation with Smooth Parallax & Edge Blending */}
      <div
        ref={parallaxTargetRef}
        className="relative z-20 w-full transition-transform duration-200 ease-out will-change-transform"
      >
        <div className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl">
          {/* Subtle animated cyan/blue rim glow framing the external monitor zone */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[6%] left-[42%] right-[14%] bottom-[30%] rounded-xl chine-arc-glow z-20"
            style={{
              boxShadow:
                '0 0 36px -6px rgba(24, 213, 255, 0.36), inset 0 0 24px rgba(8, 124, 255, 0.22)',
            }}
          />

          <img
            src={workstationHeroImg}
            alt="Modern digital agency workstation with a laptop showing website design, external monitor displaying code, CD coffee mug, warm desk lamp, indoor plant, smartphone and notebook"
            width={1376}
            height={768}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            referrerPolicy="no-referrer"
            className="w-full h-auto block select-none object-cover"
            style={{
              maskImage:
                'radial-gradient(ellipse 94% 92% at 54% 52%, #000 66%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 94% 92% at 54% 52%, #000 66%, transparent 100%)',
            }}
          />

          {/* Seamless Left/Top/Bottom Edge Vignettes Merging Image Into #05070D Hero */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-32 bg-gradient-to-r from-[#05070D] via-[#05070D]/60 to-transparent z-30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 sm:h-20 bg-gradient-to-t from-[#05070D] via-[#05070D]/65 to-transparent z-30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#05070D]/80 to-transparent z-30"
          />
        </div>
      </div>
    </div>
  );
};
