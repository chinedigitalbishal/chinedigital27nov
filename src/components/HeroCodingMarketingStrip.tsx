import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Code2,
  Megaphone,
  Palette,
  Search,
  Terminal,
  TrendingUp,
} from 'lucide-react';
import { PageRoute } from '../types';
import colorfulCreativeArt from '../assets/images/hero_colorful_creative_art_clean_1795691362201.webp';

interface TypingPhrase {
  mode: 'CODE' | 'DESIGN' | 'MARKETING';
  command: string;
  target: string;
}

const HERO_TYPING_PHRASES: TypingPhrase[] = [
  {
    mode: 'CODE',
    command: 'build',
    target: 'Custom PHP, Laravel & React Web Apps',
  },
  {
    mode: 'DESIGN',
    command: 'design',
    target: 'Vibrant Brand Identities & Creative UI/UX',
  },
  {
    mode: 'MARKETING',
    command: 'rank',
    target: 'Gold Coast Local SEO & Google Maps Visibility',
  },
  {
    mode: 'CODE',
    command: 'deploy',
    target: 'High-Speed WordPress & Shopify Storefronts',
  },
  {
    mode: 'MARKETING',
    command: 'scale',
    target: 'Targeted Google Ads & Paid Social Funnels',
  },
  {
    mode: 'DESIGN',
    command: 'craft',
    target: 'Scroll-Stopping Campaign Visuals & Graphics',
  },
];

/**
 * Compact multi-color live typing command banner inside the Hero left column.
 */
export const HeroTypingBanner: React.FC = () => {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const current = HERO_TYPING_PHRASES[phraseIdx];
  const fullText = current.target;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCharCount(fullText.length);
      return;
    }

    let timer: number;
    if (!deleting && charCount < fullText.length) {
      timer = window.setTimeout(() => setCharCount((c) => c + 1), 36);
    } else if (!deleting && charCount === fullText.length) {
      timer = window.setTimeout(() => setDeleting(true), 2100);
    } else if (deleting && charCount > 0) {
      timer = window.setTimeout(() => setCharCount((c) => c - 1), 20);
    } else {
      setDeleting(false);
      setPhraseIdx((idx) => (idx + 1) % HERO_TYPING_PHRASES.length);
    }
    return () => window.clearTimeout(timer);
  }, [charCount, deleting, fullText]);

  const modeMeta =
    current.mode === 'CODE'
      ? { label: 'Coding Engine', textClass: 'text-[#38BDF8]', cmdClass: 'text-[#C084FC]' }
      : current.mode === 'DESIGN'
        ? { label: 'Creative Design', textClass: 'text-[#F472B6]', cmdClass: 'text-[#FB923C]' }
        : { label: 'Digital Marketing', textClass: 'text-[#34D399]', cmdClass: 'text-[#FBBF24]' };

  return (
    <div className="rounded-xl border border-white/15 bg-[#091122]/92 overflow-hidden font-mono text-xs sm:text-[13px] max-w-xl">
      <div className="h-[2px] w-full bg-gradient-to-r from-[#3B82F6] via-[#A855F7] via-[#EC4899] via-[#F97316] to-[#10B981]" />
      <div className="px-4 py-3">
        <div className="flex items-center justify-between gap-3 pb-2 mb-2 border-b border-white/10 text-[11px]">
          <div className="flex items-center gap-2 min-w-0">
            <Terminal className="w-3.5 h-3.5 text-[#F472B6] shrink-0" />
            <span className="text-[#AAB5C8] truncate">chine-digital.com.au</span>
          </div>
          <span className={`text-[11px] font-semibold whitespace-nowrap shrink-0 ${modeMeta.textClass}`}>
            {modeMeta.label}
          </span>
        </div>

        <div className="flex items-center gap-1.5 min-h-[1.6rem] overflow-hidden">
          <span className="text-[#34D399] shrink-0">$</span>
          <span className={`${modeMeta.cmdClass} shrink-0`}>{current.command}</span>
          <span className="text-[#AAB5C8] shrink-0">(</span>
          <span className="text-[#FEF08A] font-medium truncate">
            &quot;{fullText.slice(0, charCount)}&quot;
          </span>
          <span
            aria-hidden="true"
            className="inline-block w-[2px] h-4 bg-[#EC4899] shrink-0"
          />
          <span className="text-[#AAB5C8] shrink-0">)</span>
        </div>
      </div>
    </div>
  );
};

