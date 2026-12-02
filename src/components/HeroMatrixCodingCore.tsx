import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Binary, Cpu, Terminal } from 'lucide-react';
import { PageRoute } from '../types';
import type { FloatingTechLogo } from './heroTechIcons';
import { countSyntaxChars, TypedCodeLines } from './TypedCodeLines';

interface HeroMatrixRainBackdropProps {
  accentHex: string;
  inView: boolean;
}

interface HeroMatrixCodingCoreProps {
  activeTech: FloatingTechLogo;
  inView?: boolean;
  typedChars?: number;
  onNavigate: (route: PageRoute) => void;
}

const MATRIX_GLYPHS = '01<>{}[]()/=;:+$#*01<>fn=>ts';

/**
 * Background Matrix falling-code canvas + ambient cyber rings placed at z-[4]
 * strictly behind the orbital arc, Creative Design Studio, Web IDE, Marketing,
 * and CODE.MATRIX containers.
 */
export const HeroMatrixRainBackdrop: React.FC<HeroMatrixRainBackdropProps> = ({
  accentHex,
  inView,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const inViewRef = useRef(inView);
  const accentHexRef = useRef(accentHex);

  useEffect(() => {
    inViewRef.current = inView;
  }, [inView]);

  useEffect(() => {
    accentHexRef.current = accentHex;
  }, [accentHex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = canvas.clientWidth || 540;
    let height = canvas.clientHeight || 430;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const fontSize = 13;
    let columns = Math.max(12, Math.floor(width / fontSize));
    let drops: number[] = [];
    let speeds: number[] = [];

    const initGrid = () => {
      width = canvas.clientWidth || 540;
      height = canvas.clientHeight || 430;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns = Math.max(12, Math.floor(width / fontSize));
      const rowCount = Math.ceil(height / fontSize);
      drops = Array.from({ length: columns }, (_, i) => ((i * 7) % rowCount) - 4);
      speeds = Array.from({ length: columns }, (_, i) => 0.34 + ((i * 19) % 10) * 0.045);
    };

    initGrid();

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
      ctx.textBaseline = 'top';
      for (let c = 0; c < columns; c++) {
        const x = c * fontSize;
        const rows = Math.ceil(height / fontSize);
        for (let r = 0; r < rows; r += 2) {
          if ((c + r) % 3 === 0) continue;
          const char = MATRIX_GLYPHS[(c * 13 + r * 5) % MATRIX_GLYPHS.length];
          const isCyan = c % 4 === 0;
          ctx.fillStyle = isCyan ? 'rgba(24, 213, 255, 0.38)' : 'rgba(16, 255, 156, 0.42)';
          ctx.fillText(char, x, r * fontSize);
        }
      }
    };

    if (prefersReducedMotion) {
      drawStaticFrame();
    }

    let rafId = 0;
    let lastTick = 0;

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!inViewRef.current || prefersReducedMotion) return;
      if (now - lastTick < 42) return;
      lastTick = now;

      // Clear prior character trails via destination-out so empty canvas areas stay transparent
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'source-over';

      ctx.font = `600 ${fontSize}px "JetBrains Mono", monospace`;
      ctx.textBaseline = 'top';

      for (let c = 0; c < columns; c++) {
        const y = Math.floor(drops[c]) * fontSize;
        const char = MATRIX_GLYPHS[Math.floor(Math.random() * MATRIX_GLYPHS.length)];
        const x = c * fontSize;

        const isHeadBright = drops[c] > 0 && Math.random() > 0.25;
        if (isHeadBright) {
          ctx.fillStyle = c % 5 === 0 ? '#E0F7FF' : '#B7FFE4';
        } else if (c % 3 === 0) {
          ctx.fillStyle = '#18D5FF';
        } else {
          ctx.fillStyle = '#00FF9C';
        }

        ctx.fillText(char, x, y);

        if (y >= fontSize) {
          const trailChar = MATRIX_GLYPHS[(c * 11 + Math.floor(drops[c])) % MATRIX_GLYPHS.length];
          ctx.fillStyle = c % 3 === 0 ? 'rgba(24, 213, 255, 0.72)' : 'rgba(0, 230, 140, 0.78)';
          ctx.fillText(trailChar, x, y - fontSize);
        }

        drops[c] += speeds[c];
        if (y > height && Math.random() > 0.94) {
          drops[c] = -Math.floor(Math.random() * 12);
        }
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
          initGrid();
          if (prefersReducedMotion) drawStaticFrame();
        })
        : null;
    ro?.observe(canvas);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px] sm:h-[430px] lg:h-[470px] max-w-[540px] lg:max-w-[610px] mx-auto z-[4]"
    >
      {/* 1. Ambient Matrix Emerald + Cyan Core Aura */}
      <div
        className="pointer-events-none absolute inset-x-[8%] top-[8%] bottom-[4%] rounded-full opacity-60 transition-colors duration-500"
        style={{
          background: `radial-gradient(circle at 50% 56%, rgba(0, 255, 156, 0.24) 0%, rgba(24, 213, 255, 0.18) 38%, ${accentHex}1F 60%, transparent 78%)`,
        }}
      />

      {/* 2. Organic Elliptical-Masked Live Matrix Code Rain Canvas Behind Containers */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 w-full h-full"
        style={{
          maskImage:
            'radial-gradient(ellipse 76% 78% at 50% 52%, #000 34%, rgba(0,0,0,0.72) 58%, transparent 94%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 76% 78% at 50% 52%, #000 34%, rgba(0,0,0,0.72) 58%, transparent 94%)',
        }}
      />

      {/* 3. Concentric Cyber-Matrix Vector Halo Behind Terminal Core */}
      <svg
        viewBox="0 0 420 420"
        className="pointer-events-none absolute top-[6%] left-1/2 -translate-x-1/2 w-[310px] sm:w-[390px] lg:w-[420px] h-auto opacity-75 chine-arc-glow"
      >
        <defs>
          <linearGradient id="matrixRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00FF9C" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#18D5FF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#8155FF" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <circle
          cx="210"
          cy="210"
          r="172"
          fill="none"
          stroke="url(#matrixRingGrad)"
          strokeWidth="1.2"
          strokeDasharray="6 10"
          strokeOpacity="0.55"
        />
        <circle
          cx="210"
          cy="210"
          r="138"
          fill="none"
          stroke="#00FF9C"
          strokeWidth="1.4"
          strokeDasharray="24 14 4 14"
          strokeOpacity="0.45"
        />
        <circle
          cx="210"
          cy="210"
          r="104"
          fill="none"
          stroke="#18D5FF"
          strokeWidth="1"
          strokeOpacity="0.28"
        />
      </svg>
    </div>
  );
};

