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
  TrendingUp,
  Search,
  Gauge,
  Smartphone,
  RefreshCw,
  Code2,
  Database,
  BarChart3,
  Bot,
  CreditCard,
  Truck,
  Filter,
  Package,
  Receipt,
  Network,
} from 'lucide-react';
import { BRAND_INFO } from '../data/chineContent';
import { PageRoute } from '../types';

// High-resolution relatable images for E-commerce website design
import customEcomHeroImg from '../assets/images/custom-ecommerce-development-hero-architecture.webp';
import retailBoutiqueImg from '../assets/images/retail-industry-website-design-boutique-goldcoast.webp';
import retailEcommerce3dImg from '../assets/images/retail-industry-website-design-3d-ecommerce-suite.webp';
import agencyHqImg from '../assets/images/about-goldcoast-agency-hq.webp';
import shopifyShowcaseImg from '../assets/images/retail-industry-website-design-web-hero-3d.webp';
import wooCommerceImg from '../assets/images/wordpress-website-development-woocommerce-dashboard.webp';
import customCodeImg from '../assets/images/custom-ecommerce-development-code-craft.webp';
import redesignMigrationImg from '../assets/images/website-redesign-hero.webp';
import ecommerceAiDiscoveryImg from '../assets/images/ecommerce-seo-ai-discovery.webp';
import industrySolutionsImg from '../assets/images/retail-industry-website-design-3d-seo-growth-hub.webp';
import goldCoastSkylineImg from '../assets/images/industries-we-service-gc-skyline.webp';
import hostingMaintenanceImg from '../assets/images/services-cloud-hosting.webp';

interface EcommerceWebsiteDesignPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const EcommerceWebsiteDesignPage: React.FC<
  EcommerceWebsiteDesignPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inject comprehensive Schema.org JSON-LD (Service, BreadcrumbList, FAQPage)
  useEffect(() => {
    const scriptId = 'ecommerce-website-design-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/ecommerce-website-design-gold-coast/#service',
          name: 'E-commerce Website Design Gold Coast',
          serviceType: 'E-commerce Website Design & Online Store Development',
          url: 'https://chinedigital.com.au/ecommerce-website-design-gold-coast/',
          description:
            'Gold Coast E-commerce website design by Chine Digital. Shopify, WooCommerce and custom online stores built to rank, convert and grow. Request a quote today.',
          provider: {
            '@type': 'LocalBusiness',
            name: 'Chine Digital',
            url: 'https://chinedigital.com.au/',
            telephone: '+61485921955',
            email: 'admin@chinedigital.com.au',
            foundingDate: '2017',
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
            'Helensvale',
            'Coomera',
            'Coolangatta',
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
              name: 'E-commerce Website Design',
              item: 'https://chinedigital.com.au/ecommerce-website-design-gold-coast/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How much does an E-commerce website cost on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Cost depends on your platform, number of products, custom features and integrations. A simple Shopify store costs less than a custom-built platform with trade pricing or ERP connections. Chine Digital provides a clear, itemised quote after understanding your requirements.',
              },
            },
            {
              '@type': 'Question',
              name: 'How long does it take to build an online store?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Timelines vary with scope, product numbers and how quickly content is ready. A smaller store is generally faster than a complex custom build. We give you a realistic timeline during planning so you know what to expect.',
              },
            },
            {
              '@type': 'Question',
              name: 'Should I choose Shopify or WooCommerce?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Shopify suits businesses wanting a simple, hosted platform with minimal technical upkeep. WooCommerce suits businesses wanting full ownership, flexibility and strong content marketing on WordPress. We recommend the right option after reviewing your products and goals.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will my E-commerce website rank on Google?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Every store we build follows Google\'s ecommerce best practices, including clean site structure, product structured data and fast loading. Rankings also depend on competition, content and ongoing work, which is why many clients add SEO Gold Coast services after launch.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you help my store appear in Google AI Overviews?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No agency can guarantee placement in AI Overviews. We improve your chances by building helpful, well-structured content, accurate product data and strong technical foundations, which Google says matter for its AI features.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you redesign or migrate my existing online store?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We redesign existing stores and migrate between platforms, such as WooCommerce to Shopify, while setting up redirects to protect your search visibility and customer data.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you only work with Gold Coast businesses?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Our team is based on the Gold Coast and most of our clients are local, but we design and develop E-commerce websites for businesses Australia-wide.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you market my online store after launch?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We offer digital marketing on the Gold Coast, including SEO, Google Ads and social media. For more answers, visit our FAQs page or read our blog.',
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
          HERO & INTRO SECTION (Directly Below Banner)
         ========================================================================= */}
      <section className="relative pt-8 pb-16 lg:pt-10 lg:pb-20 border-b border-white/10 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Tagline, H2, Intro Copy, CTAs, Trust Line */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677FF]/15 border border-[#1677FF]/35 text-[#00D4FF] text-xs font-semibold tracking-wider uppercase">
                <ShoppingBag className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span>Online stores built to be found, trusted and chosen.</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit'] leading-[1.2]">
                Custom Shopify, WooCommerce and Bespoke E-commerce Websites for Gold Coast Businesses
              </h2>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                Chine Digital designs and develops E-commerce websites for Gold Coast businesses that want to sell more online. Since 2017, our Gold Coast team has built fast, secure and search-ready online stores on Shopify, WooCommerce and custom PHP platforms. Every store is planned around how your customers shop, so it is easy to browse, simple to buy from and built to rank in Google and AI search.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="chine-btn-primary px-6 py-3.5 rounded-xl font-semibold text-xs tracking-wide text-white inline-flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] transition-transform duration-200 shadow-[0_0_24px_rgba(22,119,255,0.4)]"
                >
                  <span>Get an E-commerce Quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="px-5 py-3.5 rounded-xl bg-[#0D162C] hover:bg-[#121F3D] border border-[#1677FF]/35 text-white hover:text-[#00D4FF] font-semibold text-xs tracking-wide transition-all duration-200 inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>View Our Work</span>
                  <ArrowRight className="w-4 h-4 text-[#00D4FF]" />
                </button>
              </div>

              {/* Trust line under buttons */}
              <div className="pt-2 flex items-center gap-2 text-xs font-mono text-[#AAB5C8]/80">
                <ShieldCheck className="w-4 h-4 text-[#00D4FF]" />
                <span>Gold Coast based · Established 2017 · Call </span>
                <a
                  href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                  className="text-white hover:text-[#00D4FF] font-semibold underline decoration-[#00D4FF]/40 underline-offset-2 transition-colors"
                >
                  {BRAND_INFO.phone}
                </a>
              </div>
            </div>

            {/* Right Column: Hero Visual Studio Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-[#1677FF]/35 bg-[#0D162C]/90 backdrop-blur-xl shadow-[0_24px_64px_-12px_rgba(0,0,0,0.9)] group">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img
                    src={customEcomHeroImg}
                    alt="E-commerce Website Design Gold Coast Studio"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent opacity-80" />

                  {/* High-Tech Overlay Badges */}
                  <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#070B14]/85 border border-[#00D4FF]/40 text-[#00D4FF] text-[11px] font-mono font-semibold backdrop-blur-md">
                    <Sparkles className="w-3 h-3" />
                    <span>Gold Coast Commerce Lab</span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-[#070B14]/80 border border-white/10 backdrop-blur-md flex items-center justify-between text-xs">
                    <span className="text-white font-medium">Shopify · WooCommerce · Bespoke PHP</span>
                    <span className="text-[#00D4FF] font-mono">Est. 2017</span>
                  </div>
                </div>

                <div className="p-5 border-t border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-[#00D4FF]">
                    <span>HIGH-CONVERTING STOREFRONTS</span>
                    <span>SEARCH READY</span>
                  </div>
                  <p className="text-xs text-white font-semibold">
                    Engineered to earn customer trust, drive sales across Australia, and rank in Google & AI Search.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 1: What Is E-commerce Website Design?
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Text */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677FF]/15 border border-[#1677FF]/35 text-[#00D4FF] text-xs font-semibold tracking-wider uppercase">
                <Globe className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span>Foundational Principles</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
                What Is E-commerce Website Design?
              </h2>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                E-commerce website design is the planning, design and development of a website that lets customers browse, compare and buy products online. A well-designed online store combines clear product pages, secure checkout, mobile-friendly layouts, fast loading and search engine optimisation, so shoppers can find you on Google and complete a purchase without friction.
              </p>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                For Gold Coast businesses, a good E-commerce website does more than look professional. It works as a 24/7 sales channel that reaches local shoppers in Southport, Robina and Burleigh Heads as easily as customers in Sydney, Melbourne or Perth.
              </p>
            </div>

            {/* Right Column: Visual Card */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl border border-[#1677FF]/35 bg-[#0D162C] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img
                    src={retailBoutiqueImg}
                    alt="Gold Coast Retail and E-commerce Experience"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#070B14]/85 border border-[#1677FF]/40 text-[#00D4FF] text-[10.5px] font-mono">
                    24/7 DIGITAL STOREFRONT
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="text-sm font-bold text-white font-['Outfit']">
                    Frictionless Shopping From Discovery to Delivery
                  </h3>
                  <p className="text-xs text-[#AAB5C8] leading-relaxed">
                    Designed to transform casual visitors into loyal repeat customers across mobile, tablet, and desktop devices.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: Why Online Selling Matters for Gold Coast Businesses
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative bg-[#050914]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Text */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677FF]/15 border border-[#1677FF]/35 text-[#00D4FF] text-xs font-semibold tracking-wider uppercase">
                <TrendingUp className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span>National Market Growth</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
                Why Online Selling Matters for Gold Coast Businesses
              </h2>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                Australians are buying online more than ever. According to the{' '}
                <a
                  href="https://auspost.com.au/business/grow-your-business/ecommerce-reports"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[#00D4FF] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>Australia Post E-commerce Report 2026</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                , Australians spent a record $82.6 billion online in 2025, up 14% on the previous year, with 9.8 million households shopping online.
              </p>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                That demand is an opportunity for local retailers, makers, wholesalers and service businesses. It also means competition is tougher. Shoppers compare quickly and leave slow or confusing stores. Your website needs to earn trust in seconds and make buying easy on any device.
              </p>
            </div>

            {/* Right Column: Visual Metrics Card */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl border border-[#1677FF]/35 bg-[#0D162C] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img
                    src={retailEcommerce3dImg}
                    alt="Australian E-commerce Statistics and Growth"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-3 left-4 right-4 p-3 rounded-xl bg-[#070B14]/85 border border-white/10 backdrop-blur-md">
                    <div className="text-xs font-mono text-[#00D4FF]">$82.6B ONLINE COMMERCE</div>
                    <div className="text-xs text-white font-semibold">9.8 Million Australian Households Shopping Online</div>
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="text-sm font-bold text-white font-['Outfit']">
                    Turn Demand into Measurable Revenue
                  </h3>
                  <p className="text-xs text-[#AAB5C8] leading-relaxed">
                    Fast, secure shopping architectures that give local Queensland businesses a decisive competitive advantage.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: Why Gold Coast Businesses Choose Chine Digital
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677FF]/15 border border-[#1677FF]/35 text-[#00D4FF] text-xs font-semibold tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span>The Chine Digital Standard</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
                Why Gold Coast Businesses Choose Chine Digital
              </h2>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                Chine Digital is a Gold Coast web design and digital technology agency established in 2017. We bring design, development, SEO and automation under one roof, so your online store is built properly from the start. You can read more{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  about us
                </button>
                .
              </p>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl border border-[#1677FF]/35 bg-[#0D162C] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
                <div className="aspect-[16/9] w-full overflow-hidden relative">
                  <img
                    src={agencyHqImg}
                    alt="Chine Digital Agency Gold Coast HQ"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-[#070B14]/80 border border-white/10 text-[10px] font-mono text-[#00D4FF]">
                    GOLD COAST, QLD
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Core Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-3 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white font-['Outfit']">
                Local team, direct contact.
              </h3>
              <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                You work with people based on the Gold Coast who understand local customers and seasonal trade.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-3 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white font-['Outfit']">
                Platform-neutral advice.
              </h3>
              <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                We recommend Shopify, WooCommerce or a custom build based on your products, budget and growth plans, not on what is easiest for us.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-3 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                <Search className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white font-['Outfit']">
                SEO built in, not bolted on.
              </h3>
              <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                Site structure, page speed and product data are planned for Google from day one.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-3 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white font-['Outfit']">
                One partner after launch.
              </h3>
              <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                Hosting, maintenance, marketing and AI automation are available from the same team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: Our E-commerce Website Design Services
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative bg-[#050914]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
              Our E-commerce Website Design Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Service 1: Shopify */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] overflow-hidden transition-all duration-300 group flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden relative">
                <img
                  src={shopifyShowcaseImg}
                  alt="Shopify Store Design and Development Gold Coast"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1224] via-transparent to-transparent opacity-85" />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#070B14]/80 border border-white/10 text-[10px] font-mono text-[#00D4FF]">
                  SHOPIFY EXPERTS
                </div>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-white font-['Outfit']">
                    Shopify Store Design and Development
                  </h3>
                  <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                    Shopify suits brands that want a reliable, easy-to-manage platform with built-in hosting and security. We design custom Shopify themes, set up products, collections, payments and shipping, and configure apps you actually need. Learn more about our{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('shopify-website-development')}
                      className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                    >
                      Shopify website development
                    </button>
                    .
                  </p>
                </div>
              </div>
            </div>

            {/* Service 2: WooCommerce */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] overflow-hidden transition-all duration-300 group flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden relative">
                <img
                  src={wooCommerceImg}
                  alt="WooCommerce and WordPress E-commerce"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1224] via-transparent to-transparent opacity-85" />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#070B14]/80 border border-white/10 text-[10px] font-mono text-[#00D4FF]">
                  WOOCOMMERCE
                </div>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-white font-['Outfit']">
                    WooCommerce and WordPress E-commerce
                  </h3>
                  <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                    WooCommerce gives you full ownership and flexibility on WordPress. It is a strong fit if content, blogging and SEO are central to how you sell. See our{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('wordpress-website-development')}
                      className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                    >
                      WordPress website development
                    </button>{' '}
                    services.
                  </p>
                </div>
              </div>
            </div>

            {/* Service 3: Custom E-commerce */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] overflow-hidden transition-all duration-300 group flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden relative">
                <img
                  src={customCodeImg}
                  alt="Custom E-commerce Development Gold Coast"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1224] via-transparent to-transparent opacity-85" />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#070B14]/80 border border-white/10 text-[10px] font-mono text-[#00D4FF]">
                  BESPOKE CODE
                </div>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-white font-['Outfit']">
                    Custom E-commerce Development
                  </h3>
                  <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                    Some businesses outgrow off-the-shelf platforms. Trade pricing, complex product configurators, subscriptions or ERP connections may need a bespoke solution. Our developers build tailored stores using{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('php-website-development')}
                      className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                    >
                      PHP website development
                    </button>{' '}
                    and modern frameworks. Explore{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('custom-ecommerce-development')}
                      className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                    >
                      custom E-commerce development
                    </button>
                    .
                  </p>
                </div>
              </div>
            </div>

            {/* Service 4: Redesign & Migration */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] overflow-hidden transition-all duration-300 group flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden relative">
                <img
                  src={redesignMigrationImg}
                  alt="E-commerce Redesign and Platform Migration"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1224] via-transparent to-transparent opacity-85" />
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-[#070B14]/80 border border-white/10 text-[10px] font-mono text-[#00D4FF]">
                  MIGRATIONS
                </div>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-white font-['Outfit']">
                    E-commerce Redesign and Platform Migration
                  </h3>
                  <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                    If your current store is slow, dated or hard to manage, we can redesign it or migrate it to a better platform while protecting your products, customer data and search rankings. See our{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('website-redesign')}
                      className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                    >
                      website redesign
                    </button>{' '}
                    service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: Features Built Into Every Online Store
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
              Features Built Into Every Online Store
            </h2>
            <p className="text-sm text-[#AAB5C8]">
              Standard engineering inclusions engineered into every Chine Digital online store.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-3 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                <Smartphone className="w-5 h-5" />
              </div>
              <p className="text-sm text-white font-medium leading-relaxed">
                Mobile-first, responsive design with clear{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ui-ux-design')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  UI/UX design
                </button>
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-3 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                <Gauge className="w-5 h-5" />
              </div>
              <p className="text-sm text-white font-medium leading-relaxed">
                Fast-loading pages through{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-speed-optimisation')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  website speed optimisation
                </button>
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-3 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                <CreditCard className="w-5 h-5" />
              </div>
              <p className="text-sm text-white font-medium leading-relaxed">
                Secure checkout with popular Australian payment options
              </p>
            </div>

            {/* Feature 4 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-3 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                <Truck className="w-5 h-5" />
              </div>
              <p className="text-sm text-white font-medium leading-relaxed">
                Shipping rules, delivery zones and click-and-collect where needed
              </p>
            </div>

            {/* Feature 5 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-3 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                <Filter className="w-5 h-5" />
              </div>
              <p className="text-sm text-white font-medium leading-relaxed">
                Product filtering, search and category navigation
              </p>
            </div>

            {/* Feature 6 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-3 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                <Package className="w-5 h-5" />
              </div>
              <p className="text-sm text-white font-medium leading-relaxed">
                Inventory, order and customer management
              </p>
            </div>

            {/* Feature 7 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-3 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                <Receipt className="w-5 h-5" />
              </div>
              <p className="text-sm text-white font-medium leading-relaxed">
                GST-ready pricing and invoicing setup
              </p>
            </div>

            {/* Feature 8 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-3 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                <Search className="w-5 h-5" />
              </div>
              <p className="text-sm text-white font-medium leading-relaxed">
                Product schema, clean URLs and an XML sitemap for Google
              </p>
            </div>

            {/* Feature 9 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-3 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#1677FF]/20 border border-[#00D4FF]/30 flex items-center justify-center text-[#00D4FF]">
                <Network className="w-5 h-5" />
              </div>
              <p className="text-sm text-white font-medium leading-relaxed">
                Integrations with accounting, CRM and marketing tools via{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('api-integration')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  API integration
                </button>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: E-commerce Websites Designed for Google Search and AI Overviews
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative bg-[#050914]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Text */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677FF]/15 border border-[#1677FF]/35 text-[#00D4FF] text-xs font-semibold tracking-wider uppercase">
                <Search className="w-3.5 h-3.5 text-[#00D4FF]" />
                <span>Search Discoverability</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
                E-commerce Websites Designed for Google Search and AI Overviews
              </h2>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                A beautiful store earns nothing if customers cannot find it. We build every E-commerce website around Google's published guidance, including its{' '}
                <a
                  href="https://developers.google.com/search/docs/specialty/ecommerce"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[#00D4FF] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>best practices for ecommerce sites in Google Search</span>
                  <ExternalLink className="w-3 h-3" />
                </a>{' '}
                and{' '}
                <a
                  href="https://developers.google.com/search/docs/appearance/structured-data/product"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[#00D4FF] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>Product structured data</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                .
              </p>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                That means logical category structures, descriptive product content, structured data, fast page experience and helpful, people-first copy. Google has stated that the same fundamentals apply to its{' '}
                <a
                  href="https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-[#00D4FF] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>AI search features</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                , including AI Overviews.
              </p>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                To grow visibility after launch, combine your store with{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ecommerce-seo')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  E-commerce SEO
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-solutions')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  AI search optimisation
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('local-seo')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  local SEO on the Gold Coast
                </button>
                . If you have a physical shopfront,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('google-business-profile')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  Google Business Profile optimisation
                </button>{' '}
                helps local shoppers find you too.
              </p>
            </div>

            {/* Right Column: Visual Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl border border-[#1677FF]/35 bg-[#0D162C] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img
                    src={ecommerceAiDiscoveryImg}
                    alt="E-commerce Search Engine Optimisation and AI Overviews"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#070B14]/85 border border-[#1677FF]/40 text-[#00D4FF] text-[11px] font-mono">
                    AI SEARCH ALIGNED
                  </div>
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="text-sm font-bold text-white font-['Outfit']">
                    Organic Product Visibility That Scales
                  </h3>
                  <p className="text-xs text-[#AAB5C8] leading-relaxed">
                    Product schema, fast crawl budgets, and content structure built to rank on traditional Google Search and emerging AI Overviews.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: Shopify vs WooCommerce vs Custom: Which Is Right for You?
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
              Shopify vs WooCommerce vs Custom: Which Is Right for You?
            </h2>
          </div>

          <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl border border-[#1677FF]/35 bg-[#0A1224] shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-[#0D162C]">
                    <th className="p-4 sm:p-5 font-bold text-white font-['Outfit']">Platform</th>
                    <th className="p-4 sm:p-5 font-bold text-white font-['Outfit']">Best for</th>
                    <th className="p-4 sm:p-5 font-bold text-white font-['Outfit']">Things to consider</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-[#AAB5C8]">
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-white">Shopify</td>
                    <td className="p-4 sm:p-5">Retail brands wanting simplicity, hosted security and fast setup</td>
                    <td className="p-4 sm:p-5">Monthly subscription and app costs; less control over core code</td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-white">WooCommerce</td>
                    <td className="p-4 sm:p-5">Content-led brands that want ownership and SEO flexibility</td>
                    <td className="p-4 sm:p-5">Needs reliable hosting and regular maintenance</td>
                  </tr>
                  <tr className="hover:bg-white/5 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-white">Custom build</td>
                    <td className="p-4 sm:p-5">Complex pricing, B2B, integrations or unique workflows</td>
                    <td className="p-4 sm:p-5">Higher upfront investment; built exactly to your requirements</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-5 border-t border-white/10 bg-[#081020] text-center text-xs sm:text-sm text-[#AAB5C8]">
              Not sure which fits? We will talk through your products, budget and goals and recommend the most practical option.
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8: Our E-commerce Website Design Process (Design with Graphic, NOT Image)
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative bg-[#050914]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677FF]/15 border border-[#1677FF]/35 text-[#00D4FF] text-xs font-semibold tracking-wider uppercase">
              <Zap className="w-3.5 h-3.5 text-[#00D4FF]" />
              <span>Structured 7-Stage Delivery</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
              Our E-commerce Website Design Process
            </h2>
          </div>

          {/* High-Tech Vector Graphic Pipeline (NO photos as requested) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-4 relative transition-all duration-300 group">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#00D4FF] px-2.5 py-1 rounded-md bg-[#1677FF]/20 border border-[#00D4FF]/30">
                  STEP 01
                </span>
                <Search className="w-5 h-5 text-[#00D4FF]/50 group-hover:text-[#00D4FF] transition-colors" />
              </div>
              <h3 className="text-base font-bold text-white font-['Outfit']">
                Discovery.
              </h3>
              <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                We learn about your products, customers, competitors and goals.
              </p>
            </div>

            {/* Step 2 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-4 relative transition-all duration-300 group">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#00D4FF] px-2.5 py-1 rounded-md bg-[#1677FF]/20 border border-[#00D4FF]/30">
                  STEP 02
                </span>
                <Layers className="w-5 h-5 text-[#00D4FF]/50 group-hover:text-[#00D4FF] transition-colors" />
              </div>
              <h3 className="text-base font-bold text-white font-['Outfit']">
                Planning.
              </h3>
              <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                We map site structure, categories, features and keyword targets.
              </p>
            </div>

            {/* Step 3 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-4 relative transition-all duration-300 group">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#00D4FF] px-2.5 py-1 rounded-md bg-[#1677FF]/20 border border-[#00D4FF]/30">
                  STEP 03
                </span>
                <Sparkles className="w-5 h-5 text-[#00D4FF]/50 group-hover:text-[#00D4FF] transition-colors" />
              </div>
              <h3 className="text-base font-bold text-white font-['Outfit']">
                Design.
              </h3>
              <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                We create a custom look that reflects your brand and guides shoppers to buy.
              </p>
            </div>

            {/* Step 4 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-4 relative transition-all duration-300 group">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#00D4FF] px-2.5 py-1 rounded-md bg-[#1677FF]/20 border border-[#00D4FF]/30">
                  STEP 04
                </span>
                <Code2 className="w-5 h-5 text-[#00D4FF]/50 group-hover:text-[#00D4FF] transition-colors" />
              </div>
              <h3 className="text-base font-bold text-white font-['Outfit']">
                Development.
              </h3>
              <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                We build the store, add products, set up payments, shipping and integrations.
              </p>
            </div>

            {/* Step 5 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-4 relative transition-all duration-300 group">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#00D4FF] px-2.5 py-1 rounded-md bg-[#1677FF]/20 border border-[#00D4FF]/30">
                  STEP 05
                </span>
                <Gauge className="w-5 h-5 text-[#00D4FF]/50 group-hover:text-[#00D4FF] transition-colors" />
              </div>
              <h3 className="text-base font-bold text-white font-['Outfit']">
                Testing.
              </h3>
              <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                We check speed, mobile layouts, checkout and tracking before launch.
              </p>
            </div>

            {/* Step 6 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-4 relative transition-all duration-300 group">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#00D4FF] px-2.5 py-1 rounded-md bg-[#1677FF]/20 border border-[#00D4FF]/30">
                  STEP 06
                </span>
                <CheckCircle2 className="w-5 h-5 text-[#00D4FF]/50 group-hover:text-[#00D4FF] transition-colors" />
              </div>
              <h3 className="text-base font-bold text-white font-['Outfit']">
                Launch and training.
              </h3>
              <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                We go live and show your team how to manage orders and products.
              </p>
            </div>

            {/* Step 7 */}
            <div className="rounded-2xl border border-white/10 hover:border-[#00D4FF]/40 bg-[#0A1224] p-6 space-y-4 relative transition-all duration-300 group md:col-span-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#00D4FF] px-2.5 py-1 rounded-md bg-[#1677FF]/20 border border-[#00D4FF]/30">
                  STEP 07
                </span>
                <TrendingUp className="w-5 h-5 text-[#00D4FF]/50 group-hover:text-[#00D4FF] transition-colors" />
              </div>
              <h3 className="text-base font-bold text-white font-['Outfit']">
                Growth.
              </h3>
              <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed">
                We support you with SEO, marketing and ongoing improvements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 9: E-commerce Solutions for Every Industry
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Text */}
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
                E-commerce Solutions for Every Industry
              </h2>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                We design online stores for{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('industries-retail')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  retail
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('industries-fitness')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  fitness
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('industries-tourism')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  tourism
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('industries-restaurant')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  restaurants
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('industries-healthcare')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  healthcare
                </button>{' '}
                and more. Browse all the{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('service-industries')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  industries we work with
                </button>
                . Not ready for a full store? A focused{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('landing-page-design')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  landing page design
                </button>{' '}
                or{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('small-business-website-design')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  small business website
                </button>{' '}
                may be a better first step.
              </p>
            </div>

            {/* Right Column: Visual Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl border border-[#1677FF]/35 bg-[#0D162C] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img
                    src={industrySolutionsImg}
                    alt="Industry E-commerce Solutions Gold Coast"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-[#070B14]/80 border border-white/10 text-[10px] font-mono text-[#00D4FF]">
                    TAILORED VERTICALS
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 10: Local Gold Coast Team, Australia-Wide Reach
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative bg-[#050914]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Text */}
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
                Local Gold Coast Team, Australia-Wide Reach
              </h2>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                We work with businesses across the Gold Coast, including Southport, Surfers Paradise, Broadbeach, Robina, Burleigh Heads, Nerang, Helensvale, Coomera, Carrara and Coolangatta. We also build E-commerce websites for clients Australia-wide. Explore our broader{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-design')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  website design Gold Coast
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-development')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  website development Gold Coast
                </button>{' '}
                services.
              </p>
            </div>

            {/* Right Column: Visual Skyline */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl border border-[#1677FF]/35 bg-[#0D162C] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img
                    src={goldCoastSkylineImg}
                    alt="Gold Coast Skyline and Regional E-commerce Reach"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-[#070B14]/80 border border-white/10 text-[10px] font-mono text-[#00D4FF]">
                    QUEENSLAND & NATIONWIDE
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 11: After Launch: Hosting, Maintenance and Growth
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Text */}
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
                After Launch: Hosting, Maintenance and Growth
              </h2>

              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                An online store needs ongoing care to stay fast, secure and profitable. We offer{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-maintenance')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  website maintenance
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-hosting')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  website hosting
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('domain-management')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  domain management
                </button>
                . To drive sales, add{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('google-ads')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  pay-per-click advertising
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('social-media-marketing')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  social media marketing
                </button>{' '}
                or{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-automation')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  AI automation
                </button>{' '}
                such as an{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-chatbot-development')}
                  className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                >
                  AI chatbot
                </button>{' '}
                that answers customer questions around the clock.
              </p>
            </div>

            {/* Right Column: Visual Hosting & Ops */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl border border-[#1677FF]/35 bg-[#0D162C] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img
                    src={hostingMaintenanceImg}
                    alt="E-commerce Cloud Hosting, Maintenance and Growth"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-[#070B14]/80 border border-white/10 text-[10px] font-mono text-[#00D4FF]">
                    24/7 RELIABILITY
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 12: Ready to Grow Your Online Store? (CTA Banner)
         ========================================================================= */}
      <section className="py-20 border-b border-white/10 relative overflow-hidden bg-gradient-to-b from-[#070B14] to-[#0A1224]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(22,119,255,0.15),transparent_70%)]"
        />

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1677FF]/15 border border-[#1677FF]/35 text-[#00D4FF] text-xs font-semibold tracking-wider uppercase">
            <Zap className="w-3.5 h-3.5" />
            <span>Launch or Scale Online</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight font-['Outfit']">
            Ready to Grow Your Online Store?
          </h2>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
            Tell us what you sell and where you want to take your business. We will give you honest advice and a clear quote.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="chine-btn-primary px-7 py-4 rounded-xl font-semibold text-xs tracking-wide text-white inline-flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_24px_rgba(22,119,255,0.4)] hover:scale-[1.02] transition-transform"
            >
              <span>Request an E-commerce Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
              className="px-6 py-4 rounded-xl bg-[#0D162C] hover:bg-[#121F3D] border border-[#1677FF]/35 text-white hover:text-[#00D4FF] font-semibold text-xs tracking-wide transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4 text-[#00D4FF]" />
              <span>Call {BRAND_INFO.phone}</span>
            </a>

            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="px-6 py-4 rounded-xl bg-transparent hover:bg-white/5 border border-white/10 text-white font-semibold text-xs tracking-wide transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#00D4FF]" />
              <span>Email {BRAND_INFO.email}</span>
            </a>
          </div>

          <p className="text-xs sm:text-sm text-[#AAB5C8] pt-2">
            Want to see results first? View our{' '}
            <button
              type="button"
              onClick={() => onNavigate('case-studies')}
              className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
            >
              case studies
            </button>{' '}
            or{' '}
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
            >
              contact us
            </button>
            .
          </p>
        </div>
      </section>

      {/* =========================================================================
          SECTION 13: FAQs: E-commerce Website Design Gold Coast
         ========================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10 relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight font-['Outfit']">
              FAQs: E-commerce Website Design Gold Coast
            </h2>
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
                  How much does an E-commerce website cost on the Gold Coast?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#00D4FF] shrink-0 transition-transform duration-300 ${
                    openFaqIndex === 0 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 0 && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#AAB5C8] leading-relaxed border-t border-white/5">
                  Cost depends on your platform, number of products, custom features and integrations. A simple Shopify store costs less than a custom-built platform with trade pricing or ERP connections. Chine Digital provides a clear, itemised quote after understanding your requirements.{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                  >
                    Request a quote
                  </button>
                  .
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
                  How long does it take to build an online store?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#00D4FF] shrink-0 transition-transform duration-300 ${
                    openFaqIndex === 1 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 1 && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#AAB5C8] leading-relaxed border-t border-white/5">
                  Timelines vary with scope, product numbers and how quickly content is ready. A smaller store is generally faster than a complex custom build. We give you a realistic timeline during planning so you know what to expect.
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
                  Should I choose Shopify or WooCommerce?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#00D4FF] shrink-0 transition-transform duration-300 ${
                    openFaqIndex === 2 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 2 && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#AAB5C8] leading-relaxed border-t border-white/5">
                  Shopify suits businesses wanting a simple, hosted platform with minimal technical upkeep. WooCommerce suits businesses wanting full ownership, flexibility and strong content marketing on WordPress. We recommend the right option after reviewing your products and goals.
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
                  Will my E-commerce website rank on Google?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#00D4FF] shrink-0 transition-transform duration-300 ${
                    openFaqIndex === 3 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 3 && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#AAB5C8] leading-relaxed border-t border-white/5">
                  Every store we build follows Google's ecommerce best practices, including clean site structure, product structured data and fast loading. Rankings also depend on competition, content and ongoing work, which is why many clients add{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('seo')}
                    className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                  >
                    SEO Gold Coast
                  </button>{' '}
                  services after launch.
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
                  Can you help my store appear in Google AI Overviews?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#00D4FF] shrink-0 transition-transform duration-300 ${
                    openFaqIndex === 4 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 4 && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#AAB5C8] leading-relaxed border-t border-white/5">
                  No agency can guarantee placement in AI Overviews. We improve your chances by building helpful, well-structured content, accurate product data and strong technical foundations, which Google says matter for its AI features. Learn about our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-solutions')}
                    className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                  >
                    AI search optimisation
                  </button>
                  .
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
                  Can you redesign or migrate my existing online store?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#00D4FF] shrink-0 transition-transform duration-300 ${
                    openFaqIndex === 5 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 5 && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#AAB5C8] leading-relaxed border-t border-white/5">
                  Yes. We redesign existing stores and migrate between platforms, such as WooCommerce to Shopify, while setting up redirects to protect your search visibility and customer data.
                </div>
              )}
            </div>

            {/* FAQ 7 */}
            <div className="rounded-2xl border border-white/10 bg-[#0A1224] overflow-hidden transition-colors">
              <button
                type="button"
                onClick={() => toggleFaq(6)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors"
              >
                <span className="text-base font-bold text-white font-['Outfit']">
                  Do you only work with Gold Coast businesses?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#00D4FF] shrink-0 transition-transform duration-300 ${
                    openFaqIndex === 6 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 6 && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#AAB5C8] leading-relaxed border-t border-white/5">
                  Our team is based on the Gold Coast and most of our clients are local, but we design and develop E-commerce websites for businesses Australia-wide.
                </div>
              )}
            </div>

            {/* FAQ 8 */}
            <div className="rounded-2xl border border-white/10 bg-[#0A1224] overflow-hidden transition-colors">
              <button
                type="button"
                onClick={() => toggleFaq(7)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/5 transition-colors"
              >
                <span className="text-base font-bold text-white font-['Outfit']">
                  Can you market my online store after launch?
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#00D4FF] shrink-0 transition-transform duration-300 ${
                    openFaqIndex === 7 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaqIndex === 7 && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#AAB5C8] leading-relaxed border-t border-white/5">
                  Yes. We offer{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('digital-marketing')}
                    className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                  >
                    digital marketing on the Gold Coast
                  </button>
                  , including SEO, Google Ads and social media. For more answers, visit our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                  >
                    FAQs
                  </button>{' '}
                  page or read our{' '}
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('home');
                      window.setTimeout(() => {
                        const el = document.getElementById('insights-section');
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }, 100);
                    }}
                    className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline"
                  >
                    blog
                  </button>
                  .
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};
