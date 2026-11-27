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

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Deep space / clean daylight constellation particle mesh
    const particleCount = 55;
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

    const draw = () => {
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
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 125) {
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

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDarkMode]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* 1. Ambient Radiance (Midnight Navy in Dark Mode / Crisp Soft Ice-White in Light Mode) */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: isDarkMode
            ? 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(20, 45, 95, 0.5) 0%, rgba(6, 10, 23, 1) 100%)'
            : 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(219, 234, 254, 0.85) 0%, rgba(248, 250, 252, 1) 100%)',
        }}
      />

      {/* 2. Floating Cobalt & Indigo Glow Spheres */}
      <div
        className={`absolute top-[15%] left-1/2 -translate-x-1/2 w-[900px] h-[550px] rounded-full blur-[140px] ${
          isDarkMode
            ? 'bg-gradient-to-b from-[#1E3A8A]/25 via-[#2563EB]/15 to-transparent'
            : 'bg-gradient-to-b from-[#38BDF8]/20 via-[#0866FF]/10 to-transparent'
        }`}
      />
      <div
        className={`absolute top-[45%] left-1/4 w-[600px] h-[600px] rounded-full blur-[160px] ${
          isDarkMode ? 'bg-[#1E40AF]/15' : 'bg-[#93C5FD]/25'
        }`}
      />
      <div
        className={`absolute top-[70%] right-1/4 w-[650px] h-[650px] rounded-full blur-[170px] ${
          isDarkMode ? 'bg-[#7C3AED]/10' : 'bg-[#BAE6FD]/25'
        }`}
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
