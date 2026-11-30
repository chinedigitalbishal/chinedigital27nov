import React from 'react';
import {
  ArrowUpRight,
  CreditCard,
  Facebook,
  Instagram,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { ChineLogo } from './ChineLogo';
import { BRAND_INFO } from '../data/brandInfo';
import { PageRoute, SubServiceRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenSitemap: () => void;
  onOpenEstimator?: () => void;
  isDarkMode?: boolean;
}

// 1. ALL 36 SPECIALIST SERVICES - Complete Catalog (Nothing Left Out)
const ALL_SERVICES: { name: string; slug: SubServiceRoute; badge?: string }[] = [
  // Website Design & Development (PHP first, Landing Page last)
  { name: 'PHP Website Development', slug: 'php-website-development' },
  { name: 'Website Design', slug: 'website-design' },
  { name: 'Website Development', slug: 'website-development' },
  { name: 'WordPress Website Development', slug: 'wordpress-website-development' },
  { name: 'UI/UX Design', slug: 'ui-ux-design' },
  { name: 'Small Business Website Design', slug: 'small-business-website-design' },
  { name: 'Website Redesign', slug: 'website-redesign' },
  { name: 'Website Speed Optimisation', slug: 'website-speed-optimisation' },
  { name: 'Landing Page Design', slug: 'landing-page-design' },

  // E-commerce
  { name: 'Custom E-commerce Development', slug: 'custom-ecommerce-development' },
  { name: 'E-commerce Website Design', slug: 'ecommerce-website-design' },
  { name: 'Shopify Website Development', slug: 'shopify-website-development' },

  // AI & Automation Solutions
  { name: 'AI Agent Development', slug: 'ai-agent-development', badge: 'AI' },
  { name: 'AI Automation', slug: 'ai-automation', badge: 'AI' },
  { name: 'AI Business Assistants', slug: 'ai-business-assistants' },
  { name: 'AI Chatbot Development', slug: 'ai-chatbot-development' },
  { name: 'AI Solutions', slug: 'ai-solutions' },
  { name: 'Business Workflow Automation', slug: 'business-workflow-automation' },

  // Software Development
  { name: 'API Integration', slug: 'api-integration' },
  { name: 'Business Management Software', slug: 'business-management-software' },
  { name: 'CRM Software Development', slug: 'crm-software-development' },
  { name: 'Custom Software Development', slug: 'custom-software-development' },
  { name: 'Mobile App Development', slug: 'mobile-app-development' },
  { name: 'SaaS Development', slug: 'saas-development' },
  { name: 'Web Application Development', slug: 'web-application-development' },

  // Digital Marketing & SEO
  { name: 'AI Search Optimisation', slug: 'ai-search-optimisation' },
  { name: 'Digital Marketing', slug: 'digital-marketing' },
  { name: 'E-commerce SEO', slug: 'ecommerce-seo' },
  { name: 'Google Ads', slug: 'google-ads' },
  { name: 'Google Business Profile', slug: 'google-business-profile' },
  { name: 'Local SEO', slug: 'local-seo' },
  { name: 'SEO Strategy', slug: 'seo' },
  { name: 'Social Media Marketing', slug: 'social-media-marketing' },

  // Website Support & Maintenance
  { name: 'Domain Management', slug: 'domain-management' },
  { name: 'Website Hosting', slug: 'website-hosting' },
  { name: 'Website Maintenance', slug: 'website-maintenance' },
];

// 2. ALL 10 SPECIALIZED INDUSTRY HUBS - Complete Catalog (Nothing Left Out)
const ALL_INDUSTRIES: { name: string; slug: SubServiceRoute }[] = [
  { name: 'Construction Companies', slug: 'industries-construction' },
  { name: 'Tradies & Home Services', slug: 'industries-tradies' },
  { name: 'Real Estate & Property', slug: 'industries-real-estate' },
  { name: 'Restaurants & Hospitality', slug: 'industries-restaurant' },
  { name: 'Healthcare & Medical', slug: 'industries-healthcare' },
  { name: 'Fitness & Gyms', slug: 'industries-fitness' },
  { name: 'Commercial Cleaning', slug: 'industries-cleaning' },
  { name: 'Retail Businesses', slug: 'industries-retail' },
  { name: 'Tourism & Travel', slug: 'industries-tourism' },
  { name: 'Removalists & Freight', slug: 'industries-removalist' },
];

// 3. IMPORTANT LINKS - Mirroring the Main Navigation Menu
const IMPORTANT_LINKS: { label: string; route?: PageRoute; sectionId?: string; badge?: string }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About Us', route: 'about' },
  { label: 'AI Solutions', route: 'service-ai', badge: 'AI' },
  { label: 'Web Design', route: 'service-web' },
  { label: 'E-commerce', route: 'service-ecommerce' },
  { label: 'Digital Marketing', route: 'service-marketing' },
  { label: 'Services Directory', route: 'services' },
  { label: 'Client Portfolio', route: 'portfolio' },
  { label: 'Case Studies', route: 'case-studies', badge: 'Proof' },
  { label: 'FAQs', route: 'faqs' },
  { label: 'Blog & Insights', sectionId: 'insights-section' },
  { label: 'Make Payment', route: 'make-payment', badge: 'Pay' },
  { label: 'Contact Us', route: 'contact' },
];

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenPrivacy,
  onOpenTerms,
  onOpenSitemap,
  onOpenEstimator,
  isDarkMode = true,
}) => {
  const handleLinkClick = (item: { route?: PageRoute; sectionId?: string }) => {
    if (item.route) {
      onNavigate(item.route);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (item.sectionId) {
      onNavigate('home');
      window.setTimeout(() => {
        const el = document.getElementById(item.sectionId!);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  };

  return (
    <footer
      className={`relative z-10 overflow-hidden border-t transition-colors duration-300 ${
        isDarkMode
          ? 'bg-[#040711] border-white/10 text-[#AAB5C8]'
          : 'bg-[#F8FAFC] border-slate-200/90 text-slate-600'
      }`}
    >
      {/* Top Precision Accent Hairline & Central Cyan Luminescence */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[min(1200px,94%)] h-px bg-gradient-to-r from-transparent via-[#00D4FF]/90 to-transparent shadow-[0_0_12px_#00D4FF]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[min(600px,95%)] h-36 rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(22, 119, 255, 0.16) 0%, rgba(22, 119, 255, 0.05) 45%, transparent 75%)',
        }}
      />

      {/* Industrial Geometric Tech Grid Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#1677FF07_1px,transparent_1px),linear-gradient(to_bottom,#1677FF07_1px,transparent_1px)] bg-[size:48px_48px] opacity-40"
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-10 relative z-10">
        {/* =========================================================================
            MAIN STRUCTURED TECHNICAL 4-COLUMN FOOTER GRID
           ========================================================================= */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-14 border-b ${
            isDarkMode ? 'border-white/10' : 'border-slate-200/90'
          }`}
        >
          {/* Column 1: Brand & Technical Operations (3 cols) */}
          <div className="md:col-span-2 lg:col-span-3 space-y-5 lg:pr-3">
            <ChineLogo variant="footer" onClick={() => onNavigate('home')} />

            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#0B152A] border border-[#1677FF]/30 text-[11px] font-mono text-[#38BDF8]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>GOLD COAST HQ · AUSTRALIA-WIDE</span>
            </div>

            <p
              className={`text-xs leading-relaxed max-w-sm ${
                isDarkMode ? 'text-[#AAB5C8]' : 'text-slate-600'
              }`}
            >
              Gold Coast digital technology partner delivering bespoke web architecture,
              specialized industry solutions, AI automation pipelines, and scalable enterprise
              software platforms established since 2017.
            </p>

            {/* Direct Contact Links */}
            <div className="space-y-2.5 text-xs">
              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className={`flex items-center gap-2.5 transition-colors tabular-nums ${
                  isDarkMode
                    ? 'text-white hover:text-[#00D4FF]'
                    : 'text-slate-900 hover:text-[#1677FF]'
                }`}
              >
                <div className="w-7 h-7 rounded-lg bg-[#0D162C] border border-[#1677FF]/30 flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5 text-[#00D4FF]" />
                </div>
                <span className="font-semibold text-xs tracking-wide">{BRAND_INFO.phone}</span>
              </a>

              <a
                href={`mailto:${BRAND_INFO.email}`}
                className={`flex items-center gap-2.5 transition-colors break-all ${
                  isDarkMode
                    ? 'text-[#AAB5C8] hover:text-[#00D4FF]'
                    : 'text-slate-700 hover:text-[#1677FF]'
                }`}
              >
                <div className="w-7 h-7 rounded-lg bg-[#0D162C] border border-[#1677FF]/30 flex items-center justify-center shrink-0">
                  <Mail className="w-3.5 h-3.5 text-[#00D4FF]" />
                </div>
                <span className="font-medium text-xs">{BRAND_INFO.email}</span>
              </a>

              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#0D162C] border border-[#1677FF]/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-[#00D4FF]" />
                </div>
                <span className="text-xs text-white font-medium">{BRAND_INFO.location}</span>
              </div>
            </div>

            {/* Make Payment CTA Button */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  onNavigate('make-payment');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: 'linear-gradient(95deg, #087BFF 0%, #20CFFF 100%)',
                  boxShadow: '0 10px 24px -8px rgba(8, 123, 255, 0.55)',
                }}
              >
                <CreditCard className="w-3.5 h-3.5 shrink-0" />
                <span>Make Payment</span>
                <Lock className="w-3 h-3 text-white/90 shrink-0" />
              </button>
            </div>

            {/* Social Channels with Electric Border Accents */}
            <div className="flex items-center gap-2 pt-1">
              {[
                {
                  href: 'https://www.linkedin.com',
                  label: 'Chine Digital on LinkedIn',
                  Icon: Linkedin,
                },
                {
                  href: 'https://www.facebook.com',
                  label: 'Chine Digital on Facebook',
                  Icon: Facebook,
                },
                {
                  href: 'https://www.instagram.com',
                  label: 'Chine Digital on Instagram',
                  Icon: Instagram,
                },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="w-8 h-8 rounded-lg border border-[#1677FF]/25 bg-[#0A1224] text-[#AAB5C8] hover:text-white hover:border-[#00D4FF] hover:bg-[#1677FF]/20 flex items-center justify-center transition-all duration-200 cursor-pointer shadow-sm hover:scale-105"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: ALL 36 SPECIALIST SERVICES - COMPLETE CATALOG (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between pb-1.5 border-b border-[#1677FF]/25">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] shadow-[0_0_8px_#00D4FF]" />
                <h3 className="text-xs font-bold tracking-[0.14em] uppercase font-['Outfit'] text-white">
                  Services
                </h3>
              </div>
              <span className="text-[10px] font-mono text-[#00D4FF]/80">36 SPECIALIST PAGES</span>
            </div>

            {/* 2-Column Subgrid listing all 36 services cleanly without omission */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
              {ALL_SERVICES.map((svc) => (
                <button
                  key={svc.slug}
                  type="button"
                  onClick={() => {
                    onNavigate(svc.slug);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="group flex items-center justify-between text-left cursor-pointer text-[#94A3B8] hover:text-[#00D4FF] transition-all duration-200 py-0.5 w-full"
                >
                  <div className="flex items-center gap-1.5 truncate">
                    <span className="w-1 h-1 rounded-full bg-[#1677FF] group-hover:bg-[#00D4FF] transition-colors shrink-0" />
                    <span className="truncate group-hover:translate-x-1 transition-transform duration-200">
                      {svc.name}
                    </span>
                    {svc.badge && (
                      <span className="px-1 py-0.2 rounded text-[8.5px] font-semibold bg-[#1677FF]/25 text-[#00D4FF] border border-[#00D4FF]/30">
                        {svc.badge}
                      </span>
                    )}
                  </div>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-[#00D4FF] transition-opacity shrink-0 ml-0.5" />
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: IMPORTANT LINKS (Main Menu) (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2 pb-1.5 border-b border-[#1677FF]/25">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] shadow-[0_0_8px_#00D4FF]" />
              <h3 className="text-xs font-bold tracking-[0.14em] uppercase font-['Outfit'] text-white">
                Important Links
              </h3>
            </div>

            <ul className="space-y-1.5 text-xs">
              {IMPORTANT_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item)}
                    className="group flex items-center justify-between text-left cursor-pointer text-[#94A3B8] hover:text-[#00D4FF] transition-all duration-200 py-0.5 w-full"
                  >
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="w-1 h-1 rounded-full bg-[#1677FF] group-hover:bg-[#00D4FF] transition-colors shrink-0" />
                      <span className="truncate group-hover:translate-x-1 transition-transform duration-200">
                        {item.label}
                      </span>
                      {item.badge && (
                        <span className="px-1 py-0.2 rounded text-[9px] font-semibold bg-[#1677FF]/25 text-[#00D4FF] border border-[#00D4FF]/30">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-[#00D4FF] transition-opacity shrink-0 ml-1" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: ALL 10 INDUSTRIES - COMPLETE CATALOG (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between pb-1.5 border-b border-[#1677FF]/25">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] shadow-[0_0_8px_#00D4FF]" />
                <h3 className="text-xs font-bold tracking-[0.14em] uppercase font-['Outfit'] text-white">
                  Industries
                </h3>
              </div>
              <span className="text-[10px] font-mono text-[#00D4FF]/80">10 HUBS</span>
            </div>

            <ul className="space-y-1.5 text-xs">
              {ALL_INDUSTRIES.map((ind) => (
                <li key={ind.slug}>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(ind.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group flex items-center justify-between text-left cursor-pointer text-[#94A3B8] hover:text-[#00D4FF] transition-all duration-200 py-0.5 w-full"
                  >
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="w-1 h-1 rounded-full bg-[#1677FF] group-hover:bg-[#00D4FF] transition-colors shrink-0" />
                      <span className="truncate group-hover:translate-x-1 transition-transform duration-200">
                        {ind.name}
                      </span>
                    </div>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-[#00D4FF] transition-opacity shrink-0 ml-1" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* =========================================================================
            3. BOTTOM TECHNICAL METRICS & LEGAL COPYRIGHT BAR
           ========================================================================= */}
        <div className="pt-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#AAB5C8]/80">
          <div className="text-center md:text-left flex items-center gap-2">
            <span>
              © {new Date().getFullYear()}{' '}
              <span className="text-white font-semibold">Chine Digital</span>. All rights reserved.
              Gold Coast, Queensland, Australia.
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={onOpenTerms}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={onOpenSitemap}
              className="inline-flex items-center gap-1 transition-colors hover:text-[#00D4FF] cursor-pointer"
            >
              <span>Interactive Sitemap</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
