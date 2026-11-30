import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Receipt,
  ShieldCheck,
} from 'lucide-react';
import { BRAND_INFO } from '../data/brandInfo';
import { PageRoute } from '../types';
import {
  fetchVerifiedReceipt,
  formatCurrencyAmount,
  VerifiedPaymentReceipt,
} from '../services/paypalClient';

interface PaymentSuccessPageProps {
  initialReceipt: VerifiedPaymentReceipt | null;
  onNavigate: (route: PageRoute) => void;
}

export const PaymentSuccessPage: React.FC<PaymentSuccessPageProps> = ({
  initialReceipt,
  onNavigate,
}) => {
  const [receipt, setReceipt] = useState<VerifiedPaymentReceipt | null>(initialReceipt);
  const [loading, setLoading] = useState<boolean>(!initialReceipt);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (initialReceipt) {
      setReceipt(initialReceipt);
      setLoading(false);
      return;
    }

    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref') || '';
    if (!ref) {
      setLoading(false);
      setError('No verified payment reference was found for this session.');
      return;
    }

    setLoading(true);
    fetchVerifiedReceipt(ref)
      .then((verified) => {
        setReceipt(verified);
      })
      .catch((err) => {
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to verify transaction confirmation from the server.'
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, [initialReceipt]);

  return (
    <div className="min-h-screen bg-[#05070D] text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 48% at 50% 0%, rgba(8, 123, 255, 0.24) 0%, rgba(7, 19, 41, 0.55) 45%, #05070D 100%)',
        }}
      />

      <div className="relative z-10 max-w-[760px] mx-auto px-4 sm:px-6 py-14 sm:py-20">
        {loading ? (
          <div className="rounded-3xl border border-[#087BFF]/35 bg-[#071329]/90 p-10 text-center space-y-4">
            <Loader2 className="w-9 h-9 text-[#20CFFF] animate-spin mx-auto" />
            <h1 className="text-2xl font-bold font-['Outfit']">
              Confirming Transaction Receipt...
            </h1>
          </div>
        ) : error || !receipt ? (
          <div className="rounded-3xl border border-amber-400/35 bg-[#071329]/95 p-8 sm:p-10 text-center space-y-5">
            <AlertCircle className="w-12 h-12 text-amber-400 mx-auto" />
            <h1 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-white">
              Receipt Verification Unavailable
            </h1>
            <p className="text-sm text-[#CBD5E1] max-w-md mx-auto leading-relaxed">
              {error ||
                'Payment success is only shown after verified server-side PayPal capture in this browser session.'}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('make-payment')}
                className="px-6 py-3 rounded-xl text-sm font-bold text-white cursor-pointer"
                style={{ background: 'linear-gradient(95deg, #087BFF 0%, #20CFFF 100%)' }}
              >
                Return to Make Payment
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="px-6 py-3 rounded-xl border border-white/15 bg-[#05070D] text-sm font-semibold text-white hover:border-[#20CFFF] cursor-pointer"
              >
                BACK TO CHINE DIGITAL
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-[#20CFFF]/40 bg-[#071329]/95 p-7 sm:p-10 shadow-[0_32px_90px_-28px_rgba(8,123,255,0.45)] space-y-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-xs font-mono font-semibold text-emerald-300">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>PAYPAL CAPTURE VERIFIED · {receipt.mode.toUpperCase()}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-white">
                Payment Successful!
              </h1>
              <p className="text-sm sm:text-base text-[#CBD5E1]">
                Thank you for choosing Chine Digital. Your payment has been received successfully.
              </p>
            </div>

            <div className="rounded-2xl border border-white/12 bg-[#05070D]/90 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#20CFFF]">
                  <Receipt className="w-4 h-4" />
                  Transaction Confirmation
                </span>
                <span className="text-xs font-mono text-white font-semibold">
                  {receipt.paymentReference}
                </span>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs text-[#94A3B8]">Customer Name</dt>
                  <dd className="font-semibold text-white mt-0.5">{receipt.customerName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#94A3B8]">Business Name</dt>
                  <dd className="font-semibold text-white mt-0.5">{receipt.businessName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#94A3B8]">Amount Paid</dt>
                  <dd className="text-lg font-extrabold font-['Outfit'] text-[#20CFFF] mt-0.5 tabular-nums">
                    {formatCurrencyAmount(receipt.amount, receipt.currency)} {receipt.currency}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#94A3B8]">PayPal Transaction ID</dt>
                  <dd className="font-mono font-semibold text-white mt-0.5 break-all">
                    {receipt.transactionId}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#94A3B8]">Transaction Date</dt>
                  <dd className="font-medium text-white mt-0.5">
                    {new Date(receipt.transactionDate).toLocaleString('en-AU', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#94A3B8]">Payment Status</dt>
                  <dd className="mt-0.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-400/35 text-xs font-mono font-bold text-emerald-300">
                      {receipt.status}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm font-extrabold tracking-wide text-white inline-flex items-center justify-center gap-2 cursor-pointer transition-transform hover:-translate-y-0.5"
                style={{
                  background: 'linear-gradient(95deg, #087BFF 0%, #20CFFF 100%)',
                  boxShadow: '0 14px 32px -10px rgba(8, 123, 255, 0.65)',
                }}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>BACK TO CHINE DIGITAL</span>
              </button>

              <p className="text-xs text-[#94A3B8]">
                Questions? Call <strong className="text-white">{BRAND_INFO.phone}</strong>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentSuccessPage;
