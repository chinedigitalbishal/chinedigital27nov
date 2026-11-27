import React, { useState } from 'react';

type TimeRange = '24h' | '7d' | '30d' | '1y';

interface MetricPoint {
  time: string;
  speed: number;
  requests: number;
  uptime: number;
}

export const PerformanceMetricsChart: React.FC = () => {
  const [activeRange, setActiveRange] = useState<TimeRange>('7d');
  const [hoveredPointIndex, setHoveredPointIndex] = useState<number | null>(null);

  const dataset: Record<TimeRange, MetricPoint[]> = {
    '24h': [
      { time: '00:00', speed: 45, requests: 12.4, uptime: 100 },
      { time: '04:00', speed: 38, requests: 8.2, uptime: 100 },
      { time: '08:00', speed: 48, requests: 35.6, uptime: 99.99 },
      { time: '12:00', speed: 52, requests: 58.1, uptime: 100 },
      { time: '16:00', speed: 46, requests: 64.3, uptime: 99.98 },
      { time: '20:00', speed: 41, requests: 42.0, uptime: 100 },
      { time: 'Now', speed: 39, requests: 28.5, uptime: 100 },
    ],
    '7d': [
      { time: 'Mon', speed: 44, requests: 185, uptime: 99.99 },
      { time: 'Tue', speed: 42, requests: 210, uptime: 100 },
      { time: 'Wed', speed: 46, requests: 245, uptime: 100 },
      { time: 'Thu', speed: 40, requests: 230, uptime: 99.98 },
      { time: 'Fri', speed: 48, requests: 280, uptime: 100 },
      { time: 'Sat', speed: 38, requests: 160, uptime: 100 },
      { time: 'Sun', speed: 36, requests: 140, uptime: 100 },
    ],
    '30d': [
      { time: 'Week 1', speed: 45, requests: 840, uptime: 99.97 },
      { time: 'Week 2', speed: 42, requests: 920, uptime: 100 },
      { time: 'Week 3', speed: 40, requests: 980, uptime: 99.99 },
      { time: 'Week 4', speed: 38, requests: 1100, uptime: 100 },
    ],
    '1y': [
      { time: 'Q1', speed: 52, requests: 3200, uptime: 99.95 },
      { time: 'Q2', speed: 46, requests: 4100, uptime: 99.98 },
      { time: 'Q3', speed: 41, requests: 5400, uptime: 100 },
      { time: 'Q4', speed: 38, requests: 6800, uptime: 99.99 },
    ],
  };

  const points = dataset[activeRange];
  const maxReq = Math.max(...points.map((p) => p.requests));
  const minReq = Math.min(...points.map((p) => p.requests));

  const svgWidth = 860;
  const svgHeight = 230;
  const paddingX = 36;
  const paddingY = 28;
  const plotWidth = svgWidth - paddingX * 2;
  const plotHeight = svgHeight - paddingY * 2;

  const getCoordinates = (index: number, value: number) => {
    const x = paddingX + (index / (points.length - 1)) * plotWidth;
    const normalizedY = (value - minReq) / (maxReq - minReq || 1);
    const y = svgHeight - paddingY - normalizedY * plotHeight;
    return { x, y };
  };

  const polylinePoints = points
    .map((p, i) => {
      const { x, y } = getCoordinates(i, p.requests);
      return `${x},${y}`;
    })
    .join(' ');

  const areaPoints = `${paddingX},${svgHeight - paddingY} ${polylinePoints} ${svgWidth - paddingX},${svgHeight - paddingY}`;

  const activePoint =
    hoveredPointIndex !== null && points[hoveredPointIndex]
      ? points[hoveredPointIndex]
      : points[points.length - 1];

  return (
    <div className="space-y-10">
      {/* Editorial Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="text-xs sm:text-sm font-medium text-[#38BDF8]">
            Infrastructure Benchmarks · Australian &amp; Global Edge Delivery
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white font-['Outfit'] tracking-tight leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Engineered for Sub-Second Speed &amp; 99.98% Uptime
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Measured latency, availability, and throughput benchmarks across Chine Digital
            production deployments.
          </p>
        </div>

        {/* Minimalist Underline Timeframe Selector */}
        <div className="flex items-center gap-6 border-b border-white/10 self-start lg:self-end">
          {(['24h', '7d', '30d', '1y'] as TimeRange[]).map((range) => (
            <button
              key={range}
              type="button"
              onClick={() => {
                setActiveRange(range);
                setHoveredPointIndex(null);
              }}
              className={`pb-3 text-xs font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap border-b-2 -mb-px ${
                activeRange === range
                  ? 'border-[#38BDF8] text-white'
                  : 'border-transparent text-[#94A3B8] hover:text-white'
              }`}
            >
              {range.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Open Hairline-Divided 4-Column Metric Ledger (Zero Boxes) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-white/10 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
        <div className="py-6 sm:py-8 pr-4 lg:pr-8 space-y-1.5">
          <div className="text-xs font-medium text-[#94A3B8]">Average Response</div>
          <div className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tabular-nums">
            38<span className="text-base font-semibold text-[#38BDF8] ml-1">ms</span>
          </div>
          <div className="text-xs text-[#94A3B8]">Faster than standard CMS builds</div>
        </div>

        <div className="py-6 sm:py-8 pl-4 lg:px-8 space-y-1.5">
          <div className="text-xs font-medium text-[#94A3B8]">Cloud Availability</div>
          <div className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tabular-nums">
            99.98<span className="text-base font-semibold text-[#38BDF8] ml-1">%</span>
          </div>
          <div className="text-xs text-[#94A3B8]">Multi-region automatic failover</div>
        </div>

        <div className="py-6 sm:py-8 pr-4 lg:px-8 space-y-1.5">
          <div className="text-xs font-medium text-[#94A3B8]">Core Web Vitals</div>
          <div className="text-3xl sm:text-4xl font-extrabold text-[#38BDF8] font-['Outfit'] tabular-nums">
            100<span className="text-base font-semibold text-[#94A3B8] ml-1">/100</span>
          </div>
          <div className="text-xs text-[#94A3B8]">Zero layout shift &amp; instant paint</div>
        </div>

        <div className="py-6 sm:py-8 pl-4 lg:pl-8 space-y-1.5">
          <div className="text-xs font-medium text-[#94A3B8]">Monthly Throughput</div>
          <div className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tabular-nums">
            12.4<span className="text-base font-semibold text-[#38BDF8] ml-1">M+</span>
          </div>
          <div className="text-xs text-[#94A3B8]">Edge-cached client requests</div>
        </div>
      </div>

      {/* Open Frameless Spline Visualization */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#94A3B8]">
          <span>
            Selected interval:{' '}
            <strong className="text-white font-mono">{activePoint.time}</strong>
          </span>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-mono tabular-nums">
            <span>
              Latency: <strong className="text-[#38BDF8]">{activePoint.speed}ms</strong>
            </span>
            <span>
              Volume: <strong className="text-white">{activePoint.requests}k reqs</strong>
            </span>
            <span>
              Uptime: <strong className="text-emerald-400">{activePoint.uptime}%</strong>
            </span>
          </div>
        </div>

        <div className="w-full overflow-hidden pt-2">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto overflow-visible select-none"
            role="img"
            aria-label="Chine Digital edge network performance graph"
          >
            <defs>
              <linearGradient id="editorialChartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0866FF" stopOpacity="0.32" />
                <stop offset="75%" stopColor="#38BDF8" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="editorialLineGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0866FF" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#7DD3FC" />
              </linearGradient>
            </defs>

            {[0, 1, 2, 3].map((g) => {
              const y = paddingY + (plotHeight / 3) * g;
              return (
                <line
                  key={g}
                  x1={paddingX}
                  y1={y}
                  x2={svgWidth - paddingX}
                  y2={y}
                  stroke="rgba(148, 163, 184, 0.16)"
                  strokeDasharray="4 6"
                />
              );
            })}

            <polygon points={areaPoints} fill="url(#editorialChartGradient)" />

            <polyline
              points={polylinePoints}
              fill="none"
              stroke="url(#editorialLineGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {points.map((pt, idx) => {
              const { x, y } = getCoordinates(idx, pt.requests);
              const isHovered = hoveredPointIndex === idx;

              return (
                <g
                  key={idx}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredPointIndex(idx)}
                  onClick={() => setHoveredPointIndex(idx)}
                >
                  {isHovered && (
                    <line
                      x1={x}
                      y1={paddingY}
                      x2={x}
                      y2={svgHeight - paddingY}
                      stroke="rgba(56, 189, 248, 0.45)"
                      strokeWidth="1"
                      strokeDasharray="3 3"
                    />
                  )}
                  <circle cx={x} cy={y} r={16} fill="transparent" />
                  <circle
                    cx={x}
                    cy={y}
                    r={isHovered ? 6 : 4}
                    className="transition-all duration-200 fill-[#060A17] stroke-[#38BDF8]"
                    strokeWidth={isHovered ? 2.5 : 1.75}
                  />
                  <text
                    x={x}
                    y={svgHeight - 6}
                    textAnchor="middle"
                    fill={isHovered ? '#38BDF8' : '#94A3B8'}
                    fontSize="11"
                    fontFamily="monospace"
                  >
                    {pt.time}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
};
