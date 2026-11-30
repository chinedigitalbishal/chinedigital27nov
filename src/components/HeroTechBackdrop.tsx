import React from 'react';

interface SyntaxToken {
  text: string;
  color: string;
}

interface CodeColumnSpec {
  id: string;
  fileName: string;
  durationSec: number;
  delaySec: number;
  opacityClass: string;
  visibilityClass: string;
  lines: SyntaxToken[][];
}

const CYAN = '#18D5FF';
const PURPLE = '#B44DFF';
const GREEN = '#34D399';
const YELLOW = '#FBBF24';
const PINK = '#F472B6';
const BLUE = '#60A5FA';
const SLATE = '#94A3B8';
const LIGHT = '#E2E8F0';

const SCROLLING_CODE_COLUMNS: CodeColumnSpec[] = [
  // 1. LEFT BACKGROUND — PHP & Laravel Backend Engineering
  {
    id: 'col-php-laravel',
    fileName: 'LeadPipelineController.php',
    durationSec: 32,
    delaySec: -4,
    opacityClass: 'opacity-[0.24]',
    visibilityClass: 'block',
    lines: [
      [{ text: '<?php', color: CYAN }],
      [{ text: 'namespace ', color: PINK }, { text: 'App\\Http\\Controllers;', color: PURPLE }],
      [{ text: 'use ', color: PINK }, { text: 'Illuminate\\Http\\Request;', color: BLUE }],
      [{ text: 'use ', color: PINK }, { text: 'Illuminate\\Support\\Facades\\Route;', color: BLUE }],
      [{ text: '' , color: SLATE }],
      [{ text: 'final class ', color: PINK }, { text: 'LeadPipelineController', color: CYAN }, { text: ' {', color: SLATE }],
      [{ text: '  public function ', color: PINK }, { text: 'store', color: GREEN }, { text: '(Request $request) {', color: LIGHT }],
      [{ text: '    $payload = $request->', color: LIGHT }, { text: 'validate', color: GREEN }, { text: '([', color: SLATE }],
      [{ text: '      ', color: SLATE }, { text: "'business'", color: YELLOW }, { text: ' => ', color: SLATE }, { text: "'required|string'", color: YELLOW }, { text: ',', color: SLATE }],
      [{ text: '      ', color: SLATE }, { text: "'service'", color: YELLOW }, { text: '  => ', color: SLATE }, { text: "'web|seo|ai|crm'", color: YELLOW }, { text: ',', color: SLATE }],
      [{ text: '    ]);', color: SLATE }],
      [{ text: '    $lead = ', color: LIGHT }, { text: 'Enquiry::create', color: PURPLE }, { text: '($payload);', color: LIGHT }],
      [{ text: '    ', color: SLATE }, { text: 'CrmSync::dispatch', color: CYAN }, { text: '($lead, ', color: LIGHT }, { text: "'gold-coast'", color: YELLOW }, { text: ');', color: SLATE }],
      [{ text: '    return ', color: PINK }, { text: 'response()->json([', color: LIGHT }, { text: "'ok'", color: YELLOW }, { text: ' => ', color: SLATE }, { text: 'true', color: GREEN }, { text: ']);', color: LIGHT }],
      [{ text: '  }', color: SLATE }],
      [{ text: '}', color: SLATE }],
      [{ text: '' , color: SLATE }],
      [{ text: 'Route', color: PURPLE }, { text: '::', color: SLATE }, { text: 'post', color: GREEN }, { text: '(', color: SLATE }, { text: "'/api/enquiries'", color: YELLOW }, { text: ', [LeadPipelineController::class, ', color: BLUE }, { text: "'store'", color: YELLOW }, { text: ']);', color: SLATE }],
      [{ text: '// Laravel 11 · High-Speed API Core', color: SLATE }],
    ],
  },
  // 2. UPPER-CENTER BACKGROUND — React & JavaScript Components
  {
    id: 'col-react-js',
    fileName: 'DigitalPlatform.tsx',
    durationSec: 26,
    delaySec: -11,
    opacityClass: 'opacity-[0.30]',
    visibilityClass: 'hidden sm:block',
    lines: [
      [{ text: 'import ', color: PINK }, { text: '{ useEffect, useState } ', color: LIGHT }, { text: 'from ', color: PINK }, { text: "'react';", color: YELLOW }],
      [{ text: 'import ', color: PINK }, { text: '{ syncAnalytics } ', color: LIGHT }, { text: 'from ', color: PINK }, { text: "'./seoEngine';", color: YELLOW }],
      [{ text: '' , color: SLATE }],
      [{ text: 'export async function ', color: PINK }, { text: 'launchExperience', color: GREEN }, { text: '(brand) {', color: BLUE }],
      [{ text: '  const ', color: PINK }, { text: 'config = {', color: LIGHT }],
      [{ text: '    stack: [', color: LIGHT }, { text: "'React'", color: YELLOW }, { text: ', ', color: SLATE }, { text: "'PHP'", color: YELLOW }, { text: ', ', color: SLATE }, { text: "'Shopify'", color: YELLOW }, { text: '],', color: SLATE }],
      [{ text: '    region: ', color: LIGHT }, { text: "'Gold Coast, QLD'", color: YELLOW }, { text: ',', color: SLATE }],
      [{ text: '    coreWebVitals: ', color: LIGHT }, { text: 'true', color: GREEN }, { text: ',', color: SLATE }],
      [{ text: '    seoStructuredData: ', color: LIGHT }, { text: "'enabled'", color: CYAN }, { text: ',', color: SLATE }],
      [{ text: '  };', color: SLATE }],
      [{ text: '  const ', color: PINK }, { text: 'res = await ', color: LIGHT }, { text: 'fetch', color: CYAN }, { text: '(', color: SLATE }, { text: "'/api/deploy'", color: YELLOW }, { text: ', { method: ', color: LIGHT }, { text: "'POST'", color: YELLOW }, { text: ' });', color: SLATE }],
      [{ text: '  return ', color: PINK }, { text: 'syncAnalytics(await res.json(), config);', color: BLUE }],
      [{ text: '}', color: SLATE }],
      [{ text: '' , color: SLATE }],
      [{ text: 'export const ', color: PINK }, { text: 'HeroPlatform', color: PURPLE }, { text: ' = () => {', color: LIGHT }],
      [{ text: '  const [ready, setReady] = ', color: LIGHT }, { text: 'useState', color: CYAN }, { text: '(true);', color: GREEN }],
      [{ text: '  return <main data-studio=', color: BLUE }, { text: '"chine-digital"', color: YELLOW }, { text: ' />;', color: BLUE }],
      [{ text: '};', color: SLATE }],
    ],
  },
  // 3. RIGHT BACKGROUND — SQL, API & Database Connections
  {
    id: 'col-sql-api',
    fileName: 'database-queries.sql',
    durationSec: 23,
    delaySec: -7,
    opacityClass: 'opacity-[0.34]',
    visibilityClass: 'block',
    lines: [
      [{ text: '-- MySQL & Cloud Database Architecture', color: SLATE }],
      [{ text: 'SELECT ', color: PINK }, { text: 'c.id, c.channel, c.landing_page,', color: LIGHT }],
      [{ text: '       COUNT(e.id) ', color: CYAN }, { text: 'AS ', color: PINK }, { text: 'qualified_enquiries', color: GREEN }],
      [{ text: 'FROM ', color: PINK }, { text: 'marketing_campaigns c', color: PURPLE }],
      [{ text: 'INNER JOIN ', color: PINK }, { text: 'client_enquiries e', color: PURPLE }],
      [{ text: '  ON ', color: PINK }, { text: 'e.campaign_id = c.id', color: BLUE }],
      [{ text: 'WHERE ', color: PINK }, { text: 'c.region = ', color: LIGHT }, { text: "'Gold Coast'", color: YELLOW }],
      [{ text: '  AND ', color: PINK }, { text: 'c.active = ', color: LIGHT }, { text: '1', color: GREEN }],
      [{ text: 'GROUP BY ', color: PINK }, { text: 'c.id, c.channel', color: LIGHT }],
      [{ text: 'ORDER BY ', color: PINK }, { text: 'qualified_enquiries ', color: CYAN }, { text: 'DESC;', color: PINK }],
      [{ text: '' , color: SLATE }],
      [{ text: '// AWS Edge API & Secure Connection Pool', color: SLATE }],
      [{ text: 'const ', color: PINK }, { text: 'pool = ', color: LIGHT }, { text: 'mysql.createPool', color: GREEN }, { text: '({', color: SLATE }],
      [{ text: '  host: ', color: LIGHT }, { text: 'process.env.DB_HOST', color: CYAN }, { text: ',', color: SLATE }],
      [{ text: '  ssl: { rejectUnauthorized: ', color: LIGHT }, { text: 'true', color: GREEN }, { text: ' },', color: SLATE }],
      [{ text: '  connectionLimit: ', color: LIGHT }, { text: '24', color: YELLOW }, { text: ',', color: SLATE }],
      [{ text: '});', color: SLATE }],
      [{ text: 'await ', color: PINK }, { text: 'pool.query', color: CYAN }, { text: '(', color: SLATE }, { text: "'COMMIT'", color: YELLOW }, { text: ');', color: SLATE }],
    ],
  },
  // 4. LOWER / FAR-RIGHT BACKGROUND — HTML, CSS & Modern UI Systems
  {
    id: 'col-html-css',
    fileName: 'studio-system.css',
    durationSec: 36,
    delaySec: -16,
    opacityClass: 'opacity-[0.28]',
    visibilityClass: 'hidden lg:block',
    lines: [
      [{ text: '/* Responsive Design Tokens & Motion */', color: SLATE }],
      [{ text: ':root ', color: PURPLE }, { text: '{', color: SLATE }],
      [{ text: '  --chine-obsidian: ', color: CYAN }, { text: '#05070D', color: YELLOW }, { text: ';', color: SLATE }],
      [{ text: '  --chine-blue: ', color: CYAN }, { text: '#087CFF', color: YELLOW }, { text: ';', color: SLATE }],
      [{ text: '  --chine-cyan: ', color: CYAN }, { text: '#18D5FF', color: YELLOW }, { text: ';', color: SLATE }],
      [{ text: '  --chine-purple: ', color: CYAN }, { text: '#8155FF', color: YELLOW }, { text: ';', color: SLATE }],
      [{ text: '}', color: SLATE }],
      [{ text: '' , color: SLATE }],
      [{ text: '.studio-glass-panel ', color: GREEN }, { text: '{', color: SLATE }],
      [{ text: '  backdrop-filter: ', color: BLUE }, { text: 'blur(18px)', color: YELLOW }, { text: ';', color: SLATE }],
      [{ text: '  border: ', color: BLUE }, { text: '1px solid rgba(24,213,255,0.35)', color: CYAN }, { text: ';', color: SLATE }],
      [{ text: '  transform: ', color: BLUE }, { text: 'translate3d(0, 0, 0)', color: PURPLE }, { text: ';', color: SLATE }],
      [{ text: '}', color: SLATE }],
      [{ text: '' , color: SLATE }],
      [{ text: '<section ', color: PINK }, { text: 'class=', color: GREEN }, { text: '"hero-architecture"', color: YELLOW }, { text: '>', color: PINK }],
      [{ text: '  <article ', color: PINK }, { text: 'data-seo=', color: GREEN }, { text: '"schema-ready"', color: YELLOW }, { text: ' />', color: PINK }],
      [{ text: '</section>', color: PINK }],
    ],
  },
];

