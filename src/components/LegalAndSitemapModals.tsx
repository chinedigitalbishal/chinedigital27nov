import React, { useState } from 'react';
import { X, Shield, FileText, Globe, Code, Copy, Check } from 'lucide-react';
import { SERVICES_DATA, PORTFOLIO_PROJECTS } from '../data/chineContent';
import { PageRoute } from '../types';
import { PrivacyPolicyContent } from './PrivacyPolicyContent';
import { TermsAndConditionsContent } from './TermsAndConditionsContent';

interface LegalModalProps {
  type: 'privacy' | 'terms' | 'sitemap' | null;
  onClose: () => void;
  onNavigate: (route: PageRoute) => void;
}

export const LegalAndSitemapModals: React.FC<LegalModalProps> = ({
  type,
  onClose,
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);

  if (!type) return null;

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://chinedigital.com/</loc>
    <lastmod>2026-11-11</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://chinedigital.com/about</loc>
    <lastmod>2026-11-11</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://chinedigital.com/services</loc>
    <lastmod>2026-11-11</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://chinedigital.com/services/ai-software</loc>
    <lastmod>2026-11-11</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com/services/digital-marketing</loc>
    <lastmod>2026-11-11</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com/services/ecommerce</loc>
    <lastmod>2026-11-11</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com/services/web-design</loc>
    <lastmod>2026-11-11</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com/services/web-support</loc>
    <lastmod>2026-11-11</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.80</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/portfolio/</loc>
    <lastmod>2026-11-23</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/case-studies/</loc>
    <lastmod>2026-11-23</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/reviews/</loc>
    <lastmod>2026-12-02</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/testimonials/</loc>
    <lastmod>2026-12-02</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/faqs/</loc>
    <lastmod>2026-11-29</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/privacy-policy/</loc>
    <lastmod>2026-12-02</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/refund-policy/</loc>
    <lastmod>2026-12-02</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/terms-and-conditions/</loc>
    <lastmod>2026-12-02</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/industries/</loc>
    <lastmod>2026-11-23</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/industries/cleaning/</loc>
    <lastmod>2026-11-23</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/industries/construction/</loc>
    <lastmod>2026-11-23</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/industries/fitness/</loc>
    <lastmod>2026-11-24</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/industries/healthcare/</loc>
    <lastmod>2026-11-24</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/industries/real-estate/</loc>
    <lastmod>2026-11-24</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/industries/removalist/</loc>
    <lastmod>2026-11-24</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/industries/restaurants/</loc>
    <lastmod>2026-11-24</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/industries/retail/</loc>
    <lastmod>2026-11-24</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/industries/tourism/</loc>
    <lastmod>2026-11-25</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/industries/tradies/</loc>
    <lastmod>2026-11-25</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://chinedigital.com.au/contact/</loc>
    <lastmod>2026-11-23</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>`;

  const robotsTxt = `# robots.txt for CHINE DIGITAL
User-agent: *
Allow: /
Sitemap: https://chinedigital.com/sitemap.xml
`;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl my-8 bg-[#071426] border border-[#168BFF]/30 rounded-2xl p-6 sm:p-8 shadow-2xl text-white">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#A8B3C7] hover:text-white rounded-lg hover:bg-[#0d1e38] transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {type === 'privacy' && (
          <div className="space-y-4 max-h-[75vh] overflow-y-auto pr-2">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-6 h-6 text-[#38BDF8]" />
              <h2 className="text-2xl font-bold font-['Outfit']">Privacy Policy</h2>
            </div>

            <PrivacyPolicyContent />
          </div>
        )}

        {type === 'terms' && (
          <div className="space-y-4 max-h-[75vh] overflow-y-auto pr-2">
            <div className="flex items-center gap-3 mb-2">
              <FileText className="w-6 h-6 text-[#168BFF]" />
              <h2 className="text-2xl font-bold font-['Outfit']">Terms and Conditions</h2>
            </div>

            <TermsAndConditionsContent />
          </div>
        )}

        {type === 'sitemap' && (
          <div className="space-y-4 max-h-[75vh] overflow-y-auto pr-2">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <Globe className="w-6 h-6 text-[#38BDF8]" />
                <h2 className="text-2xl font-bold font-['Outfit']">XML Sitemap & Search Engine Specs</h2>
              </div>
              <button
                onClick={() => copyToClipboard(sitemapXml)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-[#0866FF]/20 border border-[#168BFF]/40 text-[#38BDF8] hover:bg-[#0866FF]/30 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy XML'}</span>
              </button>
            </div>

            <p className="text-xs text-[#A8B3C7]">
              CHINE DIGITAL maintains verified search engine crawl endpoints for Google, Bing, and international search engines.
            </p>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-white">Interactive HTML Page Index</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                {[
                  { name: 'Homepage', route: 'home' as PageRoute },
                  { name: 'About CHINE DIGITAL', route: 'about' as PageRoute },
                  { name: 'Services Directory', route: 'services' as PageRoute },
                  { name: 'AI & Software', route: 'service-ai' as PageRoute },
                  { name: 'Software Development', route: 'service-software' as PageRoute },
                  { name: 'Digital Marketing', route: 'service-marketing' as PageRoute },
                  { name: 'E-commerce Solutions', route: 'service-ecommerce' as PageRoute },
                  { name: 'Web Design & Dev', route: 'service-web' as PageRoute },
                  { name: 'Web Support & Care', route: 'service-support' as PageRoute },
                  { name: 'Web Design Portfolio', route: 'portfolio' as PageRoute },
                  { name: 'Case Studies', route: 'case-studies' as PageRoute },
                  { name: 'Google Reviews', route: 'reviews' as PageRoute },
                  { name: 'Video Testimonials', route: 'testimonials' as PageRoute },
                  { name: 'FAQs', route: 'faqs' as PageRoute },
                  { name: 'Privacy Policy', route: 'privacy-policy' as PageRoute },
                  { name: 'Refund Policy', route: 'refund-policy' as PageRoute },
                  { name: 'Terms & Conditions', route: 'terms-and-conditions' as PageRoute },
                  { name: 'Industries We Serve', route: 'service-industries' as PageRoute },
                  { name: 'Cleaning Website Design', route: 'industries-cleaning' as PageRoute },
                  { name: 'Construction Website Design', route: 'industries-construction' as PageRoute },
                  { name: 'Fitness Website Design', route: 'industries-fitness' as PageRoute },
                  { name: 'Healthcare Website Design', route: 'industries-healthcare' as PageRoute },
                  { name: 'Real Estate Website Design', route: 'industries-real-estate' as PageRoute },
                  { name: 'Removalist Website Design', route: 'industries-removalist' as PageRoute },
                  { name: 'Restaurant Website Design', route: 'industries-restaurant' as PageRoute },
                  { name: 'Retail Website Design', route: 'industries-retail' as PageRoute },
                  { name: 'Tourism Website Design', route: 'industries-tourism' as PageRoute },
                  { name: 'Tradies Website Design', route: 'industries-tradies' as PageRoute },
                  { name: 'Contact & Inquiry', route: 'contact' as PageRoute }
                ].map((item) => (
                  <button
                    key={item.route}
                    onClick={() => {
                      onNavigate(item.route);
                      onClose();
                    }}
                    className="p-2 text-left rounded-lg bg-[#05070B] border border-white/10 hover:border-[#38BDF8] text-[#A8B3C7] hover:text-white transition-colors"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <div className="text-xs font-semibold text-white">Live sitemap.xml Preview</div>
              <pre className="p-3 text-[11px] font-mono rounded-lg bg-[#05070B] border border-white/10 text-[#38BDF8] overflow-x-auto max-h-48">
                {sitemapXml}
              </pre>
            </div>

            <div className="space-y-2 pt-1">
              <div className="text-xs font-semibold text-white">Live robots.txt Specification</div>
              <pre className="p-3 text-[11px] font-mono rounded-lg bg-[#05070B] border border-white/10 text-[#A8B3C7] overflow-x-auto">
                {robotsTxt}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
