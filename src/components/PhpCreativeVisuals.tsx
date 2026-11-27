import React, { useState } from 'react';
import {
  Check,
  Copy,
  Database,
  Globe,
  Layers,
  Lock,
  Search,
  Server,
  Sparkles,
  TrendingUp,
  Webhook,
} from 'lucide-react';

interface CodeToken {
  text: string;
  color: string;
}

interface CodeSnippet {
  id: string;
  label: string;
  filename: string;
  accent: string;
  raw: string;
  lines: CodeToken[][];
}

const CODE_SNIPPETS: CodeSnippet[] = [
  {
    id: 'laravel',
    label: 'Laravel Controller',
    filename: 'app/Http/Controllers/BookingController.php',
    accent: '#20D5FF',
    raw: `<?php

declare(strict_types=1);

namespace App\\Http\\Controllers;

use App\\Http\\Requests\\StoreBookingRequest;
use App\\Services\\CrmSyncService;
use Illuminate\\Http\\JsonResponse;

final class BookingController extends Controller
{
    public function store(
        StoreBookingRequest $request,
        CrmSyncService $crm
    ): JsonResponse {
        $booking = $crm->createVerifiedBooking(
            $request->validated()
        );

        return response()->json([
            'reference' => $booking->reference,
            'scheduled' => $booking->starts_at->toIso8601String(),
        ], 201);
    }
}`,
    lines: [
      [{ text: '<?php', color: '#ED63CB' }],
      [
        { text: 'declare', color: '#B56BFF' },
        { text: '(', color: '#94A3B8' },
        { text: 'strict_types', color: '#20D5FF' },
        { text: '=', color: '#94A3B8' },
        { text: '1', color: '#FFB547' },
        { text: ');', color: '#94A3B8' },
      ],
      [
        { text: 'namespace ', color: '#B56BFF' },
        { text: 'App\\Http\\Controllers', color: '#20D5B5' },
        { text: ';', color: '#94A3B8' },
      ],
      [
        { text: 'use ', color: '#B56BFF' },
        { text: 'App\\Http\\Requests\\StoreBookingRequest', color: '#60A5FA' },
        { text: ';', color: '#94A3B8' },
      ],
      [
        { text: 'use ', color: '#B56BFF' },
        { text: 'App\\Services\\CrmSyncService', color: '#60A5FA' },
        { text: ';', color: '#94A3B8' },
      ],
      [
        { text: 'final class ', color: '#B56BFF' },
        { text: 'BookingController ', color: '#FFB547' },
        { text: 'extends ', color: '#B56BFF' },
        { text: 'Controller', color: '#20D5B5' },
      ],
      [{ text: '{', color: '#94A3B8' }],
      [
        { text: '    public function ', color: '#B56BFF' },
        { text: 'store', color: '#20D5FF' },
        { text: '(', color: '#94A3B8' },
        { text: 'StoreBookingRequest ', color: '#FFB547' },
        { text: '$request', color: '#F5F7FF' },
        { text: ', ', color: '#94A3B8' },
        { text: 'CrmSyncService ', color: '#FFB547' },
        { text: '$crm', color: '#F5F7FF' },
        { text: '): ', color: '#94A3B8' },
        { text: 'JsonResponse', color: '#20D5B5' },
      ],
      [{ text: '    {', color: '#94A3B8' }],
      [
        { text: '        $booking ', color: '#F5F7FF' },
        { text: '= ', color: '#94A3B8' },
        { text: '$crm', color: '#20D5FF' },
        { text: '->', color: '#94A3B8' },
        { text: 'createVerifiedBooking', color: '#367BFF' },
        { text: '($request->', color: '#94A3B8' },
        { text: 'validated', color: '#20D5FF' },
        { text: '());', color: '#94A3B8' },
      ],
      [
        { text: '        return ', color: '#B56BFF' },
        { text: 'response', color: '#20D5FF' },
        { text: '()->', color: '#94A3B8' },
        { text: 'json', color: '#367BFF' },
        { text: '([', color: '#94A3B8' },
        { text: "'reference'", color: '#20D5B5' },
        { text: ' => $booking->reference], ', color: '#C5D0E4' },
        { text: '201', color: '#FFB547' },
        { text: ');', color: '#94A3B8' },
      ],
      [{ text: '    }', color: '#94A3B8' }],
      [{ text: '}', color: '#94A3B8' }],
    ],
  },
  {
    id: 'pdo',
    label: 'Prepared MySQL',
    filename: 'src/Repositories/QuoteRepository.php',
    accent: '#20D5B5',
    raw: `<?php

declare(strict_types=1);

final class QuoteRepository
{
    public function __construct(private readonly \\PDO $db) {}

    public function findActiveByClient(int $clientId): array
    {
        $stmt = $this->db->prepare(
            'SELECT id, scope_summary, total_aud
             FROM client_quotes
             WHERE client_id = :client_id AND status = :status
             ORDER BY created_at DESC'
        );

        $stmt->execute([
            ':client_id' => $clientId,
            ':status'    => 'active',
        ]);

        return $stmt->fetchAll(\\PDO::FETCH_ASSOC);
    }
}`,
    lines: [
      [{ text: '<?php', color: '#ED63CB' }],
      [
        { text: 'final class ', color: '#B56BFF' },
        { text: 'QuoteRepository', color: '#FFB547' },
      ],
      [{ text: '{', color: '#94A3B8' }],
      [
        { text: '    public function ', color: '#B56BFF' },
        { text: '__construct', color: '#20D5FF' },
        { text: '(private readonly ', color: '#B56BFF' },
        { text: '\\PDO ', color: '#20D5B5' },
        { text: '$db', color: '#F5F7FF' },
        { text: ') {}', color: '#94A3B8' },
      ],
      [
        { text: '    public function ', color: '#B56BFF' },
        { text: 'findActiveByClient', color: '#20D5FF' },
        { text: '(int ', color: '#60A5FA' },
        { text: '$clientId', color: '#F5F7FF' },
        { text: '): ', color: '#94A3B8' },
        { text: 'array', color: '#20D5B5' },
      ],
      [{ text: '    {', color: '#94A3B8' }],
      [
        { text: '        $stmt ', color: '#F5F7FF' },
        { text: '= $this->db->', color: '#94A3B8' },
        { text: 'prepare', color: '#367BFF' },
        { text: '(', color: '#94A3B8' },
      ],
      [
        {
          text: "            'SELECT id, scope_summary, total_aud FROM client_quotes",
          color: '#20D5B5',
        },
      ],
      [
        {
          text: "             WHERE client_id = :client_id AND status = :status'",
          color: '#20D5B5',
        },
      ],
      [{ text: '        );', color: '#94A3B8' }],
      [
        { text: '        $stmt->', color: '#C5D0E4' },
        { text: 'execute', color: '#20D5FF' },
        { text: '([', color: '#94A3B8' },
        { text: "':client_id'", color: '#FFB547' },
        { text: ' => $clientId, ', color: '#C5D0E4' },
        { text: "':status'", color: '#FFB547' },
        { text: " => 'active'", color: '#20D5B5' },
        { text: ']);', color: '#94A3B8' },
      ],
      [
        { text: '        return ', color: '#B56BFF' },
        { text: '$stmt->fetchAll(\\PDO::FETCH_ASSOC);', color: '#C5D0E4' },
      ],
      [{ text: '    }', color: '#94A3B8' }],
    ],
  },
  {
    id: 'webhook',
    label: 'API Integration',
    filename: 'app/Integrations/XeroInvoiceWebhook.php',
    accent: '#B56BFF',
    raw: `<?php

declare(strict_types=1);

namespace App\\Integrations;

use Illuminate\\Support\\Facades\\Http;

final class XeroInvoiceWebhook
{
    public function dispatchInvoice(array $payload): bool
    {
        $signature = hash_hmac('sha256', json_encode($payload), config('services.xero.secret'));

        $response = Http::withHeaders([
            'X-Webhook-Signature' => $signature,
            'Accept'              => 'application/json',
        ])->timeout(10)->post(config('services.xero.endpoint'), $payload);

        return $response->successful();
    }
}`,
    lines: [
      [{ text: '<?php', color: '#ED63CB' }],
      [
        { text: 'namespace ', color: '#B56BFF' },
        { text: 'App\\Integrations', color: '#20D5B5' },
        { text: ';', color: '#94A3B8' },
      ],
      [
        { text: 'use ', color: '#B56BFF' },
        { text: 'Illuminate\\Support\\Facades\\Http', color: '#60A5FA' },
        { text: ';', color: '#94A3B8' },
      ],
      [
        { text: 'final class ', color: '#B56BFF' },
        { text: 'XeroInvoiceWebhook', color: '#FFB547' },
      ],
      [{ text: '{', color: '#94A3B8' }],
      [
        { text: '    public function ', color: '#B56BFF' },
        { text: 'dispatchInvoice', color: '#20D5FF' },
        { text: '(array ', color: '#60A5FA' },
        { text: '$payload', color: '#F5F7FF' },
        { text: '): ', color: '#94A3B8' },
        { text: 'bool', color: '#20D5B5' },
      ],
      [{ text: '    {', color: '#94A3B8' }],
      [
        { text: '        $signature ', color: '#F5F7FF' },
        { text: '= ', color: '#94A3B8' },
        { text: 'hash_hmac', color: '#367BFF' },
        { text: '(', color: '#94A3B8' },
        { text: "'sha256'", color: '#20D5B5' },
        { text: ', json_encode($payload), $secret);', color: '#C5D0E4' },
      ],
      [
        { text: '        $response ', color: '#F5F7FF' },
        { text: '= ', color: '#94A3B8' },
        { text: 'Http::withHeaders', color: '#20D5FF' },
        { text: '([', color: '#94A3B8' },
        { text: "'X-Webhook-Signature'", color: '#FFB547' },
        { text: ' => $signature])', color: '#C5D0E4' },
      ],
      [
        { text: '            ->', color: '#94A3B8' },
        { text: 'timeout', color: '#20D5FF' },
        { text: '(', color: '#94A3B8' },
        { text: '10', color: '#FFB547' },
        { text: ')->', color: '#94A3B8' },
        { text: 'post', color: '#367BFF' },
        { text: '(config(', color: '#94A3B8' },
        { text: "'services.xero.endpoint'", color: '#20D5B5' },
        { text: '), $payload);', color: '#94A3B8' },
      ],
      [
        { text: '        return ', color: '#B56BFF' },
        { text: '$response->successful();', color: '#C5D0E4' },
      ],
      [{ text: '    }', color: '#94A3B8' }],
      [{ text: '}', color: '#94A3B8' }],
    ],
  },
];

