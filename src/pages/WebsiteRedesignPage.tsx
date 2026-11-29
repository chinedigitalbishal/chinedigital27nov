import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  LayoutTemplate,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  RefreshCw,
  Search,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { PageRoute } from '../types';
import redesignHeroImg from '../assets/images/website-redesign-hero.webp';
import strategyStudioImg from '../assets/images/website-redesign-strategy-studio.webp';
import ecommerceIntegrationsImg from '../assets/images/website-redesign-ecommerce-integrations.webp';
import techBackdropImg from '../assets/images/website-development-tech-backdrop.webp';
import goldCoastBgImg from '../assets/images/small-business-website-design-goldcoast-studio-bg.webp';

interface WebsiteRedesignPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx (max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8)
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';

export const WebsiteRedesignPage: React.FC<WebsiteRedesignPageProps> = ({
  onNavigate,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [strategyImgFailed, setStrategyImgFailed] = useState(false);
  const [ecomImgFailed, setEcomImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inject Schema.org JSON-LD (Service, BreadcrumbList, FAQPage) for Website Redesign Gold Coast
  useEffect(() => {
    const scriptId = 'website-redesign-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/website-redesign/#service',
          name: 'Website Redesign Gold Coast',
          alternateName: [
            'Website Redesign Gold Coast',
            'Website Refresh Gold Coast',
            'SEO Website Migration Gold Coast',
            'E-commerce Website Redesign Gold Coast',
            'Custom Website Redesign Australia',
          ],
          serviceType: 'Website Redesign, SEO Migration & Business Integrations',
          url: 'https://chinedigital.com.au/website-redesign/',
          description:
            'Website redesign on the Gold Coast with custom design, SEO and business integrations. Talk to Chine Digital about improving your website and customer enquiries.',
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
          areaServed: ['Gold Coast', 'Queensland', 'Australia'],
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
              name: 'Website Redesign Gold Coast',
              item: 'https://chinedigital.com.au/website-redesign/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How much does a website redesign cost?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Pricing depends on the number of pages, platform, content requirements, custom features and migration complexity. A design refresh has a different scope from a full rebuild. Share your existing website and priorities so we can discuss a suitable approach and quote.',
              },
            },
            {
              '@type': 'Question',
              name: 'How long does a website redesign take?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The timeframe depends on the scope, content preparation, integrations and approval process. We discuss an expected schedule after reviewing your requirements. More complex websites generally need additional planning and testing.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I keep my domain and existing content?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, a redesign can usually retain your domain. Useful content, images and page addresses can also remain where appropriate. We assess what should be retained, improved or removed based on its relevance to your customers.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will a redesign improve my Google rankings?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A redesign can address technical and content problems that limit visibility. However, better rankings are not automatic. Competition, content quality, existing authority and ongoing SEO all influence performance.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you guarantee inclusion in Google AI Overviews?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. We can improve technical accessibility and create clearer, more useful content, but Google controls when AI Overviews appear and which websites they reference. Our focus is on sustainable search foundations and customer value.',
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
    'text-[#38BDF8] hover:text-[#18C8FF] underline decoration-[#38BDF8]/40 hover:decoration-[#18C8FF] underline-offset-4 font-semibold inline-flex items-baseline gap-1 transition-colors';

  const redesignSigns: string[] = [
    'Your website no longer reflects your services or branding.',
    'Mobile visitors struggle with navigation, text or forms.',
    'Important pages load slowly or features work inconsistently.',
    'You receive website visits but few suitable enquiries.',
    'Updating content is difficult or time-consuming.',
    'Your current platform cannot support essential integrations.',
  ];

  const customPillars: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    titleWhite: string;
    titleAccent: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      number: '01',
      icon: LayoutTemplate,
      titleWhite: 'Clear Layouts and ',
      titleAccent: 'Straightforward Customer Journeys',
      paragraphs: [
        'Visitors should quickly understand what you offer, whether you can help them and how to contact you.',
        <>
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ui-ux-design')}
            className={inlineLinkClass}
          >
            UI and UX design services
          </button>{' '}
          focus on organising information and interactions around those needs.
          Clear navigation, readable service pages and well-positioned calls to
          action help people move through your website with confidence.
        </>,
        'We also consider the information customers need before enquiring, such as service scope, project examples, business details and answers to common questions.',
      ],
    },
    {
      number: '02',
      icon: Code2,
      titleWhite: 'Responsive Websites With ',
      titleAccent: 'Practical Performance Improvements',
      paragraphs: [
        <>
          Our development capabilities include{' '}
          <button
            type="button"
            onClick={() => onNavigate('php-website-development')}
            className={inlineLinkClass}
          >
            PHP
          </button>
          , HTML, CSS, JavaScript and modern web technologies. For businesses
          that need straightforward content management,{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className={inlineLinkClass}
          >
            WordPress website development
          </button>{' '}
          may provide a suitable foundation. Custom development can address more
          specific functionality.
        </>,
        'Responsive layouts help your website adapt to mobile phones, tablets and desktops. We consider image sizes, loading behaviour, accessible design practices and form usability.',
        <>
          Where performance is a concern,{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-speed-optimisation')}
            className={inlineLinkClass}
          >
            website speed optimisation
          </button>{' '}
          can help identify unnecessary loading delays and opportunities to
          improve the browsing experience.
        </>,
      ],
    },
  ];

  const seoMigrationChecklist: string[] = [
    'Reviewing existing landing pages and available search data.',
    'Retaining valuable content and useful page addresses.',
    'Mapping permanent redirects where URLs change.',
    'Improving page titles, headings and internal links.',
    'Checking indexing settings, canonical URLs and XML sitemaps.',
    'Reviewing search performance after launch.',
  ];

  const ecommerceIntegrationCards: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    titleWhite: string;
    titleAccent: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      number: '01',
      icon: ShoppingBag,
      titleWhite: 'Make Shopping ',
      titleAccent: 'Easier',
      paragraphs: [
        'An online store should help customers find products, understand their options and complete purchases without unnecessary friction.',
        <>
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-website-design')}
            className={inlineLinkClass}
          >
            E-commerce website design services
          </button>{' '}
          can address product navigation, category structure, mobile layouts and
          checkout usability. We work with{' '}
          <button
            type="button"
            onClick={() => onNavigate('shopify-website-development')}
            className={inlineLinkClass}
          >
            Shopify
          </button>
          , WooCommerce and{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-ecommerce-development')}
            className={inlineLinkClass}
          >
            custom E-commerce solutions
          </button>
          .
        </>,
        'Before recommending a platform change, we consider your product range, operational requirements and existing integrations. Where migration is needed, product information, customer data and important URLs require careful planning.',
      ],
    },
    {
      number: '02',
      icon: Cpu,
      titleWhite: 'Connect Your Website With ',
      titleAccent: 'Everyday Operations',
      paragraphs: [
        'Your website can support what happens after a customer submits an enquiry.',
        <>
          Our capabilities include{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-automation')}
            className={inlineLinkClass}
          >
            AI automation
          </button>
          ,{' '}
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
            onClick={() => onNavigate('mobile-app-development')}
            className={inlineLinkClass}
          >
            mobile app development
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('api-integration')}
            className={inlineLinkClass}
          >
            business integrations
          </button>
          . Depending on your requirements, these can support enquiry routing,
          appointment requests, customer portals or connections with existing
          systems.
        </>,
        'We help identify where automation could reduce repetitive administration and where human review remains important. Additional features are scoped around a defined business need, with consideration for data handling and ongoing maintenance.',
      ],
    },
  ];

  const redesignSteps: {
    step: string;
    titleWhite: string;
    titleAccent: string;
    desc: React.ReactNode;
  }[] = [
    {
      step: '01',
      titleWhite: '1. Understand Your Business and ',
      titleAccent: 'Existing Website',
      desc: 'We discuss your customers, services, current challenges and objectives. Where access is available, website analytics and search data help inform priorities.',
    },
    {
      step: '02',
      titleWhite: '2. Plan the Structure, ',
      titleAccent: 'Content and Features',
      desc: 'We map the proposed pages, navigation and customer journeys. This stage also considers content updates, platform requirements, integrations and any page addresses that need to be retained or redirected.',
    },
    {
      step: '03',
      titleWhite: '3. Design and ',
      titleAccent: 'Develop',
      desc: 'We create layouts that reflect your brand and build the agreed functionality. The focus is on helping customers find information, understand your services and use the website comfortably.',
    },
    {
      step: '04',
      titleWhite: '4. Test and ',
      titleAccent: 'Launch',
      desc: 'Before launch, we check key pages, mobile layouts, forms and agreed integrations. Launch preparation also includes reviewing redirects, tracking and search visibility settings.',
    },
    {
      step: '05',
      titleWhite: '5. Maintain and ',
      titleAccent: 'Improve',
      desc: (
        <>
          A website needs attention after launch. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            website maintenance services
          </button>{' '}
          can support updates and ongoing upkeep, while further{' '}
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
            onClick={() => onNavigate('digital-marketing')}
            className={inlineLinkClass}
          >
            digital marketing
          </button>{' '}
          work can respond to customer behaviour and business priorities.
        </>
      ),
    },
  ];

  const faqs: { q: string; a: string }[] = [
    {
      q: 'How much does a website redesign cost?',
      a: 'Pricing depends on the number of pages, platform, content requirements, custom features and migration complexity. A design refresh has a different scope from a full rebuild. Share your existing website and priorities so we can discuss a suitable approach and quote.',
    },
    {
      q: 'How long does a website redesign take?',
      a: 'The timeframe depends on the scope, content preparation, integrations and approval process. We discuss an expected schedule after reviewing your requirements. More complex websites generally need additional planning and testing.',
    },
    {
      q: 'Can I keep my domain and existing content?',
      a: 'Yes, a redesign can usually retain your domain. Useful content, images and page addresses can also remain where appropriate. We assess what should be retained, improved or removed based on its relevance to your customers.',
    },
    {
      q: 'Will a redesign improve my Google rankings?',
      a: 'A redesign can address technical and content problems that limit visibility. However, better rankings are not automatic. Competition, content quality, existing authority and ongoing SEO all influence performance.',
    },
    {
      q: 'Can you guarantee inclusion in Google AI Overviews?',
      a: 'No. We can improve technical accessibility and create clearer, more useful content, but Google controls when AI Overviews appear and which websites they reference. Our focus is on sustainable search foundations and customer value.',
    },
  ];

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. BUILD A STRONGER DIGITAL PRESENCE (ATMOSPHERIC BACKDROP + VISUAL)
      ===================================================================== */}
      <section className="sb-photo-band relative pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden bg-[#050814]">
        <img
          src={techBackdropImg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/82 via-[#050814]/70 to-[#060A17]"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <h2
                className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-[1.14]"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Website Redesign Gold Coast — </span>
                <span className="text-[#38BDF8]">
                  Build a Stronger Digital Presence
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed">
                Refresh your website with purposeful design, stronger SEO
                foundations and a clearer path from visitor to customer.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Your website should reflect the quality of your business and
                make it easy for customers to take the next step. If it feels
                outdated, performs poorly on mobile or generates few relevant
                enquiries, it may be time for a considered redesign.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Chine Digital helps Gold Coast businesses improve their websites
                through custom design, development and search-focused planning.
                Established in 2017, we support small and medium-sized
                businesses across Queensland and Australia.
              </p>
            </div>

            <div className="lg:col-span-6 flex items-center">
              <div className="php-float w-full rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C]/80 p-2.5 shadow-[0_24px_70px_-18px_rgba(8,102,255,0.45)]">
                {!heroImgFailed ? (
                  <img
                    src={redesignHeroImg}
                    alt="Website Redesign Gold Coast modern desktop and mobile layout showcase"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full min-h-[260px] lg:min-h-[390px] aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex flex-col items-center justify-center gap-3 border border-white/10">
                    <RefreshCw className="w-12 h-12 text-[#38BDF8]" />
                    <span className="text-sm font-semibold text-white">
                      Website Redesign Gold Coast
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. STRATEGIC WEBSITE REDESIGN + IS YOUR WEBSITE READY?
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-16`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1 flex items-center">
              <div className="hologram-frame w-full bg-[#0D162C]/80 p-2.5">
                {!strategyImgFailed ? (
                  <img
                    src={strategyStudioImg}
                    alt="Strategic Website Redesign for Gold Coast Businesses architecture and analytics review"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setStrategyImgFailed(true)}
                    className="w-full h-full min-h-[260px] lg:min-h-[390px] aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex flex-col items-center justify-center gap-3">
                    <LayoutTemplate className="w-12 h-12 text-[#38BDF8]" />
                    <span className="text-sm font-semibold text-white">
                      Strategic Website Redesign
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center space-y-5">
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Strategic Website Redesign for </span>
                <span className="text-[#38BDF8]">Gold Coast Businesses</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Website redesign involves improving an existing website’s
                appearance, structure, content and functionality. Depending on
                your requirements, this may mean refreshing important pages,
                rebuilding the website or moving to a more suitable platform.
              </p>

              <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed">
                At Chine Digital, we connect these improvements with practical
                business goals: helping customers understand your services,
                building confidence in your business and making enquiries
                easier.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Our approach combines{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-design')}
                  className={inlineLinkClass}
                >
                  website design on the Gold Coast
                </button>{' '}
                with development, SEO and an understanding of how people use
                your website. We consider what already works, what needs
                attention and how your website can better support your next
                stage of growth.
              </p>
            </div>
          </div>

          {/* Is Your Website Ready for a Redesign? Diagnostic Glass Panel */}
          <div className="nexus-card rounded-3xl p-7 sm:p-10 lg:p-12 border border-[#38BDF8]/30 space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Is Your Website Ready for a </span>
                <span className="text-[#38BDF8]">Redesign?</span>
              </h2>
              <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                A website can look presentable while creating unnecessary
                obstacles for customers. A redesign may be worthwhile if:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {redesignSigns.map((sign, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#060A17]/75 border border-white/10 flex items-start gap-3.5"
                >
                  <AlertCircle className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {sign}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed text-center max-w-4xl mx-auto pt-2 border-t border-white/10">
              We begin by identifying the underlying problems. Some websites
              benefit from targeted improvements; others need a broader rebuild.
              Your priorities, existing technology and customer needs should
              guide that decision.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. CUSTOM DESIGN AND DEVELOPMENT AROUND YOUR CUSTOMERS (CENTERED CARDS)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">
                Custom Design and Development{' '}
              </span>
              <span className="text-[#38BDF8]">Around Your Customers</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {customPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.number}
                  className="nexus-card-active rounded-3xl p-7 sm:p-9 flex flex-col items-center text-center gap-5 relative overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                  />

                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold tabular-nums text-[#38BDF8]">
                    {pillar.number}
                  </span>

                  <div className="nexus-icon-box nexus-icon-box-active">
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  <h3
                    className="text-xl sm:text-2xl font-bold leading-snug max-w-xl"
                    style={{ textWrap: 'balance' }}
                  >
                    <span className="text-white">{pillar.titleWhite}</span>
                    <span className="text-[#38BDF8]">{pillar.titleAccent}</span>
                  </h3>

                  <div className="space-y-3.5 max-w-2xl">
                    {pillar.paragraphs.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. SEO-FOCUSED WEBSITE REDESIGN, LOCAL SEO & GOOGLE / AI SEARCH BAND
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={techBackdropImg}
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
          {/* SEO-Focused Website Redesign Main Block */}
          <div className="nexus-card rounded-3xl p-7 sm:p-10 lg:p-12 border border-[#38BDF8]/30 space-y-8">
            <div className="text-center max-w-4xl mx-auto space-y-4">
              <div className="nexus-icon-box nexus-icon-box-active mx-auto">
                <Search className="w-5 h-5 text-white" />
              </div>
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">SEO-Focused </span>
                <span className="text-[#38BDF8]">Website Redesign</span>
              </h2>
              <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                Redesigning a website can affect how search engines discover and
                understand its pages. Changes to URLs, navigation and content
                deserve careful planning, particularly when your existing
                website already attracts relevant search traffic.
              </p>
              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Our approach considers SEO before development decisions are
                finalised. Depending on the agreed project scope, this may
                include:
              </p>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {seoMigrationChecklist.map((item, idx) => (
                <li
                  key={idx}
                  className="p-4 rounded-2xl bg-[#060A17]/75 border border-white/10 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" />
                  <span className="text-sm text-[#CBD5E1] leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="space-y-3 text-center max-w-4xl mx-auto pt-3 border-t border-white/10">
              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                <a
                  href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>Google’s guidance on website migrations</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>{' '}
                explains the importance of URL mapping, redirects and monitoring
                when addresses change.
              </p>
              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Careful preparation reduces avoidable disruption, although
                rankings can fluctuate after significant changes. Our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('seo')}
                  className={inlineLinkClass}
                >
                  Gold Coast SEO services
                </button>{' '}
                can support ongoing improvements beyond the initial redesign.
              </p>
            </div>
          </div>

          {/* Local SEO & Google/AI Search Paired Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {/* Local SEO */}
            <article className="nexus-card rounded-3xl p-7 sm:p-9 border-t-2 border-t-[#38BDF8] space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="nexus-icon-box nexus-icon-box-active shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
                  <span className="text-white">Local SEO That Reflects </span>
                  <span className="text-[#38BDF8]">Where You Do Business</span>
                </h2>
              </div>

              <div className="space-y-4">
                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                  Local customers need to know what you do and whether you serve
                  their area. Your website should communicate this clearly
                  through accurate business details, useful service descriptions
                  and relevant local information.
                </p>
                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('local-seo')}
                    className={inlineLinkClass}
                  >
                    local SEO services
                  </button>{' '}
                  support businesses targeting customers across the Gold Coast.
                  We focus on meaningful information rather than repeating
                  suburb names throughout a page.
                </p>
                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                  Your website should also align with your Google Business
                  Profile. Through{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('google-business-profile')}
                    className={inlineLinkClass}
                  >
                    Google Business Profile optimisation
                  </button>
                  , we can help improve the accuracy and usefulness of the
                  information potential customers find about your business.
                </p>
                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                  For companies operating nationally, we can plan content that
                  supports Australia-wide services while maintaining a clear
                  Gold Coast identity.
                </p>
              </div>
            </article>

            {/* Support Visibility in Google and AI Search */}
            <article className="nexus-card rounded-3xl p-7 sm:p-9 border-t-2 border-t-[#38BDF8] space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="nexus-icon-box nexus-icon-box-active shrink-0">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
                  <span className="text-white">Support Visibility in </span>
                  <span className="text-[#38BDF8]">Google and AI Search</span>
                </h2>
              </div>

              <div className="space-y-4">
                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                  Customers increasingly explore services through traditional
                  search results and AI-assisted experiences, including Google
                  AI Overviews.
                </p>
                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                  Answer engine optimisation, or AEO, focuses on making
                  information useful for answer-based searches. Generative
                  engine optimisation, or GEO, describes efforts to improve
                  discoverability in generative AI experiences.
                </p>
                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-search-optimisation')}
                    className={inlineLinkClass}
                  >
                    AI search optimisation services
                  </button>{' '}
                  focus on practical foundations: clear service explanations,
                  helpful answers, accurate business information and accessible
                  website content.
                </p>
                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                  <a
                    href="https://developers.google.com/search/docs/appearance/ai-features"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={extLinkClass}
                  >
                    <span>Google’s guidance on AI features and websites</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                  </a>{' '}
                  confirms that established SEO practices remain relevant. There
                  is no special schema or additional technical requirement that
                  guarantees inclusion.
                </p>
                <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                  We consider search accessibility and content quality together.
                  The aim is to make your expertise easier to understand while
                  giving customers useful reasons to choose your business.
                  Google determines which sources appear in AI Overviews, so
                  placements cannot be guaranteed.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. ECOMMERCE REDESIGN AND BUSINESS INTEGRATIONS (SHOWCASE + CENTERED CARDS)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-12`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">E-commerce Redesign and </span>
              <span className="text-[#38BDF8]">Business Integrations</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
              {!ecomImgFailed ? (
                <img
                  src={ecommerceIntegrationsImg}
                  alt="E-commerce online store checkout redesign and connected CRM automation dashboard"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setEcomImgFailed(true)}
                  className="w-full max-h-[440px] aspect-[16/9] object-cover rounded-2xl"
                />
              ) : (
                <div className="w-full aspect-[16/9] rounded-2xl bg-[#090E20] flex flex-col items-center justify-center gap-3">
                  <ShoppingBag className="w-12 h-12 text-[#38BDF8]" />
                  <span className="text-sm font-semibold text-white">
                    E-commerce Redesign &amp; Business Integrations
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {ecommerceIntegrationCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.number}
                  className="nexus-card rounded-3xl p-7 sm:p-9 flex flex-col items-center text-center gap-5 relative overflow-hidden"
                >
                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold tabular-nums text-[#38BDF8]">
                    {card.number}
                  </span>

                  <div className="nexus-icon-box nexus-icon-box-active">
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  <h3
                    className="text-xl sm:text-2xl font-bold leading-snug max-w-xl"
                    style={{ textWrap: 'balance' }}
                  >
                    <span className="text-white">{card.titleWhite}</span>
                    <span className="text-[#38BDF8]">{card.titleAccent}</span>
                  </h3>

                  <div className="space-y-3.5 max-w-2xl">
                    {card.paragraphs.map((para, idx) => (
                      <p
                        key={idx}
                        className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. OUR WEBSITE REDESIGN PROCESS (CENTERED 5-STAGE STEPPER)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">Our Website </span>
              <span className="text-[#38BDF8]">Redesign Process</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden xl:block absolute top-11 left-16 right-16 h-[2px] bg-[#38BDF8]/35"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
              {redesignSteps.map((stage) => (
                <article
                  key={stage.step}
                  className="relative nexus-card rounded-3xl p-6 flex flex-col items-center text-center gap-4"
                >
                  <div className="relative z-10 w-10 h-10 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] text-white font-mono text-xs font-bold tabular-nums flex items-center justify-center shadow-md shadow-[#0866FF]/30">
                    {stage.step}
                  </div>

                  <h3
                    className="text-base sm:text-lg font-bold leading-snug"
                    style={{ textWrap: 'balance' }}
                  >
                    <span className="text-white">{stage.titleWhite}</span>
                    <span className="text-[#38BDF8]">{stage.titleAccent}</span>
                  </h3>

                  <p className="text-xs sm:text-sm text-[#A8B3C7] leading-relaxed">
                    {stage.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. WHY CHOOSE CHINE DIGITAL? (GOLD COAST SKYLINE PHOTO BAND)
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
          <div className="nexus-card rounded-3xl p-8 sm:p-12 lg:p-14 border border-[#38BDF8]/30 text-center max-w-5xl mx-auto space-y-5">
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">Why Choose </span>
              <span className="text-[#38BDF8]">Chine Digital?</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />

            <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed max-w-4xl mx-auto">
              Chine Digital brings website design, development, SEO and business
              technology together.
            </p>

            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-4xl mx-auto">
              Based on the Gold Coast and established in 2017, we work with
              local businesses and organisations across Australia. Our approach
              begins with understanding what your website needs to achieve, then
              identifying the content, design and functionality that support
              those objectives.
            </p>

            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-4xl mx-auto">
              You can discuss immediate website improvements alongside future
              requirements, including E-commerce, automation, custom software and
              mobile applications.
            </p>

            <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed max-w-4xl mx-auto pt-1">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className={inlineLinkClass}
              >
                Learn more about Chine Digital
              </button>{' '}
              and discuss how our capabilities could support your business.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. WEBSITE REDESIGN FAQS
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Website Redesign </span>
                <span className="text-[#38BDF8]">FAQs</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `wdr-faq-panel-${idx}`;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'bg-[#0D162C]/90 border-[#38BDF8]/45'
                        : 'bg-[#0D162C]/60 border-white/10 hover:border-white/25'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-base sm:text-lg font-bold text-white leading-snug">
                        {faq.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
                          isOpen
                            ? 'bg-[#0866FF] border-[#38BDF8] text-white'
                            : 'bg-[#060A17] border-white/15 text-[#38BDF8]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        className="px-6 pb-6 pt-1 border-t border-white/10"
                      >
                        <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed pt-3">
                          {faq.a}
                        </p>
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
          9. READY TO DISCUSS YOUR WEBSITE REDESIGN? (CLOSING CTA)
      ===================================================================== */}
      <section className="pt-8 pb-4">
        <div className={SITE_CONTAINER}>
          <div className="nexus-card-active relative rounded-3xl p-8 sm:p-12 lg:p-16 border border-[#38BDF8]/40 text-center overflow-hidden space-y-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(8,102,255,0.22),transparent_65%)]"
            />

            <div className="relative z-10 max-w-3xl mx-auto space-y-5">
              <h2
                className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Ready to Discuss Your </span>
                <span className="text-[#38BDF8]">Website Redesign?</span>
              </h2>
              <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />

              <p className="text-base sm:text-lg font-semibold text-white">
                Tell us what your website needs to do better.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Whether you need clearer service pages, an improved mobile
                experience or a more capable online store, Chine Digital can
                help you explore a practical way forward.
              </p>

              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className={inlineLinkClass}
                >
                  Request Your Website Redesign Quote
                </button>{' '}
                or contact our team to discuss your requirements.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all whitespace-nowrap"
                >
                  <span>Request Your Website Redesign Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="tel:0485921955"
                  className="px-6 py-3.5 rounded-xl bg-[#060A17]/90 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>0485 921 955</span>
                </a>
              </div>

              <div className="pt-5 border-t border-white/10">
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#A8B3C7]">
                  <a
                    href="tel:0485921955"
                    className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>Phone: 0485 921 955</span>
                  </a>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <a
                    href="mailto:admin@chinedigital.com.au"
                    className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>Email: admin@chinedigital.com.au</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
