import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Globe,
  Layers,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Zap,
  Cpu,
  TrendingUp,
  Search,
  Gauge,
  Smartphone,
  RefreshCw,
} from 'lucide-react';
import { BRAND_INFO } from '../data/chineContent';
import { PageRoute } from '../types';

// High-resolution relatable images for Shopify and e-commerce engineering
import retailHeroImg from '../assets/images/retail_3d_ecommerce_suite_1795588401894.webp';
import retailBoutiqueImg from '../assets/images/retail_boutique_goldcoast_1795588400269.webp';
import ecommercePlatformsImg from '../assets/images/ecommerce_platforms_hub_1794572698343.webp';
import uiuxDesignHeroImg from '../assets/images/uiux_design_hero_1795092863823.webp';
import retailProductVisualImg from '../assets/images/retail_web_hero_3d_1795588399135.webp';
import paymentsIntegrationsImg from '../assets/images/wdr_ecommerce_integrations_1795170927056.webp';
import redesignVisualImg from '../assets/images/wdr_redesign_hero_1795170928704.webp';
import migrationCodeImg from '../assets/images/custom_ecom_code_craft_1794658363944.webp';
import apiWorkflowImg from '../assets/images/api_integration_workflow_sync_1794897584336.webp';
import ecommerceAiDiscoveryImg from '../assets/images/ecommerce_ai_discovery_1794572698311.webp';
import mobileSpeedImg from '../assets/images/wsp_diagnostics_mobile_1795171819205.webp';
import agencyHqImg from '../assets/images/about_goldcoast_agency_hq_1795606343771.webp';

interface ShopifyWebsiteDevelopmentPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const ShopifyWebsiteDevelopmentPage: React.FC<
  ShopifyWebsiteDevelopmentPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inject comprehensive Schema.org JSON-LD (Service, BreadcrumbList, FAQPage)
  useEffect(() => {
    const scriptId = 'shopify-website-development-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/shopify-website-development/#service',
          name: 'Shopify Website Development Gold Coast',
          serviceType: 'Shopify Website Development & E-commerce Engineering',
          url: 'https://chinedigital.com.au/shopify-website-development/',
          description:
            'Shopify website development on the Gold Coast. Chine Digital builds, redesigns and migrates online stores with SEO foundations. Discuss your project today.',
          provider: {
            '@type': 'LocalBusiness',
            name: 'Chine Digital',
            url: 'https://chinedigital.com.au/',
            telephone: '+61485921955',
            email: 'admin@chinedigital.com.au',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Carrara',
              addressRegion: 'QLD',
              addressCountry: 'AU',
            },
          },
          areaServed: [
            'Gold Coast',
            'Southport',
            'Robina',
            'Burleigh Heads',
            'Surfers Paradise',
            'Broadbeach',
            'Nerang',
            'Queensland',
            'Australia',
          ],
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://chinedigital.com.au/',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'E-commerce',
              item: 'https://chinedigital.com.au/service-ecommerce/',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Shopify Website Development',
              item: 'https://chinedigital.com.au/shopify-website-development/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How much does Shopify website development cost?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Costs depend on whether you need a tailored theme setup, custom Liquid development, product migration, systems integration or advanced features. After an initial discussion about your catalogue and requirements, we provide a proposal outlining scope, deliverables and associated third-party fees such as Shopify plans and app subscriptions.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you migrate our existing store from WooCommerce, Magento or another platform to Shopify?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We plan migrations by reviewing your products, categories, customer data, order history and URL structures. We map redirects to protect existing search visibility where practical, and test checkout, payment gateways and transactional emails before your new Shopify store launches.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you integrate Shopify with our inventory, POS or accounting systems?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We assess integration options based on the software your business uses, such as Xero, MYOB, POS systems, inventory management platforms and shipping providers. Depending on your setup, this may use official Shopify apps, custom middleware or scoped API connections.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will our Shopify website be optimised for search engines?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Every Shopify project we build includes SEO foundations: descriptive page titles, meta descriptions, search-friendly URL handles, structured data where supported, collection linking and mobile-friendly layouts. We also advise on content strategies and offer ongoing E-commerce SEO services for businesses seeking continued growth.',
              },
            },
            {
              '@type': 'Question',
              name: 'What ongoing costs should we expect with a Shopify store?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Shopify charges an ongoing subscription fee based on your chosen plan, plus transaction fees if you do not use Shopify Payments. Additional costs can include paid apps for specific features, domain renewal, third-party integration subscriptions and payment provider charges. We outline anticipated ongoing costs during project planning.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you build custom E-commerce websites outside of Shopify?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We also develop custom E-commerce solutions and WooCommerce websites for businesses whose operational or technical requirements are better suited to other platforms. Visit our custom E-commerce development page to compare approaches.',
              },
            },
          ],
        },
      ],
    };

    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemaData);
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById(scriptId);
      if (el) el.remove();
    };
  }, []);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <article className="min-h-screen bg-[#070B14] text-[#AAB5C8] relative selection:bg-[#1677FF] selection:text-white">
      {/* Precision Accent Luminescence */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[min(1200px,94%)] h-px bg-gradient-to-r from-transparent via-[#00D4FF]/90 to-transparent shadow-[0_0_12px_#00D4FF]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-48 bg-[#1677FF]/10 blur-[130px] rounded-full"
      />

      {/* =========================================================================
          HERO SECTION
         ========================================================================= */}
      <section className="relative pt-8 pb-16 lg:pt-10 lg:pb-20 border-b border-white/10 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Heading, Subtitle, Text, CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677FF]/15 border border-[#1677FF]/35 text-[#00D4FF] text-xs font-semibold tracking-wider uppercase">
                <ShoppingBag className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span>Shopify E-commerce Architecture · Gold Coast</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit'] leading-[1.2]">
                Turn your products into a professional online shopping experience, built around your brand and your customers.
              </h2>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                Chine Digital designs and develops Shopify websites for Gold Coast businesses and clients across Australia. Whether you are launching your first online store, refreshing an existing shop or moving from another platform, we help you plan a store that is easy to browse, straightforward to manage and ready for marketing.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="chine-btn-primary px-6 py-3.5 rounded-xl font-semibold text-xs tracking-wide text-white inline-flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] transition-transform duration-200 shadow-[0_0_24px_rgba(22,119,255,0.4)]"
                >
                  <span>Discuss Your Shopify Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                  className="px-5 py-3.5 rounded-xl bg-[#0D162C] hover:bg-[#121F3D] border border-[#1677FF]/35 text-white hover:text-[#00D4FF] font-semibold text-xs tracking-wide transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-[#00D4FF]" />
                  <span>Call {BRAND_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Hero Visual Studio Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-[#1677FF]/35 bg-[#0D162C]/90 backdrop-blur-xl shadow-[0_24px_64px_-12px_rgba(0,0,0,0.9)] group">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img
                    src={retailHeroImg}
                    alt="Shopify E-commerce Development Studio Gold Coast"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent opacity-80" />

                  {/* High-Tech Overlay Badges */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#070B14]/85 border border-[#00D4FF]/40 text-[#00D4FF] text-[11px] font-mono font-semibold backdrop-blur-md">
                    <Sparkles className="w-3 h-3" />
                    <span>Shopify Plus & OS 2.0</span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-[#070B14]/80 border border-white/10 backdrop-blur-md flex items-center justify-between text-xs">
                    <span className="text-white font-medium">Conversion-Engineered Liquid Architecture</span>
                    <span className="text-[#00D4FF] font-mono">100% Au Built</span>
                  </div>
                </div>

                <div className="p-5 border-t border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-[#00D4FF]">
                    <span>SHOPIFY ECOSYSTEM</span>
                    <span>ONLINE STORE 2.0</span>
                  </div>
                  <p className="text-xs text-white font-semibold">
                    Tailored Liquid architecture, conversion-focused checkout, and multi-system automation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 1: Shopify Website Design and Development for Gold Coast Businesses
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Text & Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677FF]/15 border border-[#1677FF]/35 text-[#00D4FF] text-xs font-semibold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span>Local Queensland Expertise</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
                Shopify Website Design and Development for Gold Coast Businesses
              </h2>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                A successful online store needs more than an attractive homepage. Customers need to understand your products, find delivery information and feel confident placing an order. Your business needs a practical way to maintain products, process orders and connect essential systems.
              </p>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                Our Shopify website development service brings these priorities together. We plan the store structure, tailor the design, configure agreed functionality and build SEO foundations into the project. From retailers in Southport and Robina to businesses in Burleigh Heads and surrounding suburbs, we support local brands with ambitions to sell throughout Australia.
              </p>

              <div className="p-4 rounded-xl border border-[#1677FF]/25 bg-[#0A1224] text-sm text-[#AAB5C8] leading-relaxed">
                Need help choosing a platform first? Explore our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ecommerce-website-design')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  E-commerce website design services
                </button>{' '}
                to discuss the right approach for your products, budget and operations.
              </div>
            </div>

            {/* Right Column: Relatable Visual Card */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl border border-[#1677FF]/35 bg-[#0D162C] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img
                    src={retailBoutiqueImg}
                    alt="Gold Coast Retail Storefronts and Online Shopify Experience"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent opacity-75" />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#070B14]/85 border border-[#1677FF]/40 text-[#00D4FF] text-[10.5px] font-mono">
                    QLD LOCAL COMMERCE
                  </div>
                </div>
                <div className="p-5 space-y-2.5">
                  <h3 className="text-sm font-bold text-white font-['Outfit']">
                    From Gold Coast Showrooms to Australian Online Markets
                  </h3>
                  <p className="text-xs text-[#AAB5C8] leading-relaxed">
                    Designed for Queensland retailers, makers, and wholesalers requiring seamless catalogue navigation, reliable local pickup, and automated freight.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-mono text-[#00D4FF]">
                    <span className="px-2 py-0.5 rounded bg-[#1677FF]/15 border border-[#1677FF]/30">Southport</span>
                    <span className="px-2 py-0.5 rounded bg-[#1677FF]/15 border border-[#1677FF]/30">Robina</span>
                    <span className="px-2 py-0.5 rounded bg-[#1677FF]/15 border border-[#1677FF]/30">Burleigh Heads</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: A Shopify Store Built Around How You Sell
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative bg-[#050914]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Text */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677FF]/15 border border-[#1677FF]/35 text-[#00D4FF] text-xs font-semibold tracking-wider uppercase">
                <ShoppingBag className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span>Custom Architecture</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
                A Shopify Store Built Around How You Sell
              </h2>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                Shopify provides a hosted commerce platform for managing an online store. Development shapes that platform around your business, including page layouts, product presentation, navigation, integrations and the customer journey.
              </p>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                Before recommending features, we discuss your catalogue, customers, fulfilment process and existing systems. A small range of handmade products has different requirements from a retailer managing multiple sizes, stock locations or wholesale enquiries. These details guide the build and help avoid unnecessary complexity.
              </p>
            </div>

            {/* Right Column: Visual Platform Card + Feature Integration */}
            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-2xl border border-[#1677FF]/35 bg-[#0D162C] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
                <div className="aspect-[16/9] w-full overflow-hidden relative">
                  <img
                    src={ecommercePlatformsImg}
                    alt="Shopify Platform Architecture and Store Configuration"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-3 left-4 inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#070B14]/80 border border-white/10 text-xs font-mono text-[#00D4FF]">
                    <Zap className="w-3 h-3 text-[#00D4FF]" />
                    <span>Structured For Sales Growth</span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/40 flex items-center justify-center shrink-0">
                      <ShoppingBag className="w-5 h-5 text-[#00D4FF]" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">Commercial Alignment</h3>
                      <p className="text-xs text-[#AAB5C8]">Designed for customer clarity & operational efficiency</p>
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-xs sm:text-sm text-[#AAB5C8] pt-2">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                      <span>Intuitive collection structures matched to buyer intent</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                      <span>Frictionless mobile cart, express checkout & payment options</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                      <span>Clean inventory rules, variant matrixes & automated notifications</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: THREE KEY ARCHITECTURE PILLARS (With Relatable Visual Headers)
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Pillar 1: Branded Shopify Design and Theme Customisation */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] overflow-hidden transition-all duration-300 group flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden relative">
                <img
                  src={uiuxDesignHeroImg}
                  alt="Branded Shopify Design and Theme Customisation"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1224] via-transparent to-transparent opacity-85" />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#070B14]/80 border border-white/10 text-[10px] font-mono text-[#00D4FF]">
                  UI/UX & THEMES
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                    <Layers className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-bold text-white font-['Outfit']">
                    Branded Shopify Design and Theme Customisation
                  </h3>

                  <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                    We tailor your storefront to reflect your visual identity and make shopping straightforward. This can include homepage sections, collection layouts, product templates, navigation and supporting information pages. We discuss whether a suitable theme can meet your needs or whether additional development is justified.
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed pt-3 border-t border-white/10">
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ui-ux-design')}
                    className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                  >
                    UI and UX design
                  </button>{' '}
                  approach considers readable content, clear buttons, accessible interactions and consistent layouts across mobile, tablet and desktop.
                </p>
              </div>
            </div>

            {/* Pillar 2: Product and Collection Setup */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] overflow-hidden transition-all duration-300 group flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden relative">
                <img
                  src={retailProductVisualImg}
                  alt="Product and Collection Setup Shopify"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1224] via-transparent to-transparent opacity-85" />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#070B14]/80 border border-white/10 text-[10px] font-mono text-[#00D4FF]">
                  CATALOG & MERCHANDISING
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                    <ShoppingBag className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-bold text-white font-['Outfit']">
                    Product and Collection Setup
                  </h3>

                  <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                    Well-organised products help customers find the right option. We can assist with agreed product uploads, collections, variants, image presentation and product information. Navigation and filtering are planned around the catalogue and the capabilities of your chosen theme and apps.
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed pt-3 border-t border-white/10">
                  We also identify content your business needs to supply, such as accurate dimensions, materials, care instructions and delivery conditions. Useful details reduce uncertainty before a customer buys.
                </p>
              </div>
            </div>

            {/* Pillar 3: Payments, Shipping and Store Configuration */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] overflow-hidden transition-all duration-300 group flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden relative">
                <img
                  src={paymentsIntegrationsImg}
                  alt="Payments, Shipping and Store Configuration Shopify"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1224] via-transparent to-transparent opacity-85" />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#070B14]/80 border border-white/10 text-[10px] font-mono text-[#00D4FF]">
                  CHECKOUT & LOGISTICS
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-bold text-white font-['Outfit']">
                    Payments, Shipping and Store Configuration
                  </h3>

                  <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                    We help configure supported payment options, shipping settings and relevant store preferences within the agreed scope. Local pickup or delivery can be considered where your operations and available features support them.
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed pt-3 border-t border-white/10">
                  Your business confirms payment-provider eligibility, delivery charges, tax settings and policy wording. We test representative shopping journeys before launch, including product selection, cart behaviour and checkout.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: Shopify Redesigns, Migrations and Business Integrations
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative bg-[#050914]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
              Shopify Redesigns, Migrations and Business Integrations
            </h2>
            <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
              Strategic upgrades to modernise existing shops, migrate platforms without losing data, and connect back-office software.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Improve an Existing Shopify Website */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] overflow-hidden transition-all duration-300 group flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden relative">
                <img
                  src={redesignVisualImg}
                  alt="Improve an Existing Shopify Website"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1224] via-transparent to-transparent opacity-85" />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#070B14]/80 border border-white/10 text-[10px] font-mono text-[#00D4FF]">
                  STORE REFRESH
                </div>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-white font-['Outfit']">
                    Improve an Existing Shopify Website
                  </h3>
                  <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                    If your current store feels difficult to use, we can review its navigation, product pages, mobile experience and theme setup. Recommendations focus on identifiable problems: confusing menus, missing information, intrusive pop-ups or unnecessary steps in the buying journey.
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed pt-3 border-t border-white/10">
                  A{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('website-redesign')}
                    className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                  >
                    website redesign
                  </button>{' '}
                  can address these issues while retaining useful content and considering existing search visibility.
                </p>
              </div>
            </div>

            {/* Card 2: Move to Shopify with a Clear Migration Plan */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] overflow-hidden transition-all duration-300 group flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden relative">
                <img
                  src={migrationCodeImg}
                  alt="Move to Shopify with a Clear Migration Plan"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1224] via-transparent to-transparent opacity-85" />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#070B14]/80 border border-white/10 text-[10px] font-mono text-[#00D4FF]">
                  DATA MIGRATION
                </div>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-white font-['Outfit']">
                    Move to Shopify with a Clear Migration Plan
                  </h3>
                  <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                    Moving platforms requires careful preparation. We assess which products, customer records, content and other data can be transferred, along with limitations in the source platform and migration tools.
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed pt-3 border-t border-white/10">
                  The plan should include backups, data checks, URL mapping and redirects where supported. We also review important pages and tracking requirements. Search performance can fluctuate after migration; preparation helps manage the risks without promising that every ranking will remain unchanged.
                </p>
              </div>
            </div>

            {/* Card 3: Connect the Systems Your Store Relies On */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] overflow-hidden transition-all duration-300 group flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden relative">
                <img
                  src={apiWorkflowImg}
                  alt="Connect the Systems Your Store Relies On"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1224] via-transparent to-transparent opacity-85" />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#070B14]/80 border border-white/10 text-[10px] font-mono text-[#00D4FF]">
                  SYSTEMS INTEGRATION
                </div>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-white font-['Outfit']">
                    Connect the Systems Your Store Relies On
                  </h3>
                  <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                    We assess connections with inventory, accounting, customer management, email marketing and fulfilment tools. Depending on your requirements, this may involve a suitable app or scoped{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('api-integration')}
                      className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                    >
                      API integration
                    </button>
                    .
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed pt-3 border-t border-white/10">
                  Availability depends on the systems involved, their APIs, permissions and subscription plans. We clarify compatibility, ongoing charges and maintenance responsibilities before recommending an integration. For example, stock synchronisation needs clear rules about which system controls inventory and how failed updates are handled.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: Shopify SEO Foundations and AI Search Discoverability
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Text & Checklist */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677FF]/15 border border-[#1677FF]/35 text-[#00D4FF] text-xs font-semibold tracking-wider uppercase">
                <Search className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span>Organic Discovery & AI Search</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
                Shopify SEO Foundations and AI Search Discoverability
              </h2>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                Your store should help customers understand what you sell and help search engines discover its important pages. We plan SEO around product categories, buying intent and useful information, with natural language rather than repeated keywords.
              </p>

              <div className="p-6 rounded-2xl border border-[#1677FF]/35 bg-[#091122] space-y-3 shadow-inner">
                <p className="text-xs font-mono text-[#00D4FF] uppercase tracking-wider font-semibold">
                  Depending on the agreed scope, development and launch checks can cover:
                </p>

                <ul className="space-y-2 text-xs sm:text-sm text-[#AAB5C8]">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                    <span>Logical navigation and links between relevant products and collections.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                    <span>Descriptive page titles, meta descriptions and clear heading structures.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                    <span>Helpful product copy, image descriptions and buying information.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                    <span>Indexing settings, sitemap availability and migration redirects.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                    <span>Checks that product structured data reflects visible product information.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                    <span>Image optimisation and review of unnecessary theme or app overhead.</span>
                  </li>
                </ul>
              </div>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                Shopify's{' '}
                <a
                  href="https://help.shopify.com/en/manual/promoting-marketing/seo"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[#00D4FF] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>official SEO guidance</span>
                  <ExternalLink className="w-3 h-3" />
                </a>{' '}
                explains the platform's search optimisation options. Our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ecommerce-seo')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  E-commerce SEO services
                </button>{' '}
                can extend the work through ongoing content improvements and search-performance reviews.
              </p>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                For AI-assisted search, we prioritise accurate product details, clear business information and direct answers to genuine buying questions. Google's{' '}
                <a
                  href="https://developers.google.com/search/docs/appearance/ai-features"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[#00D4FF] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>guidance on AI search features</span>
                  <ExternalLink className="w-3 h-3" />
                </a>{' '}
                confirms that established SEO practices remain relevant. Rankings, traffic and inclusion in AI Overviews cannot be guaranteed.
              </p>
            </div>

            {/* Right Column: Visual SEO & AI Discoverability Card */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl border border-[#1677FF]/35 bg-[#0D162C] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img
                    src={ecommerceAiDiscoveryImg}
                    alt="Shopify SEO and AI Search Discoverability"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#070B14]/85 border border-[#1677FF]/40 text-[#00D4FF] text-[11px] font-mono">
                    AI SEARCH ALIGNED
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <h3 className="text-sm font-bold text-white font-['Outfit']">
                    Search Engine Visibility & LLM Recommendation Readiness
                  </h3>
                  <p className="text-xs text-[#AAB5C8] leading-relaxed">
                    Stores engineered with clean semantic HTML, structured product metadata, and schema markup that modern search engines and AI assistants can index cleanly.
                  </p>
                  <div className="space-y-1.5 pt-1 text-xs">
                    <div className="flex items-center justify-between text-[#AAB5C8]">
                      <span>Product Schema (JSON-LD)</span>
                      <span className="text-[#00D4FF] font-mono font-semibold">Configured</span>
                    </div>
                    <div className="flex items-center justify-between text-[#AAB5C8]">
                      <span>Mobile Speed Core Web Vitals</span>
                      <span className="text-[#00D4FF] font-mono font-semibold">Optimised</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: Mobile Performance and Ongoing Store Support
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative bg-[#050914]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Text */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677FF]/15 border border-[#1677FF]/35 text-[#00D4FF] text-xs font-semibold tracking-wider uppercase">
                <Gauge className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span>Speed & Longevity</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
                Mobile Performance and Ongoing Store Support
              </h2>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                Large images, unnecessary scripts and overlapping apps can make a store harder to use. We review these factors within the build and explain compromises between additional features and page performance. Our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-speed-optimisation')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  website speed optimisation
                </button>{' '}
                service can support further investigation where needed.
              </p>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                After launch, your store will continue to change as you add products, run promotions and update connected tools. We can discuss an ongoing support scope covering agreed improvements, troubleshooting and periodic checks. It helps to nominate who manages product accuracy, app subscriptions and staff access, so routine responsibilities remain clear as the business grows.
              </p>
            </div>

            {/* Right Column: Visual Performance Card */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl border border-[#1677FF]/35 bg-[#0D162C] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img
                    src={mobileSpeedImg}
                    alt="Mobile Performance and Ongoing Store Support Diagnostics"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#070B14]/85 border border-[#1677FF]/40 text-[#00D4FF] text-[11px] font-mono">
                    CORE WEB VITALS
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[#00D4FF]">MOBILE SPEED BENCHMARK</span>
                    <span className="text-xs font-mono text-emerald-400 font-bold">GRADE A+</span>
                  </div>
                  <p className="text-xs text-[#AAB5C8] leading-relaxed">
                    Lightweight themes with lazy-loaded media assets, optimised third-party app scripts, and continuous stability checks.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: Our Shopify Website Development Process
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
              Our Shopify Website Development Process
            </h2>
            <p className="text-sm text-[#AAB5C8]">
              A structured 3-stage delivery model from concept and catalog scoping through to launch and staff handover.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-3 relative transition-all duration-300">
              <span className="text-xs font-mono font-bold text-[#00D4FF] px-2.5 py-1 rounded-md bg-[#1677FF]/20 border border-[#00D4FF]/30 inline-block">
                STAGE 01
              </span>
              <h3 className="text-base font-bold text-white font-['Outfit']">
                1. Understand Your Business and Define the Scope
              </h3>
              <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                We discuss your audience, catalogue, brand assets, current website and essential features. The proposal identifies deliverables, responsibilities, exclusions and third-party costs so you can assess the project clearly.
              </p>
            </div>

            {/* Step 2 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-3 relative transition-all duration-300">
              <span className="text-xs font-mono font-bold text-[#00D4FF] px-2.5 py-1 rounded-md bg-[#1677FF]/20 border border-[#00D4FF]/30 inline-block">
                STAGE 02
              </span>
              <h3 className="text-base font-bold text-white font-['Outfit']">
                2. Plan and Build the Shopping Experience
              </h3>
              <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                We map the main pages and customer journeys, then develop the agreed design and functionality. Your feedback helps confirm that product presentation and store behaviour suit the way your business operates.
              </p>
            </div>

            {/* Step 3 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-3 relative transition-all duration-300">
              <span className="text-xs font-mono font-bold text-[#00D4FF] px-2.5 py-1 rounded-md bg-[#1677FF]/20 border border-[#00D4FF]/30 inline-block">
                STAGE 03
              </span>
              <h3 className="text-base font-bold text-white font-['Outfit']">
                3. Test, Launch and Provide Handover
              </h3>
              <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                Before launch, we review agreed devices, key links, forms, product options and purchase flows. We coordinate domain and launch requirements, explain everyday store management and confirm any ongoing support arrangements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8: Why Choose Chine Digital for Your Shopify Project?
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative bg-[#050914]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Text */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677FF]/15 border border-[#1677FF]/35 text-[#00D4FF] text-xs font-semibold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span>The Chine Digital Advantage</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
                Why Choose Chine Digital for Your Shopify Project?
              </h2>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                Chine Digital is a Gold Coast-based web design and digital technology agency. We bring website development, SEO, digital marketing and business integration services into the same project conversation, helping you consider how your store will operate and attract customers after launch.
              </p>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                Our approach centres on understanding your requirements, explaining practical options and keeping the scope clear. We discuss the features your business needs now and which additions can wait until there is a stronger business case.
              </p>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                Learn more{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  about Chine Digital
                </button>
                , or ask us to discuss relevant examples and the specific work involved. We support Gold Coast businesses and work remotely with clients across Australia.
              </p>
            </div>

            {/* Right Column: Visual Agency HQ Card */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl border border-[#1677FF]/35 bg-[#0D162C] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img
                    src={agencyHqImg}
                    alt="Chine Digital Agency Gold Coast HQ"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#070B14]/85 border border-[#1677FF]/40 text-[#00D4FF] text-[10.5px] font-mono">
                    GOLD COAST, QLD
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="text-sm font-bold text-white font-['Outfit']">
                    Direct Line to Senior Digital Engineers
                  </h3>
                  <p className="text-xs text-[#AAB5C8] leading-relaxed">
                    No middlemen or offshore outsourcing layers. You collaborate directly with experienced Australian developers, UX designers, and E-commerce specialists.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 9: Shopify Website Development FAQs
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
              Shopify Website Development FAQs
            </h2>
            <p className="text-sm text-[#AAB5C8]">
              Clear answers to common questions about costs, migrations, platform capabilities and ongoing support.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {/* FAQ 1 */}
            <div className="rounded-2xl border border-white/10 bg-[#0A1224] overflow-hidden transition-colors">
              <button
                type="button"
                onClick={() => toggleFaq(0)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors"
              >
                <span className="text-base font-bold text-white font-['Outfit']">
                  How much does Shopify website development cost?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#00D4FF] shrink-0 transition-transform duration-300 ${
                    openFaqIndex === 0 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 0 && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#AAB5C8] leading-relaxed border-t border-white/5">
                  Costs depend on whether you need a tailored theme setup, custom Liquid development, product migration, systems integration or advanced features. After an initial discussion about your catalogue and requirements, we provide a proposal outlining scope, deliverables and associated third-party fees such as Shopify plans and app subscriptions.
                </div>
              )}
            </div>

            {/* FAQ 2 */}
            <div className="rounded-2xl border border-white/10 bg-[#0A1224] overflow-hidden transition-colors">
              <button
                type="button"
                onClick={() => toggleFaq(1)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors"
              >
                <span className="text-base font-bold text-white font-['Outfit']">
                  Can you migrate our existing store from WooCommerce, Magento or another platform to Shopify?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#00D4FF] shrink-0 transition-transform duration-300 ${
                    openFaqIndex === 1 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 1 && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#AAB5C8] leading-relaxed border-t border-white/5">
                  Yes. We plan migrations by reviewing your products, categories, customer data, order history and URL structures. We map redirects to protect existing search visibility where practical, and test checkout, payment gateways and transactional emails before your new Shopify store launches.
                </div>
              )}
            </div>

            {/* FAQ 3 */}
            <div className="rounded-2xl border border-white/10 bg-[#0A1224] overflow-hidden transition-colors">
              <button
                type="button"
                onClick={() => toggleFaq(2)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors"
              >
                <span className="text-base font-bold text-white font-['Outfit']">
                  Can you integrate Shopify with our inventory, POS or accounting systems?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#00D4FF] shrink-0 transition-transform duration-300 ${
                    openFaqIndex === 2 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 2 && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#AAB5C8] leading-relaxed border-t border-white/5">
                  We assess integration options based on the software your business uses, such as Xero, MYOB, POS systems, inventory management platforms and shipping providers. Depending on your setup, this may use official Shopify apps, custom middleware or scoped API connections.
                </div>
              )}
            </div>

            {/* FAQ 4 */}
            <div className="rounded-2xl border border-white/10 bg-[#0A1224] overflow-hidden transition-colors">
              <button
                type="button"
                onClick={() => toggleFaq(3)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors"
              >
                <span className="text-base font-bold text-white font-['Outfit']">
                  Will our Shopify website be optimised for search engines?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#00D4FF] shrink-0 transition-transform duration-300 ${
                    openFaqIndex === 3 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 3 && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#AAB5C8] leading-relaxed border-t border-white/5">
                  Every Shopify project we build includes SEO foundations: descriptive page titles, meta descriptions, search-friendly URL handles, structured data where supported, collection linking and mobile-friendly layouts. We also advise on content strategies and offer ongoing E-commerce SEO services for businesses seeking continued growth.
                </div>
              )}
            </div>

            {/* FAQ 5 */}
            <div className="rounded-2xl border border-white/10 bg-[#0A1224] overflow-hidden transition-colors">
              <button
                type="button"
                onClick={() => toggleFaq(4)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors"
              >
                <span className="text-base font-bold text-white font-['Outfit']">
                  What ongoing costs should we expect with a Shopify store?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#00D4FF] shrink-0 transition-transform duration-300 ${
                    openFaqIndex === 4 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 4 && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#AAB5C8] leading-relaxed border-t border-white/5">
                  Shopify charges an ongoing subscription fee based on your chosen plan, plus transaction fees if you do not use Shopify Payments. Additional costs can include paid apps for specific features, domain renewal, third-party integration subscriptions and payment provider charges. We outline anticipated ongoing costs during project planning.
                </div>
              )}
            </div>

            {/* FAQ 6 */}
            <div className="rounded-2xl border border-white/10 bg-[#0A1224] overflow-hidden transition-colors">
              <button
                type="button"
                onClick={() => toggleFaq(5)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors"
              >
                <span className="text-base font-bold text-white font-['Outfit']">
                  Do you build custom E-commerce websites outside of Shopify?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#00D4FF] shrink-0 transition-transform duration-300 ${
                    openFaqIndex === 5 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 5 && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#AAB5C8] leading-relaxed border-t border-white/5">
                  Yes. We also develop custom E-commerce solutions and WooCommerce websites for businesses whose operational or technical requirements are better suited to other platforms. Visit our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('custom-ecommerce-development')}
                    className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                  >
                    custom E-commerce development
                  </button>{' '}
                  page to compare approaches.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 10: Let's Plan Your Shopify Website (Final CTA Banner)
         ========================================================================= */}
      <section className="py-20 border-b border-white/10 relative overflow-hidden bg-gradient-to-b from-[#070B14] to-[#0A1224]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(22,119,255,0.15),transparent_70%)]"
        />

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677FF]/15 border border-[#1677FF]/35 text-[#00D4FF] text-xs font-semibold tracking-wider uppercase">
            <Zap className="w-3.5 h-3.5" />
            <span>Ready To Launch or Scale</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-['Outfit']">
            Let's Plan Your Shopify Website
          </h2>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
            Discuss your online store with our Gold Coast development team. We will review your catalogue, integrations and timeline to provide a clear, practical proposal.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="chine-btn-primary px-7 py-4 rounded-xl font-semibold text-xs tracking-wide text-white inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_24px_rgba(22,119,255,0.4)] hover:scale-[1.02] transition-transform"
            >
              <span>Request a Shopify Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
              className="px-6 py-4 rounded-xl bg-[#0D162C] hover:bg-[#121F3D] border border-[#1677FF]/35 text-white hover:text-[#00D4FF] font-semibold text-xs tracking-wide transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#00D4FF]" />
              <span>Call {BRAND_INFO.phone}</span>
            </a>

            <button
              type="button"
              onClick={onOpenEstimator}
              className="px-6 py-4 rounded-xl bg-transparent hover:bg-white/5 border border-white/10 text-white font-semibold text-xs tracking-wide transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Instant Scope Estimator</span>
              <ArrowRight className="w-4 h-4 text-[#00D4FF]" />
            </button>
          </div>
        </div>
      </section>
    </article>
  );
};