/**
 * Centered Cyber Matrix Coding Terminal Core for /home3 (original design & alignment)
 */
export const HeroMatrixCodingCore: React.FC<HeroMatrixCodingCoreProps> = ({
  activeTech,
  typedChars = Number.MAX_SAFE_INTEGER,
  onNavigate,
}) => {
  const previewLines = activeTech.codeLines.slice(0, 4);
  const previewTotalChars = countSyntaxChars(previewLines);
  const previewReady = typedChars >= previewTotalChars;

  return (
    <div className="relative w-full h-[360px] sm:h-[430px] lg:h-[470px] flex items-end justify-center select-none">
      {/* Central Floating Holographic Matrix Coding Terminal Core */}
      <div className="relative w-[92%] max-w-[300px] sm:max-w-[348px] lg:max-w-[372px] mb-5 sm:mb-7">
        {/* Top Glowing </> Holographic Emblem Floating Above Terminal */}
        <div className="flex justify-center -mb-4 relative z-30">
          <div className="px-3.5 py-1.5 rounded-xl bg-[#05111B]/95 border border-[#00FF9C]/60 flex items-center gap-2 shadow-[0_0_28px_rgba(0,255,156,0.35)]">
            <Binary className="w-3.5 h-3.5 text-[#00FF9C]" />
            <span className="font-mono text-[11px] font-bold tracking-widest text-white">
              &lt;/&gt; CODE.MATRIX
            </span>
          </div>
        </div>

        {/* Main Obsidian Matrix Coding Terminal Card */}
        <div
          className="relative rounded-2xl border border-[#00FF9C]/45 bg-[#040B14]/94 backdrop-blur-xl overflow-hidden transition-colors duration-300"
          style={{
            boxShadow:
              '0 28px 64px -14px rgba(0, 0, 0, 0.92), 0 0 40px -10px rgba(0, 255, 156, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.16)',
          }}
        >
          {/* Neon Top Accent Hairline */}
          <div className="h-[2px] w-full bg-gradient-to-r from-[#00FF9C] via-[#18D5FF] to-[#8155FF]" />

          {/* Terminal Chrome Header */}
          <div className="px-3.5 pt-5 pb-2.5 border-b border-white/10 bg-[#071321]/95 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2 h-2 rounded-full bg-[#00FF9C] shadow-[0_0_8px_#00FF9C]" />
              <Terminal className="w-3.5 h-3.5 text-[#00FF9C] shrink-0" />
              <span className="font-mono text-[10.5px] font-semibold text-[#A7F3D0] truncate">
                root@chine:~/{activeTech.id}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onNavigate(activeTech.route)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#00FF9C]/12 border border-[#00FF9C]/35 text-[9.5px] font-mono font-semibold text-[#00FF9C] hover:text-white hover:border-[#18D5FF] transition-colors cursor-pointer shrink-0"
            >
              <span>{activeTech.name}</span>
              <ArrowUpRight className="w-2.5 h-2.5" />
            </button>
          </div>

          {/* Live Code Matrix Body */}
          <div className="relative p-3.5 sm:p-4 font-mono text-[10px] sm:text-[10.5px] leading-[1.65] text-left">
            {/* Subtle background scanline grid inside terminal */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, rgba(0, 255, 156, 0.22) 0px, rgba(0, 255, 156, 0.22) 1px, transparent 1px, transparent 4px)',
              }}
            />

            {/* Synced Active Tech Code Execution Stream */}
            <div className="relative z-10 space-y-0.5">
              <TypedCodeLines
                techId={activeTech.id}
                lines={previewLines}
                visibleChars={typedChars}
                cursorColor="#00FF9C"
                keyPrefix="matrix-line"
                rowClassName="flex items-start gap-2.5 whitespace-pre overflow-hidden min-h-[1.65em]"
                lineNumberActiveClass="text-[#00FF9C]/55 select-none w-4 text-right tabular-nums shrink-0"
                lineNumberIdleClass="text-[#00FF9C]/20 select-none w-4 text-right tabular-nums shrink-0"
              />
            </div>

            {/* Matrix Compile Console Footer Strip */}
            <div className="relative z-10 mt-3 pt-2.5 border-t border-[#00FF9C]/20 space-y-1">
              <div className="flex items-center justify-between text-[9.5px]">
                <span className="text-[#00FF9C] truncate">
                  $ build --matrix --target={activeTech.id}
                </span>
                <span className="text-[#18D5FF] font-semibold shrink-0 ml-2">12ms</span>
              </div>
              <div className="flex items-center justify-between text-[9.5px] text-[#94A3B8]">
                <span className="inline-flex items-center gap-1.5 text-[#A7F3D0]">
                  <Cpu className="w-3 h-3 text-[#18D5FF]" />
                  <span>{previewReady ? 'Matrix Core Compiled' : 'Typing Matrix Core...'}</span>
                </span>
                <span
                  className={`px-1.5 py-0.2 rounded border font-semibold transition-colors ${
                    previewReady
                      ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300'
                      : 'bg-cyan-500/15 border-cyan-400/35 text-cyan-300'
                  }`}
                >
                  {previewReady ? 'READY' : 'LIVE'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Grounded 3D Perspective Cyber Matrix Horizon Pedestal */}
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto mt-1 h-9 w-[94%] rounded-b-2xl relative overflow-hidden"
          style={{
            transform: 'perspective(380px) rotateX(62deg)',
            transformOrigin: 'top center',
            background:
              'linear-gradient(180deg, rgba(0, 255, 156, 0.22) 0%, rgba(24, 213, 255, 0.12) 45%, transparent 100%)',
            backgroundImage:
              'linear-gradient(rgba(0, 255, 156, 0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(24, 213, 255, 0.22) 1px, transparent 1px)',
            backgroundSize: '18px 10px',
            boxShadow: '0 -2px 24px rgba(0, 255, 156, 0.3)',
            maskImage: 'linear-gradient(to bottom, #000 0%, transparent 95%)',
            WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, transparent 95%)',
          }}
        />
      </div>
    </div>
  );
};
