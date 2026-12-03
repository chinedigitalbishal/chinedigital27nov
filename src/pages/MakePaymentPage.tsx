import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Globe,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { BRAND_INFO } from '../data/brandInfo';
import { PageRoute } from '../types';
import {
  capturePayPalOrder,
  createPayPalOrder,
  DEFAULT_CURRENCIES,
  fetchPayPalConfig,
  formatCurrencyAmount,
  loadPaymentDraft,
  loadPayPalJsSdk,
  PaymentApiError,
  PaymentFormValues,
  PayPalConfigResponse,
  reportPayPalCancelOrFailure,
  savePaymentDraft,
  savePaymentFailure,
  SupportedCurrency,
  validatePaymentFormClient,
  VerifiedPaymentReceipt,
} from '../services/paypalClient';

interface MakePaymentPageProps {
  onNavigate: (route: PageRoute) => void;
  onPaymentSuccess: (receipt: VerifiedPaymentReceipt) => void;
  onPaymentFailed: (info: { reason: string; code?: string; reference?: string }) => void;
}

/**
 * Official PayPal monogram mark rendered cleanly on dark/electric-blue primary action buttons.
 */
const PayPalMarkSvg: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.983 5.05-4.349 6.797-8.647 6.797h-2.19c-.524 0-.968.382-1.05.9l-1.12 7.106z"
      fill="#FFFFFF"
    />
    <path
      d="M19.893 7.624c-.942 4.835-4.187 6.502-8.332 6.502H9.44a.93.93 0 0 0-.918.787l-1.04 6.587-.295 1.87a.513.513 0 0 0 .506.593h3.553c.458 0 .848-.333.92-.786l.038-.196.73-4.622.047-.256a.93.93 0 0 1 .918-.786h.578c3.742 0 6.672-1.52 7.528-5.918.358-1.838.172-3.37-.774-4.447a3.63 3.63 0 0 0-1.038-.828z"
      fill="#BBE8FF"
    />
  </svg>
);

const INITIAL_FORM: PaymentFormValues = {
  customerName: '',
  businessName: '',
  businessAddress: '',
  websiteLink: '',
  emailAddress: '',
  phoneNumber: '',
  projectDetails: '',
  amount: '',
  currency: 'AUD',
  companyFax: '',
};

