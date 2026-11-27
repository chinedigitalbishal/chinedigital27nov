import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PageRoute } from '../types';

interface PricingTiersSectionProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const PricingTiersSection: React.FC<PricingTiersSectionProps> = ({
  onNavigate,
  onOpenEstimator,
}) => {
  const [billingCycle, setBillingCycle] = useState<'project' | 'retainer'>('project');

  const plans = [
    {
      id: 'starter',
      index: '01',
      name: 'Starter / Business MVP',
      subtitle: 'Ideal for local businesses, portfolios, and high-converting service websites.',
      turnaround: '2–3 Weeks Delivery',
      projectPrice: 'A$1,490',
      projectPeriod: 'one-time investment',
      retainerPrice: 'A$390',
      retainerPeriod: 'per month',
      featured: false,
      label: 'Quick Launch',
      features: [
        'Custom Responsive UI/UX Design',
        'Up to 5 High-Conversion Pages',
        '100% Core Web Vitals Optimization',
        'Contact Form & Instant Email/SMS Lead Routing',
        'Technical On-Page SEO & Google Search Console',
        'SSL Security & Fast Cloud Hosting Setup',
        '30-Day Dedicated Post-Launch Warranty',
      ],
    },
    {
      id: 'growth',
      index: '02',
      name: 'Growth Business Platform',
      subtitle: 'Complete E-commerce stores, dynamic web applications, and ROI-driven growth.',
      turnaround: '3–5 Weeks Delivery',
      projectPrice: 'A$3,490',
      projectPeriod: 'one-time investment',
      retainerPrice: 'A$890',
      retainerPeriod: 'per month',
      featured: true,
      label: 'Most Popular · Recommended',
      features: [
        'Full E-commerce Store or Custom Dynamic Web App',
        'Frictionless Checkout (Stripe, PayPal, Afterpay)',
        'Custom Management Integration (Billing / POS / Booking)',
        'Comprehensive SEO Architecture & Schema.org Rich Data',
        'PPC Ad Campaign Setup & Pixel Conversion Tracking',
        'Sub-second (<0.8s) Speed Engineering Guarantee',
        'Automated Daily Multi-Region Cloud Backups',
        'Priority 24/7 SLA Technical Support',
      ],
    },
    {
      id: 'enterprise',
      index: '03',
      name: 'Enterprise Custom Scale',
      subtitle: 'Mission-critical software, custom ERP, SaaS platforms, and AI automation.',
      turnaround: 'Custom Sprint Timeline',
      projectPrice: 'A$7,990+',
      projectPeriod: 'custom milestone scope',
      retainerPrice: 'A$1,890',
      retainerPeriod: 'per month dedicated team',
      featured: false,
      label: 'Dedicated Engineering',
      features: [
        'Bespoke Enterprise Software & Microservices Stack',
        'Legacy System Migration & Database Synchronization',
        'Role-Based Access Control (RBAC) & Security Hardening',
        'Multi-Tenant SaaS Architecture & Real-Time Sync',
        'Dedicated DevOps & Cloud Infrastructure Auto-scaling',
        '99.98% Uptime SLA with Dedicated Account Director',
        'Direct Developer Access & Bi-weekly Strategic Reviews',
      ],
    },
  ];

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Editorial Section Header & Segmented Billing Switch */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="text-xs sm:text-sm font-medium text-[#38BDF8]">
            Transparent Investment · Guaranteed Milestones
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white font-['Outfit'] tracking-tight leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Flexible Engagement Models Built Around Clear ROI
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Choose fixed-scope milestone delivery or an ongoing Gold Coast engineering and marketing
            retainer with zero surprise invoices.
          </p>
        </div>

        {/* Clean Underline Mode Switcher */}
        <div className="flex items-center gap-6 border-b border-white/10 self-start lg:self-end">
          <button
            type="button"
            onClick={() => setBillingCycle('project')}
            className={`pb-3 text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors border-b-2 -mb-px ${
              billingCycle === 'project'
                ? 'border-[#38BDF8] text-white'
                : 'border-transparent text-[#94A3B8] hover:text-white'
            }`}
          >
            Fixed Project Scope
          </button>
          <button
            type="button"
            onClick={() => setBillingCycle('retainer')}
            className={`pb-3 text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors border-b-2 -mb-px ${
              billingCycle === 'retainer'
                ? 'border-[#38BDF8] text-white'
                : 'border-transparent text-[#94A3B8] hover:text-white'
            }`}
          >
            Monthly Digital Retainer
          </button>
        </div>
      </div>

      {/* Open Hairline-Divided 3-Column Architectural Pricing Table (No Boxed Cards) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 border-y border-white/10 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
        {plans.map((plan) => {
          const isFeatured = plan.featured;
          return (
            <div
              key={plan.id}
              className={`py-8 sm:py-10 lg:px-8 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between relative ${
                isFeatured
                  ? 'lg:bg-[#0866FF]/[0.05] lg:border-t-2 lg:border-t-[#38BDF8] lg:-mt-px'
                  : ''
              }`}
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[#38BDF8]">{plan.index}</span>
                    <span
                      className={
                        isFeatured
                          ? 'font-semibold text-[#38BDF8]'
                          : 'font-medium text-[#94A3B8]'
                      }
                    >
                      {plan.label}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                    {plan.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                    {plan.subtitle}
                  </p>
                </div>

                {/* Open Price Display Separated by Hairline */}
                <div className="py-5 border-y border-white/10 space-y-1">
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tabular-nums">
                      {billingCycle === 'project' ? plan.projectPrice : plan.retainerPrice}
                    </span>
                    <span className="text-xs text-[#94A3B8]">
                      {billingCycle === 'project' ? plan.projectPeriod : plan.retainerPeriod}
                    </span>
                  </div>
                  <div className="text-xs text-[#38BDF8] font-medium">{plan.turnaround}</div>
                </div>

                {/* Included Scope */}
                <ul className="space-y-3">
                  {plan.features.map((feat, fIdx) => (
                    <li
                      key={fIdx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#94A3B8] leading-relaxed"
                    >
                      <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Clean Single-Line Primary & Secondary Action */}
              <div className="pt-8 mt-8 border-t border-white/10 space-y-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className={`w-full min-h-[46px] px-5 py-3 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    isFeatured
                      ? 'bg-[#0866FF] hover:bg-[#2563EB] text-white'
                      : 'border border-white/20 hover:border-[#38BDF8] text-white'
                  }`}
                >
                  <span>Start {plan.name.split('/')[0].trim()}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="w-full text-center text-xs text-[#94A3B8] hover:text-[#38BDF8] py-1 cursor-pointer transition-colors"
                >
                  Estimate exact project scope →
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quiet Inline Guarantee Line (Zero Box) */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#94A3B8]">
        <p>
          <strong className="text-white">Gold Coast On-Time &amp; Quality Guarantee:</strong> Every
          engagement includes clear delivery milestones, staged approvals, and 30-day post-launch
          warranty care.
        </p>
        <button
          type="button"
          onClick={onOpenEstimator}
          className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
        >
          Launch Cost Calculator →
        </button>
      </div>
    </div>
  );
};
