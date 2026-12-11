import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Phone,
} from 'lucide-react';
import { PageRoute, PortfolioProject } from '../types';
import { BRAND_INFO } from '../data/brandInfo';
import { HeroDeveloperStudio } from '../components/HeroDeveloperStudio';
import {
  HeroMatrixCodingCore,
  HeroMatrixRainBackdrop,
} from '../components/HeroMatrixCodingCore';
import { HeroTechBackdrop } from '../components/HeroTechBackdrop';
import { WebPlatformsMarquee } from '../components/WebPlatformsMarquee';

const HomeBelowFoldSections = React.lazy(() =>
  import('../components/HomeBelowFoldSections').then((m) => ({
    default: m.HomeBelowFoldSections,
  }))
);

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProject: (project: PortfolioProject) => void;
  onOpenEstimator: () => void;
  heroRightSlot?: React.ReactNode;
}

const SITE_CONTAINER = 'max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8';

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectProject,
  onOpenEstimator,
  heroRightSlot,
}) => {
  return (
    <div className="bg-[#070B14] text-white overflow-x-clip w-full max-w-full">
      {/* =====================================================================
          1. FUTURISTIC 3D DEVELOPER STUDIO HERO SECTION
             (Upward-Scrolling Live Code Backdrop + Developer at Laptop +
              Curved Orbit of 9 Original-Colour 3D Technology Logos +
              Creative Design, Web Dev & Digital Marketing Glass Dashboards)
         ===================================================================== */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#05070D] w-full max-w-full">
        <HeroTechBackdrop />

        <div className={`${SITE_CONTAINER} relative z-10 py-12 sm:py-16 lg:py-20`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            {/* LEFT SIDE — Preserved Chine Digital Hero Copy, Benefits, CTAs & Contact */}
            <div className="lg:col-span-5 space-y-6 chine-hero-reveal">
              <div className="text-xs sm:text-sm font-medium text-[#18D5FF]">
                Gold Coast Digital Agency – Engineering, Design &amp; AI Since {BRAND_INFO.founded}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] xl:text-[3.75rem] font-extrabold tracking-tight leading-[1.06] font-['Outfit'] text-white [text-wrap:balance]">
                Gold Coast{' '}
                <span className="chine-hero-title-gradient">Web Design &amp; AI Solutions</span>{' '}
                That Grow Your{' '}
                <span className="relative inline-block">
                  <span>Business.</span>
                  <svg
                    viewBox="0 0 180 14"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 left-0 w-full h-3"
                  >
                    <defs>
                      <linearGradient id="growthUnderline" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#18D5FF" />
                        <stop offset="55%" stopColor="#087CFF" />
                        <stop offset="100%" stopColor="#B44DFF" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 4 10 Q 92 2 176 9"
                      fill="none"
                      stroke="url(#growthUnderline)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="text-base sm:text-[17px] text-[#CBD5E1] leading-relaxed max-w-xl pt-1">
                Whether you&apos;re launching a new venture or elevating an established brand, Chine
                Digital engineers custom websites, mobile apps, AI automation, bespoke software, and
                SEO campaigns built to convert.
              </p>

              {/* Preserved Key Delivery Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 max-w-xl">
                {[
                  'Focus on quality first',
                  'Get to the market on time',
                  'Custom code & scalable SEO',
                  'Direct Gold Coast support daily',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2.5 text-sm text-white/95"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#18D5FF] shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* Preserved Primary & Secondary CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 sm:px-7 py-3.5 rounded-xl text-sm font-semibold text-white inline-flex items-center gap-2 cursor-pointer whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5"
                  style={{
                    background: 'linear-gradient(95deg, #18D5FF 0%, #087CFF 100%)',
                    boxShadow: '0 14px 32px -10px rgba(24, 213, 255, 0.55)',
                  }}
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="px-6 py-3.5 rounded-xl border border-[#238BFF]/45 bg-[#081329]/85 hover:border-[#18D5FF] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap transition-colors cursor-pointer"
                >
                  <span>Project Cost Estimator</span>
                  <ArrowUpRight className="w-4 h-4 text-[#18D5FF]" />
                </button>
              </div>

              {/* Preserved Direct Contact Strip */}
              <div className="flex flex-wrap items-center gap-6 pt-3 border-t border-white/10 text-sm">
                <a
                  href="tel:0485921955"
                  className="inline-flex items-center gap-3 group"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#087CFF]/20 border border-[#18D5FF]/35 flex items-center justify-center text-[#18D5FF] group-hover:bg-[#087CFF] group-hover:text-white transition-colors">
                    <Phone className="w-4 h-4" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold tracking-wider uppercase text-[#AAB5C8]">
                      {BRAND_INFO.contactNotice}
                    </span>
                    <span className="font-bold text-white tabular-nums group-hover:text-[#18D5FF] transition-colors">
                      {BRAND_INFO.phoneDisplay}
                    </span>
                  </span>
                </a>

                <div className="h-8 w-px bg-white/10 hidden sm:block" aria-hidden="true" />

                <div className="inline-flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#087CFF]/20 border border-[#18D5FF]/35 flex items-center justify-center text-[#18D5FF]">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div className="text-xs sm:text-sm text-[#AAB5C8]">
                    <span className="block font-semibold text-white">Gold Coast, QLD</span>
                    <span>Serving Australia &amp; Global Clients</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE — Hero Visual Stage */}
            <div className="lg:col-span-7">
              {heroRightSlot ?? (
                <HeroDeveloperStudio
                  onNavigate={onNavigate}
                  renderBackdropLayer={({ activePaletteHex, inView }) => (
                    <HeroMatrixRainBackdrop accentHex={activePaletteHex} inView={inView} />
                  )}
                  renderCenterStage={({ activeTech, inView, typedChars }) => (
                    <HeroMatrixCodingCore
                      activeTech={activeTech}
                      inView={inView}
                      typedChars={typedChars}
                      onNavigate={onNavigate}
                    />
                  )}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. COLORFUL SCROLLING WEB DESIGN & ENGINEERING PLATFORMS MARQUEE
         ===================================================================== */}
      <WebPlatformsMarquee />

      {/* =====================================================================
          3–8. BELOW-THE-FOLD SECTIONS (CODE-SPLIT TO KEEP HERO INSTANT)
         ===================================================================== */}
      <React.Suspense fallback={<div className="min-h-[600px] bg-[#070B14]" aria-hidden="true" />}>
        <HomeBelowFoldSections
          onNavigate={onNavigate}
          onSelectProject={onSelectProject}
          onOpenEstimator={onOpenEstimator}
        />
      </React.Suspense>
    </div>
  );
};

export default HomePage;
