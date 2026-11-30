import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Globe,
  LayoutTemplate,
  MapPin,
  Minus,
  Phone,
  Plus,
  RefreshCw,
  Search,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { getServiceCategoryBySlug } from '../data/servicesCatalog';
import { PageRoute } from '../types';
import heroShowcaseImg from '../assets/images/website-design-goldcoast-hero.webp';
import resultsStudioImg from '../assets/images/website-design-results-studio.webp';
import seoBackdropImg from '../assets/images/website-design-seo-ai-backdrop.webp';
import goldCoastBgImg from '../assets/images/small-business-website-design-goldcoast-studio-bg.webp';

interface WebsiteDesignPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx (max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8)
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';
const QUOTE_URL = 'https://chinedigital.com.au/get-a-quote/';

export const WebsiteDesignPage: React.FC<WebsiteDesignPageProps> = ({
  onNavigate,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [studioImgFailed, setStudioImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const webCategory = getServiceCategoryBySlug('service-web');
  const relatedWebServices = webCategory
    ? webCategory.subServices.filter((s) => s.slug !== 'website-design')
    : [];

  useEffect(() => {
    const scriptId = 'website-design-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/website-design-gold-coast/#service',
          name: 'Website Design Gold Coast',
          alternateName: [
            'web design Gold Coast',
            'Gold Coast web designer',
            'website development Gold Coast',
            'custom website design',
            'small business website design Gold Coast',
          ],
          serviceType: 'Custom Website Design & Development',
          url: 'https://chinedigital.com.au/website-design-gold-coast/',
          description:
            'Custom website design Gold Coast businesses can rely on. Fast, mobile-first, SEO-ready websites built to generate enquiries. Free quote: 0485 921 955.',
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
            'Carrara',
            'Southport',
            'Surfers Paradise',
            'Broadbeach',
            'Robina',
            'Nerang',
            'Burleigh Heads',
            'Palm Beach',
            'Coolangatta',
            'Varsity Lakes',
            'Mudgeeraba',
            'Helensvale',
            'Hope Island',
            'Coomera',
            'Brisbane',
            'Northern NSW',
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
              name: 'Website Design Gold Coast',
              item: 'https://chinedigital.com.au/website-design-gold-coast/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How much does a website cost on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The cost depends on the number of pages, custom features, E-commerce requirements, integrations and content needs. A small business brochure website costs less than a custom E-commerce store or web application. We provide a clear, itemised quote after a free consultation, so you know exactly what is included before any work begins.',
              },
            },
            {
              '@type': 'Question',
              name: 'How long does it take to build a website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A straightforward business website usually takes a few weeks. Larger projects such as E-commerce stores, custom functionality or web applications can take a few months. We give you a timeline before we start and keep you updated at every stage.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will my website be optimised for Google and AI search?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Every website we build includes on-page SEO foundations, a logical site structure, fast loading, mobile responsiveness and schema markup. We also structure your content to answer customer questions clearly, which helps search engines and AI tools such as Google AI Overviews understand and reference your business.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I update my website myself?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We build on user-friendly platforms such as WordPress and Shopify, so you can edit text, images and products without coding. We show you how to manage your site and remain available if you need help.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you redesign existing websites?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We redesign outdated or underperforming websites, improving design, speed, mobile usability and conversions. We manage redirects and SEO migration carefully to protect the rankings you already have.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you only work with Gold Coast businesses?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Our home base is the Gold Coast, Queensland, and local businesses are our main focus. We also work with businesses in Brisbane and across Australia, using phone, email and video meetings.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you offer support after the website launches?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We offer ongoing maintenance, updates, security checks and performance monitoring. We can also help you grow with SEO, Google Business Profile optimisation, digital marketing and AI automation.',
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
      const tag = document.getElementById(scriptId);
      if (tag) tag.remove();
    };
  }, []);

  const inlineLinkClass =
    'text-[#38BDF8] hover:text-[#18C8FF] underline decoration-[#38BDF8]/40 hover:decoration-[#18C8FF] underline-offset-4 font-semibold cursor-pointer inline transition-colors';
  const extLinkClass =
    'text-[#38BDF8] hover:text-[#18C8FF] underline decoration-[#38BDF8]/40 hover:decoration-[#18C8FF] underline-offset-4 font-medium inline-flex items-baseline gap-1 transition-colors';

  const atAGlanceItems: React.ReactNode[] = [
    'Custom website design built around your business, not a recycled template',
    <React.Fragment key="dev-platforms">
      Development in{' '}
      <button
        type="button"
        onClick={() => onNavigate('wordpress-website-development')}
        className={inlineLinkClass}
      >
        WordPress
      </button>
      ,{' '}
      <button
        type="button"
        onClick={() => onNavigate('shopify-website-development')}
        className={inlineLinkClass}
      >
        Shopify
      </button>
      , WooCommerce or hand-coded{' '}
      <button
        type="button"
        onClick={() => onNavigate('php-website-development')}
        className={inlineLinkClass}
      >
        PHP
      </button>
      , HTML, CSS and JavaScript
    </React.Fragment>,
    <React.Fragment key="seo-foundations">
      SEO foundations built in from day one, including{' '}
      <button
        type="button"
        onClick={() => onNavigate('local-seo')}
        className={inlineLinkClass}
      >
        local SEO
      </button>{' '}
      for the Gold Coast
    </React.Fragment>,
    'Content structured for Google AI Overviews and AI search tools (AEO and GEO)',
    'Mobile-first, fast-loading and accessible design',
    <React.Fragment key="one-local-team">
      One local team for design, development,{' '}
      <button
        type="button"
        onClick={() => onNavigate('seo')}
        className={inlineLinkClass}
      >
        SEO
      </button>
      ,{' '}
      <button
        type="button"
        onClick={() => onNavigate('ecommerce-website-design')}
        className={inlineLinkClass}
      >
        E-commerce
      </button>
      , automation and ongoing support
    </React.Fragment>,
  ];

  const services: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    titleWhite: string;
    titleAccent: string;
    featured?: boolean;
    content: React.ReactNode;
  }[] = [
    {
      number: '01',
      icon: LayoutTemplate,
      titleWhite: 'Custom ',
      titleAccent: 'Website Design',
      featured: true,
      content:
        'Every layout is designed around your brand, your services and your customers. We plan clear page structures, strong calls to action and content that explains what you do in plain language. The result is a professional website that builds trust and generates enquiries.',
    },
    {
      number: '02',
      icon: Code2,
      titleWhite: 'Website Development: ',
      titleAccent: 'WordPress, PHP and Modern Web Technologies',
      featured: true,
      content: (
        <>
          We build on{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className={inlineLinkClass}
          >
            WordPress
          </button>{' '}
          for businesses that want to edit their own content, and hand-code in{' '}
          <button
            type="button"
            onClick={() => onNavigate('php-website-development')}
            className={inlineLinkClass}
          >
            PHP
          </button>
          , HTML, CSS and JavaScript when a project needs custom features or extra performance. Every build is clean, secure and easy to maintain.
        </>
      ),
    },
    {
      number: '03',
      icon: ShoppingBag,
      titleWhite: 'E-commerce Website Design: ',
      titleAccent: 'Shopify and WooCommerce',
      content: (
        <>
          Selling online? We design and develop{' '}
          <button
            type="button"
            onClick={() => onNavigate('shopify-website-development')}
            className={inlineLinkClass}
          >
            Shopify
          </button>{' '}
          and WooCommerce stores with clear product pages, simple checkouts, secure payment gateways and shipping set up for Australian customers.
        </>
      ),
    },
    {
      number: '04',
      icon: RefreshCw,
      titleWhite: 'Website ',
      titleAccent: 'Redesign',
      content: (
        <>
          If your current website is outdated, slow or not generating leads, we can{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-redesign')}
            className={inlineLinkClass}
          >
            redesign it
          </button>
          . We keep what works, fix what doesn&apos;t, and protect your existing Google rankings with proper redirects and SEO migration.
        </>
      ),
    },
    {
      number: '05',
      icon: Cpu,
      titleWhite: 'Web Applications, ',
      titleAccent: 'Software and Mobile Apps',
      content: (
        <>
          Some businesses need more than a website. We develop{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-software-development')}
            className={inlineLinkClass}
          >
            custom software
          </button>
          , client portals, booking and billing systems, and Android and iOS{' '}
          <button
            type="button"
            onClick={() => onNavigate('mobile-app-development')}
            className={inlineLinkClass}
          >
            mobile apps
          </button>{' '}
          that connect with your website.
        </>
      ),
    },
    {
      number: '06',
      icon: Bot,
      titleWhite: 'AI Automation and ',
      titleAccent: 'Smart Integrations',
      content: (
        <>
          We connect your website to the tools you already use: CRMs, email marketing, booking systems and payment platforms. We also build{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-automation')}
            className={inlineLinkClass}
          >
            AI-powered automation
          </button>{' '}
          such as{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-chatbot-development')}
            className={inlineLinkClass}
          >
            chat assistants
          </button>
          , lead routing and automated follow-ups, so fewer enquiries slip through the cracks.
        </>
      ),
    },
  ];

  const searchPillars: {
    icon: React.ComponentType<{ className?: string }>;
    titleWhite: string;
    titleAccent: string;
    desc: React.ReactNode;
  }[] = [
    {
      icon: Search,
      titleWhite: 'SEO ',
      titleAccent: '(Search Engine Optimisation)',
      desc: (
        <>
          keyword research, optimised titles and meta descriptions, logical site structure, internal linking, fast load times and{' '}
          <button
            type="button"
            onClick={() => onNavigate('seo')}
            className={inlineLinkClass}
          >
            technical SEO
          </button>
          .
        </>
      ),
    },
    {
      icon: MapPin,
      titleWhite: 'Local ',
      titleAccent: 'SEO',
      desc: (
        <>
          Gold Coast location signals, service-area pages, consistent business details and{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-business-profile')}
            className={inlineLinkClass}
          >
            Google Business Profile optimisation
          </button>
          , so you appear in local and map results.
        </>
      ),
    },
    {
      icon: CheckCircle2,
      titleWhite: 'AEO ',
      titleAccent: '(Answer Engine Optimisation)',
      desc: 'content written to answer real customer questions clearly and directly, with well-structured FAQs.',
    },
    {
      icon: Sparkles,
      titleWhite: 'GEO ',
      titleAccent: '(Generative Engine Optimisation)',
      desc: (
        <>
          clear, accurate and well-organised content with structured data (schema markup), helping AI tools understand who you are, what you offer and where you operate.
        </>
      ),
    },
  ];

  const processSteps: {
    step: string;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      step: '01',
      title: 'Discovery and research.',
      desc: 'We learn about your business, customers, competitors and goals, then agree on the scope.',
    },
    {
      step: '02',
      title: 'Strategy and planning.',
      desc: 'We map the sitemap, page structure, keywords and calls to action.',
    },
    {
      step: '03',
      title: 'Design.',
      desc: 'We create the visual design and user experience for desktop and mobile, and refine it with your feedback.',
    },
    {
      step: '04',
      title: 'Development.',
      desc: 'We build the site, connect your integrations and add SEO and schema foundations.',
    },
    {
      step: '05',
      title: 'Testing and quality assurance.',
      desc: 'We test speed, mobile responsiveness, forms, browsers and security before launch.',
    },
    {
      step: '06',
      title: 'Launch and ongoing support.',
      desc: (
        <>
          We launch, submit your site to Google Search Console and stay available for updates,{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            maintenance
          </button>{' '}
          and growth.
        </>
      ),
    },
  ];

  const whyChinePoints = [
    {
      num: '01',
      title: 'Local and accessible.',
      desc: 'We are based in Carrara on the Gold Coast, and you deal directly with the people building your site.',
    },
    {
      num: '02',
      title: 'Established since 2017.',
      desc: 'We have been designing websites and digital solutions for businesses since 2017.',
    },
    {
      num: '03',
      title: 'One team, end to end.',
      desc: 'Design, development, SEO, E-commerce, software, apps and AI automation all sit under one roof.',
    },
    {
      num: '04',
      title: 'Built for growth.',
      desc: 'Your website is planned around enquiries and sales, not just appearance.',
    },
    {
      num: '05',
      title: 'Clear communication.',
      desc: 'You get a defined scope, a timeline before work starts and regular updates throughout.',
    },
    {
      num: '06',
      title: 'Support after launch.',
      desc: 'Maintenance, updates and performance checks keep your site secure and up to date.',
    },
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'How much does a website cost on the Gold Coast?',
      a: 'The cost depends on the number of pages, custom features, E-commerce requirements, integrations and content needs. A small business brochure website costs less than a custom E-commerce store or web application. We provide a clear, itemised quote after a free consultation, so you know exactly what is included before any work begins.',
    },
    {
      q: 'How long does it take to build a website?',
      a: 'A straightforward business website usually takes a few weeks. Larger projects such as E-commerce stores, custom functionality or web applications can take a few months. We give you a timeline before we start and keep you updated at every stage.',
    },
    {
      q: 'Will my website be optimised for Google and AI search?',
      a: 'Yes. Every website we build includes on-page SEO foundations, a logical site structure, fast loading, mobile responsiveness and schema markup. We also structure your content to answer customer questions clearly, which helps search engines and AI tools such as Google AI Overviews understand and reference your business.',
    },
    {
      q: 'Can I update my website myself?',
      a: (
        <>
          Yes. We build on user-friendly platforms such as{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className={inlineLinkClass}
          >
            WordPress
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('shopify-website-development')}
            className={inlineLinkClass}
          >
            Shopify
          </button>
          , so you can edit text, images and products without coding. We show you how to manage your site and remain available if you need help.
        </>
      ),
    },
    {
      q: 'Do you redesign existing websites?',
      a: 'Yes. We redesign outdated or underperforming websites, improving design, speed, mobile usability and conversions. We manage redirects and SEO migration carefully to protect the rankings you already have.',
    },
    {
      q: 'Do you only work with Gold Coast businesses?',
      a: 'Our home base is the Gold Coast, Queensland, and local businesses are our main focus. We also work with businesses in Brisbane and across Australia, using phone, email and video meetings.',
    },
    {
      q: 'Do you offer support after the website launches?',
      a: (
        <>
          Yes. We offer ongoing maintenance, updates, security checks and performance monitoring. We can also help you grow with{' '}
          <button
            type="button"
            onClick={() => onNavigate('seo')}
            className={inlineLinkClass}
          >
            SEO
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-business-profile')}
            className={inlineLinkClass}
          >
            Google Business Profile optimisation
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('digital-marketing')}
            className={inlineLinkClass}
          >
            digital marketing
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-automation')}
            className={inlineLinkClass}
          >
            AI automation
          </button>
          .
        </>
      ),
    },
  ];

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. FUTURISTIC HERO WITH BACKDROP IMAGE & DUAL-COLOR SOLID HEADING
      ===================================================================== */}
      <section className="sb-photo-band relative pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden bg-[#050814]">
        <img
          src={seoBackdropImg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/82 via-[#050814]/72 to-[#060A17]"
        />

        <div className={`${SITE_CONTAINER} relative z-10 space-y-12`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12]">
                <span className="text-white">Gold Coast Web Design </span>
                <span className="text-[#38BDF8]">
                  That Brings You More Enquiries
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Chine Digital is a Gold Coast web design and development agency, established in 2017 and based in Carrara, QLD. We design and build custom, mobile-first websites for small and medium-sized businesses. Every site is built to load quickly, rank in Google, show up in AI-powered search, and turn visitors into phone calls and enquiries.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Your website is often the first conversation a customer has with your business. If it is slow, hard to use on a phone, or vague about what you offer, people leave and call someone else. We build websites that answer customer questions clearly, reflect your brand properly, and make it easy to take the next step.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={QUOTE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all"
                >
                  <span>Get a Free Website Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="tel:0485921955"
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call 0485 921 955</span>
                </a>
              </div>
            </div>

            {/* Right Visual Column — Bespoke Generated Hero Image */}
            <div className="lg:col-span-6">
              <div className="php-float relative rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C]/80 p-2.5 shadow-[0_24px_70px_-18px_rgba(8,102,255,0.45)]">
                {!heroImgFailed ? (
                  <img
                    src={heroShowcaseImg}
                    alt="Website Design Gold Coast"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center border border-white/10">
                    <Globe className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* At a Glance Glass Feature Bar */}
          <div className="nexus-card rounded-3xl p-7 sm:p-9 border border-[#38BDF8]/30 space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-center">
              <span className="text-white">At a glance: </span>
              <span className="text-[#38BDF8]">
                what you get with Chine Digital
              </span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {atAGlanceItems.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-[#060A17]/70 border border-white/10 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" />
                  <p className="text-xs sm:text-sm text-[#A8B3C7] leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. GOLD COAST WEB DESIGN BUILT FOR RESULTS, NOT JUST LOOKS
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!studioImgFailed ? (
                  <img
                    src={resultsStudioImg}
                    alt="Gold Coast Web Design Built for Results, Not Just Looks"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setStudioImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <LayoutTemplate className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Gold Coast Web Design Built for </span>
                <span className="text-[#38BDF8]">Results, Not Just Looks</span>
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                A good-looking website is only the starting point. A website that works for your business also needs to be found, trusted and easy to act on. Our website design Gold Coast service brings design,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-development')}
                  className={inlineLinkClass}
                >
                  development
                </button>{' '}
                and search visibility together, so your new site supports your marketing from launch day.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                We work with trades and home services, health and wellness providers, hospitality, real estate, professional services, retail and online stores. Whatever your industry, we start with your customers: what they search for, what they need to know, and what convinces them to get in touch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. OUR WEBSITE DESIGN AND DEVELOPMENT SERVICES (CENTERED 6-CARD GRID)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Our Website Design and </span>
              <span className="text-[#38BDF8]">Development Services</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.number}
                  className={`${
                    service.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-7 sm:p-8 flex flex-col items-center justify-center text-center gap-5 relative overflow-hidden`}
                >
                  {service.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                    />
                  )}

                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8]">
                    {service.number}
                  </span>

                  <div className="flex flex-col items-center space-y-4">
                    <div
                      className={
                        service.featured
                          ? 'nexus-icon-box nexus-icon-box-active'
                          : 'nexus-icon-box'
                      }
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold leading-snug">
                      <span className="text-white">{service.titleWhite}</span>
                      <span className="text-[#38BDF8]">
                        {service.titleAccent}
                      </span>
                    </h3>

                    <p className="text-sm text-[#A8B3C7] leading-relaxed">
                      {service.content}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. SEO, AEO AND GEO BUILT INTO EVERY WEBSITE (FULL-BLEED BACKDROP)
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={seoBackdropImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/88 via-[#050814]/78 to-[#050814]/92"
        />

        <div className={`${SITE_CONTAINER} relative z-10 space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">SEO, AEO and GEO </span>
              <span className="text-[#38BDF8]">Built Into Every Website</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Customers no longer find businesses only through the ten blue links. They also use Google AI Overviews, Google AI Mode and AI assistants such as ChatGPT, Gemini and Perplexity. We build your website so it can be found and understood across all of them.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {searchPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.titleWhite}
                  className="nexus-card rounded-3xl p-7 flex flex-col items-center text-center space-y-4 border-t-2 border-t-[#38BDF8]"
                >
                  <div className="nexus-icon-box nexus-icon-box-active">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold leading-snug">
                    <span className="text-white">{pillar.titleWhite}</span>
                    <span className="text-[#38BDF8]">{pillar.titleAccent}</span>
                  </h3>
                  <p className="text-sm text-[#A8B3C7] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="nexus-card-active rounded-2xl p-6 sm:p-8 border border-[#38BDF8]/40 text-center max-w-5xl mx-auto">
            <p className="text-sm sm:text-base text-white leading-relaxed">
              There is no shortcut to AI visibility.{' '}
              <a
                href="https://developers.google.com/search/docs/appearance/ai-features"
                target="_blank"
                rel="noopener noreferrer"
                className={extLinkClass}
              >
                <span>Google&apos;s own guidance</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
              </a>{' '}
              says the same SEO fundamentals apply: helpful, original content, a technically sound website and a good user experience. That is exactly how we build.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. OUR WEBSITE DESIGN PROCESS (CENTERED 6-STAGE TIMELINE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Our Website </span>
              <span className="text-[#38BDF8]">Design Process</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] bg-[#38BDF8]/40"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
              {processSteps.map((stage) => (
                <div
                  key={stage.step}
                  className="relative nexus-card rounded-2xl p-6 flex flex-col items-center text-center gap-4"
                >
                  <div className="relative z-10 w-10 h-10 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] text-white font-mono text-xs font-bold flex items-center justify-center shadow-md shadow-[#0866FF]/30">
                    {stage.step}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      {stage.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A8B3C7] leading-relaxed">
                      {stage.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. WHY GOLD COAST BUSINESSES CHOOSE CHINE DIGITAL
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Why Gold Coast Businesses </span>
                <span className="text-[#38BDF8]">Choose Chine Digital</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
            </div>

            <div className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10">
              {whyChinePoints.map((pt) => (
                <div
                  key={pt.num}
                  className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                >
                  <div className="sm:col-span-2 font-mono text-sm font-semibold text-[#38BDF8]">
                    {pt.num}
                  </div>
                  <div className="sm:col-span-10 space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {pt.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                      {pt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. WEBSITE DESIGN ACROSS THE GOLD COAST AND AUSTRALIA (TWILIGHT BACKDROP)
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={goldCoastBgImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/88 via-[#050814]/78 to-[#050814]/92"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="nexus-card rounded-3xl p-8 sm:p-12 lg:p-14 border border-[#38BDF8]/30 text-center max-w-5xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Website Design Across the </span>
              <span className="text-[#38BDF8]">Gold Coast and Australia</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-4xl mx-auto">
              We work with businesses throughout the Gold Coast, including Carrara, Southport, Surfers Paradise, Broadbeach, Robina, Nerang, Burleigh Heads, Palm Beach, Coolangatta, Varsity Lakes, Mudgeeraba, Helensvale, Hope Island and Coomera. We also design and build websites for businesses in Brisbane, Northern NSW and right across Australia, with remote meetings and the same level of service.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all"
              >
                <span>Book a Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. WEBSITE DESIGN GOLD COAST: FREQUENTLY ASKED QUESTIONS
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Website Design Gold Coast: </span>
                <span className="text-[#38BDF8]">
                  Frequently Asked Questions
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `wd-faq-panel-${idx}`;
                const buttonId = `wd-faq-btn-${idx}`;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'nexus-card-active border-[#38BDF8]/55'
                        : 'nexus-card border-white/10'
                    }`}
                  >
                    <h3 className="m-0">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-semibold text-white leading-snug">
                          {faq.q}
                        </span>
                        <span className="w-8 h-8 rounded-lg bg-[#060A17]/70 border border-white/10 flex items-center justify-center shrink-0 text-[#38BDF8]">
                          {isOpen ? (
                            <Minus className="w-4 h-4" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
                        </span>
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#A8B3C7] leading-relaxed border-t border-white/10"
                      >
                        <div className="pt-4">{faq.a}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8B. RELATED WEB DESIGN & DEVELOPMENT SERVICES
      ===================================================================== */}
      {webCategory && relatedWebServices.length > 0 && (
        <section className="py-12 sm:py-16 border-t border-white/10">
          <div className={`${SITE_CONTAINER} space-y-6`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                  Website Design &amp; Development Services
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">
                  Specialized Web Design &amp; Development
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('service-web')}
                className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>All Web Design Services</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedWebServices.map((svc) => (
                <button
                  key={svc.slug}
                  type="button"
                  onClick={() => onNavigate(svc.slug)}
                  className="p-5 rounded-2xl bg-[#0D162C]/80 border border-white/10 hover:border-[#38BDF8]/50 text-left transition-colors cursor-pointer group flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="text-sm font-bold text-white group-hover:text-[#38BDF8] truncate font-['Outfit']">
                      {svc.name}
                    </div>
                    <div className="text-xs text-[#8E9EB5] line-clamp-1">
                      {svc.tagline}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8E9EB5] group-hover:text-[#38BDF8] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          9. READY TO BUILD A WEBSITE THAT WORKS FOR YOUR BUSINESS? (FINAL CTA)
      ===================================================================== */}
      <section className="pt-8 pb-4">
        <div className={SITE_CONTAINER}>
          <div className="sb-photo-band relative rounded-3xl overflow-hidden border border-[#38BDF8]/40 p-8 sm:p-12 lg:p-16 bg-[#050814]">
            <img
              src={seoBackdropImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/82 via-[#060A17]/80 to-[#050814]/92"
            />

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                <span className="text-white">Ready to Build a Website </span>
                <span className="text-[#38BDF8]">
                  That Works for Your Business?
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                If you want a professional website that gets found on Google, builds trust with customers and generates real enquiries, talk to Chine Digital. Tell us about your business and goals, and we will recommend the right solution with a clear, no-obligation quote.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <a
                  href={QUOTE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-[#0866FF]/30 transition-all"
                >
                  <span>Get a Free Website Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="tel:0485921955"
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call 0485 921 955</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
