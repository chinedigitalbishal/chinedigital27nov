import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, BarChart3, Code2, Palette, TrendingUp } from 'lucide-react';
import { PageRoute } from '../types';
import developerCutoutPng from '../assets/images/home-dev-macbook-cutout.webp';
import { FLOATING_TECH_LOGOS, type FloatingTechLogo, type TechId } from './heroTechIcons';

export interface HeroCenterStageContext {
  activeTech: FloatingTechLogo;
  activePaletteHex: string;
  inView: boolean;
}

interface HeroDeveloperStudioProps {
  onNavigate: (route: PageRoute) => void;
  centerCutoutSrc?: string;
  centerCutoutAlt?: string;
  renderBackdropLayer?: (ctx: HeroCenterStageContext) => React.ReactNode;
  renderCenterStage?: (ctx: HeroCenterStageContext) => React.ReactNode;
}

const DESIGN_PALETTES = [
  { id: 'magenta', hex: '#EC4899', grad: 'from-[#3B82F6] via-[#8B5CF6] to-[#EC4899]' },
  { id: 'coral', hex: '#F97316', grad: 'from-[#EC4899] via-[#F97316] to-[#FBBF24]' },
  { id: 'cyan', hex: '#18D5FF', grad: 'from-[#087CFF] via-[#18D5FF] to-[#34D399]' },
  { id: 'violet', hex: '#8155FF', grad: 'from-[#4F46E5] via-[#8155FF] to-[#EC4899]' },
  { id: 'emerald', hex: '#10B981', grad: 'from-[#0EA5E9] via-[#10B981] to-[#FBBF24]' },
  { id: 'amber', hex: '#FBBF24', grad: 'from-[#8155FF] via-[#F472B6] to-[#FBBF24]' },
];

const MARKETING_MODES: Array<{
  id: 'seo' | 'ads' | 'ai';
  label: string;
  subtitle: string;
  route: PageRoute;
  bars: Array<{ h: number; color: string }>;
}> = [
    {
      id: 'seo',
      label: 'SEO',
      subtitle: 'Local Maps & Organic',
      route: 'seo',
      bars: [
        { h: 38, color: 'from-[#087CFF] to-[#18D5FF]' },
        { h: 52, color: 'from-[#8155FF] to-[#B44DFF]' },
        { h: 66, color: 'from-[#EC4899] to-[#F472B6]' },
        { h: 80, color: 'from-[#F97316] to-[#FBBF24]' },
        { h: 96, color: 'from-[#10B981] to-[#34D399]' },
      ],
    },
    {
      id: 'ads',
      label: 'Ads',
      subtitle: 'Google PPC & Funnels',
      route: 'google-ads',
      bars: [
        { h: 48, color: 'from-[#F97316] to-[#FBBF24]' },
        { h: 62, color: 'from-[#EC4899] to-[#F472B6]' },
        { h: 74, color: 'from-[#8155FF] to-[#C084FC]' },
        { h: 84, color: 'from-[#087CFF] to-[#18D5FF]' },
        { h: 94, color: 'from-[#06B6D4] to-[#34D399]' },
      ],
    },
    {
      id: 'ai',
      label: 'AI',
      subtitle: 'AI Search & Leads',
      route: 'ai-search-optimisation',
      bars: [
        { h: 44, color: 'from-[#8155FF] to-[#B44DFF]' },
        { h: 58, color: 'from-[#087CFF] to-[#18D5FF]' },
        { h: 72, color: 'from-[#10B981] to-[#34D399]' },
        { h: 86, color: 'from-[#EC4899] to-[#F472B6]' },
        { h: 98, color: 'from-[#F97316] to-[#FBBF24]' },
      ],
    },
  ];

