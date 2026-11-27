import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { ChineLogo } from './ChineLogo';
import { BRAND_INFO } from '../data/chineContent';
import { SERVICE_MENU_TREE } from '../data/servicesCatalog';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenSitemap: () => void;
  isDarkMode?: boolean;
}

const QUICK_LINKS: { label: string; route?: PageRoute; sectionId?: string }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About', route: 'about' },
  { label: 'Services', route: 'services' },
  { label: 'Solutions', sectionId: 'solutions-section' },
  { label: 'Portfolio', route: 'portfolio' },
  { label: 'Blog & Insights', sectionId: 'insights-section' },
  { label: 'Contact', route: 'contact' },
];

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenPrivacy,
  onOpenTerms,
  onOpenSitemap,
  isDarkMode = true,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'error' | 'ready'>('idle');

  const coreServices = SERVICE_MENU_TREE.filter(
    (cat) => cat.slug !== 'service-industries'
  );

  const handleQuickNav = (item: { route?: PageRoute; sectionId?: string }) => {
    if (item.route) {
      onNavigate(item.route);
    } else if (item.sectionId) {
      onNavigate('home');
      window.setTimeout(() => {
        const el = document.getElementById(item.sectionId!);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('ready');
  };

  return (
    <footer
      className={`relative z-10 overflow-hidden border-t transition-colors duration-300 ${
        isDarkMode
          ? 'bg-[#070B14] border-white/10 text-[#AAB5C8]'
          : 'bg-[#F8FAFC] border-slate-200/90 text-slate-600'
      }`}
    >
      {/* Subtle Top Electric Blue Accent Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[min(1100px,92%)] h-px bg-gradient-to-r from-transparent via-[#1677FF]/70 to-transparent"
      />

      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-10 relative z-10">
        {/* Main Structured 12-Column Footer Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-10 pb-14 border-b ${
            isDarkMode ? 'border-white/10' : 'border-slate-200/90'
          }`}
        >
          {/* Brand Column (4 cols) */}
          <div className="md:col-span-2 lg:col-span-4 space-y-5 lg:pr-6">
            <ChineLogo variant="footer" onClick={() => onNavigate('home')} />

            <p
              className={`text-sm leading-relaxed max-w-sm ${
                isDarkMode ? 'text-[#AAB5C8]' : 'text-slate-600'
              }`}
            >
              Gold Coast digital agency and technology partner delivering custom websites,
              eCommerce, SEO, AI automation, and scalable business software since 2017.
            </p>

            {/* Contact Links */}
            <div className="space-y-2.5 text-sm">
              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className={`flex items-center gap-2.5 transition-colors tabular-nums ${
                  isDarkMode
                    ? 'text-white hover:text-[#00D4FF]'
                    : 'text-slate-900 hover:text-[#1677FF]'
                }`}
              >
                <Phone className="w-4 h-4 text-[#00D4FF] shrink-0" />
                <span className="font-semibold">{BRAND_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className={`flex items-center gap-2.5 transition-colors break-all ${
                  isDarkMode
                    ? 'text-[#AAB5C8] hover:text-[#00D4FF]'
                    : 'text-slate-700 hover:text-[#1677FF]'
                }`}
              >
                <Mail className="w-4 h-4 text-[#00D4FF] shrink-0" />
                <span>{BRAND_INFO.email}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                <span>{BRAND_INFO.location} · Serving Australia-Wide</span>
              </div>
            </div>

            {/* Social Channels */}
            <div className="flex items-center gap-2.5 pt-1">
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
                  className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors ${
                    isDarkMode
                      ? 'bg-[#0D1424] border-white/10 text-[#AAB5C8] hover:text-white hover:border-[#00D4FF]/60'
                      : 'bg-white border-slate-200 text-slate-600 hover:text-[#1677FF] hover:border-[#1677FF]/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h3
              className={`text-xs font-bold tracking-[0.14em] uppercase font-['Outfit'] ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => handleQuickNav(item)}
                    className={`transition-colors text-left cursor-pointer ${
                      isDarkMode
                        ? 'text-[#AAB5C8] hover:text-white'
                        : 'text-slate-600 hover:text-[#1677FF]'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3
              className={`text-xs font-bold tracking-[0.14em] uppercase font-['Outfit'] ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {coreServices.map((cat) => (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => onNavigate(cat.slug)}
                    className={`transition-colors text-left cursor-pointer ${
                      isDarkMode
                        ? 'text-[#AAB5C8] hover:text-white'
                        : 'text-slate-600 hover:text-[#1677FF]'
                    }`}
                  >
                    {cat.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Updates Area (3 cols) */}
          <div className="md:col-span-2 lg:col-span-3 space-y-4">
            <h3
              className={`text-xs font-bold tracking-[0.14em] uppercase font-['Outfit'] ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Digital Insights
            </h3>
            <p
              className={`text-sm leading-relaxed ${
                isDarkMode ? 'text-[#AAB5C8]' : 'text-slate-600'
              }`}
            >
              Receive practical updates on web performance, search visibility, and AI workflow
              automation from our Gold Coast team.
            </p>

            <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-2.5">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address for insights
              </label>
              <div className="flex items-stretch gap-2">
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
                  }}
                  placeholder="you@company.com.au"
                  className={`flex-1 min-w-0 min-h-[44px] px-3.5 py-2 rounded-lg border text-sm focus:outline-none focus:border-[#00D4FF] ${
                    isDarkMode
                      ? 'bg-[#0D1424] border-white/15 text-white placeholder-[#AAB5C8]/60'
                      : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
                  }`}
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="chine-btn-primary px-4 rounded-lg inline-flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {newsletterStatus === 'error' && (
                <p className="text-xs text-rose-400" role="alert">
                  Please enter a valid email address.
                </p>
              )}

              {newsletterStatus === 'ready' && (
                <div
                  className="text-xs text-[#00D4FF] flex items-start gap-1.5 leading-relaxed"
                  role="status"
                >
                  <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>
                    Email validated.{' '}
                    <a
                      href={`mailto:${BRAND_INFO.email}?subject=${encodeURIComponent(
                        'Subscribe to Chine Digital Insights'
                      )}&body=${encodeURIComponent(
                        `Please add ${newsletterEmail.trim()} to Chine Digital Insights updates.`
                      )}`}
                      className="underline font-semibold"
                    >
                      Confirm via email
                    </a>
                    .
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Legal Links */}
        <div
          className={`pt-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs ${
            isDarkMode ? 'text-[#AAB5C8]/80' : 'text-slate-500'
          }`}
        >
          <div className="text-center md:text-left">
            © {new Date().getFullYear()}{' '}
            <span
              className={
                isDarkMode
                  ? 'text-white font-semibold'
                  : 'text-slate-900 font-semibold'
              }
            >
              Chine Digital
            </span>
            . All rights reserved. Gold Coast, Queensland, Australia.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className={`transition-colors cursor-pointer ${
                isDarkMode ? 'hover:text-white' : 'hover:text-slate-900'
              }`}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={onOpenTerms}
              className={`transition-colors cursor-pointer ${
                isDarkMode ? 'hover:text-white' : 'hover:text-slate-900'
              }`}
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={onOpenSitemap}
              className={`inline-flex items-center gap-1 transition-colors cursor-pointer ${
                isDarkMode ? 'hover:text-[#00D4FF]' : 'hover:text-[#1677FF]'
              }`}
            >
              <span>Sitemap</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