interface CreativeTrackSpec {
  id: 'brand' | 'uiux' | 'campaign';
  label: string;
  title: string;
  caption: string;
  deliverables: string;
  route: PageRoute;
  ctaLabel: string;
  activeTabClass: string;
  accentHex: string;
}

const CREATIVE_TRACKS: CreativeTrackSpec[] = [
  {
    id: 'brand',
    label: 'Brand & Visuals',
    title: 'Multi-Color Brand Identity & Creative Systems',
    caption: 'Custom logos, vibrant visual palettes, typography systems, and cohesive digital design languages.',
    deliverables: 'Logo Systems · Brand Guidelines · Vector Art',
    route: 'ui-ux-design',
    ctaLabel: 'Explore Creative Design',
    activeTabClass: 'bg-gradient-to-r from-[#EC4899] to-[#F97316] text-white',
    accentHex: '#EC4899',
  },
  {
    id: 'uiux',
    label: 'Web UI/UX',
    title: 'Editorial Web Design & Interactive Prototyping',
    caption: 'Expressive responsive layouts engineered for visual distinction, clarity, and customer action.',
    deliverables: 'Figma UI Systems · Interactive Layouts · Design Tokens',
    route: 'website-design',
    ctaLabel: 'Explore Web Design',
    activeTabClass: 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white',
    accentHex: '#8B5CF6',
  },
  {
    id: 'campaign',
    label: 'Ad Creative',
    title: 'High-Impact Social, Motion & Campaign Graphics',
    caption: 'Scroll-stopping ad visuals, landing hero art, and branded storytelling built for conversions.',
    deliverables: 'Social Ad Sets · Campaign Art · Conversion Visuals',
    route: 'social-media-marketing',
    ctaLabel: 'Explore Creative Campaigns',
    activeTabClass: 'bg-gradient-to-r from-[#10B981] to-[#06B6D4] text-white',
    accentHex: '#10B981',
  },
];

const CREATIVE_SWATCHES: Array<{ name: string; hex: string; ring: string }> = [
  { name: 'Magenta', hex: '#EC4899', ring: 'ring-[#EC4899]' },
  { name: 'Violet', hex: '#8B5CF6', ring: 'ring-[#8B5CF6]' },
  { name: 'Coral', hex: '#F97316', ring: 'ring-[#F97316]' },
  { name: 'Amber', hex: '#FBBF24', ring: 'ring-[#FBBF24]' },
  { name: 'Emerald', hex: '#10B981', ring: 'ring-[#10B981]' },
  { name: 'Cyan', hex: '#06B6D4', ring: 'ring-[#06B6D4]' },
];

interface CodeLineToken {
  text: string;
  color: string;
}

interface CodeTabSpec {
  id: 'php' | 'react' | 'wordpress';
  label: string;
  fileName: string;
  route: PageRoute;
  footerMeta: string;
  lines: CodeLineToken[][];
}

