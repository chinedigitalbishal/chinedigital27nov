import React, { useEffect, useState } from 'react';
import {
  X,
  Sparkles,
  Phone,
  Mail,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { BRAND_INFO } from '../data/brandInfo';
import { sendEnquiryMail } from '../services/mailClient';

interface ProjectEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService?: (serviceName: string) => void;
  initialService?: string;
}

const SERVICE_OPTIONS = [
  'Website Design & Development',
  'E-commerce Website Design (Shopify / WooCommerce / Custom)',
  'AI Solutions & Automation',
  'Custom Software & Mobile App Development',
  'Digital Marketing & SEO Strategy',
  'Website Support, Hosting & Maintenance',
];

export const ProjectEstimatorModal: React.FC<ProjectEstimatorModalProps> = ({
  isOpen,
  onClose,
  initialService = 'Website Design & Development',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setService(initialService);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, initialService, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim() || submitting) return;
    setSubmitError(null);
    setSubmitting(true);
    try {
      await sendEnquiryMail({
        name,
        email,
        phone,
        service,
        message,
        source: 'quote-modal',
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to send your quote request right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmitError(null);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setService(initialService);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-heading"
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl my-auto max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] overflow-y-auto overflow-x-hidden bg-gradient-to-b from-[#0A1224] via-[#070D1F] to-[#040711] border border-[#1677FF]/35 rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.85)] text-white">
        {/* Top Electric Luminescence Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00D4FF] to-transparent shadow-[0_0_12px_#00D4FF]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-36 bg-[#00D4FF]/10 blur-[80px] rounded-full"
        />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 p-1.5 sm:p-2 text-[#AAB5C8] hover:text-white rounded-xl hover:bg-white/10 transition-colors cursor-pointer z-10"
          aria-label="Close quote modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-6 sm:py-12 text-center space-y-4 sm:space-y-5">
            <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto rounded-2xl bg-[#00D4FF]/15 border border-[#00D4FF]/40 flex items-center justify-center text-[#00D4FF] shadow-[0_0_30px_rgba(0,212,255,0.25)]">
              <CheckCircle2 className="w-8 h-8 sm:w-9 sm:h-9" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl sm:text-3xl font-extrabold text-white font-['Outfit']">
                Quote Request Received!
              </h3>
              <p className="text-xs sm:text-sm text-[#AAB5C8] max-w-lg mx-auto leading-relaxed">
                Thank you, <strong className="text-white">{name}</strong>. We have received your project details for{' '}
                <span className="text-[#00D4FF] font-semibold">{service}</span>. Our Gold Coast senior team will review your requirements and send a comprehensive fixed-scope proposal to{' '}
                <span className="text-white font-mono break-all">{email}</span> within 24 hours.
              </p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-[#060A17]/80 border border-white/10 max-w-md mx-auto text-xs text-[#AAB5C8] space-y-1.5">
              <div className="flex items-center justify-center gap-2 text-white font-medium">
                <Phone className="w-4 h-4 text-[#00D4FF]" />
                <span>Need immediate consultation?</span>
              </div>
              <div>
                Call our direct Gold Coast desk:{' '}
                <a href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`} className="text-[#00D4FF] font-semibold hover:underline">
                  {BRAND_INFO.phone}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="chine-btn-primary px-8 py-3 rounded-xl text-xs font-semibold tracking-wide text-white cursor-pointer inline-flex items-center gap-2 shadow-lg"
              >
                <span>Done</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-6">
            {/* Modal Header */}
            <div className="space-y-1.5 sm:space-y-2 pr-9">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#1677FF]/15 border border-[#1677FF]/35 text-[#00D4FF] text-[10px] sm:text-xs font-semibold tracking-wider uppercase">
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#00D4FF] shrink-0" />
                <span>Fast 24-Hour Proposal</span>
              </div>
              <h2
                id="quote-modal-heading"
                className="text-xl sm:text-3xl font-extrabold tracking-tight text-white font-['Outfit']"
              >
                Get a Free Quote
              </h2>
              <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                Tell us about your project requirements and goals. Our Gold Coast digital engineering team will prepare an upfront, transparent proposal tailored to your needs.
              </p>
            </div>

            {/* Quick Guarantees Strip */}
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 sm:grid sm:grid-cols-3 sm:gap-2.5 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-[#060A17]/80 border border-white/10 text-[10.5px] sm:text-[11px] text-[#AAB5C8]">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00D4FF] shrink-0" />
                <span>100% Australian Built</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00D4FF] shrink-0" />
                <span>&lt;24hr Response</span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00D4FF] shrink-0" />
                <span>Fixed-Price Quote</span>
              </div>
            </div>

            {/* The Quote Request Form */}
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label htmlFor="quote-modal-name" className="block text-xs font-semibold text-[#AAB5C8] mb-1 sm:mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="quote-modal-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Jane Smith"
                    className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[#0B152A] border border-white/15 text-base sm:text-sm text-white placeholder-[#AAB5C8]/45 focus:outline-none focus:border-[#00D4FF] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="quote-modal-email" className="block text-xs font-semibold text-[#AAB5C8] mb-1 sm:mb-1.5">
                    Email *
                  </label>
                  <input
                    id="quote-modal-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@company.com.au"
                    className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[#0B152A] border border-white/15 text-base sm:text-sm text-white placeholder-[#AAB5C8]/45 focus:outline-none focus:border-[#00D4FF] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label htmlFor="quote-modal-phone" className="block text-xs font-semibold text-[#AAB5C8] mb-1 sm:mb-1.5">
                    Phone No *
                  </label>
                  <input
                    id="quote-modal-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0485 921 955"
                    className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[#0B152A] border border-white/15 text-base sm:text-sm text-white placeholder-[#AAB5C8]/45 focus:outline-none focus:border-[#00D4FF] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="quote-modal-service" className="block text-xs font-semibold text-[#AAB5C8] mb-1 sm:mb-1.5">
                    Service Required *
                  </label>
                  <select
                    id="quote-modal-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[#0B152A] border border-white/15 text-base sm:text-sm text-white focus:outline-none focus:border-[#00D4FF] transition-colors cursor-pointer"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#0B152A] text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="quote-modal-message" className="block text-xs font-semibold text-[#AAB5C8] mb-1 sm:mb-1.5">
                  Message *
                </label>
                <textarea
                  id="quote-modal-message"
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your project goals, current platform, timeline, or deliverables..."
                  className="w-full px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[#0B152A] border border-white/15 text-base sm:text-sm text-white placeholder-[#AAB5C8]/45 focus:outline-none focus:border-[#00D4FF] transition-colors resize-none"
                />
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs sm:text-sm text-red-200"
                >
                  {submitError}
                </div>
              )}

              {/* Bottom Actions & Support Contact */}
              <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 sm:gap-4 pt-1 sm:pt-2">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs text-[#AAB5C8]">
                  <a
                    href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                    className="hover:text-[#00D4FF] transition-colors flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#00D4FF]" />
                    <span className="tabular-nums font-medium">{BRAND_INFO.phone}</span>
                  </a>
                  <span className="text-white/20">·</span>
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="hover:text-[#00D4FF] transition-colors flex items-center gap-1.5 truncate max-w-[220px]"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#00D4FF]" />
                    <span>{BRAND_INFO.email}</span>
                  </a>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="chine-btn-primary w-full sm:w-auto px-7 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-semibold tracking-wide text-white inline-flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:scale-[1.02] transition-transform duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  <span>{submitting ? 'Sending Request...' : 'Get a Free Quote'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
