import React, { useRef, useState } from 'react';

interface Spatial3DStageProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  baseRotateY?: number;
  baseRotateX?: number;
  showPlinthShadow?: boolean;
}

/**
 * Interactive 3D perspective stage using real CSS 3D transforms (perspective + preserve-3d),
 * smooth mouse-tracked rotation, specular directional glass sheen, and grounded 3D plinth shadow.
 */
export const Spatial3DStage: React.FC<Spatial3DStageProps> = ({
  children,
  className = '',
  maxTilt = 9,
  baseRotateY = 0,
  baseRotateX = 0,
  showPlinthShadow = true,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: baseRotateX, ry: baseRotateY, gx: 50, gy: 35, hovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 2 * maxTilt;
    const rx = (0.5 - py) * 2 * maxTilt;
    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({
      rx: baseRotateX,
      ry: baseRotateY,
      gx: 50,
      gy: 35,
      hovered: false,
    });
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative chine-3d-perspective ${className}`}
    >
      <div
        className="chine-3d-preserve relative transition-transform duration-300 ease-out will-change-transform"
        style={{
          transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
        }}
      >
        {children}

        {/* Specular directional glass sheen tracking pointer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
          style={{
            opacity: tilt.hovered ? 0.55 : 0.18,
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(0, 212, 255, 0.22), rgba(22, 119, 255, 0.08) 38%, transparent 70%)`,
            transform: 'translateZ(1px)',
          }}
        />
      </div>

      {/* Grounded 3D floating cast shadow beneath the sculptural stage */}
      {showPlinthShadow && (
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto mt-5 h-6 w-[84%] rounded-full blur-2xl transition-transform duration-300"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(22, 119, 255, 0.34) 0%, rgba(0, 212, 255, 0.16) 45%, transparent 78%)',
            transform: `translateX(${(-tilt.ry * 1.1).toFixed(1)}px) scaleX(${tilt.hovered ? 0.96 : 1})`,
          }}
        />
      )}
    </div>
  );
};