const CODE_TABS: CodeTabSpec[] = [
  {
    id: 'php',
    label: 'PHP / Laravel',
    fileName: 'LeadPipelineController.php',
    route: 'php-website-development',
    footerMeta: 'PHP 8.3 · Laravel · MySQL Ready',
    lines: [
      [
        { text: '<?php', color: '#F472B6' },
        { text: ' // Custom High-Speed Business API', color: '#94A3B8' },
      ],
      [
        { text: 'Route', color: '#C084FC' },
        { text: '::', color: '#94A3B8' },
        { text: 'post', color: '#34D399' },
        { text: '(', color: '#CBD5E1' },
        { text: '"/enquiries"', color: '#FBBF24' },
        { text: ', ', color: '#CBD5E1' },
        { text: 'function ', color: '#F472B6' },
        { text: '(Request $req) {', color: '#38BDF8' },
      ],
      [
        { text: '  $lead = ', color: '#E2E8F0' },
        { text: 'Lead::validateAndStore', color: '#34D399' },
        { text: '($req->all());', color: '#CBD5E1' },
      ],
      [
        { text: '  ', color: '#E2E8F0' },
        { text: 'CRM::sync', color: '#FB923C' },
        { text: '($lead)->', color: '#CBD5E1' },
        { text: 'notifyGoldCoastTeam', color: '#22D3EE' },
        { text: '();', color: '#CBD5E1' },
      ],
      [
        { text: '  return ', color: '#F472B6' },
        { text: 'response()->json([', color: '#E2E8F0' },
        { text: '"status"', color: '#FBBF24' },
        { text: ' => ', color: '#94A3B8' },
        { text: '"booked"', color: '#34D399' },
        { text: ']);', color: '#E2E8F0' },
      ],
      [{ text: '});', color: '#CBD5E1' }],
    ],
  },
  {
    id: 'react',
    label: 'React / TS',
    fileName: 'CreativeStorefront.tsx',
    route: 'website-development',
    footerMeta: 'React · TypeScript · Core Web Vitals',
    lines: [
      [
        { text: 'export async function ', color: '#F472B6' },
        { text: 'launchWebApp', color: '#34D399' },
        { text: '(brand: ', color: '#CBD5E1' },
        { text: 'Brand', color: '#C084FC' },
        { text: ') {', color: '#CBD5E1' },
      ],
      [
        { text: '  const ', color: '#F472B6' },
        { text: 'ui = ', color: '#E2E8F0' },
        { text: 'createCreativeUI', color: '#38BDF8' },
        { text: '({ mobileFirst: ', color: '#CBD5E1' },
        { text: 'true', color: '#FB923C' },
        { text: ' });', color: '#CBD5E1' },
      ],
      [
        { text: '  const ', color: '#F472B6' },
        { text: 'pay = ', color: '#E2E8F0' },
        { text: 'connectGateways', color: '#34D399' },
        { text: '([', color: '#CBD5E1' },
        { text: '"Stripe"', color: '#FBBF24' },
        { text: ', ', color: '#CBD5E1' },
        { text: '"PayPal"', color: '#FBBF24' },
        { text: ']);', color: '#CBD5E1' },
      ],
      [
        { text: '  return ', color: '#F472B6' },
        { text: 'deployEdge', color: '#22D3EE' },
        { text: '({ ui, pay, speed: ', color: '#CBD5E1' },
        { text: '"instant"', color: '#34D399' },
        { text: ' });', color: '#CBD5E1' },
      ],
      [{ text: '}', color: '#CBD5E1' }],
      [{ text: '// Built cleanly for Australian & global speed', color: '#94A3B8' }],
    ],
  },
  {
    id: 'wordpress',
    label: 'WordPress',
    fileName: 'schema-speed-engine.php',
    route: 'wordpress-website-development',
    footerMeta: 'Custom Theme · Clean Hooks · Zero Bloat',
    lines: [
      [
        { text: 'add_action', color: '#34D399' },
        { text: '(', color: '#CBD5E1' },
        { text: '"wp_head"', color: '#FBBF24' },
        { text: ', ', color: '#CBD5E1' },
        { text: 'function ', color: '#F472B6' },
        { text: '() {', color: '#CBD5E1' },
      ],
      [
        { text: '  chine_local_schema', color: '#38BDF8' },
        { text: '(', color: '#CBD5E1' },
        { text: '"Gold Coast, QLD"', color: '#FBBF24' },
        { text: ');', color: '#CBD5E1' },
      ],
      [
        { text: '  chine_preload_assets', color: '#C084FC' },
        { text: '([', color: '#CBD5E1' },
        { text: '"webp"', color: '#34D399' },
        { text: ', ', color: '#CBD5E1' },
        { text: '"fonts"', color: '#FB923C' },
        { text: ']);', color: '#CBD5E1' },
      ],
      [{ text: '  // Clean semantic markup for Search & Maps', color: '#94A3B8' }],
      [{ text: '});', color: '#CBD5E1' }],
      [{ text: '// Zero template bloat · Fast Core Web Vitals', color: '#94A3B8' }],
    ],
  },
];

interface MarketingTabSpec {
  id: 'seo' | 'ads' | 'social';
  label: string;
  channelTitle: string;
  route: PageRoute;
  bars: Array<{ height: number; label: string; gradient: string }>;
  typingLines: string[];
  channels: string[];
}