export const PhpCodeStudioWidget: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('laravel');
  const [copied, setCopied] = useState(false);

  const activeSnippet =
    CODE_SNIPPETS.find((item) => item.id === activeId) || CODE_SNIPPETS[0];

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(activeSnippet.raw).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-2xl bg-[#0B1120] border border-white/10 overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]">
      {/* Window chrome & interactive tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#101827] border-b border-white/10">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="PHP code architecture examples">
          {CODE_SNIPPETS.map((snippet) => {
            const isActive = snippet.id === activeSnippet.id;
            return (
              <button
                key={snippet.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(snippet.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#367BFF]/20 text-white border border-[#367BFF]/45'
                    : 'text-[#A8B6CE] hover:text-white border border-transparent'
                }`}
              >
                {snippet.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy PHP snippet"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#C5D0E4] hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#20D5B5]" />
              <span className="text-[#20D5B5]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* File path bar */}
      <div className="px-4 py-2 bg-[#080D1A] border-b border-white/5 flex items-center justify-between gap-4 text-[11px] font-mono text-[#8E9EB5]">
        <span className="truncate">{activeSnippet.filename}</span>
        <span className="shrink-0" style={{ color: activeSnippet.accent }}>
          PHP 8.4 · Strict Types
        </span>
      </div>

      {/* Syntax-highlighted code canvas */}
      <div className="p-4 sm:p-5 overflow-x-auto font-mono text-[12px] sm:text-[13px] leading-6">
        <pre className="m-0">
          <code>
            {activeSnippet.lines.map((line, rowIdx) => (
              <div key={`${activeSnippet.id}-${rowIdx}`} className="flex items-start gap-4">
                <span className="select-none w-5 text-right text-[#475569] tabular-nums shrink-0">
                  {rowIdx + 1}
                </span>
                <span className="whitespace-pre">
                  {line.map((token, tokenIdx) => (
                    <span key={tokenIdx} style={{ color: token.color }}>
                      {token.text}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
};

interface ArchitectureLayer {
  id: string;
  label: string;
  accent: string;
  icon: React.ComponentType<{ className?: string }>;
  summary: string;
  components: string;
}

const ARCH_LAYERS: ArchitectureLayer[] = [
  {
    id: 'frontend',
    label: 'Server-Rendered UI',
    accent: '#20D5FF',
    icon: Globe,
    summary:
      'Clean semantic HTML, fast mobile layouts and schema markup rendered cleanly for browsers and search crawlers.',
    components: 'Blade Templates · Semantic HTML · Structured Schema',
  },
  {
    id: 'laravel',
    label: 'PHP 8.x & Laravel Core',
    accent: '#367BFF',
    icon: Layers,
    summary:
      'Structured routing, form validation, role-based access control and custom business logic tailored to your operations.',
    components: 'Controllers · Policies · Queued Jobs · Version Control',
  },
  {
    id: 'database',
    label: 'Prepared MySQL Data',
    accent: '#20D5B5',
    icon: Database,
    summary:
      'Relational databases with parameterised queries designed for portals, bookings, quoting tools and customer records.',
    components: 'MySQL / MariaDB · Prepared PDO · Automated Backups',
  },
  {
    id: 'integrations',
    label: 'API & Webhook Mesh',
    accent: '#B56BFF',
    icon: Webhook,
    summary:
      'Reliable server-to-server bridges connecting payments, CRMs, accounting software, booking tools and AI workflows.',
    components: 'REST APIs · Payment Gateways · CRM & Accounting Sync',
  },
];

export const PhpArchitectureInteractive: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('laravel');
  const activeLayer =
    ARCH_LAYERS.find((layer) => layer.id === selectedId) || ARCH_LAYERS[1];

  return (
    <div className="space-y-4">
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-2"
        role="tablist"
        aria-label="PHP web application architecture layers"
      >
        {ARCH_LAYERS.map((layer) => {
          const Icon = layer.icon;
          const active = layer.id === activeLayer.id;
          return (
            <button
              key={layer.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(layer.id)}
              className={`px-3 py-2.5 rounded-xl text-left border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#101827] border-[#367BFF]/55 text-white'
                  : 'bg-[#0A0F1D]/80 border-white/10 text-[#A8B6CE] hover:border-white/25 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <span style={{ color: layer.accent }}>
                  <Icon className="w-4 h-4 shrink-0" />
                </span>
                <span className="text-xs font-semibold truncate">{layer.label}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl bg-[#0B1120]/90 border border-white/10 p-4 sm:p-5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className="text-xs font-semibold tracking-wide"
            style={{ color: activeLayer.accent }}
          >
            {activeLayer.label}
          </span>
          <span className="text-xs text-[#8E9EB5] font-mono">
            {activeLayer.components}
          </span>
        </div>
        <p className="text-sm text-[#C5D0E4] leading-relaxed">
          {activeLayer.summary}
        </p>
      </div>
    </div>
  );
};

interface MarketingView {
  id: string;
  label: string;
  accent: string;
  icon: React.ComponentType<{ className?: string }>;
  headline: string;
  caption: string;
  curvePath: string;
  areaPath: string;
  bars: number[];
}

const MARKETING_VIEWS: MarketingView[] = [
  {
    id: 'seo',
    label: 'Search Architecture',
    accent: '#20D5FF',
    icon: Search,
    headline: 'Server-Rendered Crawlability & Speed',
    caption:
      'Clean URLs, logical heading hierarchy and lightweight HTML help search engines index custom PHP pages reliably.',
    curvePath: 'M 10 92 C 60 84, 95 66, 145 52 C 195 38, 240 28, 310 14',
    areaPath:
      'M 10 92 C 60 84, 95 66, 145 52 C 195 38, 240 28, 310 14 L 310 108 L 10 108 Z',
    bars: [34, 48, 56, 70, 82, 92],
  },
  {
    id: 'conversion',
    label: 'Conversion Flow',
    accent: '#ED63CB',
    icon: TrendingUp,
    headline: 'Frictionless Enquiry & Quote Pathways',
    caption:
      'Custom quoting tools, tailored forms and CRM handoffs connect website traffic directly to your sales workflow.',
    curvePath: 'M 10 88 C 65 76, 110 72, 160 48 C 210 26, 255 24, 310 12',
    areaPath:
      'M 10 88 C 65 76, 110 72, 160 48 C 210 26, 255 24, 310 12 L 310 108 L 10 108 Z',
    bars: [28, 44, 62, 68, 86, 95],
  },
  {
    id: 'ai-search',
    label: 'AI Search & Schema',
    accent: '#B56BFF',
    icon: Sparkles,
    headline: 'Structured Data for Modern Discovery',
    caption:
      'Structured schema markup and clear service architecture prepare your PHP platform for both search engines and AI answers.',
    curvePath: 'M 10 94 C 70 88, 120 62, 175 44 C 225 28, 265 20, 310 10',
    areaPath:
      'M 10 94 C 70 88, 120 62, 175 44 C 225 28, 265 20, 310 10 L 310 108 L 10 108 Z',
    bars: [30, 42, 58, 74, 84, 96],
  },
];

export const IllustrativeMarketingStudio: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('seo');
  const activeView =
    MARKETING_VIEWS.find((v) => v.id === activeId) || MARKETING_VIEWS[0];

  return (
    <div className="rounded-2xl bg-[#0B1120] border border-white/10 p-4 sm:p-5 space-y-4">
      <div
        className="flex flex-wrap items-center gap-1.5"
        role="tablist"
        aria-label="Illustrative SEO and digital marketing synergy"
      >
        {MARKETING_VIEWS.map((view) => {
          const Icon = view.icon;
          const isSelected = view.id === activeView.id;
          return (
            <button
              key={view.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(view.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected
                  ? 'bg-white/10 text-white border border-white/20'
                  : 'text-[#A8B6CE] hover:text-white border border-transparent'
              }`}
            >
              <span style={{ color: view.accent }}>
                <Icon className="w-3.5 h-3.5" />
              </span>
              <span>{view.label}</span>
            </button>
          );
        })}
      </div>

      {/* Abstract illustrative spline & stepped signal bars (no fabricated agency claims) */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        <div className="sm:col-span-7 rounded-xl bg-[#070910] border border-white/10 p-3">
          <svg
            viewBox="0 0 320 112"
            className="w-full h-24 overflow-visible"
            role="img"
            aria-label={`Illustrative ${activeView.label} architecture graphic`}
          >
            <defs>
              <linearGradient id={`php-ct-grad-${activeView.id}`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#367BFF" />
                <stop offset="50%" stopColor={activeView.accent} />
                <stop offset="100%" stopColor="#FFB547" />
              </linearGradient>
              <linearGradient id={`php-ct-fill-${activeView.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={activeView.accent} stopOpacity="0.32" />
                <stop offset="100%" stopColor={activeView.accent} stopOpacity="0" />
              </linearGradient>
            </defs>

            {[24, 52, 80].map((y) => (
              <line
                key={y}
                x1="8"
                y1={y}
                x2="312"
                y2={y}
                stroke="rgba(148,163,184,0.12)"
                strokeDasharray="3 4"
              />
            ))}

            <path d={activeView.areaPath} fill={`url(#php-ct-fill-${activeView.id})`} />
            <path
              d={activeView.curvePath}
              fill="none"
              stroke={`url(#php-ct-grad-${activeView.id})`}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="sm:col-span-5 rounded-xl bg-[#070910] border border-white/10 p-3 h-full flex flex-col justify-between gap-2">
          <div className="flex items-end justify-between gap-1.5 h-20 pt-2">
            {activeView.bars.map((height, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t-md transition-all duration-300"
                style={{
                  height: `${height}%`,
                  background: `linear-gradient(180deg, ${activeView.accent} 0%, rgba(54, 123, 255, 0.28) 100%)`,
                }}
              />
            ))}
          </div>
          <p className="text-[11px] font-mono text-[#8E9EB5] truncate">
            Illustrative signal model
          </p>
        </div>
      </div>

      <div className="space-y-1">
        <p className="text-sm font-semibold text-white">{activeView.headline}</p>
        <p className="text-xs sm:text-sm text-[#A8B6CE] leading-relaxed">
          {activeView.caption}
        </p>
      </div>
    </div>
  );
};

export const SecurityLayersStrip: React.FC = () => {
  const controls = [
    { icon: Lock, label: 'Input Validation', accent: '#20D5B5' },
    { icon: Database, label: 'Prepared Queries', accent: '#20D5FF' },
    { icon: Server, label: 'Secure Authentication', accent: '#367BFF' },
    { icon: Layers, label: 'Access Control', accent: '#8055F6' },
    { icon: Globe, label: 'HTTPS Enforcement', accent: '#20D5B5' },
    { icon: Sparkles, label: 'Regular Updates', accent: '#FFB547' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 pt-4 border-t border-white/10">
      {controls.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label} className="flex items-center gap-2.5">
            <span
              className="w-8 h-8 rounded-lg bg-[#101827] border border-white/10 flex items-center justify-center shrink-0"
              style={{ color: item.accent }}
            >
              <Icon className="w-4 h-4" />
            </span>
            <span className="text-xs sm:text-sm font-medium text-[#E2E8F0]">
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};
