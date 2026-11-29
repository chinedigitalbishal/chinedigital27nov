import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  HelpCircle,
  MapPin,
  Phone,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO } from '../data/chineContent';
import { getServiceCategoryBySlug } from '../data/servicesCatalog';
import { PageRoute } from '../types';
import customEcomHeroPhoto from '../assets/images/custom-ecommerce-development-hero-architecture.webp';
import customEcomWarehousePhoto from '../assets/images/custom-ecommerce-development-integrations-warehouse.webp';
import customEcomCodePhoto from '../assets/images/custom-ecommerce-development-code-craft.webp';

interface CustomEcommerceDevelopmentPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const CustomEcommerceDevelopmentPage: React.FC<
  CustomEcommerceDevelopmentPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [activeProcessIndex, setActiveProcessIndex] = useState<number>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [warehouseImgFailed, setWarehouseImgFailed] = useState(false);
  const [codeImgFailed, setCodeImgFailed] = useState(false);

  const ecomCategory = getServiceCategoryBySlug('service-ecommerce');

  const signItems = [
    {
      num: '01',
      lead: 'Complex pricing',
      body: "trade, wholesale, tiered, contract or customer-specific pricing that plugins can't handle cleanly.",
    },
    {
      num: '02',
      lead: 'Configurable products',
      body: 'made-to-order items, product builders, bundles, quotes or measurements entered by the customer.',
    },
    {
      num: '03',
      lead: 'Disconnected systems',
      body: 'staff re-keying orders between your store, accounting software, inventory, CRM or shipping tools.',
    },
    {
      num: '04',
      lead: 'App and plugin overload',
      body: 'rising monthly fees, conflicts and slow pages caused by stacking add-ons.',
    },
    {
      num: '05',
      lead: 'B2B and wholesale needs',
      body: 'account approvals, credit terms, bulk ordering, reorder lists and customer portals.',
    },
    {
      num: '06',
      lead: 'Subscriptions or bookings',
      body: 'recurring orders, memberships, hire, tours or appointments combined with product sales.',
    },
    {
      num: '07',
      lead: 'Growth plans',
      body: 'multiple warehouses, multiple brands or a move into new markets across Australia.',
    },
  ];

  const comparisonRows = [
    {
      label: 'Best for',
      custom: 'Unique workflows, B2B portals, complex integrations',
      shopify: 'Fast launch, standard retail',
      woo: 'Content-rich stores, flexible WordPress sites',
    },
    {
      label: 'Flexibility',
      custom: 'Unlimited, built to your requirements',
      shopify: 'Limited by platform and apps',
      woo: 'High, through custom plugins and code',
    },
    {
      label: 'Ongoing costs',
      custom: 'Hosting, maintenance and support',
      shopify: 'Monthly plan plus app subscriptions',
      woo: 'Hosting, plugins and maintenance',
    },
    {
      label: 'Integrations',
      custom: 'Built directly to your systems',
      shopify: 'Via apps or custom apps',
      woo: 'Via plugins or custom code',
    },
    {
      label: 'Upfront investment',
      custom: 'Highest',
      shopify: 'Lowest',
      woo: 'Low to medium',
    },
  ];

  const serviceModules: {
    num: string;
    title: string;
    body: React.ReactNode;
  }[] = [
    {
      num: '01',
      title: 'Custom Storefront Design and User Experience',
      body: (
        <>
          We design product pages, category navigation, search and checkout around how your customers actually buy. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ui-ux-design')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            UI/UX design
          </button>{' '}
          process focuses on clarity, mobile usability and fewer steps to purchase.
        </>
      ),
    },
    {
      num: '02',
      title: 'Bespoke E-commerce Platforms',
      body: (
        <>
          For businesses that need complete control, we build custom online stores and web applications using PHP, JavaScript and modern frameworks. Learn more about our{' '}
          <button
            type="button"
            onClick={() => onNavigate('php-website-development')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            PHP website development
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-development')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            web application development
          </button>
          .
        </>
      ),
    },
    {
      num: '03',
      title: 'Custom Shopify and WooCommerce Development',
      body: (
        <>
          Prefer an established platform? We extend Shopify and WooCommerce with custom themes, features and functionality. See our{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            WordPress website development
          </button>{' '}
          services.
        </>
      ),
    },
    {
      num: '04',
      title: 'System Integrations and APIs',
      body: (
        <>
          We connect your store to the tools you already use: accounting, inventory, ERP, CRM, payment gateways, shipping and marketplaces. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-workflow-automation')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            API integration
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('service-ai')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            CRM software development
          </button>{' '}
          services cut manual data entry and reduce errors.
        </>
      ),
    },
    {
      num: '05',
      title: 'B2B, Wholesale and Customer Portals',
      body: (
        <>
          Give trade customers their own logins, pricing, order history and fast reordering. For larger requirements, we also build{' '}
          <button
            type="button"
            onClick={() => onNavigate('service-ai')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            business management software
          </button>{' '}
          that sits alongside your store.
        </>
      ),
    },
    {
      num: '06',
      title: 'AI-Powered Features and Automation',
      body: (
        <>
          We add practical AI where it helps customers and staff, such as product assistants, smarter search and automated order workflows. Explore our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-chatbot-development')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            AI chatbot development
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-automation')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            AI automation
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-workflow-automation')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            business workflow automation
          </button>{' '}
          services.
        </>
      ),
    },
    {
      num: '07',
      title: 'Speed, Security and Compliance',
      body: (
        <>
          Every build includes performance optimisation, secure checkout practices and SSL. We also build in the pages Australian online sellers need, such as privacy, returns and terms. The{' '}
          <a
            href="https://www.business.qld.gov.au/running-business/marketing-sales/selling-online/legal-obligations"
            target="_blank"
            rel="noreferrer noopener"
            className="text-[#38BDF8] hover:underline font-semibold inline-flex items-center gap-1"
          >
            <span>Business Queensland guide to legal obligations for online businesses</span>
            <ExternalLink className="w-3 h-3" />
          </a>{' '}
          is a useful checklist. Already live and running slow? Ask about{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-speed-optimisation')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            website speed optimisation
          </button>
          .
        </>
      ),
    },
  ];

  const processSteps: {
    num: string;
    title: string;
    phase: string;
    desc: React.ReactNode;
  }[] = [
    {
      num: '01',
      title: 'Discovery',
      phase: 'Alignment & Audit',
      desc: 'we learn how you sell, what slows you down and where you want to grow.',
    },
    {
      num: '02',
      title: 'Scope and quote',
      phase: 'Specification',
      desc: 'a written plan covering features, integrations, timeline and a clear quote.',
    },
    {
      num: '03',
      title: 'Design',
      phase: 'Wireframes & UI',
      desc: 'wireframes and visual designs for key pages, reviewed with you before development.',
    },
    {
      num: '04',
      title: 'Development',
      phase: 'Engineering & APIs',
      desc: 'we build your store and integrations, sharing progress as we go.',
    },
    {
      num: '05',
      title: 'Testing',
      phase: 'QA & Performance',
      desc: 'checkout, payments, integrations, mobile devices and page speed are tested before launch.',
    },
    {
      num: '06',
      title: 'Launch',
      phase: 'Migration & Search',
      desc: 'we handle go-live, redirects from any old store and search engine setup.',
    },
    {
      num: '07',
      title: 'Support and growth',
      phase: 'Long-Term Care',
      desc: (
        <>
          ongoing{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            website maintenance
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-hosting')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            website hosting
          </button>{' '}
          and improvements as your business grows.
        </>
      ),
    },
  ];

  const whyChooseItems: {
    num: string;
    lead: string;
    desc: React.ReactNode;
  }[] = [
    {
      num: '01',
      lead: 'Gold Coast-based since 2017',
      desc: 'a local team you can meet in person or call directly, not an offshore agency or a call centre.',
    },
    {
      num: '02',
      lead: 'Real custom code, not just themes',
      desc: "we write PHP, HTML, CSS and JavaScript ourselves, so your store isn't limited by what a plugin or app allows.",
    },
    {
      num: '03',
      lead: 'Honest platform advice',
      desc: 'we build on Shopify, WooCommerce, WordPress and fully custom platforms, so we recommend what suits your business, not what suits us.',
    },
    {
      num: '04',
      lead: 'One team, end to end',
      desc: 'design, development, integrations, SEO, AI and ongoing support under one roof, with no handballing between suppliers.',
    },
    {
      num: '05',
      lead: 'SEO and AI search built in from day one',
      desc: 'our in-house SEO and AI search optimisation means your store is built to be found, not fixed after launch.',
    },
    {
      num: '06',
      lead: 'Room to grow beyond the store',
      desc: 'we also build web applications, CRM systems, custom software and mobile apps, so your online store can grow into a complete business platform.',
    },
    {
      num: '07',
      lead: 'Practical AI and automation',
      desc: 'chatbots, product assistants and automated workflows that save your team time on orders, enquiries and admin.',
    },
    {
      num: '08',
      lead: 'Focused on small and growing businesses',
      desc: 'we understand the budgets and priorities of small and medium-sized businesses, and we build in stages when that makes more sense.',
    },
    {
      num: '09',
      lead: 'Clear scope before work starts',
      desc: 'a written plan and quote covering features, integrations and timeline, so there are no surprises.',
    },
    {
      num: '10',
      lead: 'Support after launch',
      desc: (
        <>
          maintenance, hosting, security updates and{' '}
          <button
            type="button"
            onClick={() => onNavigate('domain-management')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            domain management
          </button>
          , all handled by the team that built your store.
        </>
      ),
    },
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'How much does custom E-commerce development cost on the Gold Coast?',
      a: "The cost depends on your features, number of products, integrations and design requirements. A customised Shopify or WooCommerce store generally costs less than a fully bespoke platform. After a discovery chat, we provide a written, itemised quote so you know exactly what's included.",
    },
    {
      q: 'How long does it take to build a custom online store?',
      a: "Timelines depend on scope. A customised platform store typically takes weeks, while a fully bespoke build with multiple integrations can take several months. We'll give you a realistic timeline with your quote and keep you updated throughout.",
    },
    {
      q: 'Should I choose a custom build or Shopify?',
      a: "Choose Shopify if you sell standard retail products and want to launch quickly. Choose custom development if you need complex pricing, B2B features, unique product options or deep integrations with your business systems. We'll help you compare both options honestly.",
    },
    {
      q: 'Can you rebuild or migrate my existing online store?',
      a: (
        <>
          Yes. We can migrate products, customers and order data from your current platform, and set up redirects to protect your existing Google rankings. If a full rebuild isn&apos;t needed, our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-redesign')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            website redesign
          </button>{' '}
          service may be a better fit.
        </>
      ),
    },
    {
      q: 'Can my store connect to my accounting, inventory or CRM software?',
      a: 'In most cases, yes. We connect online stores to accounting, inventory, CRM, shipping and payment systems through APIs, so orders and stock levels stay in sync without manual data entry.',
    },
    {
      q: 'Will my custom E-commerce website be optimised for SEO and AI search?',
      a: (
        <>
          Yes. SEO foundations are built in from the start, including fast load times, mobile-friendly design, clean URLs and structured data. We can also provide ongoing{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-seo')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            E-commerce SEO
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-search-optimisation')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            AI search optimisation
          </button>{' '}
          after launch.
        </>
      ),
    },
    {
      q: 'Do you work with businesses outside the Gold Coast?',
      a: "Yes. We're based on the Gold Coast and work with businesses across Queensland and Australia-wide, using video calls and online project tools to keep everything on track.",
    },
    {
      q: 'Do you provide support after launch?',
      a: (
        <>
          Yes. We offer ongoing maintenance, hosting, security updates and improvements, so your store keeps performing as your business grows. Have another question?{' '}
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
          >
            Visit our FAQs
          </button>
          .
        </>
      ),
    },
  ];

  const activeProcess = processSteps[activeProcessIndex];

  const relatedItems: { slug: PageRoute; title: string; description?: string }[] = [
    ...(ecomCategory
      ? ecomCategory.subServices
          .filter((s) => s.slug !== 'custom-ecommerce-development')
          .map((s) => ({ slug: s.slug, title: s.name, description: s.tagline }))
      : []),
    {
      slug: 'ecommerce-seo',
      title: 'E-commerce SEO',
      description: 'Technical SEO, category optimisation and product structured data for Australian online stores.',
    },
    {
      slug: 'business-workflow-automation',
      title: 'Business Workflow Automation',
      description: 'Connect your storefront, accounting, CRM and fulfilment workflows to eliminate double handling.',
    },
  ];

  return (
    <div className="pt-6 pb-16 relative z-10 space-y-12 sm:space-y-16">
      {/* HERO SECTION */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Chine Digital · Custom E-commerce Development Gold Coast</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              Custom E-commerce Development on the Gold Coast
            </h1>

            <p className="text-lg sm:text-xl font-semibold text-[#38BDF8] font-['Outfit'] leading-snug">
              Online stores built around the way your business sells, not squeezed into a template.
            </p>

            <div className="space-y-3 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              <h2 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                Bespoke Online Stores, Integrations and E-commerce Platforms for Gold Coast and Australian Businesses
              </h2>
              <p>
                Chine Digital provides custom E-commerce development on the Gold Coast for businesses that have outgrown off-the-shelf online stores. We design and build fast, secure and scalable E-commerce websites with the features, integrations and workflows your business actually needs. That includes custom product logic, wholesale portals, subscriptions, and connections to your inventory, accounting and CRM systems. Based on the Gold Coast since 2017, we work with local businesses and clients right across Australia.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#8E9EB5]">
              <span>Gold Coast-based team</span>
              <span aria-hidden="true">·</span>
              <span>Established 2017</span>
              <span aria-hidden="true">·</span>
              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="text-white hover:text-[#38BDF8] font-semibold inline-flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Call 0485 921 955</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all duration-200 whitespace-nowrap"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="px-5 py-3 rounded-xl bg-[#0D162C] hover:bg-[#121E3C] border border-[#1E3A8A] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-200 hover:border-[#38BDF8] cursor-pointer whitespace-nowrap"
              >
                <span>View Our Work</span>
                <ArrowUpRight className="w-4 h-4 text-[#38BDF8]" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/40 bg-[#0D162C] p-2.5 nexus-card-active space-y-2.5">
              {heroImgFailed ? (
                <div className="w-full h-64 sm:h-72 lg:h-[310px] rounded-2xl bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex flex-col items-center justify-center p-6 text-center space-y-2">
                  <ShoppingBag className="w-10 h-10 text-[#38BDF8]" />
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    Custom E-commerce Development Gold Coast
                  </span>
                </div>
              ) : (
                <img
                  src={customEcomHeroPhoto}
                  alt="Chine Digital senior web engineers collaborating on a bespoke online store product configurator"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-64 sm:h-72 lg:h-[310px] rounded-2xl object-cover"
                />
              )}
              <div className="px-3 py-1.5 flex items-center justify-between text-xs text-[#8E9EB5]">
                <span className="font-semibold text-white font-['Outfit']">
                  Bespoke Storefronts · ERP &amp; CRM Sync
                </span>
                <span className="tabular-nums text-[#38BDF8] font-mono">Est. 2017</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 1: What Is Custom E-commerce + Signs Your Business Needs One */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4 lg:pr-6 lg:border-r lg:border-white/10">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Commerce Architecture</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              What Is Custom E-commerce Development?
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Custom E-commerce development is the process of designing and building an online store around your specific products, pricing, customers and operations, rather than fitting your business into a standard template. It can mean a fully bespoke platform, or a heavily customised Shopify or WooCommerce build with tailored features and integrations.
            </p>
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              For many Gold Coast businesses, a standard store is the right place to start. Our{' '}
              <button
                type="button"
                onClick={() => onNavigate('ecommerce-website-design')}
                className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
              >
                E-commerce website design
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('shopify-website-development')}
                className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
              >
                Shopify website development
              </button>{' '}
              services cover that. Custom development becomes worthwhile when the platform starts limiting how you sell, manage stock or serve customers.
            </p>

            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#060A17]">
              {warehouseImgFailed ? (
                <div className="w-full h-48 bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center p-6 text-center">
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    Inventory, Fulfilment &amp; System Sync
                  </span>
                </div>
              ) : (
                <img
                  src={customEcomWarehousePhoto}
                  alt="Australian wholesale and E-commerce brand showroom syncing live stock and dispatch orders"
                  referrerPolicy="no-referrer"
                  onError={() => setWarehouseImgFailed(true)}
                  className="w-full h-48 sm:h-52 object-cover"
                />
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Commercial Readiness</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
                Signs Your Business Needs a Custom Online Store
              </h2>
              <p className="text-sm sm:text-base text-[#8E9EB5]">
                A custom E-commerce website is usually the right investment when one or more of these apply:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {signItems.map((item) => (
                <div
                  key={item.num}
                  className="p-4 rounded-2xl bg-[#060A17]/75 border border-white/10 flex items-baseline gap-3 text-sm text-[#8E9EB5] leading-snug"
                >
                  <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums shrink-0">
                    {item.num}
                  </span>
                  <span>
                    <strong className="text-white font-bold font-['Outfit']">
                      {item.lead}:
                    </strong>{' '}
                    {item.body}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-sm font-medium text-white leading-relaxed">
              If none of these sound familiar, we&apos;ll tell you. A well-built standard store may serve you better, and we&apos;ll recommend it.
            </p>
          </div>
        </div>
      </section>

      {/* BAND 2: Custom E-commerce Development Services Grid */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Technical Scope</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Our Custom E-commerce Development Services
            </h2>
            <div className="nexus-title-line !mx-0" />
          </div>
          <div className="w-full md:w-72 rounded-2xl overflow-hidden border border-white/10 bg-[#060A17] shrink-0">
            {codeImgFailed ? (
              <div className="w-full h-28 bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center p-4 text-center">
                <span className="text-xs font-bold text-white font-['Outfit']">
                  Custom Code &amp; Checkout Performance
                </span>
              </div>
            ) : (
              <img
                src={customEcomCodePhoto}
                alt="Chine Digital developer writing custom PHP and TypeScript checkout code"
                referrerPolicy="no-referrer"
                onError={() => setCodeImgFailed(true)}
                className="w-full h-28 object-cover"
              />
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceModules.map((mod, idx) => (
            <div
              key={mod.num}
              className={`nexus-card p-6 rounded-3xl space-y-3 ${
                idx === 6 ? 'md:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                {mod.num}
              </div>
              <h3 className="text-lg font-bold text-white font-['Outfit']">
                {mod.title}
              </h3>
              <p className="text-sm text-[#8E9EB5] leading-relaxed">
                {mod.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BAND 3: Custom Build vs Shopify vs WooCommerce Comparison */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Platform Comparison</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Custom Build vs Shopify vs WooCommerce
              </h2>
              <div className="nexus-title-line !mx-0" />
            </div>
            <p className="text-sm text-[#8E9EB5] max-w-md">
              We build across all three, so our advice is based on your requirements rather than a preferred platform.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#060A17]">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider text-[#8E9EB5] w-44">
                    Comparison
                  </th>
                  <th className="py-3.5 px-5 text-sm font-bold text-[#38BDF8] font-['Outfit'] border-t-2 border-t-[#0866FF]">
                    Fully custom build
                  </th>
                  <th className="py-3.5 px-5 text-sm font-bold text-white font-['Outfit']">
                    Shopify
                  </th>
                  <th className="py-3.5 px-5 text-sm font-bold text-white font-['Outfit']">
                    WooCommerce (WordPress)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-sm">
                {comparisonRows.map((row, idx) => (
                  <tr
                    key={row.label}
                    className={idx % 2 === 0 ? 'bg-[#060A17]' : 'bg-[#0D162C]'}
                  >
                    <td className="py-3 px-5 font-bold text-white font-['Outfit']">
                      {row.label}
                    </td>
                    <td className="py-3 px-5 text-white">{row.custom}</td>
                    <td className="py-3 px-5 text-[#8E9EB5]">{row.shopify}</td>
                    <td className="py-3 px-5 text-[#8E9EB5]">{row.woo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* BAND 4: Our 7-Stage Custom E-commerce Development Process */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Delivery Roadmap</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Our Custom E-commerce Development Process
            </h2>
            <div className="nexus-title-line !mx-0" />

            <div className="p-5 sm:p-6 rounded-2xl bg-[#060A17] border border-[#38BDF8]/35 space-y-3.5">
              <div className="flex items-center justify-between text-xs text-[#8E9EB5]">
                <span className="font-mono font-bold text-[#38BDF8] tabular-nums">
                  Stage {activeProcess.num} / 07 · {activeProcess.phase}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveProcessIndex((prev) =>
                        prev === 0 ? processSteps.length - 1 : prev - 1
                      )
                    }
                    aria-label="Previous stage"
                    className="w-8 h-8 rounded-lg border border-white/10 hover:border-[#38BDF8] flex items-center justify-center text-white cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveProcessIndex((prev) =>
                        prev === processSteps.length - 1 ? 0 : prev + 1
                      )
                    }
                    aria-label="Next stage"
                    className="w-8 h-8 rounded-lg border border-white/10 hover:border-[#38BDF8] flex items-center justify-center text-white cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="text-lg font-bold text-white font-['Outfit']">
                {activeProcess.title}
              </h3>
              <p className="text-sm text-[#8E9EB5] leading-relaxed">
                <span className="capitalize">{activeProcess.desc}</span>
              </p>
              <div className="grid grid-cols-7 gap-1.5 pt-1">
                {processSteps.map((st, idx) => (
                  <button
                    key={st.num}
                    type="button"
                    onClick={() => setActiveProcessIndex(idx)}
                    aria-label={`Select stage ${st.num}: ${st.title}`}
                    className={`h-1.5 rounded-full transition-colors cursor-pointer ${
                      idx <= activeProcessIndex
                        ? 'bg-[#0866FF]'
                        : 'bg-white/10 hover:bg-white/25'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border border-white/10 rounded-2xl divide-y divide-white/10 overflow-hidden">
            {processSteps.map((st, idx) => {
              const isActive = activeProcessIndex === idx;
              return (
                <div
                  key={st.num}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveProcessIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveProcessIndex(idx);
                    }
                  }}
                  className={`py-4 px-5 flex items-baseline gap-4 cursor-pointer transition-colors ${
                    isActive ? 'bg-[#0866FF]/15' : 'bg-[#060A17]/50 hover:bg-[#0D162C]'
                  }`}
                >
                  <span
                    className={`text-xs font-mono font-bold tabular-nums shrink-0 ${
                      isActive ? 'text-[#38BDF8]' : 'text-[#8E9EB5]'
                    }`}
                  >
                    {st.num}
                  </span>
                  <p className="text-sm text-[#8E9EB5] leading-relaxed">
                    <strong className="text-white font-bold font-['Outfit']">
                      {st.title}:
                    </strong>{' '}
                    {st.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BAND 5: Built to Be Found on Google and in AI Search + Service Areas */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Search &amp; Structured Data</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Built to Be Found on Google and in AI Search
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              A custom store only pays off if customers can find it. We build SEO foundations in from day one: clean URLs, fast pages, crawlable category structures, product structured data and unique product content.{' '}
              <a
                href="https://developers.google.com/search/docs/appearance/structured-data/product"
                target="_blank"
                rel="noreferrer noopener"
                className="text-[#38BDF8] hover:underline font-semibold inline-flex items-center gap-1"
              >
                <span>Google explains how product structured data helps products show richer results</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              .
            </p>
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              We also structure content so search engines and AI tools, including Google AI Overviews, can clearly understand what you sell and who you serve. Pair your new store with{' '}
              <button
                type="button"
                onClick={() => onNavigate('ecommerce-seo')}
                className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
              >
                E-commerce SEO
              </button>
              ,{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-search-optimisation')}
                className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
              >
                AI search optimisation
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('local-seo')}
                className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
              >
                local SEO
              </button>{' '}
              on the Gold Coast.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4 lg:pl-6 lg:border-l lg:border-white/10">
            <div className="nexus-pill">
              <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Gold Coast · Brisbane · Northern NSW · Australia-Wide</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Serving the Gold Coast and Businesses Across Australia
            </h2>
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              We work with businesses throughout the Gold Coast, including Southport, Surfers Paradise, Broadbeach, Robina, Burleigh Heads, Nerang, Helensvale, Coomera, Varsity Lakes and Carrara. We also deliver custom E-commerce development for clients in Brisbane, northern New South Wales and Australia-wide.
            </p>
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              We build online stores for businesses in retail, tourism, fitness, healthcare, restaurants and tradies.{' '}
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
              >
                See all the industries we work with.
              </button>
            </p>
          </div>
        </div>
      </section>

      {/* BAND 6: Why Choose Chine Digital for Custom E-commerce Development */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3 max-w-3xl">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Gold Coast E-commerce Specialists</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Why Choose Chine Digital for Custom E-commerce Development on the Gold Coast?
            </h2>
            <div className="nexus-title-line !mx-0" />
          </div>
          <div className="text-sm text-[#8E9EB5] whitespace-nowrap">
            Find out more{' '}
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
            >
              about us
            </button>
            , or{' '}
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="text-[#38BDF8] hover:underline font-semibold cursor-pointer inline"
            >
              browse our case studies
            </button>
            .
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {whyChooseItems.map((item) => (
            <div
              key={item.num}
              className="nexus-card p-5 rounded-2xl flex items-baseline gap-3.5"
            >
              <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums shrink-0">
                {item.num}
              </span>
              <p className="text-sm text-[#8E9EB5] leading-relaxed">
                <strong className="text-white font-bold font-['Outfit']">
                  {item.lead}:
                </strong>{' '}
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BAND 7: FAQs (Spacious 1-Col Accordion) */}
      <section className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-3">
          <div className="nexus-pill mx-auto">
            <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Common Questions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Custom E-commerce Development FAQs
          </h2>
          <div className="nexus-title-line" />
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={faq.q}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#0D162C] border-[#38BDF8]/50 shadow-lg shadow-[#0866FF]/10'
                    : 'bg-[#0D162C]/50 border-white/5 hover:border-[#38BDF8]/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#38BDF8] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-[#8E9EB5] leading-relaxed border-t border-white/5">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-[#8E9EB5]">
          Straightforward answers on investment, build timelines, integrations, SEO, and post-launch support.
        </p>
      </section>

      {/* BAND 8: Closing CTA */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-8 sm:p-12 lg:p-16 rounded-3xl border border-[#38BDF8]/35 text-center space-y-6">
          <div className="nexus-pill mx-auto">
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Start With Honest Scope Advice</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit']">
            Ready to Build an Online Store That Fits Your Business?
          </h2>
          <p className="text-sm sm:text-base text-[#8E9EB5] max-w-2xl mx-auto leading-relaxed">
            Tell us what you sell and what isn&apos;t working. We&apos;ll recommend the right approach and give you a clear, no-obligation quote.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenEstimator}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all duration-200 whitespace-nowrap"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
              className="px-5 py-3 rounded-xl bg-[#0D162C] hover:bg-[#121E3C] border border-[#1E3A8A] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-200 hover:border-[#38BDF8] whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#38BDF8]" />
              <span>Call 0485 921 955</span>
            </a>
          </div>
        </div>
      </section>

      {/* BAND 9: Related E-commerce & Web Services */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit']">
            Related E-commerce &amp; Web Services
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('service-ecommerce')}
            className="text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
          >
            <span>All E-commerce Services</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {relatedItems.map((sub) => (
            <button
              key={sub.slug}
              type="button"
              onClick={() => onNavigate(sub.slug)}
              className="p-5 rounded-2xl bg-[#0D162C]/80 border border-white/10 hover:border-[#38BDF8]/50 text-left space-y-2 transition-all duration-200 cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-bold text-white font-['Outfit'] group-hover:text-[#38BDF8] transition-colors">
                  {sub.title}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
              </div>
              {sub.description && (
                <p className="text-xs text-[#8E9EB5] line-clamp-2 leading-relaxed">
                  {sub.description}
                </p>
              )}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
