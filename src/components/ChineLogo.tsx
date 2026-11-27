import React from 'react';

interface ChineLogoProps {
  variant?: 'full' | 'compact' | 'symbol' | 'footer';
  className?: string;
  onClick?: () => void;
}

export const ChineLogo: React.FC<ChineLogoProps> = ({
  className = '',
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
      aria-label="CHINE DIGITAL - A house of global digital needs - Since 2017"
    >
      <img
        src="/assets/aistudio/chine-digital-logo-transparent-dark.png"
        alt="CHINE DIGITAL - A house of global digital needs (Since 2017)"
        className="chine-logo-dark h-9 sm:h-10 w-auto object-contain max-w-[210px] sm:max-w-[240px] transition-transform duration-200 hover:scale-[1.02]"
        loading="eager"
      />
      <img
        src="/assets/aistudio/chine-digital-logo-transparent.png"
        alt="CHINE DIGITAL - A house of global digital needs (Since 2017)"
        className="chine-logo-light h-9 sm:h-10 w-auto object-contain max-w-[210px] sm:max-w-[240px] transition-transform duration-200 hover:scale-[1.02]"
        loading="eager"
      />
    </div>
  );
};
