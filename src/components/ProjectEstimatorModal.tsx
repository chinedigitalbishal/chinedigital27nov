import React, { useState } from 'react';
import { X, Check, Calculator, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { BRAND_INFO } from '../data/chineContent';

interface ProjectEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService?: (serviceName: string) => void;
}

export const ProjectEstimatorModal: React.FC<ProjectEstimatorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [service, setService] = useState('Website Design & Development');
  const [scale, setScale] = useState<'mvp' | 'growth' | 'enterprise'>('growth');
  const [timeline, setTimeline] = useState<'standard' | 'accelerated' | 'flexible'>('standard');
  const [features, setFeatures] = useState<string[]>([
    'Custom UI/UX & Responsive Design',
    'Technical SEO & Core Web Vitals',
  ]);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const featureOptions: Record<string, { id: string; label: string; base: number }[]> = {
    'Website Design & Development': [
      { id: 'design-tokens', label: 'Custom UI/UX & Responsive Design', base: 1200 },
      { id: 'seo-pack', label: 'Technical SEO & Core Web Vitals', base: 800 },
      { id: 'cms', label: 'Headless CMS Integration', base: 1100 },
      { id: 'animations', label: 'Bespoke Micro-Interactions & 3D Elements', base: 950 },
      { id: 'multilang', label: 'Multi-Language Localization', base: 700 }
    ],
    'AI & Software Solutions': [
      { id: 'ai-agent', label: 'Custom AI Agent / Pipeline Integration', base: 2500 },
      { id: 'automation', label: 'Business Process Automation Engine', base: 1800 },
      { id: 'auth-rbac', label: 'Enterprise RBAC & Security Layer', base: 1400 },
      { id: 'api-gateway', label: 'Custom REST/GraphQL API Gateway', base: 1200 },
      { id: 'cloud-deploy', label: 'Cloud Infrastructure & CI/CD Setup', base: 1000 }
    ],
    'E-commerce Solutions': [
      { id: 'custom-cart', label: 'High-Conversion Checkout Architecture', base: 1500 },
      { id: 'multi-currency', label: 'Global Multi-Currency & Local Tax Engine', base: 900 },
      { id: 'erp-sync', label: 'Inventory & ERP System Sync', base: 1400 },
      { id: 'search-filter', label: 'Instant Search & Product Filters', base: 850 },
      { id: 'vip-loyalty', label: 'Customer Loyalty & Subscription Engine', base: 1100 }
    ],
    'Digital Marketing': [
      { id: 'seo-audit', label: 'Comprehensive Technical SEO Architecture', base: 1200 },
      { id: 'content-clusters', label: 'High-Intent Topic Authority Clusters', base: 1400 },
      { id: 'cro-testing', label: 'Conversion Rate Optimization (CRO)', base: 1000 },
      { id: 'analytics-dash', label: 'Executive Analytics & Attribution Dashboard', base: 800 },
      { id: 'paid-media', label: 'Performance Media Strategy & Ad Creative', base: 1500 }
    ],
    'Website Support & Maintenance': [
      { id: 'sla-247', label: '24/7 Security & Health Monitoring SLA', base: 750 },
      { id: 'daily-backups', label: 'Automated Offsite Cloud Backups & Recovery', base: 450 },
      { id: 'monthly-dev', label: '15 Hours Dedicated Developer Time / Month', base: 1200 },
      { id: 'vulnerability', label: 'Quarterly Security & Dependency Audits', base: 600 }
    ]
  };

  const currentFeatureList = featureOptions[service] || featureOptions['Website Design & Development'];

  const toggleFeature = (label: string) => {
    setFeatures(prev =>
      prev.includes(label) ? prev.filter(f => f !== label) : [...prev, label]
    );
  };

  // Cost calculation
  const baseRates: Record<string, number> = {
    'Website Design & Development': 3500,
    'AI & Software Solutions': 6500,
    'E-commerce Solutions': 5200,
    'Digital Marketing': 2800,
    'Website Support & Maintenance': 1200
  };

  const scaleMultipliers = {
    mvp: 0.85,
    growth: 1.25,
    enterprise: 2.1
  };

  const timelineMultipliers = {
    standard: 1.0,
    accelerated: 1.25,
    flexible: 0.95
  };

  const currentBase = baseRates[service] || 3500;
  const addonSum = features.reduce((acc, featName) => {
    const item = currentFeatureList.find(f => f.label === featName);
    return acc + (item ? item.base : 500);
  }, 0);

  const estimatedMin = Math.round(
    (currentBase + addonSum * 0.9) * scaleMultipliers[scale] * timelineMultipliers[timeline]
  );
  const estimatedMax = Math.round(estimatedMin * 1.35);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientEmail) return;
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl my-8 bg-[#071426] border border-[#168BFF]/30 rounded-2xl p-6 sm:p-8 shadow-2xl text-white">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#A8B3C7] hover:text-white rounded-lg hover:bg-[#0d1e38] transition-colors"
          aria-label="Close quote modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[#0866FF]/20 border border-[#168BFF]/40 flex items-center justify-center text-[#38BDF8]">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-['Outfit']">
              Project Scope & Cost Estimator
            </h2>
            <p className="text-xs sm:text-sm text-[#A8B3C7]">
              Configure your digital requirements to receive a real-time transparent estimate.
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#0866FF]/20 border border-[#38BDF8] flex items-center justify-center text-[#38BDF8]">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white font-['Outfit']">
              Estimation Received!
            </h3>
            <p className="text-sm text-[#A8B3C7] max-w-md mx-auto">
              Thank you, <span className="text-white font-medium">{clientName || 'Partner'}</span>. Our technical director has received your specification ({service} · ${estimatedMin.toLocaleString()} - ${estimatedMax.toLocaleString()}) and will reach out to <span className="text-[#38BDF8]">{clientEmail}</span> within 24 hours.
            </p>
            <div className="pt-4 flex justify-center gap-3">
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="px-6 py-2.5 rounded-lg bg-[#0866FF] text-white text-sm font-medium hover:bg-[#168BFF] transition-colors"
              >
                Return to Site
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Step 1: Select Service */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#38BDF8] mb-2">
                1. Select Digital Service
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {[
                  'Website Design & Development',
                  'AI & Software Solutions',
                  'E-commerce Solutions',
                  'Digital Marketing',
                  'Website Support & Maintenance'
                ].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setService(s);
                      setFeatures([]);
                    }}
                    className={`p-3 text-left rounded-xl text-xs font-medium border transition-all ${
                      service === s
                        ? 'bg-[#0866FF]/20 border-[#168BFF] text-white shadow-sm'
                        : 'bg-[#05070B]/60 border-white/10 text-[#A8B3C7] hover:border-white/20'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Project Scale */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#38BDF8] mb-2">
                2. Project Scale
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'mvp', title: 'Startup / MVP', desc: 'Fast, focused launch' },
                  { id: 'growth', title: 'Growth Business', desc: 'Scale & optimization' },
                  { id: 'enterprise', title: 'Enterprise Core', desc: 'Custom high-volume' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setScale(item.id as 'mvp' | 'growth' | 'enterprise')}
                    className={`p-3 text-left rounded-xl border transition-all ${
                      scale === item.id
                        ? 'bg-[#0866FF]/20 border-[#168BFF] text-white'
                        : 'bg-[#05070B]/60 border-white/10 text-[#A8B3C7] hover:border-white/20'
                    }`}
                  >
                    <div className="text-xs font-bold text-white">{item.title}</div>
                    <div className="text-[10px] text-[#A8B3C7]">{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Key Features & Modules */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#38BDF8] mb-2">
                3. Essential Features & Modules
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentFeatureList.map((f) => {
                  const active = features.includes(f.label);
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => toggleFeature(f.label)}
                      className={`flex items-center justify-between p-2.5 rounded-lg border text-xs text-left transition-all ${
                        active
                          ? 'bg-[#0866FF]/15 border-[#38BDF8]/60 text-white'
                          : 'bg-[#05070B]/40 border-white/5 text-[#A8B3C7] hover:border-white/15'
                      }`}
                    >
                      <span className="truncate pr-2">{f.label}</span>
                      <div
                        className={`w-4 h-4 rounded shrink-0 flex items-center justify-center border ${
                          active
                            ? 'bg-[#0866FF] border-[#38BDF8] text-white'
                            : 'border-white/20'
                        }`}
                      >
                        {active && <Check className="w-3 h-3" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Estimation Output Banner */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-[#05070B] via-[#071426] to-[#0866FF]/20 border border-[#168BFF]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#A8B3C7]">
                  Estimated Investment Range
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">
                  ${estimatedMin.toLocaleString()} – ${estimatedMax.toLocaleString()}{' '}
                  <span className="text-xs font-normal text-[#38BDF8]">USD</span>
                </div>
                <div className="text-[11px] text-[#A8B3C7] mt-0.5">
                  Est. delivery: {scale === 'mvp' ? '2–4 weeks' : scale === 'growth' ? '5–8 weeks' : '8–14 weeks'} · Code equity & SLA included
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#A8B3C7]">
                <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
                <span>Established 2017 · Fixed scope guarantee</span>
              </div>
            </div>

            {/* Step 4: Contact & Submission Form */}
            <form onSubmit={handleSubmit} className="space-y-3 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Your Full Name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#05070B] border border-white/15 text-white placeholder-[#A8B3C7]/60 focus:outline-none focus:border-[#38BDF8]"
                />
                <input
                  type="email"
                  required
                  placeholder="Business Email"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#05070B] border border-white/15 text-white placeholder-[#A8B3C7]/60 focus:outline-none focus:border-[#38BDF8]"
                />
                <input
                  type="tel"
                  placeholder="Phone Number (Optional)"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#05070B] border border-white/15 text-white placeholder-[#A8B3C7]/60 focus:outline-none focus:border-[#38BDF8]"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="text-[11px] text-[#A8B3C7]">
                  Questions? Direct email: <a href={`mailto:${BRAND_INFO.email}`} className="text-[#38BDF8] hover:underline">{BRAND_INFO.email}</a>
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-[#0866FF] hover:bg-[#168BFF] text-white text-xs font-semibold flex items-center gap-2 transition-all shadow-md shadow-[#0866FF]/30 whitespace-nowrap"
                >
                  <span>Submit Estimate Request</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