export const MakePaymentPage: React.FC<MakePaymentPageProps> = ({
  onNavigate,
  onPaymentSuccess,
  onPaymentFailed,
}) => {
  const [form, setForm] = useState<PaymentFormValues>(() => {
    const saved = loadPaymentDraft();
    return saved ? { ...INITIAL_FORM, ...saved, companyFax: '' } : INITIAL_FORM;
  });
  const [touchedErrors, setTouchedErrors] = useState<Record<string, string>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [generalError, setGeneralError] = useState<string>('');
  const [isInitiating, setIsInitiating] = useState(false);
  const [isVerifyingReturn, setIsVerifyingReturn] = useState(false);
  const [config, setConfig] = useState<PayPalConfigResponse | null>(null);
  const [configError, setConfigError] = useState<string>('');
  const [sdkReady, setSdkReady] = useState(false);
  const [sdkError, setSdkError] = useState<string>('');

  const formRef = useRef(form);
  const configRef = useRef(config);
  const sdkContainerRef = useRef<HTMLDivElement | null>(null);
  const activeOrderRef = useRef<{ orderId: string; reference: string } | null>(null);
  const handledReturnRef = useRef(false);

  useEffect(() => {
    formRef.current = form;
    savePaymentDraft(form);
  }, [form]);

  useEffect(() => {
    configRef.current = config;
  }, [config]);

  // Load server PayPal config + CSRF token on mount
  useEffect(() => {
    let mounted = true;
    fetchPayPalConfig()
      .then((cfg) => {
        if (!mounted) return;
        setConfig(cfg);
      })
      .catch((err) => {
        if (!mounted) return;
        setConfigError(
          err instanceof Error
            ? err.message
            : 'Unable to reach secure payment backend.'
        );
      });
    return () => {
      mounted = false;
    };
  }, []);

  // Handle PayPal Checkout return or cancel query parameters securely on the backend
  useEffect(() => {
    if (handledReturnRef.current || typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const isReturn = params.get('paypal_return') === '1';
    const isCancel = params.get('paypal_cancel') === '1';
    const orderId = params.get('token') || '';
    const ref = params.get('ref') || '';

    if (!isReturn && !isCancel) return;
    handledReturnRef.current = true;

    if (isCancel) {
      const info = {
        reason: 'Payment was cancelled before completion in PayPal Checkout.',
        code: 'PAYPAL_CANCELLED',
        reference: ref || undefined,
      };
      savePaymentFailure(info);
      void reportPayPalCancelOrFailure(orderId, 'CANCELLED', info.reason).finally(() => {
        onPaymentFailed(info);
      });
      return;
    }

    if (isReturn && orderId) {
      setIsVerifyingReturn(true);
      capturePayPalOrder(orderId)
        .then(({ receipt }) => {
          onPaymentSuccess(receipt);
        })
        .catch((err) => {
          const reason =
            err instanceof Error
              ? err.message
              : 'PayPal capture verification failed on the server.';
          const info = {
            reason,
            code: err instanceof PaymentApiError ? err.code : 'CAPTURE_FAILED',
            reference: ref || undefined,
          };
          savePaymentFailure(info);
          onPaymentFailed(info);
        })
        .finally(() => {
          setIsVerifyingReturn(false);
        });
    }
  }, [onPaymentFailed, onPaymentSuccess]);

  // Mount Official PayPal Smart Payment Buttons when Client ID is configured
  useEffect(() => {
    if (!config?.configured || !config.clientId || !sdkContainerRef.current) {
      setSdkReady(false);
      return;
    }

    let cancelled = false;
    const container = sdkContainerRef.current;
    container.innerHTML = '';
    setSdkError('');
    setSdkReady(false);

    loadPayPalJsSdk(config.clientId, form.currency, config.mode)
      .then((paypalRaw) => {
        if (cancelled || !sdkContainerRef.current) return;
        const paypal = paypalRaw as {
          Buttons?: (opts: Record<string, unknown>) => {
            isEligible?: () => boolean;
            render: (el: HTMLElement) => Promise<void>;
            close?: () => void;
          };
        };
        if (typeof paypal?.Buttons !== 'function') {
          throw new Error('PayPal Smart Buttons unavailable.');
        }

        const buttons = paypal.Buttons({
          style: {
            layout: 'vertical',
            color: 'blue',
            shape: 'rect',
            label: 'pay',
            height: 46,
            tagline: false,
          },
          onClick: (_data: unknown, actions: { resolve: () => unknown; reject: () => unknown }) => {
            setSubmitAttempted(true);
            setGeneralError('');
            const errs = validatePaymentFormClient(formRef.current);
            setTouchedErrors(errs);
            if (Object.keys(errs).length > 0) {
              setGeneralError('Please complete all required customer details and enter a valid payment amount.');
              return actions.reject();
            }
            return actions.resolve();
          },
          createOrder: async () => {
            try {
              const order = await createPayPalOrder(
                formRef.current,
                configRef.current?.csrfToken
              );
              activeOrderRef.current = {
                orderId: order.paypalOrderId,
                reference: order.paymentReference,
              };
              return order.paypalOrderId;
            } catch (err) {
              if (err instanceof PaymentApiError && err.fieldErrors) {
                setTouchedErrors(err.fieldErrors);
              }
              const msg =
                err instanceof Error
                  ? err.message
                  : 'Unable to initiate PayPal Checkout order.';
              setGeneralError(msg);
              throw err;
            }
          },
          onApprove: async (data: { orderID?: string }) => {
            const targetOrderId = data?.orderID || activeOrderRef.current?.orderId || '';
            setIsVerifyingReturn(true);
            try {
              const { receipt } = await capturePayPalOrder(
                targetOrderId,
                configRef.current?.csrfToken
              );
              onPaymentSuccess(receipt);
            } catch (err) {
              const reason =
                err instanceof Error
                  ? err.message
                  : 'PayPal capture verification failed.';
              const info = {
                reason,
                code: err instanceof PaymentApiError ? err.code : 'CAPTURE_FAILED',
                reference: activeOrderRef.current?.reference,
              };
              savePaymentFailure(info);
              onPaymentFailed(info);
            } finally {
              setIsVerifyingReturn(false);
            }
          },
          onCancel: async (data: { orderID?: string }) => {
            const orderId = data?.orderID || activeOrderRef.current?.orderId || '';
            const info = {
              reason: 'Payment was cancelled in PayPal Checkout.',
              code: 'PAYPAL_CANCELLED',
              reference: activeOrderRef.current?.reference,
            };
            savePaymentFailure(info);
            await reportPayPalCancelOrFailure(
              orderId,
              'CANCELLED',
              info.reason,
              configRef.current?.csrfToken
            );
            onPaymentFailed(info);
          },
          onError: async (err: unknown) => {
            const orderId = activeOrderRef.current?.orderId || '';
            const msg =
              err instanceof Error && err.message
                ? err.message
                : 'PayPal Checkout could not process your payment.';
            const info = {
              reason: msg,
              code: 'PAYPAL_SDK_ERROR',
              reference: activeOrderRef.current?.reference,
            };
            savePaymentFailure(info);
            if (orderId) {
              await reportPayPalCancelOrFailure(
                orderId,
                'FAILED',
                msg,
                configRef.current?.csrfToken
              );
            }
            onPaymentFailed(info);
          },
        });

        buttons
          .render(sdkContainerRef.current)
          .then(() => {
            if (!cancelled) setSdkReady(true);
          })
          .catch(() => {
            if (!cancelled) {
              setSdkError('Official PayPal Smart Buttons could not render for this currency or configuration.');
            }
          });
      })
      .catch((err) => {
        if (!cancelled) {
          setSdkError(
            err instanceof Error
              ? err.message
              : 'Unable to load PayPal Smart Payment Buttons.'
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [config?.configured, config?.clientId, config?.mode, form.currency, onPaymentFailed, onPaymentSuccess]);

  const currencies = config?.currencies || DEFAULT_CURRENCIES;
  const activeCurrencyMeta =
    currencies.find((c) => c.code === form.currency) || DEFAULT_CURRENCIES[0];

  const liveAmountValid = useMemo(() => {
    const raw = form.amount.trim();
    const num = Number(raw);
    return /^\d+(?:\.\d{1,2})?$/.test(raw) && Number.isFinite(num) && num > 0 && num <= 250000;
  }, [form.amount]);

  const updateField = <K extends keyof PaymentFormValues>(
    field: K,
    value: PaymentFormValues[K]
  ) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (submitAttempted) {
        setTouchedErrors(validatePaymentFormClient(next));
      } else if (touchedErrors[field]) {
        const copy = { ...touchedErrors };
        delete copy[field];
        setTouchedErrors(copy);
      }
      return next;
    });
    if (generalError) setGeneralError('');
  };

  const handleAmountChange = (rawInput: string) => {
    // Allow digits and at most one decimal dot with up to two decimals; block negatives & 'e'
    const sanitized = rawInput.replace(/[^\d.]/g, '');
    const parts = sanitized.split('.');
    let normalized = parts[0];
    if (parts.length > 1) {
      normalized += '.' + parts.slice(1).join('').slice(0, 2);
    }
    updateField('amount', normalized);
  };

  const handleHostedPayNow = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    setGeneralError('');

    const errs = validatePaymentFormClient(form);
    setTouchedErrors(errs);
    if (Object.keys(errs).length > 0) {
      setGeneralError('Please review the highlighted fields before continuing to PayPal.');
      return;
    }

    setIsInitiating(true);
    try {
      const order = await createPayPalOrder(form, config?.csrfToken);
      activeOrderRef.current = {
        orderId: order.paypalOrderId,
        reference: order.paymentReference,
      };
      if (order.approveUrl) {
        window.location.assign(order.approveUrl);
        return;
      }
      throw new Error('PayPal checkout redirect link was not returned by PayPal.');
    } catch (err) {
      if (err instanceof PaymentApiError && err.fieldErrors) {
        setTouchedErrors(err.fieldErrors);
      }
      setGeneralError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to PayPal Checkout right now. Please try again.'
      );
      setIsInitiating(false);
    }
  };

  if (isVerifyingReturn) {
    return (
      <div className="min-h-[70vh] bg-[#05070D] text-white flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full rounded-3xl border border-[#087BFF]/40 bg-[#071329]/95 p-8 sm:p-10 text-center space-y-5 shadow-[0_28px_80px_-24px_rgba(8,123,255,0.45)]">
          <div className="w-16 h-16 rounded-2xl bg-[#087BFF]/15 border border-[#20CFFF]/40 flex items-center justify-center mx-auto">
            <Loader2 className="w-8 h-8 text-[#20CFFF] animate-spin" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-white">
            Verifying PayPal Payment
          </h1>
          <p className="text-sm text-[#AAB5C8] leading-relaxed">
            Confirming capture and transaction settlement securely with Chine Digital and PayPal.
            Please do not close this window.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05070D] text-white relative overflow-hidden">
      {/* Subtle Ambient Portal Radiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 45% at 50% 0%, rgba(8, 123, 255, 0.22) 0%, rgba(7, 19, 41, 0.55) 45%, #05070D 100%)',
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        {/* Payment Page Hero */}
        <header className="max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071329] border border-[#20CFFF]/35 text-xs font-semibold text-[#20CFFF]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Secure Online Payment (AUD)</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#05070D]/90 border border-[#087BFF]/45 text-xs font-medium text-[#E2E8F0]">
              <Lock className="w-3.5 h-3.5 text-[#20CFFF]" />
              <span>256-Bit TLS · Official PayPal Checkout</span>
            </div>
            {config?.mode === 'sandbox' && (
              <span className="px-2.5 py-1 rounded-full text-[10.5px] font-mono font-semibold uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-400/35">
                Sandbox Mode
              </span>
            )}
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-['Outfit'] tracking-tight text-white">
            Make a <span className="bg-gradient-to-r from-[#20CFFF] to-[#087BFF] bg-clip-text text-transparent">Secure Payment</span>
          </h1>
          <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
            Complete your payment securely using our online payment portal. Please enter your details
            and payment amount before proceeding.
          </p>
        </header>

        {/* Server PayPal Configuration Status Warning (Transparent when credentials missing) */}
        {config && !config.configured && (
          <div
            role="status"
            className="rounded-2xl border border-amber-400/35 bg-[#071329]/95 p-4 sm:p-5 flex items-start gap-3.5 text-xs sm:text-sm text-amber-100"
          >
            <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-semibold text-white">
                PayPal Merchant Credentials Required
              </div>
              <p className="text-[#CBD5E1] leading-relaxed">
                This portal is wired to the official PayPal Orders API ({config.mode.toUpperCase()} mode),
                but server environment variables{' '}
                <code className="px-1.5 py-0.5 rounded bg-[#05070D] text-[#20CFFF] font-mono">
                  {config.missing.join(', ') || 'PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET'}
                </code>{' '}
                are not set yet. Payments cannot be processed until credentials are added to{' '}
                <code className="px-1.5 py-0.5 rounded bg-[#05070D] text-[#20CFFF] font-mono">
                  .env
                </code>.
              </p>
            </div>
          </div>
        )}

        {configError && (
          <div
            role="alert"
            className="rounded-2xl border border-rose-500/40 bg-rose-950/35 p-4 flex items-start gap-3 text-xs sm:text-sm text-rose-200"
          >
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <span>{configError}</span>
          </div>
        )}

        <form onSubmit={handleHostedPayNow} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN — Prominent Payment Amount + Customer Details */}
          <div className="lg:col-span-7 space-y-8">
            {/* Visually Prominent Payment Amount Section (Top of Form) */}
            <section
              aria-labelledby="enter-amount-heading"
              className="rounded-3xl p-[1px] bg-gradient-to-br from-[#20CFFF]/70 via-[#087BFF]/75 to-[#071329] shadow-[0_26px_75px_-26px_rgba(8,123,255,0.5)]"
            >
              <div className="rounded-[23px] bg-gradient-to-b from-[#081734] to-[#05070D] p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#20CFFF]">
                      PAYMENT AMOUNT ({form.currency})
                    </div>
                    <h2
                      id="enter-amount-heading"
                      className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-white mt-1"
                    >
                      Enter Payment Amount
                    </h2>
                  </div>

                  {/* Currency Selector (Default AUD) */}
                  <div className="sm:w-64">
                    <label htmlFor="pay-currency" className="sr-only">
                      Currency
                    </label>
                    <select
                      id="pay-currency"
                      value={form.currency}
                      onChange={(e) =>
                        updateField('currency', e.target.value as SupportedCurrency)
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#05070D] border border-[#087BFF]/45 text-xs sm:text-sm font-semibold text-white focus:outline-none focus:border-[#20CFFF] cursor-pointer"
                    >
                      {currencies.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Large Dollar Amount Field */}
                <div
                  className={`flex items-center rounded-2xl border-2 bg-[#05070D]/95 px-5 py-4 transition-all ${
                    touchedErrors.amount
                      ? 'border-rose-500/80'
                      : 'border-[#087BFF]/65 focus-within:border-[#20CFFF] focus-within:shadow-[0_0_28px_-6px_rgba(32,207,255,0.45)]'
                  }`}
                >
                  <span
                    className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-[#20CFFF] select-none pr-3"
                    aria-hidden="true"
                  >
                    $
                  </span>
                  <label htmlFor="pay-amount-input" className="sr-only">
                    Payment Amount in {form.currency}
                  </label>
                  <input
                    id="pay-amount-input"
                    type="text"
                    inputMode="decimal"
                    required
                    value={form.amount}
                    onChange={(e) => handleAmountChange(e.target.value)}
                    placeholder="Enter Amount"
                    aria-invalid={Boolean(touchedErrors.amount)}
                    className="w-full bg-transparent text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-white placeholder-[#475569] tabular-nums focus:outline-none"
                  />
                  <span className="ml-3 px-2.5 py-1 rounded-lg bg-[#071329] border border-[#087BFF]/35 text-xs font-mono font-bold text-[#20CFFF] shrink-0">
                    {form.currency}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#CBD5E1]">
                  <span>{activeCurrencyMeta.label}</span>
                  <span>
                    Total Payable:{' '}
                    <strong className="text-white font-bold tabular-nums">
                      {liveAmountValid
                        ? `${formatCurrencyAmount(form.amount, form.currency)} ${form.currency}`
                        : '$0.00'}
                    </strong>
                  </span>
                </div>

                {touchedErrors.amount && (
                  <p className="text-xs font-medium text-rose-400">{touchedErrors.amount}</p>
                )}
              </div>
            </section>

            {/* 4. Customer & Business Information Form */}
            <section
              aria-labelledby="customer-details-heading"
              className="rounded-3xl border border-white/12 bg-[#071329]/88 p-6 sm:p-8 shadow-[0_24px_70px_-28px_rgba(0,0,0,0.85)] space-y-6"
            >
              <div className="border-b border-white/10 pb-4 flex items-center justify-between gap-3">
                <div>
                  <h2
                    id="customer-details-heading"
                    className="text-xl sm:text-2xl font-bold font-['Outfit'] text-white"
                  >
                    Customer &amp; Business Details
                  </h2>
                  <p className="text-xs text-[#94A3B8] mt-1">
                    Required for your invoice receipt and transaction verification.
                  </p>
                </div>
                <span className="text-[11px] font-mono text-[#20CFFF]">* Required</span>
              </div>

              {/* Hidden Honeypot Anti-Spam Input (hidden via display:none & non-PII name to prevent browser autofill) */}
              <input
                type="text"
                name="cd_hp_verification"
                value={form.companyFax || ''}
                onChange={(e) => updateField('companyFax', e.target.value)}
                tabIndex={-1}
                autoComplete="new-password"
                data-lpignore="true"
                data-1p-ignore="true"
                aria-hidden="true"
                style={{ display: 'none' }}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* 1. Customer Name */}
                <div>
                  <label
                    htmlFor="pay-customer-name"
                    className="block text-xs font-semibold text-[#E2E8F0] mb-2"
                  >
                    Customer Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#20CFFF] absolute left-3.5 top-3.5 pointer-events-none" />
                    <input
                      id="pay-customer-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.customerName}
                      onChange={(e) => updateField('customerName', e.target.value)}
                      placeholder="John Citizen"
                      aria-invalid={Boolean(touchedErrors.customerName)}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#05070D] border text-sm text-white placeholder-[#64748B] focus:outline-none transition-colors ${
                        touchedErrors.customerName
                          ? 'border-rose-500/80 focus:border-rose-400'
                          : 'border-white/15 focus:border-[#087BFF]'
                      }`}
                    />
                  </div>
                  {touchedErrors.customerName && (
                    <p className="mt-1.5 text-xs text-rose-400">{touchedErrors.customerName}</p>
                  )}
                </div>

                {/* 2. Business Name */}
                <div>
                  <label
                    htmlFor="pay-business-name"
                    className="block text-xs font-semibold text-[#E2E8F0] mb-2"
                  >
                    Business Name *
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-[#20CFFF] absolute left-3.5 top-3.5 pointer-events-none" />
                    <input
                      id="pay-business-name"
                      type="text"
                      required
                      autoComplete="organization"
                      value={form.businessName}
                      onChange={(e) => updateField('businessName', e.target.value)}
                      placeholder="Acme Pty Ltd"
                      aria-invalid={Boolean(touchedErrors.businessName)}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#05070D] border text-sm text-white placeholder-[#64748B] focus:outline-none transition-colors ${
                        touchedErrors.businessName
                          ? 'border-rose-500/80 focus:border-rose-400'
                          : 'border-white/15 focus:border-[#087BFF]'
                      }`}
                    />
                  </div>
                  {touchedErrors.businessName && (
                    <p className="mt-1.5 text-xs text-rose-400">{touchedErrors.businessName}</p>
                  )}
                </div>
              </div>

              {/* 3. Business Address */}
              <div>
                <label
                  htmlFor="pay-business-address"
                  className="block text-xs font-semibold text-[#E2E8F0] mb-2"
                >
                  Business Address *
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#20CFFF] absolute left-3.5 top-3.5 pointer-events-none" />
                  <textarea
                    id="pay-business-address"
                    required
                    rows={2}
                    autoComplete="street-address"
                    value={form.businessAddress}
                    onChange={(e) => updateField('businessAddress', e.target.value)}
                    placeholder="Street address, Suburb, QLD / State, Postcode"
                    aria-invalid={Boolean(touchedErrors.businessAddress)}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#05070D] border text-sm text-white placeholder-[#64748B] focus:outline-none transition-colors resize-y ${
                      touchedErrors.businessAddress
                        ? 'border-rose-500/80 focus:border-rose-400'
                        : 'border-white/15 focus:border-[#087BFF]'
                    }`}
                  />
                </div>
                {touchedErrors.businessAddress && (
                  <p className="mt-1.5 text-xs text-rose-400">{touchedErrors.businessAddress}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* 4. Website Link (Optional) */}
                <div>
                  <label
                    htmlFor="pay-website-link"
                    className="block text-xs font-semibold text-[#E2E8F0] mb-2"
                  >
                    Website Link <span className="text-[#94A3B8] font-normal">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Globe className="w-4 h-4 text-[#20CFFF] absolute left-3.5 top-3.5 pointer-events-none" />
                    <input
                      id="pay-website-link"
                      type="url"
                      autoComplete="url"
                      value={form.websiteLink}
                      onChange={(e) => updateField('websiteLink', e.target.value)}
                      placeholder="https://yourbusiness.com.au"
                      aria-invalid={Boolean(touchedErrors.websiteLink)}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#05070D] border text-sm text-white placeholder-[#64748B] focus:outline-none transition-colors ${
                        touchedErrors.websiteLink
                          ? 'border-rose-500/80 focus:border-rose-400'
                          : 'border-white/15 focus:border-[#087BFF]'
                      }`}
                    />
                  </div>
                  {touchedErrors.websiteLink && (
                    <p className="mt-1.5 text-xs text-rose-400">{touchedErrors.websiteLink}</p>
                  )}
                </div>

                {/* 5. Email Address */}
                <div>
                  <label
                    htmlFor="pay-email"
                    className="block text-xs font-semibold text-[#E2E8F0] mb-2"
                  >
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#20CFFF] absolute left-3.5 top-3.5 pointer-events-none" />
                    <input
                      id="pay-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.emailAddress}
                      onChange={(e) => updateField('emailAddress', e.target.value)}
                      placeholder="accounts@yourbusiness.com.au"
                      aria-invalid={Boolean(touchedErrors.emailAddress)}
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#05070D] border text-sm text-white placeholder-[#64748B] focus:outline-none transition-colors ${
                        touchedErrors.emailAddress
                          ? 'border-rose-500/80 focus:border-rose-400'
                          : 'border-white/15 focus:border-[#087BFF]'
                      }`}
                    />
                  </div>
                  {touchedErrors.emailAddress && (
                    <p className="mt-1.5 text-xs text-rose-400">{touchedErrors.emailAddress}</p>
                  )}
                </div>
              </div>

              {/* 6. Phone Number */}
              <div>
                <label
                  htmlFor="pay-phone"
                  className="block text-xs font-semibold text-[#E2E8F0] mb-2"
                >
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#20CFFF] absolute left-3.5 top-3.5 pointer-events-none" />
                  <input
                    id="pay-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={form.phoneNumber}
                    onChange={(e) => updateField('phoneNumber', e.target.value)}
                    placeholder="0485 921 955 or (07) 5500 1234"
                    aria-invalid={Boolean(touchedErrors.phoneNumber)}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-[#05070D] border text-sm text-white placeholder-[#64748B] focus:outline-none transition-colors ${
                      touchedErrors.phoneNumber
                        ? 'border-rose-500/80 focus:border-rose-400'
                        : 'border-white/15 focus:border-[#087BFF]'
                    }`}
                  />
                </div>
                {touchedErrors.phoneNumber && (
                  <p className="mt-1.5 text-xs text-rose-400">{touchedErrors.phoneNumber}</p>
                )}
              </div>

              {/* 7. Project Details */}
              <div>
                <label
                  htmlFor="pay-project-details"
                  className="block text-xs font-semibold text-[#E2E8F0] mb-2"
                >
                  Project Details *
                </label>
                <textarea
                  id="pay-project-details"
                  required
                  rows={4}
                  value={form.projectDetails}
                  onChange={(e) => updateField('projectDetails', e.target.value)}
                  placeholder="Describe your project, services or payment purpose..."
                  aria-invalid={Boolean(touchedErrors.projectDetails)}
                  className={`w-full px-4 py-3 rounded-xl bg-[#05070D] border text-sm text-white placeholder-[#64748B] focus:outline-none transition-colors resize-y ${
                    touchedErrors.projectDetails
                      ? 'border-rose-500/80 focus:border-rose-400'
                      : 'border-white/15 focus:border-[#087BFF]'
                  }`}
                />
                {touchedErrors.projectDetails && (
                  <p className="mt-1.5 text-xs text-rose-400">{touchedErrors.projectDetails}</p>
                )}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN — Live Payment Summary & PayPal Checkout Actions */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-3xl border border-[#087BFF]/35 bg-[#071329]/95 p-6 sm:p-8 shadow-[0_26px_75px_-28px_rgba(0,0,0,0.92)] space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h2 className="text-lg sm:text-xl font-bold font-['Outfit'] text-white">
                  Payment Summary
                </h2>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Live Summary
                </span>
              </div>

              <dl className="space-y-3.5 text-xs sm:text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#94A3B8] shrink-0">Customer Name</dt>
                  <dd className="text-white font-medium text-right truncate">
                    {form.customerName.trim() || '—'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#94A3B8] shrink-0">Business Name</dt>
                  <dd className="text-white font-medium text-right truncate">
                    {form.businessName.trim() || '—'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#94A3B8] shrink-0">Email Address</dt>
                  <dd className="text-white font-medium text-right truncate">
                    {form.emailAddress.trim() || '—'}
                  </dd>
                </div>
                <div className="space-y-1 pt-1">
                  <dt className="text-[#94A3B8]">Project Details</dt>
                  <dd className="text-[#CBD5E1] text-xs leading-relaxed line-clamp-3 rounded-xl bg-[#05070D]/80 border border-white/10 px-3 py-2">
                    {form.projectDetails.trim() || 'Describe your project or invoice purpose...'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 pt-2 border-t border-white/10">
                  <dt className="text-[#94A3B8]">Currency</dt>
                  <dd className="text-[#20CFFF] font-mono font-semibold">{form.currency}</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-2 border-t border-white/10">
                  <dt className="text-sm font-bold text-white">Payment Amount</dt>
                  <dd className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-white tabular-nums">
                    {liveAmountValid
                      ? formatCurrencyAmount(form.amount, form.currency)
                      : '$0.00'}
                  </dd>
                </div>
              </dl>

              {generalError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/45 bg-rose-950/45 px-4 py-3 text-xs text-rose-200 flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{generalError}</span>
                </div>
              )}

              {/* Primary Electric Blue PayPal Checkout Action */}
              <div className="space-y-4 pt-2">
                <button
                  type="submit"
                  disabled={isInitiating}
                  className="w-full py-4 px-6 rounded-2xl text-sm sm:text-base font-extrabold tracking-wide text-white inline-flex items-center justify-center gap-3 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-65 disabled:cursor-not-allowed"
                  style={{
                    background: 'linear-gradient(95deg, #087BFF 0%, #20CFFF 100%)',
                    boxShadow: '0 16px 38px -10px rgba(8, 123, 255, 0.72)',
                  }}
                >
                  {isInitiating ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>CONNECTING TO PAYPAL...</span>
                    </>
                  ) : (
                    <>
                      <PayPalMarkSvg className="w-5 h-5 shrink-0" />
                      <span>PAY NOW WITH PAYPAL</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </>
                  )}
                </button>

                {/* Official PayPal JavaScript SDK Smart Payment Buttons Container */}
                {config?.configured && (
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center gap-2 text-[11px] text-[#94A3B8]">
                      <span className="h-px flex-1 bg-white/10" />
                      <span>Or pay directly via PayPal Smart Buttons</span>
                      <span className="h-px flex-1 bg-white/10" />
                    </div>

                    <div
                      ref={sdkContainerRef}
                      className="min-h-[50px] rounded-xl bg-white/95 p-2.5"
                    />

                    {!sdkReady && !sdkError && (
                      <div className="flex items-center justify-center gap-2 text-xs text-[#94A3B8] py-1">
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-[#20CFFF]" />
                        <span>Loading official PayPal Smart Payment Buttons...</span>
                      </div>
                    )}

                    {sdkError && (
                      <p className="text-[11px] text-amber-300 text-center">{sdkError}</p>
                    )}
                  </div>
                )}

                <div className="pt-3 border-t border-white/10 text-[11px] text-[#94A3B8] space-y-1.5">
                  <div className="flex items-center gap-2 text-[#CBD5E1]">
                    <Lock className="w-3.5 h-3.5 text-[#20CFFF] shrink-0" />
                    <span>
                      Processed securely through PayPal Checkout. No card numbers or CVVs are stored
                      by Chine Digital.
                    </span>
                  </div>
                  <div>
                    Need billing help? Call{' '}
                    <a
                      href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                      className="text-[#20CFFF] font-semibold hover:underline"
                    >
                      {BRAND_INFO.phone}
                    </a>{' '}
                    or email{' '}
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      className="text-[#20CFFF] hover:underline"
                    >
                      {BRAND_INFO.email}
                    </a>
                    .
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
};

export default MakePaymentPage;