const CodeBlockLines: React.FC<{ lines: SyntaxToken[][]; fileName: string }> = ({
  lines,
  fileName,
}) => (
  <div className="pb-10 font-mono text-[11px] sm:text-xs leading-[1.85] select-none">
    <div className="mb-2.5 text-[10px] tracking-wider uppercase text-[#60A5FA]/70 border-b border-white/10 pb-1">
      {fileName}
    </div>
    {lines.map((tokens, idx) => (
      <div key={idx} className="flex items-start gap-3 whitespace-pre">
        <span className="w-5 text-right text-[#64748B]/70 tabular-nums shrink-0">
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
);

/**
 * Full-bleed live HTML/CSS Hero Background:
 * - Obsidian #05070D -> Midnight Blue #081329 -> Deep Navy #0B1730 atmosphere
 * - 4 independent upward-scrolling syntax-highlighted code columns (PHP/Laravel,
 *   React/JS, SQL/API, HTML/CSS) using pure CSS @keyframes translate3d looping seamlessly
 * - Subtle architectural grid, blue/cyan/purple light ribbons & soft colorful particles
 * - Dark left-to-transparent readability gradient behind hero typography
 */
export const HeroTechBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden bg-[#05070D]"
    >
      {/* 1. Deep Obsidian -> Midnight Blue -> Deep Navy Atmospheric Base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 72% at 74% 48%, rgba(8, 124, 255, 0.22) 0%, rgba(129, 85, 255, 0.14) 38%, rgba(8, 19, 41, 0.72) 72%, #05070D 100%)',
        }}
      />

      {/* 2. Subtle Structural Studio Grid */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(24, 213, 255, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(35, 139, 255, 0.08) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      {/* 3. Continuous Upward-Scrolling HTML/CSS Programming Code Columns */}
      <div
        className="absolute inset-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 px-3 sm:px-6 overflow-hidden"
        style={{ contain: 'layout style paint' }}
      >
        {SCROLLING_CODE_COLUMNS.map((col) => (
          <div
            key={col.id}
            className={`relative h-full overflow-hidden ${col.visibilityClass} ${col.opacityClass}`}
          >
            {/* Duplicated identical code blocks for 100% seamless infinite upward CSS scroll */}
            <div
              className="chine-code-track flex flex-col"
              style={{
                animationDuration: `${col.durationSec}s`,
                animationDelay: `${col.delaySec}s`,
              }}
            >
              <CodeBlockLines lines={col.lines} fileName={col.fileName} />
              <CodeBlockLines lines={col.lines} fileName={col.fileName} />
              <CodeBlockLines lines={col.lines} fileName={col.fileName} />
              <CodeBlockLines lines={col.lines} fileName={col.fileName} />
            </div>
          </div>
        ))}
      </div>

      {/* 4. Blue, Cyan & Purple Ambient Light Ribbons (pure radial gradients without GPU blur pass) */}
      <div
        className="absolute -top-24 right-[8%] w-[620px] h-[520px] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(24, 213, 255, 0.42) 0%, rgba(129, 85, 255, 0.24) 42%, transparent 72%)',
        }}
      />
      <div
        className="absolute -bottom-28 right-[24%] w-[560px] h-[440px] rounded-full opacity-30"
        style={{
          background:
            'radial-gradient(circle, rgba(180, 77, 255, 0.42) 0%, rgba(8, 124, 255, 0.22) 44%, transparent 72%)',
        }}
      />

      {/* 5. Soft Ambient Floating Spark Particles */}
      <div className="absolute inset-0 overflow-hidden opacity-60">
        <span className="absolute top-[18%] left-[44%] w-1.5 h-1.5 rounded-full bg-[#18D5FF]" />
        <span className="absolute top-[30%] right-[14%] w-2 h-2 rounded-full bg-[#B44DFF]" />
        <span className="absolute top-[64%] left-[48%] w-1.5 h-1.5 rounded-full bg-[#238BFF]" />
        <span className="absolute bottom-[22%] right-[8%] w-1.5 h-1.5 rounded-full bg-[#18D5FF]" />
        <span className="absolute top-[14%] right-[36%] w-1.5 h-1.5 rounded-full bg-[#8155FF]" />
      </div>

      {/* 6. Readability Scrim: desktop left-to-right fade, mobile top-to-bottom so text is legible and lower image section shines with code */}
      <div
        className="absolute inset-0 hidden sm:block"
        style={{
          background:
            'linear-gradient(96deg, rgba(5, 7, 13, 0.88) 0%, rgba(5, 7, 13, 0.72) 34%, rgba(8, 19, 41, 0.16) 62%, rgba(5, 7, 13, 0.22) 100%)',
        }}
      />
      <div
        className="absolute inset-0 sm:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(5, 7, 13, 0.94) 0%, rgba(5, 7, 13, 0.86) 42%, rgba(8, 19, 41, 0.20) 58%, rgba(5, 7, 13, 0.12) 88%, rgba(7, 11, 20, 0.95) 100%)',
        }}
      />

      {/* 7. Top & Bottom Edge Vignettes for Clean Section Blending */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(5, 7, 13, 0.72) 0%, rgba(5, 7, 13, 0.04) 18%, rgba(5, 7, 13, 0.06) 80%, rgba(7, 11, 20, 0.98) 100%)',
        }}
      />
    </div>
  );
};
