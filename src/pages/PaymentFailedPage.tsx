import React from 'react';
import { AlertTriangle, Mail, Phone, RefreshCw } from 'lucide-react';
import { BRAND_INFO } from '../data/brandInfo';
import { PageRoute } from '../types';
import { loadPaymentFailure } from '../services/paypalClient';

interface PaymentFailedPageProps {
  failureInfo: { reason: string; code?: string; reference?: string } | null;
  onNavigate: (route: PageRoute) => void;
}

export const PaymentFailedPage: React.FC<PaymentFailedPageProps> = ({
  failureInfo,
  onNavigate,
}) => {
  const effectiveFailure = failureInfo || loadPaymentFailure();

  return (
    <div className="min-h-screen bg-[#05070D] text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 45% at 50% 0%, rgba(8, 123, 255, 0.18) 0%, rgba(7, 19, 41, 0.55) 45%, #05070D 100%)',
        }}
      />

      <div className="relative z-10 max-w-[700px] mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="rounded-3xl border border-rose-500/35 bg-[#071329]/95 p-7 sm:p-10 shadow-[0_28px_80px_-28px_rgba(0,0,0,0.9)] space-y-7 text-center">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/15 border border-rose-400/40 flex items-center justify-center mx-auto text-rose-400">
            <AlertTriangle className="w-8 h-8" />
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-white">
              Payment Could Not Be Completed
            </h1>
            <p className="text-sm sm:text-base text-[#CBD5E1] max-w-lg mx-auto leading-relaxed">
              Your payment was not completed. Please try again or contact our team for assistance.
            </p>
          </div>

          {effectiveFailure?.reason && (
            <div className="rounded-2xl border border-white/10 bg-[#05070D]/90 p-4 text-left space-y-1.5">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#20CFFF]">
                Status Message
              </div>
              <p className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed">
                {effectiveFailure.reason}
              </p>
              {effectiveFailure.reference && (
                <div className="text-[11px] font-mono text-[#94A3B8]">
                  Reference: {effectiveFailure.reference}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('make-payment')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm font-extrabold text-white inline-flex items-center justify-center gap-2 cursor-pointer transition-transform hover:-translate-y-0.5"
              style={{
                background: 'linear-gradient(95deg, #087BFF 0%, #20CFFF 100%)',
                boxShadow: '0 14px 32px -10px rgba(8, 123, 255, 0.65)',
              }}
            >
              <RefreshCw className="w-4 h-4" />
              <span>Try Again</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl border border-white/15 bg-[#05070D] hover:border-[#20CFFF] text-sm font-semibold text-white inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <span>Contact Support</span>
            </button>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-center gap-5 text-xs text-[#94A3B8]">
            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#20CFFF]"
            >
              <Phone className="w-3.5 h-3.5 text-[#20CFFF]" />
              <span>{BRAND_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="inline-flex items-center gap-1.5 text-white hover:text-[#20CFFF]"
            >
              <Mail className="w-3.5 h-3.5 text-[#20CFFF]" />
              <span>{BRAND_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentFailedPage;
