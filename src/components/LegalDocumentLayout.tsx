import React from 'react';
import { ChevronRight, Shield } from 'lucide-react';
import { PageRoute } from '../types';

interface LegalDocumentLayoutProps {
  title: string;
  headingId: string;
  onNavigate: (route: PageRoute) => void;
  children: React.ReactNode;
}

/**
 * Shared header banner, breadcrumb, and document container layout for legal pages.
 */
export const LegalDocumentLayout: React.FC<LegalDocumentLayoutProps> = ({
  title,
  headingId,
  onNavigate,
  children,
}) => {
  return (
    <div className="bg-[#070B14] text-white w-full max-w-full overflow-x-clip">
      <section
        aria-labelledby={headingId}
        className="relative overflow-hidden border-b border-white/10 bg-[#05070D] py-12 sm:py-16"
        style={{
          background:
            'radial-gradient(circle at 82% 22%, rgba(22, 119, 255, 0.20) 0%, transparent 44%), radial-gradient(circle at 18% 82%, rgba(0, 212, 255, 0.12) 0%, transparent 40%), linear-gradient(135deg, #05070D 0%, #070F22 55%, #0A1530 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 chine-tech-grid opacity-20"
        />
        <div className="relative z-10 max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-3">
            <Shield className="w-7 h-7 text-[#38BDF8] shrink-0" />
            <h1
              id={headingId}
              className="text-3xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight text-white"
            >
              {title}
            </h1>
          </div>

          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs bg-[#0D162C]/85 border border-[#38BDF8]/25 text-[#A8B3C7]"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#38BDF8] transition-colors cursor-pointer font-medium"
            >
              Chine Digital
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-55" aria-hidden="true" />
            <span className="text-[#38BDF8] font-semibold" aria-current="page">
              {title}
            </span>
          </nav>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="chine-3d-monolith rounded-2xl p-6 sm:p-10">{children}</div>
        </div>
      </section>
    </div>
  );
};

