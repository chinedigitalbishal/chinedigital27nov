import React, { useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Globe,
  Layers,
  Monitor,
  Smartphone,
  Workflow,
  Zap,
} from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/chineContent';
import { PortfolioProject } from '../types';

interface HeroTechShowcaseProps {
  onSelectProject: (project: PortfolioProject) => void;
}

const SHOWCASE_IDS = ['the-puppy-pop', 'gold-coast-cctv-security', 'solarcell-gold-coast'];

export const HeroTechShowcase: React.FC<HeroTechShowcaseProps> = ({
  onSelectProject,
}) => {
  const featuredBuilds = SHOWCASE_IDS.map((id) =>
    PORTFOLIO_PROJECTS.find((p) => p.id === id)
  ).filter((p): p is PortfolioProject => Boolean(p));

  const [activeIndex, setActiveIndex] = useState(0);
  const [deviceView, setDeviceView] = useState<'desktop' | 'mobile'>('desktop');

  const activeProject = featuredBuilds[activeIndex] || PORTFOLIO_PROJECTS[0];

  return (
    <div className="relative w-full">
      {/* Controlled Blue-Cyan Atmospheric Lighting Behind Showcase (radial gradient without heavy GPU blur pass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 sm:-inset-4 rounded-3xl opacity-75"
        style={{
          background:
            'radial-gradient(60% 55% at 65% 30%, rgba(22, 119, 255, 0.24), transparent 72%), radial-gradient(45% 45% at 25% 80%, rgba(0, 212, 255, 0.16), transparent 75%)',
        }}
      />

      {/* Main Layered Interface Stage */}
      <div className="sb-photo-band relative rounded-2xl border border-[#1677FF]/25 bg-[#0D1424]/92 shadow-[0_32px_90px_-28px_rgba(0,0,0,0.92)] overflow-hidden">
        {/* Top Browser & Workspace Chrome */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10 bg-[#070B14]/90">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#00D4FF]/70" />
            </div>
            <div className="ml-2 px-2.5 py-1 rounded-md bg-[#111C30] border border-white/10 text-[11px] font-mono text-[#AAB5C8] truncate max-w-[180px] sm:max-w-[260px]">
              {(activeProject.url || 'chinedigital.com.au').replace(/^https?:\/\//, '')}
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setDeviceView('desktop')}
              aria-label="Desktop preview mode"
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                deviceView === 'desktop'
                  ? 'bg-[#1677FF] text-white'
                  : 'text-[#AAB5C8] hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setDeviceView('mobile')}
              aria-label="Mobile preview mode"
              className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                deviceView === 'mobile'
                  ? 'bg-[#1677FF] text-white'
                  : 'text-[#AAB5C8] hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Live Website Preview Viewport */}
        <div className="p-3 sm:p-5 bg-gradient-to-b from-[#0A1120] to-[#070B14]">
          <div
            className={`relative mx-auto overflow-hidden rounded-xl border border-white/10 bg-[#070B14] transition-all duration-300 ${
              deviceView === 'mobile'
                ? 'max-w-[230px] aspect-[9/14]'
                : 'w-full aspect-[16/10]'
            }`}
          >
            <img
              key={activeProject.id}
              src={activeProject.image}
              alt={`${activeProject.title} — ${activeProject.websiteType} built by Chine Digital`}
              loading="eager"
              fetchPriority="low"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B14]/85 via-transparent to-transparent"
            />
            <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[#00D4FF]">
                  {activeProject.category} · {activeProject.platform}
                </div>
                <div className="text-sm sm:text-base font-bold text-white font-['Outfit'] truncate">
                  {activeProject.title}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectProject(activeProject)}
                className="px-3 py-1.5 rounded-lg bg-[#1677FF] hover:bg-[#00B4FF] text-white text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                <span>Inspect</span>
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Interactive Build Selector Strip */}
          <div className="mt-3.5 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-1.5">
              {featuredBuilds.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    idx === activeIndex
                      ? 'bg-[#1677FF]/20 border border-[#00D4FF]/45 text-white'
                      : 'bg-[#111C30]/60 border border-white/10 text-[#AAB5C8] hover:text-white'
                  }`}
                >
                  {proj.title}
                </button>
              ))}
            </div>
            <span className="hidden sm:inline text-[11px] font-mono text-[#AAB5C8] shrink-0">
              {activeProject.location}
            </span>
          </div>
        </div>

        {/* Bottom Layered Dashboard Strip: Analytics Visual + AI Workflow Module */}
        <div className="grid grid-cols-1 sm:grid-cols-12 border-t border-white/10 bg-[#0B1222]/95 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {/* Website Performance & Architecture Visual */}
          <div className="sm:col-span-7 p-4 space-y-2.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-white inline-flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span>Performance Architecture</span>
              </span>
              <span className="font-mono text-[#00D4FF]">SEO · Speed · Mobile</span>
            </div>

            {/* Clean Technical Curve Graphic */}
            <svg
              viewBox="0 0 260 56"
              className="w-full h-12 overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="heroCurveFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1677FF" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#00D4FF" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="heroCurveStroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#1677FF" />
                  <stop offset="100%" stopColor="#00D4FF" />
                </linearGradient>
              </defs>
              <path
                d="M0 46 C 38 42, 62 34, 96 28 C 132 22, 165 26, 200 14 C 224 7, 242 9, 260 4 L 260 56 L 0 56 Z"
                fill="url(#heroCurveFill)"
              />
              <path
                d="M0 46 C 38 42, 62 34, 96 28 C 132 22, 165 26, 200 14 C 224 7, 242 9, 260 4"
                fill="none"
                stroke="url(#heroCurveStroke)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="200" cy="14" r="3.5" fill="#070B14" stroke="#00D4FF" strokeWidth="2" />
              <circle cx="260" cy="4" r="3.5" fill="#00D4FF" />
            </svg>

            <div className="flex items-center justify-between text-[11px] text-[#AAB5C8]">
              <span className="inline-flex items-center gap-1">
                <Globe className="w-3 h-3 text-[#1677FF]" />
                <span>Technical SEO Ready</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <Layers className="w-3 h-3 text-[#00D4FF]" />
                <span>Responsive System</span>
              </span>
            </div>
          </div>

          {/* AI & Automation Pipeline Preview */}
          <div className="sm:col-span-5 p-4 flex flex-col justify-between space-y-2.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-white inline-flex items-center gap-1.5">
                <Bot className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span>Automation Flow</span>
              </span>
              <Workflow className="w-3.5 h-3.5 text-[#1677FF]" />
            </div>

            <div className="space-y-1.5 text-[11px]">
              {[
                'Enquiry Capture & Validation',
                'CRM Sync & Lead Routing',
                'AI Assistant Follow-Up',
              ].map((step) => (
                <div
                  key={step}
                  className="flex items-center gap-2 text-[#AAB5C8]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00D4FF] shrink-0" />
                  <span className="truncate">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