/**
 * Interactive 3D Developer Studio Hero Composition:
 * - True transparent background-free PNG cutout of the developer coding on a MacBook Pro (with Apple Mac logo)
 * - Curved luminous orbit of 9 clickable original-colour 3D vector technology logos
 * - Interactive Web Development IDE synced to whichever technology logo is clicked
 * - Interactive Creative Design Studio panel with live color swatch theme switching
 * - Interactive Digital Marketing & SEO Analytics panel with SEO / Ads / AI mode switching
 */
export const HeroDeveloperStudio: React.FC<HeroDeveloperStudioProps> = ({
  onNavigate,
  centerCutoutSrc = developerCutoutPng,
  centerCutoutAlt = 'Software developer wearing glasses and headphones actively coding on a MacBook Pro with Apple logo',
  renderBackdropLayer,
  renderCenterStage,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);
  const [selectedTechId, setSelectedTechId] = useState<TechId>('laravel');
  const [activePalette, setActivePalette] = useState(DESIGN_PALETTES[0]);
  const [mktModeId, setMktModeId] = useState<'seo' | 'ads' | 'ai'>('seo');

  useEffect(() => {
    const el = stageRef.current;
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

  const activeTech =
    FLOATING_TECH_LOGOS.find((t) => t.id === selectedTechId) || FLOATING_TECH_LOGOS[2];
  const activeMkt =
    MARKETING_MODES.find((m) => m.id === mktModeId) || MARKETING_MODES[0];
  const hasBackdropLayer = Boolean(renderBackdropLayer);
  const sidePanelZClass = hasBackdropLayer ? 'z-30' : 'z-10';

  return (
    <div
      ref={stageRef}
      className={`relative w-full min-h-[410px] sm:min-h-[490px] lg:min-h-[560px] flex items-end justify-center pt-16 sm:pt-20 lg:pt-24 ${inView ? '' : 'chine-paused'
        }`}
    >
      {renderBackdropLayer?.({
        activeTech,
        activePaletteHex: activePalette.hex,
        inView,
      })}

      {/* 1. Luminous Curved Orbital Arc Connecting the Floating 3D Technology Logos */}
      <svg
        viewBox="0 0 720 260"
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-[6%] inset-x-0 w-full h-auto z-10 chine-arc-glow"
      >
        <defs>
          <linearGradient id="chineOrbitStroke" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#087CFF" stopOpacity="0.18" />
            <stop offset="28%" stopColor="#18D5FF" stopOpacity="0.95" />
            <stop offset="56%" stopColor="#B44DFF" stopOpacity="0.95" />
            <stop offset="85%" stopColor="#238BFF" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#8155FF" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <path
          d="M 55 210 Q 360 -20 665 185"
          fill="none"
          stroke="url(#chineOrbitStroke)"
          strokeWidth="11"
          strokeOpacity="0.22"
          strokeLinecap="round"
        />
        <path
          d="M 55 210 Q 360 -20 665 185"
          fill="none"
          stroke="url(#chineOrbitStroke)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M 85 228 Q 360 16 640 202"
          fill="none"
          stroke="url(#chineOrbitStroke)"
          strokeWidth="1.2"
          strokeOpacity="0.5"
        />
      </svg>

      {/* 2. Clickable Floating 3D Original-Colour Technology Logos in a Curved 3D Orbit */}
      {FLOATING_TECH_LOGOS.map((logo) => {
        const isSelected = logo.id === selectedTechId;
        return (
          <div
            key={logo.id}
            className={`absolute z-40 ${logo.positionClass} ${logo.visibilityClass}`}
          >
            <button
              type="button"
              onClick={() => setSelectedTechId(logo.id)}
              title={`Preview ${logo.name} code`}
              aria-label={`Preview ${logo.name} engineering snippet`}
              aria-pressed={isSelected}
              className={`group relative chine-float-3d ${logo.sizeClass} rounded-2xl flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18D5FF]`}
              style={{
                animationDelay: logo.floatDelay,
                background: logo.surfaceBg,
                border: isSelected
                  ? `2px solid ${logo.brandColor}`
                  : `1.5px solid ${logo.border}`,
                boxShadow: isSelected
                  ? `0 16px 32px -8px rgba(0, 0, 0, 0.9), 0 0 32px 2px ${logo.glow}, inset 0 1px 1px rgba(255, 255, 255, 0.45)`
                  : `0 14px 28px -8px rgba(0, 0, 0, 0.85), 0 0 22px -2px ${logo.glow}, inset 0 1px 1px rgba(255, 255, 255, 0.35), inset 0 -3px 6px rgba(0, 0, 0, 0.45)`,
              }}
            >
              {logo.renderSvg()}
              <span className="pointer-events-none opacity-0 hidden sm:group-hover:block transition-opacity absolute -bottom-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-[#05070D]/95 border border-white/15 text-[10px] font-semibold text-white whitespace-nowrap shadow-lg">
                {logo.name}
              </span>
            </button>
          </div>
        );
      })}

      {/* 3. Left-Rear Glass Floating Panel — Interactive Creative Design Studio */}
      <div
        className={`hidden sm:block text-left absolute ${sidePanelZClass} top-[24%] left-[0%] sm:left-[2%] lg:left-[1%] w-[218px] lg:w-[258px] rounded-2xl border border-[#18D5FF]/45 bg-[#081329]/92 overflow-hidden chine-panel-drift transition-all duration-300 hover:border-[#18D5FF]`}
        style={{
          boxShadow: `0 22px 48px -18px ${activePalette.hex}55, inset 0 1px 0 rgba(255, 255, 255, 0.22)`,
          transform: 'perspective(950px) rotateY(8deg)',
        }}
      >
        <div className="px-3 py-2 border-b border-white/10 bg-[#0B1730]/92 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <Palette className="w-3.5 h-3.5 shrink-0" style={{ color: activePalette.hex }} />
            <span className="text-[11px] font-semibold text-white truncate">
              Creative Design Studio
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('ui-ux-design')}
            aria-label="Open UI/UX Design page"
            className="text-[#18D5FF] hover:text-white cursor-pointer transition-colors"
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-3 grid grid-cols-12 gap-2.5">
          {/* Dynamic Editorial Artwork Mini Preview */}
          <div className="col-span-7 space-y-2">
            <div
              className={`h-16 rounded-lg overflow-hidden relative bg-gradient-to-br ${activePalette.grad} p-1.5 flex items-end transition-all duration-300`}
            >
              <svg viewBox="0 0 120 56" className="w-full h-full" aria-hidden="true">
                <circle cx="94" cy="14" r="8" fill="#FDE047" opacity="0.9" />
                <path d="M0 56 L32 22 L62 44 L86 18 L120 56 Z" fill="#1E1B4B" opacity="0.72" />
                <path d="M18 56 L52 28 L88 56 Z" fill="#18D5FF" opacity="0.55" />
              </svg>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-6 rounded bg-[#0F2142] border border-white/10 p-1 flex flex-col justify-center gap-0.5">
                <span
                  className="block h-1 w-8 rounded transition-colors"
                  style={{ backgroundColor: activePalette.hex }}
                />
                <span className="block h-1 w-5 rounded bg-white/30" />
              </div>
              <div className="h-6 rounded bg-[#0F2142] border border-white/10 p-1 flex items-center justify-center">
                <span
                  className="text-[8px] font-bold tracking-wider transition-colors"
                  style={{ color: activePalette.hex }}
                >
                  Aa UI
                </span>
              </div>
            </div>
          </div>

          {/* Clickable Brand Colour Swatches */}
          <div className="col-span-5 space-y-1.5">
            <span className="block text-[9px] font-semibold text-[#AAB5C8]">Try Palette</span>
            <div className="grid grid-cols-3 gap-1">
              {DESIGN_PALETTES.map((sw) => {
                const isActive = sw.id === activePalette.id;
                return (
                  <button
                    key={sw.id}
                    type="button"
                    onClick={() => setActivePalette(sw)}
                    aria-label={`Apply ${sw.id} studio palette`}
                    className={`h-4 rounded-[4px] cursor-pointer transition-transform ${isActive ? 'scale-110 ring-1 ring-white' : 'opacity-85 hover:opacity-100'
                      }`}
                    style={{ backgroundColor: sw.hex }}
                  />
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('ui-ux-design')}
              className="block text-[9px] font-mono text-[#18D5FF] pt-0.5 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              UI / Branding →
            </button>
          </div>
        </div>
      </div>

      {/* 4. Right-Rear Glass Floating Panel — Live Interactive Web Development IDE Synced to Tech Logos */}
      <div
        className={`hidden sm:block absolute ${sidePanelZClass} top-[21%] right-[0%] sm:right-[1%] lg:right-[0%] w-[250px] lg:w-[300px] rounded-2xl border bg-[#071024]/94 overflow-hidden chine-panel-drift transition-colors duration-300`}
        style={{
          animationDelay: '1.2s',
          borderColor: activeTech.border,
          boxShadow: `0 24px 52px -16px ${activeTech.glow}, inset 0 1px 0 rgba(255, 255, 255, 0.22)`,
          transform: 'perspective(950px) rotateY(-7deg)',
        }}
      >
        <div className="px-3 py-2 border-b border-white/10 bg-[#0B1730]/95 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <Code2 className="w-3.5 h-3.5 shrink-0" style={{ color: activeTech.brandColor }} />
            <span className="text-[11px] font-semibold text-white truncate">
              {activeTech.name} · {activeTech.fileName}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate(activeTech.route)}
            className="text-[10px] font-semibold text-[#18D5FF] hover:text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            {activeTech.ctaLabel} →
          </button>
        </div>

        <div className="p-3 font-mono text-[10px] lg:text-[11px] leading-[1.68] text-left">
          {activeTech.codeLines.map((tokens, idx) => (
            <div key={`${activeTech.id}-${idx}`} className="flex items-start gap-2.5 whitespace-pre overflow-hidden">
              <span className="text-[#64748B] select-none w-3.5 text-right tabular-nums shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="truncate">
                {tokens.map((tok, ti) => (
                  <span key={ti} style={{ color: tok.color }}>
                    {tok.text}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Main Center Focal Visual — Developer Cutout OR Custom Interactive Stage */}
      <div className="relative z-20 w-full max-w-[540px] lg:max-w-[610px] mx-auto">
        {renderCenterStage ? (
          renderCenterStage({
            activeTech,
            activePaletteHex: activePalette.hex,
            inView,
          })
        ) : (
          <>
            {/* Soft Ambient Rim Halo Behind Developer (No Box, Pure Atmospheric Light) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-6 bottom-0 rounded-full opacity-45 transition-colors duration-500"
              style={{
                background: `radial-gradient(circle at 50% 55%, rgba(24, 213, 255, 0.36) 0%, ${activePalette.hex}33 44%, transparent 72%)`,
              }}
            />

            {/* Mobile & Small Screen Live IDE & Coding Atmosphere Behind Developer */}
        <div
          className="sm:hidden pointer-events-none absolute inset-x-2 top-0 bottom-6 z-0 rounded-2xl border overflow-hidden transition-all duration-500"
          style={{
            borderColor: activeTech.border,
            background:
              'linear-gradient(180deg, rgba(7, 16, 36, 0.88) 0%, rgba(5, 11, 24, 0.94) 100%)',
            boxShadow: `0 16px 42px -10px ${activeTech.glow}, inset 0 1px 0 rgba(255, 255, 255, 0.18)`,
          }}
        >
          {/* Top IDE Window Chrome */}
          <div className="px-3 py-1.5 border-b border-white/10 bg-[#0A1428]/95 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
              <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              <span className="ml-1 text-[9.5px] font-mono font-semibold text-white/90 flex items-center gap-1">
                <Code2 className="w-3 h-3 text-[#18D5FF]" />
                <span className="truncate max-w-[140px]">
                  {activeTech.name} · {activeTech.fileName}
                </span>
              </span>
            </div>
            <span
              className="text-[8.5px] font-mono px-1.5 py-0.5 rounded font-semibold tracking-wider"
              style={{
                backgroundColor: `${activeTech.brandColor}22`,
                color: activeTech.brandColor,
                border: `1px solid ${activeTech.border}`,
              }}
            >
              ● {activeTech.ctaLabel}
            </span>
          </div>

          {/* Code Body: Live Syntax Tokens + Subtle Matrix Stream */}
          <div className="relative p-2.5 font-mono text-[9.5px] leading-[1.65] text-left overflow-hidden h-[calc(100%-30px)]">
            {/* Background Ambient Upward-Scrolling Matrix Code */}
            <div className="absolute inset-0 opacity-20 overflow-hidden pointer-events-none p-2">
              <div
                className="chine-code-track flex flex-col space-y-1"
                style={{ animationDuration: '16s' }}
              >
                {[
                  { text: 'const app = express();', color: '#18D5FF' },
                  { text: 'await deployToEdge({ region: "au-east" });', color: '#34D399' },
                  { text: 'SELECT * FROM clients WHERE active = 1;', color: '#F472B6' },
                  { text: 'Shopify.checkout.initiate({ currency: "AUD" });', color: '#FBBF24' },
                  { text: 'add_action("wp_head", "chine_schema");', color: '#60A5FA' },
                  { text: 'Route::get("/gold-coast", [Seo::class]);', color: '#C084FC' },
                  { text: 'export default function DigitalCore() {}', color: '#18D5FF' },
                  { text: 'const [vitals] = useCoreWebVitals();', color: '#34D399' },
                ].map((s, si) => (
                  <div key={`m1-${si}`} className="flex items-center gap-2 whitespace-nowrap">
                    <span className="text-[#64748B] w-3 text-right tabular-nums">
                      {String(si + 1).padStart(2, '0')}
                    </span>
                    <span style={{ color: s.color }}>{s.text}</span>
                  </div>
                ))}
                {[
                  { text: 'const app = express();', color: '#18D5FF' },
                  { text: 'await deployToEdge({ region: "au-east" });', color: '#34D399' },
                  { text: 'SELECT * FROM clients WHERE active = 1;', color: '#F472B6' },
                  { text: 'Shopify.checkout.initiate({ currency: "AUD" });', color: '#FBBF24' },
                  { text: 'add_action("wp_head", "chine_schema");', color: '#60A5FA' },
                  { text: 'Route::get("/gold-coast", [Seo::class]);', color: '#C084FC' },
                  { text: 'export default function DigitalCore() {}', color: '#18D5FF' },
                  { text: 'const [vitals] = useCoreWebVitals();', color: '#34D399' },
                ].map((s, si) => (
                  <div key={`m2-${si}`} className="flex items-center gap-2 whitespace-nowrap">
                    <span className="text-[#64748B] w-3 text-right tabular-nums">
                      {String(si + 9).padStart(2, '0')}
                    </span>
                    <span style={{ color: s.color }}>{s.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Foreground Live Selected Tech Code */}
            <div className="relative z-10 space-y-0.5">
              {activeTech.codeLines.map((tokens, idx) => (
                <div
                  key={`mob-${activeTech.id}-${idx}`}
                  className="flex items-start gap-2 whitespace-pre overflow-hidden"
                >
                  <span className="text-[#64748B] select-none w-3 text-right tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="truncate">
                    {tokens.map((tok, ti) => (
                      <span key={ti} style={{ color: tok.color }}>
                        {tok.text}
                      </span>
                    ))}
                  </span>
                </div>
              ))}
            </div>

            {/* Soft fade at bottom */}
            <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#050B18] via-[#050B18]/70 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* True Transparent WebP Cutout — Upward-Scrolling Code & Glass Panels Visible Right Behind Subject */}
        <img
          src={centerCutoutSrc}
          alt={centerCutoutAlt}
          width={1000}
          height={747}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          referrerPolicy="no-referrer"
          className="relative z-10 w-full h-auto object-contain block select-none drop-shadow-[0_24px_38px_rgba(0,0,0,0.85)]"
          style={{
            maskImage: 'linear-gradient(to bottom, #000 0%, #000 88%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 88%, transparent 100%)',
          }}
        />
          </>
        )}
      </div>

      {/* 6. Lower-Left Floating Glass Panel — Interactive Digital Marketing & SEO Analytics */}
      <div
        className="hidden sm:flex flex-col text-left absolute z-30 bottom-[3%] left-[0%] lg:left-[2%] w-[212px] lg:w-[238px] rounded-2xl border border-[#8155FF]/50 bg-[#081228]/94 p-3 transition-all duration-300 hover:border-[#18D5FF]"
        style={{
          boxShadow:
            '0 20px 44px -14px rgba(0, 0, 0, 0.85), 0 0 24px -8px rgba(129, 85, 255, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
        }}
      >
        <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-white/10">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white whitespace-nowrap">
            <BarChart3 className="w-3.5 h-3.5 text-[#18D5FF]" />
            <span>Marketing</span>
          </span>

          <div className="flex items-center gap-1">
            {MARKETING_MODES.map((m) => {
              const active = m.id === mktModeId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMktModeId(m.id)}
                  className={`px-1.5 py-0.5 rounded text-[9px] font-semibold whitespace-nowrap cursor-pointer transition-colors ${active
                      ? 'bg-[#087CFF] text-white'
                      : 'text-[#94A3B8] hover:text-white bg-white/5'
                    }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="h-12 flex items-end justify-between gap-1.5 px-0.5">
          {activeMkt.bars.map((bar, idx) => (
            <div key={`${activeMkt.id}-${idx}`} className="flex-1 h-full flex items-end">
              <div
                className={`chine-bar-pulse w-full rounded-t bg-gradient-to-t ${bar.color} transition-all duration-300`}
                style={{
                  height: `${bar.h}%`,
                  animationDelay: `${idx * 0.3}s`,
                }}
              />
            </div>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between text-[10px] text-[#AAB5C8]">
          <span className="inline-flex items-center gap-1 truncate">
            <TrendingUp className="w-3 h-3 text-[#34D399] shrink-0" />
            <span className="truncate">{activeMkt.subtitle}</span>
          </span>
          <button
            type="button"
            onClick={() => onNavigate(activeMkt.route)}
            className="text-[#18D5FF] font-semibold hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ml-1"
          >
            Explore →
          </button>
        </div>
      </div>

      {/* 7. 3D Chine Digital Brand Seal (Original Black & Blue Identity) */}
      <button
        type="button"
        onClick={() => onNavigate('about')}
        aria-label="About Chine Digital"
        title="Chine Digital"
        className="hidden md:flex items-center justify-center absolute z-30 bottom-[3%] right-[3%] w-10 h-10 rounded-xl border border-[#087CFF]/55 bg-[#060C1A]/90 hover:border-[#18D5FF] backdrop-blur-md cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:scale-105"
        style={{
          boxShadow:
            '0 14px 30px -10px rgba(0, 0, 0, 0.85), 0 0 22px -6px rgba(8, 124, 255, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
        }}
      >
        <img
          src="/assets/aistudio/image_5ed70838.webp"
          alt="Chine Digital brand emblem"
          width={24}
          height={24}
          className="w-6 h-6 object-contain rounded-full"
          loading="lazy"
          decoding="async"
        />
      </button>
    </div>
  );
};
