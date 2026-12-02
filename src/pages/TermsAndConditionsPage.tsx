import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PageRoute } from '../types';
import { LegalDocumentLayout } from '../components/LegalDocumentLayout';
import { TermsAndConditionsContent } from '../components/TermsAndConditionsContent';

interface TermsAndConditionsPageProps {
  onNavigate: (route: PageRoute) => void;
}

const WHY_BETTER_PILLARS = [
  'Quality Comes First',
  'Flexible Cooperation',
  'On-time Delivery',
  'Transparent Costs',
  'Qualified Developers',
  'Quick Scale-up',
];

/**
 * Dedicated Terms and Conditions page (/terms-and-conditions/).
 */
export const TermsAndConditionsPage: React.FC<TermsAndConditionsPageProps> = ({
  onNavigate,
}) => {
  return (
    <LegalDocumentLayout
      title="Terms and Conditions"
      headingId="terms-and-conditions-hero-title"
      onNavigate={onNavigate}
    >
      <div className="space-y-10">
        <TermsAndConditionsContent />

        <div className="pt-8 border-t border-white/10 space-y-5">
          <div className="space-y-1.5">
            <div className="text-xs font-mono uppercase tracking-[0.14em] text-[#00D4FF]">
              Why Us
            </div>
            <h3 className="text-xl sm:text-2xl font-bold font-['Outfit'] text-white">
              Why Our Services are Better Than Others?
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {WHY_BETTER_PILLARS.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#070B14]/85 border border-white/10 text-sm font-semibold text-white"
              >
                <CheckCircle2 className="w-4 h-4 text-[#00D4FF] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LegalDocumentLayout>
  );
};

export default TermsAndConditionsPage;