const MARKETING_TABS: MarketingTabSpec[] = [
  {
    id: 'seo',
    label: 'Local SEO',
    channelTitle: 'Gold Coast Organic Search & AI Overview Visibility',
    route: 'local-seo',
    bars: [
      { height: 34, label: 'Audit', gradient: 'from-[#2563EB] to-[#38BDF8]' },
      { height: 48, label: 'Tech', gradient: 'from-[#7C3AED] to-[#A855F7]' },
      { height: 60, label: 'Maps', gradient: 'from-[#DB2777] to-[#F472B6]' },
      { height: 74, label: 'Pages', gradient: 'from-[#EA580C] to-[#FB923C]' },
      { height: 86, label: 'Schema', gradient: 'from-[#D97706] to-[#FBBF24]' },
      { height: 96, label: 'Rank', gradient: 'from-[#059669] to-[#34D399]' },
    ],
    typingLines: [
      'target: "Gold Coast + Brisbane High-Intent Keywords"',
      'action: optimise(GoogleBusinessProfile, SuburbPages)',
      'signal: CoreWebVitals + LocalSchema + ReviewTrust',
      'output: Steady organic calls & quote form enquiries',
    ],
    channels: ['Google Maps Pack', 'Technical SEO', 'AI Search Ready'],
  },
  {
    id: 'ads',
    label: 'Google Ads',
    channelTitle: 'Direct-Response Search Campaigns & Landing Funnels',
    route: 'google-ads',
    bars: [
      { height: 40, label: 'Keys', gradient: 'from-[#2563EB] to-[#60A5FA]' },
      { height: 55, label: 'Ads', gradient: 'from-[#9333EA] to-[#C084FC]' },
      { height: 66, label: 'LP UX', gradient: 'from-[#EC4899] to-[#FB7185]' },
      { height: 78, label: 'Track', gradient: 'from-[#F97316] to-[#FBBF24]' },
      { height: 88, label: 'Bid', gradient: 'from-[#10B981] to-[#34D399]' },
      { height: 95, label: 'Leads', gradient: 'from-[#06B6D4] to-[#22D3EE]' },
    ],
    typingLines: [
      'campaign: "High-Intent Exact Match Search Groups"',
      'funnel: adCopy -> dedicatedLandingPage -> callOrQuote',
      'tracking: GA4 + GoogleTagManager + PhoneConversions',
      'output: Qualified local leads with transparent spend',
    ],
    channels: ['Exact Intent Ads', 'Landing Page UX', 'Conversion Tracking'],
  },
  {
    id: 'social',
    label: 'Social Ads',
    channelTitle: 'Meta Campaigns, Creative Storytelling & Retargeting',
    route: 'social-media-marketing',
    bars: [
      { height: 38, label: 'Hook', gradient: 'from-[#EC4899] to-[#F472B6]' },
      { height: 50, label: 'Reel', gradient: 'from-[#8B5CF6] to-[#A78BFA]' },
      { height: 64, label: 'Reach', gradient: 'from-[#3B82F6] to-[#38BDF8]' },
      { height: 76, label: 'Retgt', gradient: 'from-[#F97316] to-[#FB923C]' },
      { height: 86, label: 'Click', gradient: 'from-[#F59E0B] to-[#FDE047]' },
      { height: 94, label: 'Book', gradient: 'from-[#10B981] to-[#34D399]' },
    ],
    typingLines: [
      'creative: "Scroll-Stopping Brand Reels & Offer Cards"',
      'audience: localRadius("Gold Coast") + siteRetargeting',
      'bridge: socialClick -> fastMobileOfferPage -> CRM',
      'output: Stronger brand recall & repeat customer bookings',
    ],
    channels: ['Paid Social', 'Retargeting', 'Brand Growth'],
  },
];

interface HeroCodingMarketingDeckProps {
  onNavigate: (route: PageRoute) => void;
  layout?: 'stacked' | 'split';
}

/**
 * Colorful 2D Creative Design Showcase + Multi-Color Live-Typing Coding &
 * Digital Marketing Studio engineered for the Hero right column (zero 3D/WebGL).
 */
