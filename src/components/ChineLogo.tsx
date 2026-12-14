import React from 'react';

interface ChineLogoProps {
  variant?: 'full' | 'compact' | 'symbol' | 'footer';
  className?: string;
  onClick?: () => void;
}

export const ChineLogo: React.FC<ChineLogoProps> = ({
  variant = 'compact',
  className = '',
  onClick,
}) => {
  const isFooter = variant === 'footer';

  // Responsive highlighted dimensions
  const imgClasses = isFooter
    ? 'h-10 sm:h-11 md:h-12 max-w-[220px] sm:max-w-[250px]'
    : 'h-7 min-[380px]:h-8 sm:h-10 md:h-10.5 max-w-[130px] min-[380px]:max-w-[155px] sm:max-w-[230px]';

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-2 sm:gap-2.5 select-none group ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
      aria-label="CHINE DIGITAL - A house of global digital needs - Since 2017"
    >
      {/* Illuminated Logo Container with Ambient Cyan Backlight */}
      <div className="relative shrink-0 flex items-center">
        {/* Ambient glow highlight that illuminates the logo against dark backgrounds */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1.5 rounded-xl bg-gradient-to-r from-[#00D4FF]/30 via-[#1677FF]/25 to-transparent blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-300"
        />

        <img
          src="/assets/aistudio/chine-digital-logo-transparent-dark.webp"
          alt="CHINE DIGITAL - Since 2017"
          width={500}
          height={114}
          className={`chine-logo-dark relative ${imgClasses} w-auto object-contain filter drop-shadow-[0_2px_12px_rgba(0,212,255,0.35)] brightness-110 contrast-105 transition-all duration-300 group-hover:scale-[1.02] group-hover:drop-shadow-[0_4px_18px_rgba(0,212,255,0.5)]`}
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        <img
          src="/assets/aistudio/chine-digital-logo-transparent.webp"
          alt="CHINE DIGITAL - Since 2017"
          width={500}
          height={114}
          className={`chine-logo-light relative ${imgClasses} w-auto object-contain filter drop-shadow-[0_2px_8px_rgba(22,119,255,0.25)] transition-all duration-300 group-hover:scale-[1.02]`}
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Prominent, readable EST. 2017 Tagline Badge (hidden on narrow mobile header to fit CTA cleanly) */}
      <div
        className={`items-center gap-1.5 rounded-md border font-mono font-bold tracking-wider shrink-0 transition-all duration-300 ${
          isFooter
            ? 'inline-flex px-2 py-0.5 text-[10.5px] bg-[#0A1428] border-[#00D4FF]/45 text-[#00D4FF] shadow-[0_0_12px_rgba(0,212,255,0.22)]'
            : 'hidden sm:inline-flex px-1.5 py-0.5 text-[9.5px] sm:text-[10px] bg-[#091122]/90 border-[#00D4FF]/40 text-[#00D4FF] shadow-[0_0_10px_rgba(0,212,255,0.18)]'
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] shadow-[0_0_6px_#00D4FF] animate-pulse" />
        <span>EST. 2017</span>
      </div>
    </div>
  );
};
