import { PageRoute } from '../types';

export interface SitemapEntry {
  route: PageRoute;
  label: string;
  path: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

export const SITE_BASE_URL = 'https://chinedigital.com.au';
const DEFAULT_LASTMOD = '2026-12-10';

export const SITEMAP_ENTRIES: SitemapEntry[] = [
  // Core Pages
  { route: 'home', label: 'Homepage', path: '/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '1.0' },
  { route: 'about', label: 'About Chine Digital', path: '/about/', lastmod: DEFAULT_LASTMOD, changefreq: 'monthly', priority: '0.8' },
  { route: 'services', label: 'Services Directory', path: '/services/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.9' },
  { route: 'portfolio', label: 'Web Design Portfolio', path: '/portfolio/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'case-studies', label: 'Case Studies', path: '/case-studies/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'reviews', label: 'Google Reviews', path: '/reviews/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'testimonials', label: 'Video Testimonials', path: '/testimonials/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'faqs', label: 'FAQs', path: '/faqs/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'contact', label: 'Contact Us', path: '/contact/', lastmod: DEFAULT_LASTMOD, changefreq: 'monthly', priority: '0.9' },
  { route: 'make-payment', label: 'Make Payment', path: '/make-payment/', lastmod: DEFAULT_LASTMOD, changefreq: 'monthly', priority: '0.7' },

  // Service Category Hubs
  { route: 'service-ai', label: 'AI & Software Solutions', path: '/service-ai/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'service-software', label: 'Software Development', path: '/service-software/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'service-marketing', label: 'Digital Marketing Hub', path: '/service-marketing/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'service-ecommerce', label: 'E-commerce Solutions', path: '/service-ecommerce/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'service-web', label: 'Web Design & Development', path: '/service-web/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'service-support', label: 'Website Support & Care', path: '/service-support/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'service-industries', label: 'Industries We Serve', path: '/industries/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },

  // AI & Automation Services (6)
  { route: 'ai-agent-development', label: 'AI Agent Development', path: '/ai-agent-development/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'ai-automation', label: 'AI Automation', path: '/ai-automation/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'ai-business-assistants', label: 'AI Business Assistants', path: '/ai-business-assistants/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'ai-chatbot-development', label: 'AI Chatbot Development', path: '/ai-chatbot-development/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'ai-solutions', label: 'AI Solutions Gold Coast', path: '/ai-solutions-gold-coast/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'business-workflow-automation', label: 'Business Workflow Automation', path: '/business-workflow-automation-gold-coast/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },

  // Software Development Services (7)
  { route: 'api-integration', label: 'API Integration', path: '/api-integration/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'business-management-software', label: 'Business Management Software', path: '/business-management-software/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'crm-software-development', label: 'CRM Software Development', path: '/crm-software-development/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'custom-software-development', label: 'Custom Software Development', path: '/custom-software-development/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'mobile-app-development', label: 'Mobile App Development', path: '/mobile-app-development/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'saas-development', label: 'SaaS Development', path: '/saas-development/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'web-application-development', label: 'Web Application Development', path: '/web-application-development/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },

  // Digital Marketing & SEO Services (8)
  { route: 'ai-search-optimisation', label: 'AI Search Optimisation', path: '/ai-search-optimisation/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'digital-marketing', label: 'Digital Marketing', path: '/digital-marketing/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'ecommerce-seo', label: 'E-commerce SEO', path: '/ecommerce-seo/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'google-ads', label: 'Google Ads', path: '/google-ads/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'google-business-profile', label: 'Google Business Profile', path: '/google-business-profile/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'local-seo', label: 'Local SEO', path: '/local-seo/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'seo', label: 'SEO Strategy', path: '/seo/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'social-media-marketing', label: 'Social Media Marketing', path: '/social-media-marketing/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },

  // E-commerce Services (3)
  { route: 'custom-ecommerce-development', label: 'Custom E-commerce Development', path: '/custom-ecommerce-development/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'ecommerce-website-design', label: 'E-commerce Website Design Gold Coast', path: '/ecommerce-website-design-gold-coast/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'shopify-website-development', label: 'Shopify Website Development', path: '/shopify-website-development/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },

  // Website Design & Development Services (9)
  { route: 'php-website-development', label: 'PHP Website Development', path: '/php-website-development/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'website-design', label: 'Website Design Gold Coast', path: '/website-design-gold-coast/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.9' },
  { route: 'website-development', label: 'Website Development Gold Coast', path: '/website-development-gold-coast/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.9' },
  { route: 'wordpress-website-development', label: 'WordPress Website Development Gold Coast', path: '/wordpress-website-development-gold-coast/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'ui-ux-design', label: 'UI/UX Design', path: '/ui-ux-design/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'small-business-website-design', label: 'Small Business Website Design Gold Coast', path: '/small-business-website-design-gold-coast/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'website-redesign', label: 'Website Redesign', path: '/website-redesign/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'website-speed-optimisation', label: 'Website Speed Optimisation', path: '/website-speed-optimisation/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },
  { route: 'landing-page-design', label: 'Landing Page Design', path: '/landing-page-design/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.8' },

  // Website Support & Maintenance Services (3)
  { route: 'domain-management', label: 'Domain Management', path: '/domain-management/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.75' },
  { route: 'website-hosting', label: 'Website Hosting', path: '/website-hosting/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.75' },
  { route: 'website-maintenance', label: 'Website Maintenance', path: '/website-maintenance/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.75' },

  // Industry Hubs (10)
  { route: 'industries-cleaning', label: 'Cleaning Company Website Design', path: '/industries/cleaning/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'industries-construction', label: 'Construction Website Design', path: '/industries/construction/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'industries-fitness', label: 'Fitness & Gyms Website Design', path: '/industries/fitness/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'industries-healthcare', label: 'Healthcare Website Design', path: '/industries/healthcare/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'industries-real-estate', label: 'Real Estate Website Design', path: '/industries/real-estate/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'industries-removalist', label: 'Removalist Website Design', path: '/industries/removalist/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'industries-restaurant', label: 'Restaurant Website Design', path: '/industries/restaurants/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'industries-retail', label: 'Retail Website Design', path: '/industries/retail/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'industries-tourism', label: 'Tourism Website Design', path: '/industries/tourism/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },
  { route: 'industries-tradies', label: 'Tradies Website Design', path: '/industries/tradies/', lastmod: DEFAULT_LASTMOD, changefreq: 'weekly', priority: '0.85' },

  // Legal Pages
  { route: 'privacy-policy', label: 'Privacy Policy', path: '/privacy-policy/', lastmod: DEFAULT_LASTMOD, changefreq: 'monthly', priority: '0.5' },
  { route: 'refund-policy', label: 'Refund Policy', path: '/refund-policy/', lastmod: DEFAULT_LASTMOD, changefreq: 'monthly', priority: '0.5' },
  { route: 'terms-and-conditions', label: 'Terms & Conditions', path: '/terms-and-conditions/', lastmod: DEFAULT_LASTMOD, changefreq: 'monthly', priority: '0.5' },
];

/** Builds standards-compliant XML sitemap rooted at baseUrl (https://chinedigital.com.au). */
export function generateSitemapXml(baseUrl = SITE_BASE_URL): string {
  const normalizedBase = baseUrl.replace(/\/+$/, '');
  const urls = SITEMAP_ENTRIES.map(
    (entry) => `  <url>
    <loc>${normalizedBase}${entry.path}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  ).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

/** Builds robots.txt referencing the canonical sitemap.xml on baseUrl. */
export function generateRobotsTxt(baseUrl = SITE_BASE_URL): string {
  const normalizedBase = baseUrl.replace(/\/+$/, '');
  return `# robots.txt for CHINE DIGITAL
User-agent: *
Allow: /
Sitemap: ${normalizedBase}/sitemap.xml
`;
}

