import React from 'react';
import {
  ArrowUpRight,
  CreditCard,
  Facebook,
  Instagram,
  Lock,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from 'lucide-react';
import { ChineLogo } from './ChineLogo';
import { BRAND_INFO } from '../data/brandInfo';
import { PageRoute, SubServiceRoute } from '../types';
import tbgcBadgeWebp from '../assets/images/tbgc-best-gold-coast-badge.webp';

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

// 3. IMPORTANT LINKS - Key Navigation Pages
const IMPORTANT_LINKS: { label: string; route?: PageRoute; sectionId?: string; badge?: string }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About Us', route: 'about' },
  { label: 'Services Directory', route: 'services' },
  { label: 'Client Portfolio', route: 'portfolio' },
  { label: 'Case Studies', route: 'case-studies', badge: 'Proof' },
  { label: 'Google Reviews', route: 'reviews', badge: '5.0★' },
  { label: 'Video Testimonials', route: 'testimonials', badge: '17' },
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
      className={`chine-defer-section relative z-10 overflow-hidden border-t transition-colors duration-300 ${isDarkMode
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
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-14 border-b ${isDarkMode ? 'border-white/10' : 'border-slate-200/90'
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
              className={`text-xs leading-relaxed max-w-sm ${isDarkMode ? 'text-[#AAB5C8]' : 'text-slate-600'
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
                className={`flex items-center gap-2.5 transition-colors tabular-nums ${isDarkMode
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
                className={`flex items-center gap-2.5 transition-colors break-all ${isDarkMode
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

            {/* Social & Map Channels with Official Logos */}
            <div className="flex flex-wrap items-center gap-2 pt-1 max-w-[260px]">
              {[
                {
                  href: BRAND_INFO.youtubeChannelUrl,
                  label: 'Chine Digital on YouTube',
                  title: 'YouTube',
                  renderIcon: () => <Youtube className="w-3.5 h-3.5 text-[#FF0000]" />,
                },
                {
                  href: BRAND_INFO.instagramUrl,
                  label: 'Chine Digital on Instagram',
                  title: 'Instagram',
                  renderIcon: () => <Instagram className="w-3.5 h-3.5 text-[#E4405F]" />,
                },
                {
                  href: BRAND_INFO.facebookUrl,
                  label: 'Chine Digital on Facebook',
                  title: 'Facebook',
                  renderIcon: () => <Facebook className="w-3.5 h-3.5 text-[#1877F2]" />,
                },
                {
                  href: BRAND_INFO.linkedinUrl,
                  label: 'Chine Digital on LinkedIn',
                  title: 'LinkedIn',
                  renderIcon: () => (
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-[#0A66C2]" aria-hidden="true">
                      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
                    </svg>
                  ),
                },
                {
                  href: BRAND_INFO.xUrl,
                  label: 'Chine Digital on X',
                  title: 'X (Twitter)',
                  renderIcon: () => (
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white" aria-hidden="true">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  ),
                },
                {
                  href: BRAND_INFO.tiktokUrl,
                  label: 'Chine Digital on TikTok',
                  title: 'TikTok',
                  renderIcon: () => (
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" aria-hidden="true">
                      <path
                        fill="#25F4EE"
                        d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"
                      />
                    </svg>
                  ),
                },
                {
                  href: BRAND_INFO.pinterestUrl,
                  label: 'Chine Digital on Pinterest',
                  title: 'Pinterest',
                  renderIcon: () => (
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-[#E60023]" aria-hidden="true">
                      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-5.01 1.18-5.01s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.42 0 .86-.55 2.16-.84 3.36-.24 1.01.51 1.83 1.5 1.83 1.8 0 3.19-1.9 3.19-4.64 0-2.43-1.74-4.12-4.23-4.12-2.88 0-4.57 2.16-4.57 4.4 0 .87.34 1.8.76 2.31.08.1.09.19.07.29-.08.32-.25 1.01-.29 1.15-.05.19-.15.23-.35.14-1.31-.61-2.13-2.52-2.13-4.06 0-3.31 2.4-6.34 6.93-6.34 3.64 0 6.47 2.59 6.47 6.06 0 3.62-2.28 6.53-5.44 6.53-1.06 0-2.06-.55-2.4-1.2l-.65 2.49c-.24.91-.88 2.05-1.31 2.75.99.3 2.04.47 3.12.47 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
                    </svg>
                  ),
                },
                {
                  href: BRAND_INFO.googleMapsUrl,
                  label: 'Chine Digital on Google Maps',
                  title: 'Google Maps',
                  renderIcon: () => (
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" aria-hidden="true">
                      <path
                        fill="#EA4335"
                        d="M12 2C8.13 2 5 5.13 5 9c0 1.74.5 3.37 1.41 4.84.95 1.54 2.2 2.86 3.16 4.4.47.75.81 1.45 1.17 2.26.26.55.47 1.5 1.26 1.5s1-.95 1.25-1.5c.37-.81.7-1.51 1.17-2.26.96-1.54 2.21-2.86 3.16-4.4C18.5 12.37 19 10.74 19 9c0-3.87-3.13-7-7-7z"
                      />
                      <circle cx="12" cy="9" r="2.75" fill="#FFFFFF" />
                      <path
                        fill="#4285F4"
                        d="M12 2c1.93 0 3.68.78 4.95 2.05L14 7.01A2.75 2.75 0 0 0 12 6.25V2z"
                      />
                      <path
                        fill="#34A853"
                        d="M16.95 4.05A6.97 6.97 0 0 1 19 9c0 1.74-.5 3.37-1.41 4.84l-3.22-2.66c.24-.34.38-.75.38-1.18 0-.41-.13-.79-.34-1.1l2.54-4.85z"
                      />
                    </svg>
                  ),
                },
                {
                  href: BRAND_INFO.bingMapsUrl,
                  label: 'Chine Digital on Bing Maps',
                  title: 'Bing Maps',
                  renderIcon: () => (
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" aria-hidden="true">
                      <path
                        fill="#00A4EF"
                        d="M5.5 2.5L9.8 4v11.6l5.9-3.4-2.9-1.4-1.8-4.5 8.5 3v4.4L9.8 21.5 5.5 19V2.5z"
                      />
                    </svg>
                  ),
                },
              ].map(({ href, label, title, renderIcon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  title={title}
                  className="w-8 h-8 rounded-lg border border-[#1677FF]/25 bg-[#0A1224] hover:border-[#00D4FF] hover:bg-[#1677FF]/20 flex items-center justify-center transition-all duration-200 cursor-pointer shadow-sm hover:scale-105"
                >
                  {renderIcon()}
                </a>
              ))}
            </div>

            {/* Featured Gold Coast Recognition Badge */}
            <a
              href={BRAND_INFO.bestGoldCoastUrl}
              target="_blank"
              rel="noreferrer noopener"
              title="Featured on The Best Gold Coast – Best Website Designers Gold Coast"
              aria-label="Featured on The Best Gold Coast – Best Website Designers Gold Coast (#9 Chine Digital)"
              className="group flex items-center gap-3 p-2.5 rounded-xl border border-[#1677FF]/25 bg-[#0A1224]/95 hover:border-[#00D4FF]/60 hover:bg-[#0D1830] transition-all duration-200 max-w-[270px] shadow-sm"
            >
              <img
                src={tbgcBadgeWebp}
                alt="The Best Gold Coast badge"
                width={52}
                height={52}
                loading="lazy"
                decoding="async"
                className="w-[52px] h-[52px] shrink-0 object-contain transition-transform duration-200 group-hover:scale-105"
                style={{
                  filter:
                    'drop-shadow(0 0 1.25px rgba(255, 255, 255, 0.78)) drop-shadow(0 6px 14px rgba(0, 0, 0, 0.55))',
                }}
              />
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#00D4FF]">
                  Recognised Agency
                </div>
                <div className="text-xs font-bold text-white group-hover:text-[#00D4FF] transition-colors truncate">
                  Best Website Designers
                </div>
                <div className="text-[11px] text-[#AAB5C8] inline-flex items-center gap-1">
                  <span>The Best Gold Coast</span>
                  <ArrowUpRight className="w-3 h-3 text-[#00D4FF] shrink-0" />
                </div>
              </div>
            </a>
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
              onClick={() => handleLinkClick({ route: 'refund-policy' })}
              className="transition-colors hover:text-white cursor-pointer"
            >
              Refund Policy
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
