import React, { useState } from 'react';
import { X, Shield, FileText, Globe, Copy, Check, Download } from 'lucide-react';
import { PageRoute } from '../types';
import {
  SITEMAP_ENTRIES,
  SITE_BASE_URL,
  generateRobotsTxt,
  generateSitemapXml,
} from '../data/sitemapData';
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

  const sitemapXml = generateSitemapXml(SITE_BASE_URL);
  const robotsTxt = generateRobotsTxt(SITE_BASE_URL);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadSitemapXml = () => {
    const blob = new Blob([sitemapXml], { type: 'application/xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sitemap.xml';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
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
            <div className="flex flex-wrap items-center justify-between gap-2 pr-8 mb-2">
              <div className="flex items-center gap-3">
                <Globe className="w-6 h-6 text-[#38BDF8] shrink-0" />
                <h2 className="text-xl sm:text-2xl font-bold font-['Outfit']">XML Sitemap &amp; Search Engine Specs</h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={downloadSitemapXml}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-[#087BFF] to-[#20CFFF] text-white hover:brightness-110 transition-all cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download XML</span>
                </button>
                <button
                  type="button"
                  onClick={() => copyToClipboard(sitemapXml)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-[#0866FF]/20 border border-[#168BFF]/40 text-[#38BDF8] hover:bg-[#0866FF]/30 transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy XML'}</span>
                </button>
              </div>
            </div>

            <p className="text-xs text-[#A8B3C7]">
              CHINE DIGITAL maintains {SITEMAP_ENTRIES.length} canonical search engine endpoints anchored at{' '}
              <span className="text-[#38BDF8] font-mono">{SITE_BASE_URL}</span>.
            </p>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-white">Interactive HTML Page Index ({SITEMAP_ENTRIES.length} Pages)</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                {SITEMAP_ENTRIES.map((item) => (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => {
                      onNavigate(item.route);
                      onClose();
                    }}
                    className="p-2 text-left rounded-lg bg-[#05070B] border border-white/10 hover:border-[#38BDF8] text-[#A8B3C7] hover:text-white transition-colors truncate cursor-pointer"
                    title={`${SITE_BASE_URL}${item.path}`}
                  >
                    {item.label}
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