export const HeroCodingMarketingDeck: React.FC<HeroCodingMarketingDeckProps> = ({
  onNavigate,
}) => {
  const [creativeId, setCreativeId] = useState<CreativeTrackSpec['id']>('brand');
  const [selectedSwatch, setSelectedSwatch] = useState(CREATIVE_SWATCHES[0]);
  const [studioMode, setStudioMode] = useState<'code' | 'marketing'>('code');
  const [codeTabId, setCodeTabId] = useState<CodeTabSpec['id']>('php');
  const [mktTabId, setMktTabId] = useState<MarketingTabSpec['id']>('seo');
  const [codeCharPos, setCodeCharPos] = useState(0);
  const [mktCharPos, setMktCharPos] = useState(0);

  const activeCreative =
    CREATIVE_TRACKS.find((t) => t.id === creativeId) || CREATIVE_TRACKS[0];
  const activeCode = CODE_TABS.find((t) => t.id === codeTabId) || CODE_TABS[0];
  const activeMkt =
    MARKETING_TABS.find((t) => t.id === mktTabId) || MARKETING_TABS[0];

  const codePlainLines = activeCode.lines.map((line) =>
    line.map((t) => t.text).join('')
  );
  const codeFullString = codePlainLines.join('\n');
  const mktFullString = activeMkt.typingLines.join('\n');

  useEffect(() => {
    setCodeCharPos(0);
  }, [codeTabId]);

  useEffect(() => {
    setMktCharPos(0);
  }, [mktTabId]);

  // Live typing engine for the multi-color Code IDE
  useEffect(() => {
    if (studioMode !== 'code') return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCodeCharPos(codeFullString.length);
      return;
    }

    if (codeCharPos < codeFullString.length) {
      const t = window.setTimeout(() => setCodeCharPos((p) => p + 2), 26);
      return () => window.clearTimeout(t);
    }

    const pause = window.setTimeout(() => {
      const nextIdx =
        (CODE_TABS.findIndex((t) => t.id === codeTabId) + 1) % CODE_TABS.length;
      setCodeTabId(CODE_TABS[nextIdx].id);
    }, 3200);
    return () => window.clearTimeout(pause);
  }, [codeCharPos, codeFullString, codeTabId, studioMode]);

  // Live typing engine for the multi-color Marketing Studio
  useEffect(() => {
    if (studioMode !== 'marketing') return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setMktCharPos(mktFullString.length);
      return;
    }

    if (mktCharPos < mktFullString.length) {
      const t = window.setTimeout(() => setMktCharPos((p) => p + 2), 28);
      return () => window.clearTimeout(t);
    }

    const pause = window.setTimeout(() => {
      const nextIdx =
        (MARKETING_TABS.findIndex((t) => t.id === mktTabId) + 1) %
        MARKETING_TABS.length;
      setMktTabId(MARKETING_TABS[nextIdx].id);
    }, 3600);
    return () => window.clearTimeout(pause);
  }, [mktCharPos, mktFullString, mktTabId, studioMode]);

  const typedMktLines = mktFullString.slice(0, mktCharPos).split('\n');

  // Helper to slice colored syntax tokens up to current typed character position
  const renderTypedSyntaxLines = () => {
    let budget = codeCharPos;
    let caretPlaced = false;

    return activeCode.lines.map((tokens, lineIdx) => {
      const lineLen = codePlainLines[lineIdx].length;
      const lineBudget = Math.max(0, Math.min(lineLen, budget));
      const isActiveLine = !caretPlaced && budget <= lineLen;
      if (isActiveLine) caretPlaced = true;
      budget = Math.max(0, budget - (lineLen + 1));

      let tokenRem = lineBudget;
      return (
        <div key={lineIdx} className="flex items-start gap-3 min-h-[1.25rem]">
          <span className="text-[#64748B] select-none w-5 text-right shrink-0 tabular-nums">
            {String(lineIdx + 1).padStart(2, '0')}
          </span>
          <span className="break-words">
            {tokens.map((tok, ti) => {
              if (tokenRem <= 0) return null;
              const slice = tok.text.slice(0, tokenRem);
              tokenRem -= slice.length;
              return (
                <span key={ti} style={{ color: tok.color }}>
                  {slice}
                </span>
              );
            })}
            {isActiveLine && (
              <span
                aria-hidden="true"
                className="inline-block w-[7px] h-3.5 ml-0.5 align-middle bg-[#EC4899]"
              />
            )}
          </span>
        </div>
      );
    });
  };

  return (
    <div className="flex flex-col gap-5">
      {/* =====================================================================
          TOP PANEL — COLORFUL CREATIVE DESIGN ARTWORK & INTERACTIVE STUDIO
         ===================================================================== */}
      <div className="rounded-2xl border border-white/15 bg-[#091122]/94 overflow-hidden shadow-[0_24px_60px_-24px_rgba(236,72,153,0.28)]">
        {/* Multi-Color Spectrum Accent Top Hairline */}
        <div className="h-1 w-full bg-gradient-to-r from-[#2563EB] via-[#8B5CF6] via-[#EC4899] via-[#F97316] via-[#FBBF24] to-[#10B981]" />

        {/* Creative Studio Header Bar */}
        <div className="px-4 py-3 border-b border-white/10 bg-[#0B1426] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Palette className="w-4 h-4 shrink-0" style={{ color: selectedSwatch.hex }} />
            <span className="text-xs font-semibold text-white truncate">
              Creative Design Studio
            </span>
          </div>

          <div className="flex items-center gap-1">
            {CREATIVE_TRACKS.map((track) => {
              const active = track.id === creativeId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setCreativeId(track.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? track.activeTabClass
                      : 'text-[#AAB5C8] hover:text-white bg-white/5'
                  }`}
                >
                  {track.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Vibrant Multi-Color 2D Creative Artwork Viewport */}
        <div className="relative h-[230px] sm:h-[260px] w-full overflow-hidden bg-gradient-to-br from-[#1E1B4B] via-[#3B0764] to-[#0C4A6E]">
          <img
            src={colorfulCreativeArt}
            alt="Vibrant multi-colored 2D creative graphic design, Bezier curves, color swatches, and UI layout studio artwork"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
          />

          {/* Subtle interactive swatch ambient wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-soft-light opacity-35 transition-colors duration-300"
            style={{
              background: `radial-gradient(circle at 80% 25%, ${selectedSwatch.hex}, transparent 65%)`,
            }}
          />

          {/* Measured bottom readability scrim for caption & interactive palette bar */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060A14] via-[#060A14]/88 to-transparent pt-12 pb-3.5 px-4 sm:px-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1 max-w-md">
                <div className="text-sm sm:text-[15px] font-bold font-['Outfit'] text-white leading-snug">
                  {activeCreative.title}
                </div>
                <p className="text-xs text-[#CBD5E1] leading-relaxed line-clamp-2">
                  {activeCreative.caption}
                </p>
              </div>

              {/* Interactive Multi-Color Palette Swatch Switcher */}
              <div className="flex items-center gap-1.5 shrink-0">
                {CREATIVE_SWATCHES.map((sw) => {
                  const isSelected = sw.name === selectedSwatch.name;
                  return (
                    <button
                      key={sw.name}
                      type="button"
                      onClick={() => setSelectedSwatch(sw)}
                      aria-label={`Highlight ${sw.name} creative palette`}
                      title={sw.name}
                      className={`w-5 h-5 rounded-md transition-transform cursor-pointer ${
                        isSelected
                          ? `scale-110 ring-2 ring-offset-2 ring-offset-[#060A14] ${sw.ring}`
                          : 'opacity-85 hover:opacity-100 hover:scale-105'
                      }`}
                      style={{ backgroundColor: sw.hex }}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Creative Studio Footer */}
        <div className="px-4 py-2.5 border-t border-white/10 bg-[#0B1426] flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="text-[#CBD5E1]">{activeCreative.deliverables}</span>
          <button
            type="button"
            onClick={() => onNavigate(activeCreative.route)}
            className="inline-flex items-center gap-1 font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            style={{ color: selectedSwatch.hex }}
          >
            <span>{activeCreative.ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* =====================================================================
          BOTTOM PANEL — MULTI-COLOR LIVE CODING & DIGITAL MARKETING STUDIO
         ===================================================================== */}
      <div className="rounded-2xl border border-white/15 bg-[#091122]/94 overflow-hidden flex flex-col">
        {/* Top Mode Bar: Live Coding vs Digital Marketing */}
        <div className="px-4 py-2.5 border-b border-white/10 bg-[#0B1426] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 bg-[#060A14] p-1 rounded-lg border border-white/10">
            <button
              type="button"
              onClick={() => setStudioMode('code')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                studioMode === 'code'
                  ? 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white'
                  : 'text-[#AAB5C8] hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Live Coding</span>
            </button>
            <button
              type="button"
              onClick={() => setStudioMode('marketing')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                studioMode === 'marketing'
                  ? 'bg-gradient-to-r from-[#EC4899] to-[#F97316] text-white'
                  : 'text-[#AAB5C8] hover:text-white'
              }`}
            >
              <Megaphone className="w-3.5 h-3.5" />
              <span>Marketing &amp; SEO</span>
            </button>
          </div>

          {/* Contextual Sub-Tabs */}
          <div className="flex items-center gap-1">
            {studioMode === 'code'
              ? CODE_TABS.map((tab) => {
                  const active = tab.id === codeTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCodeTabId(tab.id)}
                      className={`px-2 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'bg-white/15 text-[#38BDF8]'
                          : 'text-[#AAB5C8] hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })
              : MARKETING_TABS.map((tab) => {
                  const active = tab.id === mktTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setMktTabId(tab.id)}
                      className={`px-2 py-1 rounded-md text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        active
                          ? 'bg-white/15 text-[#FBBF24]'
                          : 'text-[#AAB5C8] hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
          </div>
        </div>

        {/* Dynamic Multi-Color Studio Viewport */}
        {studioMode === 'code' ? (
          <>
            <div className="p-4 bg-[#060B16]/95 font-mono text-xs leading-relaxed min-h-[164px]">
              <div className="space-y-1">{renderTypedSyntaxLines()}</div>
            </div>
            <div className="px-4 py-2.5 border-t border-white/10 bg-[#0B1426] flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span className="font-mono text-[#AAB5C8]">
                {activeCode.fileName} · {activeCode.footerMeta}
              </span>
              <button
                type="button"
                onClick={() => onNavigate(activeCode.route)}
                className="inline-flex items-center gap-1 font-semibold text-[#38BDF8] hover:text-white whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <span>Explore Engineering</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="p-4 bg-[#060B16]/95 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center min-h-[164px]">
              {/* Live Typing Marketing Console */}
              <div className="sm:col-span-7 space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#F472B6]">
                  <Search className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{activeMkt.channelTitle}</span>
                </div>

                <div className="font-mono text-[11px] sm:text-xs space-y-1 leading-relaxed">
                  {activeMkt.typingLines.map((_, lineIdx) => {
                    const text = typedMktLines[lineIdx];
                    const isCurrentLine = lineIdx === typedMktLines.length - 1;
                    return (
                      <div key={lineIdx} className="min-h-[1.15rem] text-[#E2E8F0] break-words">
                        <span className="text-[#FB923C] mr-1.5">&gt;</span>
                        <span>{text ?? ''}</span>
                        {isCurrentLine && (
                          <span
                            aria-hidden="true"
                            className="inline-block w-[7px] h-3.5 ml-0.5 align-middle bg-[#FBBF24]"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Multi-Color Spectrum Growth Bars */}
              <div className="sm:col-span-5 pt-2 sm:pt-0 sm:pl-4 sm:border-l border-white/10 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#AAB5C8]">
                  <span className="inline-flex items-center gap-1.5 text-[#34D399]">
                    <BarChart3 className="w-3.5 h-3.5" />
                    <span>Growth Flow</span>
                  </span>
                  <TrendingUp className="w-3.5 h-3.5 text-[#FBBF24]" />
                </div>

                <div className="h-24 flex items-end justify-between gap-1.5 pt-2">
                  {activeMkt.bars.map((bar, idx) => (
                    <div
                      key={`${activeMkt.id}-${idx}`}
                      className="flex-1 flex flex-col items-center gap-1 h-full justify-end"
                    >
                      <div
                        className={`w-full rounded-t bg-gradient-to-t ${bar.gradient} transition-all duration-300`}
                        style={{ height: `${bar.height}%` }}
                      />
                      <span className="text-[9px] font-mono text-[#CBD5E1] tabular-nums">
                        {bar.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-4 py-2.5 border-t border-white/10 bg-[#0B1426] flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span className="text-[#AAB5C8]">{activeMkt.channels.join(' · ')}</span>
              <button
                type="button"
                onClick={() => onNavigate(activeMkt.route)}
                className="inline-flex items-center gap-1 font-semibold text-[#FBBF24] hover:text-white whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <span>Explore Marketing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
