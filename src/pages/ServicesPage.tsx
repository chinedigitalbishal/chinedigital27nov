import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Globe,
  HelpCircle,
  Layers,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { SERVICE_MENU_TREE } from '../data/servicesCatalog';
import { CORE_SERVICES_6 } from '../data/coreServices';
import { BRAND_INFO } from '../data/chineContent';
import { PageRoute, ServiceCategoryRoute } from '../types';
import heroStudioPhoto from '../assets/images/services-hero-studio.webp';
import softwareCraftPhoto from '../assets/images/services-software-craft.webp';
import goldCoastPhoto from '../assets/images/services-gold-coast.webp';

interface ServicesPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onOpenEstimator,
}) => {
  const [activeWorkStep, setActiveWorkStep] = useState(0);
  const [activeDirectoryTab, setActiveDirectoryTab] =
    useState<ServiceCategoryRoute | 'all'>('all');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [craftImgFailed, setCraftImgFailed] = useState(false);
  const [gcImgFailed, setGcImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const inlineLinkClass =
    'text-[#38BDF8] hover:underline font-semibold cursor-pointer inline';

  const glanceItems: { label: React.ReactNode; route: PageRoute }[] = [
    {
      label: (
        <>
          Custom{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-design')}
            className={inlineLinkClass}
          >
            website design
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-development')}
            className={inlineLinkClass}
          >
            website development
          </button>
        </>
      ),
      route: 'website-design',
    },
    {
      label: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('seo')}
            className={inlineLinkClass}
          >
            SEO
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('local-seo')}
            className={inlineLinkClass}
          >
            local SEO
          </button>
          , including{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-business-profile')}
            className={inlineLinkClass}
          >
            Google Business Profile optimisation
          </button>
        </>
      ),
      route: 'seo',
    },
    {
      label: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('ai-search-optimisation')}
            className={inlineLinkClass}
          >
            AI search optimisation
          </button>{' '}
          (AEO and GEO)
        </>
      ),
      route: 'ai-search-optimisation',
    },
    {
      label: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('digital-marketing')}
            className={inlineLinkClass}
          >
            Digital marketing
          </button>
          , including{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-ads')}
            className={inlineLinkClass}
          >
            Google Ads
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('social-media-marketing')}
            className={inlineLinkClass}
          >
            social media
          </button>
        </>
      ),
      route: 'digital-marketing',
    },
    {
      label: (
        <>
          E-commerce development on{' '}
          <button
            type="button"
            onClick={() => onNavigate('shopify-website-development')}
            className={inlineLinkClass}
          >
            Shopify
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-website-design')}
            className={inlineLinkClass}
          >
            WooCommerce
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-ecommerce-development')}
            className={inlineLinkClass}
          >
            custom platforms
          </button>
        </>
      ),
      route: 'custom-ecommerce-development',
    },
    {
      label: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('ai-automation')}
            className={inlineLinkClass}
          >
            AI automation
          </button>{' '}
          and smart business integrations
        </>
      ),
      route: 'ai-automation',
    },
    {
      label: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('custom-software-development')}
            className={inlineLinkClass}
          >
            Custom software
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('mobile-app-development')}
            className={inlineLinkClass}
          >
            mobile app development
          </button>
        </>
      ),
      route: 'service-software',
    },
  ];

  const industries: { label: string; route: PageRoute }[] = [
    { label: 'Tradies and construction businesses', route: 'industries-tradies' },
    { label: 'Cleaning and removalist companies', route: 'industries-cleaning' },
    { label: 'Healthcare and fitness providers', route: 'industries-healthcare' },
    { label: 'Restaurants, cafés and hospitality venues', route: 'industries-restaurant' },
    { label: 'Real estate agencies', route: 'industries-real-estate' },
    { label: 'Retail and tourism businesses', route: 'industries-retail' },
  ];

  const whyChooseItems = [
    {
      num: '01',
      title: 'Local and established',
      desc: 'Based in Carrara on the Gold Coast and operating since 2017.',
    },
    {
      num: '02',
      title: 'One team, end to end',
      desc: 'Design, development, SEO, marketing, AI and software under one roof, so your digital presence works as a connected whole.',
    },
    {
      num: '03',
      title: 'Custom, not cookie-cutter',
      desc: 'Solutions built around your business, your customers and your goals.',
    },
    {
      num: '04',
      title: 'Built for search from the start',
      desc: 'Every website we build is structured with SEO and AI search discoverability in mind.',
    },
    {
      num: '05',
      title: 'Direct communication',
      desc: 'Call, email or contact our team online and speak with people who understand your project.',
    },
  ];

  const howWeWorkSteps = [
    {
      num: '01',
      title: 'Discovery',
      desc: 'We learn about your business, customers, competitors and goals.',
    },
    {
      num: '02',
      title: 'Strategy',
      desc: 'We recommend the right mix of services and a clear plan with scope and timeframes.',
    },
    {
      num: '03',
      title: 'Design and build',
      desc: 'We create, develop and test your website, campaign or software.',
    },
    {
      num: '04',
      title: 'Launch',
      desc: 'We go live, set up tracking and check that everything works properly.',
    },
    {
      num: '05',
      title: 'Ongoing improvement',
      desc: 'We monitor performance and help you refine and grow over time.',
    },
  ];

  const goldCoastSuburbs = [
    'Carrara',
    'Southport',
    'Surfers Paradise',
    'Broadbeach',
    'Robina',
    'Burleigh Heads',
    'Nerang',
    'Helensvale',
    'Coomera',
    'Varsity Lakes',
    'Palm Beach',
    'Coolangatta',
  ];

  const faqs: { q: string; a: string }[] = [
    {
      q: 'What digital services does Chine Digital provide on the Gold Coast?',
      a: 'Chine Digital provides website design and development, SEO, local SEO, Google Business Profile optimisation, AI search optimisation, digital marketing, E-commerce development, AI automation, custom software and mobile app development for businesses on the Gold Coast and across Australia.',
    },
    {
      q: 'What is the difference between SEO, AEO and GEO?',
      a: 'SEO improves your visibility in traditional search results. AEO (Answer Engine Optimisation) structures your content to give clear, direct answers to customer questions. GEO (Generative Engine Optimisation) helps AI tools such as Google AI Overviews and ChatGPT understand, trust and cite your business. They work best together.',
    },
    {
      q: 'Can you guarantee my business will rank first on Google or appear in AI Overviews?',
      a: 'No ethical agency can guarantee rankings, because Google controls its own results. What we can do is follow Google’s guidelines, fix technical issues, create helpful content and strengthen your local presence, which improves your chances of being found in search results and AI-generated answers.',
    },
    {
      q: 'Do you only work with Gold Coast businesses?',
      a: 'No. While our primary focus is the Gold Coast, we work with businesses across Queensland and Australia-wide.',
    },
    {
      q: 'How much does a website or digital project cost?',
      a: 'Every project is different, so we provide a tailored quote based on your goals, features and scope. Contact us to discuss your project, or request a quote online.',
    },
    {
      q: 'Can you redesign my existing website without losing my Google rankings?',
      a: 'We plan redesigns carefully, including redirects, URL structure and on-page SEO, to protect your existing search visibility as much as possible.',
    },
  ];

  return (
    <div className="pt-6 pb-16 relative z-10 space-y-12 sm:space-y-16">
      {/* HERO */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Chine Digital · Carrara, Gold Coast · Established 2017</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              Digital Services Gold Coast
            </h1>

            <p className="text-lg sm:text-xl font-medium text-[#38BDF8] font-['Outfit'] leading-snug">
              Digital Services Gold Coast: Websites, SEO, AI and Software Built to Grow Your Business
            </p>

            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                Chine Digital is a Gold Coast digital agency based in Carrara, Queensland, providing digital services to local businesses since 2017. We design and build custom websites, deliver SEO and AI search optimisation, run digital marketing campaigns, develop E-commerce stores, and create AI automation, custom software and mobile apps. Our goal is simple: help small and medium-sized businesses on the Gold Coast and across Australia get found online, win more enquiries and run more efficiently.
              </p>
              <p>
                Rather than juggling a web designer, an SEO consultant and a software developer, you can work with one local team that understands how every piece fits together. Each project starts with your business goals, not a template. You can see the results in our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className={inlineLinkClass}
                >
                  portfolio and case studies
                </button>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/25"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="px-5 py-3 rounded-xl bg-[#0D162C] border border-[#1E3A8A] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 hover:border-[#38BDF8]"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" />
                <span>Call {BRAND_INFO.phone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/40 bg-[#0D162C] p-2.5 nexus-card-active space-y-3">
              {heroImgFailed ? (
                <div className="w-full h-56 sm:h-64 lg:h-[280px] bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex flex-col items-center justify-center p-6 text-center space-y-2 rounded-2xl">
                  <Globe className="w-8 h-8 text-[#38BDF8]" />
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    Digital Services Gold Coast
                  </span>
                </div>
              ) : (
                <img
                  src={heroStudioPhoto}
                  alt="Chine Digital Gold Coast studio team collaborating on custom web design, SEO and software architecture"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-56 sm:h-64 lg:h-[280px] object-cover rounded-2xl"
                />
              )}
              <div className="px-3 py-1.5 flex items-center justify-between text-xs text-[#8E9EB5]">
                <span className="font-semibold text-white font-['Outfit']">
                  Web · SEO · AI Search · E-commerce · Software
                </span>
                <span className="tabular-nums text-[#38BDF8] font-mono">
                  Carrara, QLD
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR 6 CORE SERVICES */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#38BDF8]">
              Core Capabilities
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Our 6 Core Services
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Six core digital disciplines engineered in-house on the Gold Coast—covering web architecture, AI automation, E-commerce, custom software, search growth, and managed cloud care.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_SERVICES_6.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.id}
                className="nexus-card rounded-2xl overflow-hidden flex flex-col group border border-white/10 hover:border-[#38BDF8]/45 transition-colors"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#060A17] border-b border-white/10">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D162C] via-transparent to-transparent"
                  />
                  <div className="absolute top-3.5 left-3.5 w-10 h-10 rounded-xl bg-[#060A17]/85 border border-[#38BDF8]/35 flex items-center justify-center text-[#38BDF8]">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <div className="text-xs font-medium text-[#38BDF8]">
                      {service.subtitle}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold font-['Outfit'] text-white group-hover:text-[#38BDF8] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <ul className="space-y-1.5">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs text-white/85"
                        >
                          <Check className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => onNavigate(service.route)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#38BDF8] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SERVICES AT A GLANCE + DIRECTORY */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <div className="nexus-pill">
                <Layers className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Full Digital Journey</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Our Digital Services at a Glance
              </h2>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Whether you need a new website, more visibility in Google or smarter systems behind the scenes, our services cover the full digital journey:
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {glanceItems.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-[#060A17]/75 border border-white/10 flex items-center justify-between gap-3"
                >
                  <div className="flex items-baseline gap-2.5 text-xs sm:text-sm text-white font-medium leading-snug">
                    <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    aria-label="Open service page"
                    className="p-1.5 rounded-lg text-[#8E9EB5] hover:text-[#38BDF8] transition-colors cursor-pointer shrink-0"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#38BDF8] uppercase tracking-wider">
                  Specialized Service Pages
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit'] tracking-tight mt-0.5">
                  Explore Every Chine Digital Service
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveDirectoryTab('all')}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeDirectoryTab === 'all'
                      ? 'bg-[#0866FF] text-white'
                      : 'bg-[#060A17] text-[#8E9EB5] hover:text-white border border-white/10'
                  }`}
                >
                  All Categories
                </button>
                {SERVICE_MENU_TREE.map((cat) => {
                  const isActive = activeDirectoryTab === cat.slug;
                  return (
                    <button
                      key={cat.slug}
                      type="button"
                      onClick={() => setActiveDirectoryTab(cat.slug)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#0866FF] text-white'
                          : 'bg-[#060A17] text-[#8E9EB5] hover:text-white border border-white/10'
                      }`}
                    >
                      {cat.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-8">
              {SERVICE_MENU_TREE.filter(
                (cat) => activeDirectoryTab === 'all' || activeDirectoryTab === cat.slug
              ).map((cat) => (
                <div key={cat.slug} className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                        {cat.title}
                      </h3>
                      <p className="text-xs text-[#8E9EB5]">{cat.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate(cat.slug)}
                      className="text-xs font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <span>Explore {cat.shortLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {cat.subServices.map((sub) => (
                      <button
                        key={sub.slug}
                        type="button"
                        onClick={() => onNavigate(sub.slug)}
                        className="p-4 rounded-2xl bg-[#060A17]/80 border border-white/10 hover:border-[#38BDF8] text-left transition-colors duration-200 cursor-pointer group flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="text-sm font-bold text-white group-hover:text-[#38BDF8] transition-colors font-['Outfit']">
                            {sub.name}
                          </div>
                          <p className="text-xs text-[#8E9EB5] leading-relaxed line-clamp-2">
                            {sub.tagline}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES (01-07) */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-3 lg:col-span-2">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                01 · Websites
              </div>
              <button
                type="button"
                onClick={() => onNavigate('website-design')}
                className="text-xs font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Explore Website Design</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Custom Website Design and Development
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Your website is often the first impression a customer has of your business. We{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-development')}
                className={inlineLinkClass}
              >
                design and develop custom websites
              </button>{' '}
              using{' '}
              <button
                type="button"
                onClick={() => onNavigate('php-website-development')}
                className={inlineLinkClass}
              >
                PHP
              </button>
              , HTML, CSS, JavaScript and modern web technologies, as well as{' '}
              <button
                type="button"
                onClick={() => onNavigate('wordpress-website-development')}
                className={inlineLinkClass}
              >
                WordPress
              </button>{' '}
              for clients who want to manage their own content. Every site is built to be mobile-friendly, fast-loading, secure and structured for search engines from day one, with performance measured against Google’s Core Web Vitals and{' '}
              <button
                type="button"
                onClick={() => onNavigate('ui-ux-design')}
                className={inlineLinkClass}
              >
                UI/UX design
              </button>{' '}
              focused on turning visitors into enquiries. For start-ups and sole traders, our{' '}
              <button
                type="button"
                onClick={() => onNavigate('small-business-website-design')}
                className={inlineLinkClass}
              >
                small business website design
              </button>{' '}
              service delivers a professional online presence without unnecessary extras, and our{' '}
              <button
                type="button"
                onClick={() => onNavigate('landing-page-design')}
                className={inlineLinkClass}
              >
                landing page design
              </button>{' '}
              service supports ad campaigns and promotions. We also handle{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-redesign')}
                className={inlineLinkClass}
              >
                website redesigns
              </button>{' '}
              for businesses whose current site looks dated, loads slowly or no longer reflects what they offer.
            </p>
          </div>

          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
              02 · Search Visibility
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit'] tracking-tight">
              SEO and Local SEO for Gold Coast Businesses
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Search engine optimisation helps the right customers find you when they search for what you do. Our{' '}
              <button
                type="button"
                onClick={() => onNavigate('seo')}
                className={inlineLinkClass}
              >
                SEO services
              </button>{' '}
              cover technical SEO, on-page optimisation, keyword research, content strategy and local SEO. For Gold Coast businesses, our{' '}
              <button
                type="button"
                onClick={() => onNavigate('local-seo')}
                className={inlineLinkClass}
              >
                local SEO
              </button>{' '}
              work optimises your{' '}
              <button
                type="button"
                onClick={() => onNavigate('google-business-profile')}
                className={inlineLinkClass}
              >
                Google Business Profile
              </button>
              , service-area pages and local signals so you can appear in Google Maps and local search results across suburbs from Coomera to Coolangatta. We follow Google Search Essentials and focus on helpful, people-first content rather than shortcuts that put your site at risk.
            </p>
          </div>

          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
              03 · AI Discovery
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit'] tracking-tight">
              AI Search Optimisation: AEO and GEO
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              More customers now get answers from Google’s AI Overviews and AI Mode, as well as AI assistants such as ChatGPT, Gemini and Perplexity.{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-search-optimisation')}
                className={inlineLinkClass}
              >
                Answer Engine Optimisation (AEO) and Generative Engine Optimisation (GEO)
              </button>{' '}
              help your business become a clear, trustworthy source those tools can understand and cite. We structure your content to answer real customer questions directly, strengthen your business information across the web, implement structured data and make sure your site is fully crawlable and indexable. Google confirms that standard SEO best practices apply to its AI features, so strong SEO remains the foundation and AI search optimisation builds on it.
            </p>
          </div>

          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
              04 · Paid &amp; Social Growth
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Digital Marketing
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Our{' '}
              <button
                type="button"
                onClick={() => onNavigate('digital-marketing')}
                className={inlineLinkClass}
              >
                digital marketing services
              </button>{' '}
              include pay-per-click (PPC) advertising through{' '}
              <button
                type="button"
                onClick={() => onNavigate('google-ads')}
                className={inlineLinkClass}
              >
                Google Ads
              </button>
              ,{' '}
              <button
                type="button"
                onClick={() => onNavigate('social-media-marketing')}
                className={inlineLinkClass}
              >
                social media marketing
              </button>{' '}
              and content marketing. We set up campaigns around clear goals, such as phone calls, quote requests or online sales, and track results so you can see where your budget is going.
            </p>
          </div>

          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
              05 · Online Stores
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit'] tracking-tight">
              E-commerce Website Development
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We build online stores on{' '}
              <button
                type="button"
                onClick={() => onNavigate('shopify-website-development')}
                className={inlineLinkClass}
              >
                Shopify
              </button>
              ,{' '}
              <button
                type="button"
                onClick={() => onNavigate('ecommerce-website-design')}
                className={inlineLinkClass}
              >
                WooCommerce
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('custom-ecommerce-development')}
                className={inlineLinkClass}
              >
                custom E-commerce platforms
              </button>
              , with secure payments, easy product management, shipping set-up and product and category pages optimised through{' '}
              <button
                type="button"
                onClick={() => onNavigate('ecommerce-seo')}
                className={inlineLinkClass}
              >
                E-commerce SEO
              </button>
              . Whether you’re launching your first store or moving from an outdated platform, we create E-commerce websites that are simple for customers to use and practical for you to run.
            </p>
          </div>
        </div>

        {/* 06 & 07 AI + Software Split */}
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                06 · Automation &amp; Integrations
              </div>
              <h2 className="text-2xl font-extrabold text-white font-['Outfit']">
                AI Automation and Smart Business Integrations
              </h2>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Repetitive admin tasks take time away from serving customers. Our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-automation')}
                  className={inlineLinkClass}
                >
                  AI automation
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('api-integration')}
                  className={inlineLinkClass}
                >
                  API integration
                </button>{' '}
                services connect your website, forms, CRM, email and business tools, so enquiries are captured, routed and followed up consistently. Typical examples include{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-chatbot-development')}
                  className={inlineLinkClass}
                >
                  AI chatbots
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-agent-development')}
                  className={inlineLinkClass}
                >
                  AI agents
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-business-assistants')}
                  className={inlineLinkClass}
                >
                  AI business assistants
                </button>
                , plus{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('business-workflow-automation')}
                  className={inlineLinkClass}
                >
                  workflow automation
                </button>{' '}
                for lead handling, bookings and reporting. Explore our full range of{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-solutions')}
                  className={inlineLinkClass}
                >
                  AI solutions
                </button>{' '}
                to see what’s possible for your business.
              </p>
            </div>

            <div className="pt-5 border-t border-white/10 space-y-2">
              <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                07 · Software, Apps &amp; Hosting
              </div>
              <h2 className="text-2xl font-extrabold text-white font-['Outfit']">
                Custom Software and Mobile App Development
              </h2>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                When off-the-shelf software doesn’t fit the way you work, we build it. Our team delivers{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('custom-software-development')}
                  className={inlineLinkClass}
                >
                  custom software development
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('web-application-development')}
                  className={inlineLinkClass}
                >
                  web applications
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('crm-software-development')}
                  className={inlineLinkClass}
                >
                  CRM software
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('saas-development')}
                  className={inlineLinkClass}
                >
                  SaaS products
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('business-management-software')}
                  className={inlineLinkClass}
                >
                  business management software
                </button>
                , such as billing and client management, school management, and restaurant and hotel management systems, along with{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('mobile-app-development')}
                  className={inlineLinkClass}
                >
                  Android and iOS mobile apps
                </button>
                . We also offer graphic and logo design, plus ongoing{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-maintenance')}
                  className={inlineLinkClass}
                >
                  website maintenance
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-hosting')}
                  className={inlineLinkClass}
                >
                  website hosting
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('domain-management')}
                  className={inlineLinkClass}
                >
                  domain management
                </button>
                .
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C] p-2.5 space-y-3">
              {craftImgFailed ? (
                <div className="w-full h-56 sm:h-64 bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center p-6 text-center rounded-xl">
                  <span className="text-xs font-bold text-white font-['Outfit']">
                    AI Automation, Custom Software &amp; Mobile Apps
                  </span>
                </div>
              ) : (
                <img
                  src={softwareCraftPhoto}
                  alt="Software engineer building AI automation pipelines and custom web applications"
                  referrerPolicy="no-referrer"
                  onError={() => setCraftImgFailed(true)}
                  className="w-full h-56 sm:h-64 object-cover rounded-xl"
                />
              )}
              <div className="px-2 pb-1 flex items-center justify-between text-xs text-[#8E9EB5]">
                <span className="font-semibold text-white font-['Outfit']">
                  Custom Software · AI Integrations
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('ai-solutions')}
                  className="text-[#38BDF8] hover:underline font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Explore AI Solutions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UN-TABBED: INDUSTRIES & WHY CHOOSE CHINE DIGITAL */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Sector Experience</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] mt-2">
                Industries We Work With
              </h2>
              <p className="text-xs sm:text-sm text-[#8E9EB5] mt-2 leading-relaxed">
                Every industry has different customers, compliance needs and buying journeys, so we tailor each website, campaign and system to suit. Explore the industries we work with, including:
              </p>
            </div>
            <div className="border-t border-white/10 divide-y divide-white/10">
              {industries.map((industry, idx) => (
                <button
                  key={industry.label}
                  type="button"
                  onClick={() => onNavigate(industry.route)}
                  className="w-full py-3 flex items-center justify-between gap-3 text-left text-xs sm:text-sm text-white hover:text-[#38BDF8] font-medium transition-colors cursor-pointer group"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{industry.label}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#38BDF8] opacity-70 group-hover:opacity-100 shrink-0" />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('service-industries')}
              className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1 cursor-pointer pt-1"
            >
              <span>Explore All 10 Industries We Serve</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="lg:col-span-7 space-y-4 lg:pl-6 lg:border-l lg:border-white/10">
            <div>
              <div className="nexus-pill nexus-pill-purple">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span>Local Partnership</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] mt-2">
                Why Choose Chine Digital as Your Gold Coast Digital Agency?
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {whyChooseItems.map((item) => (
                <div
                  key={item.num}
                  className="p-5 rounded-2xl bg-[#060A17]/75 border border-white/10 space-y-2"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                      {item.num}
                    </span>
                    <h3 className="text-base font-bold text-white font-['Outfit']">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* UN-TABBED: HOW WE WORK */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="nexus-pill">
              <Layers className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Delivery Process</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">
              How We Work
            </h2>
            <div className="p-6 rounded-2xl bg-[#060A17]/75 border border-[#38BDF8]/30 space-y-2.5">
              <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                Stage {howWeWorkSteps[activeWorkStep].num} of 05
              </div>
              <h3 className="text-xl font-bold text-white font-['Outfit']">
                {howWeWorkSteps[activeWorkStep].title}
              </h3>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                {howWeWorkSteps[activeWorkStep].desc}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 border border-white/10 rounded-2xl divide-y divide-white/10 overflow-hidden">
            {howWeWorkSteps.map((step, idx) => {
              const isSelected = activeWorkStep === idx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveWorkStep(idx)}
                  className={`w-full py-4 px-5 text-left flex items-start gap-4 transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#0866FF]/15' : 'bg-[#060A17]/50 hover:bg-[#0D162C]'
                  }`}
                >
                  <span
                    className={`text-xs font-mono font-bold tabular-nums pt-0.5 shrink-0 ${
                      isSelected ? 'text-[#38BDF8]' : 'text-[#8E9EB5]'
                    }`}
                  >
                    {step.num}
                  </span>
                  <div className="space-y-1">
                    <div className="text-base font-bold text-white font-['Outfit']">
                      {step.title}
                    </div>
                    <p className="text-xs sm:text-sm text-[#8E9EB5] leading-snug">{step.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* UN-TABBED: SERVING GOLD COAST & AUSTRALIA */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C] p-2">
              {gcImgFailed ? (
                <div className="w-full h-56 sm:h-64 bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center p-6 text-center rounded-xl">
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    Serving Gold Coast &amp; Australia-Wide
                  </span>
                </div>
              ) : (
                <img
                  src={goldCoastPhoto}
                  alt="Gold Coast Queensland commercial precinct and waterfront businesses at golden hour"
                  referrerPolicy="no-referrer"
                  onError={() => setGcImgFailed(true)}
                  className="w-full h-56 sm:h-64 object-cover rounded-xl"
                />
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="nexus-pill">
              <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Gold Coast, QLD &amp; Australia-Wide</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">
              Serving the Gold Coast and Businesses Across Australia
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We work with businesses throughout the Gold Coast, including Southport, Surfers Paradise, Broadbeach, Robina, Burleigh Heads, Nerang, Helensvale, Coomera, Varsity Lakes, Palm Beach and Coolangatta, as well as our home suburb of Carrara. We also deliver digital services to clients across Queensland and Australia-wide, with online meetings and remote collaboration making it easy to work together wherever you&apos;re based.
            </p>
            <div className="pt-3 border-t border-white/10 text-xs sm:text-sm text-[#8E9EB5] flex flex-wrap gap-x-3 gap-y-1.5">
              {goldCoastSuburbs.map((suburb, i) => (
                <React.Fragment key={suburb}>
                  <span className="text-white font-medium">{suburb}</span>
                  {i < goldCoastSuburbs.length - 1 && <span aria-hidden="true">·</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 1-COLUMN FAQ */}
      <section className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="nexus-pill">
            <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Common Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="nexus-title-line" />
          <p className="text-xs sm:text-sm text-[#8E9EB5] pt-1">
            Have another question? Visit our{' '}
            <button
              type="button"
              onClick={() => onNavigate('faqs')}
              className={inlineLinkClass}
            >
              FAQs page
            </button>{' '}
            or read practical tips on our{' '}
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className={inlineLinkClass}
            >
              blog
            </button>
            .
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={faq.q}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-[#0D162C] border-[#38BDF8]/50'
                    : 'bg-[#0D162C]/50 border-white/5 hover:border-[#38BDF8]/30'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-white font-['Outfit']">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isOpen ? 'text-[#38BDF8] rotate-180' : 'text-[#8E9EB5]'
                    }`}
                  />
                </button>
                <div
                  className={
                    isOpen
                      ? 'px-6 pb-5 pt-2 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed border-t border-white/10'
                      : 'hidden'
                  }
                >
                  {faq.a}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-8 sm:p-12 lg:p-16 rounded-3xl border border-[#38BDF8]/40 text-center space-y-5">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit']">
            Let&apos;s Grow Your Business Online
          </h2>
          <p className="text-xs sm:text-sm text-[#8E9EB5] max-w-2xl mx-auto leading-relaxed">
            Ready to attract more customers, generate more enquiries and make your business easier to run? Talk to Chine Digital, your local Gold Coast digital agency.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={onOpenEstimator}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all duration-200 whitespace-nowrap"
            >
              <span>Request a quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#8E9EB5]">
              <span>
                Call{' '}
                <a
                  href="tel:0485921955"
                  className="text-white hover:text-[#38BDF8] font-semibold font-mono tabular-nums"
                >
                  0485 921 955
                </a>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Email{' '}
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="inline-flex items-center gap-1 text-[#38BDF8] hover:underline font-mono"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>admin@chinedigital.com.au</span>
                </a>
              </span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-white hover:text-[#38BDF8] font-semibold cursor-pointer"
              >
                Request a quote
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
