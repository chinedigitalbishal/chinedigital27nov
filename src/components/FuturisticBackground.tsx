import React, { useEffect, useRef } from 'react';

interface FuturisticBackgroundProps {
  isDarkMode?: boolean;
}

export const FuturisticBackground: React.FC<FuturisticBackgroundProps> = ({
  isDarkMode = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      if (nextW === width && nextH === height) return;
      width = canvas.width = nextW;
      height = canvas.height = nextH;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    // Deep space / clean daylight constellation particle mesh (lightweight ambient cap)
    const particleCount = width < 768 ? 10 : 18;
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: Math.random() * 2 + 1,
      alpha: isDarkMode ? Math.random() * 0.5 + 0.2 : Math.random() * 0.35 + 0.15,
      color: isDarkMode
        ? Math.random() > 0.3
          ? 'rgba(56, 189, 248,'
          : 'rgba(124, 58, 237,'
        : Math.random() > 0.3
          ? 'rgba(8, 102, 255,'
          : 'rgba(14, 165, 233,',
    }));

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < 15625) {
            const dist = Math.sqrt(distSq);
            const lineAlpha = (1 - dist / 125) * (isDarkMode ? 0.16 : 0.12);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = isDarkMode
              ? `rgba(56, 189, 248, ${lineAlpha})`
              : `rgba(8, 102, 255, ${lineAlpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }
    };

    renderFrame();
    if (prefersReducedMotion) {
      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }

    let lastTime = 0;
    const draw = (now: number) => {
      animId = 0;
      if (document.hidden) return;
      if (now - lastTime >= 66) {
        lastTime = now;
        renderFrame();
      }
      animId = requestAnimationFrame(draw);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animId);
        animId = 0;
      } else if (!animId) {
        lastTime = 0;
        animId = requestAnimationFrame(draw);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const startTimer = window.setTimeout(() => {
      if (!document.hidden) animId = requestAnimationFrame(draw);
    }, 1400);

    return () => {
      window.clearTimeout(startTimer);
      cancelAnimationFrame(animId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDarkMode]);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ contain: 'strict', transform: 'translateZ(0)' }}
      aria-hidden="true"
    >
      {/* 1. Ambient Radiance (Midnight Navy in Dark Mode / Crisp Soft Ice-White in Light Mode) */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: isDarkMode
            ? 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(20, 45, 95, 0.5) 0%, rgba(6, 10, 23, 1) 100%)'
            : 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(219, 234, 254, 0.85) 0%, rgba(248, 250, 252, 1) 100%)',
        }}
      />

      {/* 2. Floating Cobalt & Indigo Glow Spheres (rendered via pure radial gradients without heavy GPU blur passes) */}
      <div
        className="absolute inset-0"
        style={{
          background: isDarkMode
            ? [
              'radial-gradient(450px 275px at 50% 25%, rgba(37, 99, 235, 0.16), transparent 72%)',
              'radial-gradient(320px 320px at 32% 58%, rgba(30, 64, 175, 0.14), transparent 72%)',
              'radial-gradient(340px 340px at 72% 82%, rgba(124, 58, 237, 0.10), transparent 72%)',
            ].join(', ')
            : [
              'radial-gradient(450px 275px at 50% 25%, rgba(56, 189, 248, 0.16), transparent 72%)',
              'radial-gradient(320px 320px at 32% 58%, rgba(147, 197, 253, 0.22), transparent 72%)',
              'radial-gradient(340px 340px at 72% 82%, rgba(186, 230, 253, 0.22), transparent 72%)',
            ].join(', '),
        }}
      />

      {/* 3. Subtle Cybernetic Wireframe Grid */}
      <div
        className={`absolute inset-0 ${isDarkMode ? 'opacity-[0.035]' : 'opacity-[0.06]'}`}
        style={{
          backgroundImage: isDarkMode
            ? `
              linear-gradient(to right, rgba(56, 189, 248, 0.4) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(56, 189, 248, 0.4) 1px, transparent 1px)
            `
            : `
              linear-gradient(to right, rgba(8, 102, 255, 0.25) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(8, 102, 255, 0.25) 1px, transparent 1px)
            `,
          backgroundSize: '54px 54px',
        }}
      />

      {/* 4. Constellation Node Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-80" />
    </div>
  );
};
