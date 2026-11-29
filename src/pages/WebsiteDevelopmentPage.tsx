import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  Globe,
  Layers,
  Mail,
  Minus,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { PageRoute } from '../types';
import heroWorkstationImg from '../assets/images/website-development-custom-code-hero.webp';
import architectureStudioImg from '../assets/images/website-development-architecture-studio.webp';
import conversionShowcaseImg from '../assets/images/website-development-ecommerce-conversion.webp';
import techBackdropImg from '../assets/images/website-development-tech-backdrop.webp';
import goldCoastBgImg from '../assets/images/small-business-website-design-goldcoast-studio-bg.webp';

interface WebsiteDevelopmentPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx (max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8)
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';

export const WebsiteDevelopmentPage: React.FC<WebsiteDevelopmentPageProps> = ({
  onNavigate,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [studioImgFailed, setStudioImgFailed] = useState(false);
  const [conversionImgFailed, setConversionImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inject Schema.org JSON-LD (Service, BreadcrumbList, FAQPage) for Website Development Gold Coast
  useEffect(() => {
    const scriptId = 'website-development-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id':
            'https://chinedigital.com.au/website-development-gold-coast/#service',
          name: 'Website Development Gold Coast',
          alternateName: [
            'Custom Website Development Gold Coast',
            'PHP Website Development Gold Coast',
            'WordPress Website Development Gold Coast',
            'Shopify and WooCommerce Development Gold Coast',
            'Web Application Development Gold Coast',
          ],
          serviceType: 'Custom Website Development & Programming',
          url: 'https://chinedigital.com.au/website-development-gold-coast/',
          description:
            'Custom website development on the Gold Coast. PHP, WordPress, Shopify and WooCommerce solutions built for performance, SEO and business growth.',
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
            'Surfers Paradise',
            'Broadbeach',
            'Robina',
            'Nerang',
            'Burleigh Heads',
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
              name: 'Website Development Gold Coast',
              item: 'https://chinedigital.com.au/website-development-gold-coast/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What does a website development company do?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A website development company builds the technical structure and functionality of a website. Services can include front-end programming, back-end development, databases, content management systems, E-commerce functionality, integrations and ongoing technical improvements.',
              },
            },
            {
              '@type': 'Question',
              name: 'How much does website development cost on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Website development costs depend on the number of pages, design requirements, programming complexity, integrations and functionality. A straightforward business website generally requires less development work than a custom web application or advanced E-commerce platform. Chine Digital can discuss your requirements and provide a project-specific quotation.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you develop custom websites or only WordPress websites?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We provide both custom-coded websites and WordPress development. We also work with Shopify and WooCommerce for E-commerce projects. The most suitable option depends on your business objectives, required features, budget and ongoing management preferences.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will my website be optimised for Google and AI search?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We consider technical SEO, website structure, mobile usability and search accessibility during development. We can also discuss content optimisation, local SEO, AEO and GEO strategies. Search rankings and AI Overview appearances depend on multiple factors and cannot be guaranteed.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can Chine Digital improve my existing website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Yes. We can assess an existing website to identify potential improvements to functionality, layout, performance, navigation or technical structure. The recommended approach will depend on the website's current technology and condition.",
              },
            },
            {
              '@type': 'Question',
              name: 'Can you develop websites for businesses outside the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Although Chine Digital is based on the Gold Coast, Queensland, we provide website development, E-commerce, digital marketing and custom technology solutions to businesses across Australia.',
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

  const coreServices: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    titleWhite: string;
    titleAccent: string;
    featured?: boolean;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      number: '01',
      icon: Code2,
      titleWhite: 'Custom PHP, HTML, CSS and ',
      titleAccent: 'JavaScript Development',
      featured: true,
      paragraphs: [
        'Some businesses require features that cannot be delivered effectively through standard website templates.',
        <>
          Our custom website development services use{' '}
          <button
            type="button"
            onClick={() => onNavigate('php-website-development')}
            className={inlineLinkClass}
          >
            PHP
          </button>
          , HTML, CSS, JavaScript and relevant frameworks to create tailored
          functionality, interactive interfaces and database-driven solutions.
        </>,
        'Depending on your requirements, we can develop custom forms, customer dashboards, booking systems, secure user areas, administrative interfaces and specialised website features.',
        'Custom development provides greater flexibility when your business requires a specific workflow, unique functionality or integration with existing software.',
      ],
    },
    {
      number: '02',
      icon: Globe,
      titleWhite: 'Business Website and ',
      titleAccent: 'WordPress Development',
      featured: true,
      paragraphs: [
        'We develop professional business websites designed to communicate your services clearly and encourage customer enquiries.',
        <>
          Our development options include custom-coded websites and{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className={inlineLinkClass}
          >
            WordPress
          </button>
          -based solutions, depending on your business requirements, content
          management preferences and budget.
        </>,
        'A suitable content management system allows authorised users to update website information, publish content and manage selected pages without making changes directly to the source code.',
        'We help businesses choose a practical solution that balances functionality, flexibility and ongoing maintenance.',
      ],
    },
    {
      number: '03',
      icon: ShoppingBag,
      titleWhite: 'E-commerce Website Development – ',
      titleAccent: 'Shopify and WooCommerce',
      paragraphs: [
        'Selling products online requires more than an attractive storefront.',
        <>
          Chine Digital provides E-commerce website development using{' '}
          <button
            type="button"
            onClick={() => onNavigate('shopify-website-development')}
            className={inlineLinkClass}
          >
            Shopify
          </button>
          , WooCommerce and custom solutions where appropriate.
        </>,
        'We focus on product presentation, logical navigation, mobile usability, checkout functionality, payment integrations and the customer purchasing experience.',
        <>
          Whether you are launching a new online store or improving an existing
          E-commerce platform, we can help identify the features and integrations
          needed to support your operations. Once your store is live,{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-seo')}
            className={inlineLinkClass}
          >
            E-commerce SEO
          </button>{' '}
          can help more customers find your products.
        </>,
      ],
    },
    {
      number: '04',
      icon: Cpu,
      titleWhite: 'Web Applications, Custom Integrations and ',
      titleAccent: 'Website Upgrades',
      paragraphs: [
        'Businesses often need websites that connect with other tools and perform tasks beyond displaying standard pages.',
        <>
          We provide{' '}
          <button
            type="button"
            onClick={() => onNavigate('web-application-development')}
            className={inlineLinkClass}
          >
            custom web application development
          </button>{' '}
          and integration solutions for requirements such as customer
          management, online bookings, data processing, business automation and
          administrative workflows.
        </>,
        <>
          Our broader technical services include{' '}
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
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('saas-development')}
            className={inlineLinkClass}
          >
            SaaS development
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-solutions')}
            className={inlineLinkClass}
          >
            AI-powered business solutions
          </button>
          .
        </>,
        'We also assist with existing website upgrades, functionality improvements, redesign implementation and technical enhancements.',
      ],
    },
  ];

  const technicalSeoList: string[] = [
    'Mobile-responsive layouts and usability.',
    'Accessible design informed by the Web Content Accessibility Guidelines (WCAG).',
    'Logical page structures and heading hierarchy.',
    'Descriptive URLs and internal navigation.',
    'Website performance, loading efficiency and Core Web Vitals.',
    'Crawlable content and search engine accessibility.',
    'Appropriate metadata and structured data implementation.',
    'Secure connections and practical website maintenance.',
  ];

  const processSteps: {
    step: string;
    titleWhite: string;
    titleAccent: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      step: '01',
      titleWhite: '1. Discovery and ',
      titleAccent: 'Project Planning',
      paragraphs: [
        'We begin by discussing your business, target audience, website objectives and required functionality.',
        'This helps establish the project scope, suitable technology, essential features and development priorities.',
      ],
    },
    {
      step: '02',
      titleWhite: '2. Website Structure ',
      titleAccent: 'and Design',
      paragraphs: [
        'We plan the website architecture, navigation and user experience.',
        'The objective is to establish a logical structure that allows customers to find information and complete important actions with minimal difficulty.',
      ],
    },
    {
      step: '03',
      titleWhite: '3. Custom Development ',
      titleAccent: 'and Integration',
      paragraphs: [
        'Our development work brings the agreed design and functionality together using suitable programming languages, platforms and frameworks.',
        'Where required, we incorporate content management capabilities, online payments, databases, forms and third-party integrations.',
      ],
    },
    {
      step: '04',
      titleWhite: '4. Testing, Launch and ',
      titleAccent: 'Ongoing Improvements',
      paragraphs: [
        'Before launch, we review important website functions, mobile responsiveness, navigation and usability.',
        <>
          Following deployment,{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            ongoing maintenance
          </button>
          , security updates,{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-hosting')}
            className={inlineLinkClass}
          >
            website hosting
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('domain-management')}
            className={inlineLinkClass}
          >
            domain management
          </button>
          , technical improvements and additional development can be discussed
          according to your requirements.
        </>,
      ],
    },
  ];

  const whyChinePoints: {
    num: string;
    titleWhite: string;
    titleAccent: string;
    desc: React.ReactNode;
  }[] = [
    {
      num: '01',
      titleWhite: 'Custom development ',
      titleAccent: 'expertise:',
      desc: 'We work with modern programming technologies and consider tailored solutions where standard platforms are insufficient.',
    },
    {
      num: '02',
      titleWhite: 'Business-focused ',
      titleAccent: 'planning:',
      desc: "We prioritise your website's purpose, required functionality and customer experience.",
    },
    {
      num: '03',
      titleWhite: 'SEO and digital ',
      titleAccent: 'marketing knowledge:',
      desc: (
        <>
          We understand the relationship between website development, search
          visibility,{' '}
          <button
            type="button"
            onClick={() => onNavigate('social-media-marketing')}
            className={inlineLinkClass}
          >
            social media marketing
          </button>{' '}
          and lead generation.
        </>
      ),
    },
    {
      num: '04',
      titleWhite: 'Broader technical ',
      titleAccent: 'capabilities:',
      desc: 'Our services extend to E-commerce, custom software, mobile applications, AI automation and business integrations.',
    },
    {
      num: '05',
      titleWhite: 'Practical ',
      titleAccent: 'communication:',
      desc: 'We aim to explain available options, technical requirements and project considerations clearly.',
    },
  ];

  const faqs: { q: string; a: string }[] = [
    {
      q: 'What does a website development company do?',
      a: 'A website development company builds the technical structure and functionality of a website. Services can include front-end programming, back-end development, databases, content management systems, E-commerce functionality, integrations and ongoing technical improvements.',
    },
    {
      q: 'How much does website development cost on the Gold Coast?',
      a: 'Website development costs depend on the number of pages, design requirements, programming complexity, integrations and functionality. A straightforward business website generally requires less development work than a custom web application or advanced E-commerce platform. Chine Digital can discuss your requirements and provide a project-specific quotation.',
    },
    {
      q: 'Do you develop custom websites or only WordPress websites?',
      a: 'We provide both custom-coded websites and WordPress development. We also work with Shopify and WooCommerce for E-commerce projects. The most suitable option depends on your business objectives, required features, budget and ongoing management preferences.',
    },
    {
      q: 'Will my website be optimised for Google and AI search?',
      a: 'We consider technical SEO, website structure, mobile usability and search accessibility during development. We can also discuss content optimisation, local SEO, AEO and GEO strategies. Search rankings and AI Overview appearances depend on multiple factors and cannot be guaranteed.',
    },
    {
      q: 'Can Chine Digital improve my existing website?',
      a: "Yes. We can assess an existing website to identify potential improvements to functionality, layout, performance, navigation or technical structure. The recommended approach will depend on the website's current technology and condition.",
    },
    {
      q: 'Can you develop websites for businesses outside the Gold Coast?',
      a: 'Yes. Although Chine Digital is based on the Gold Coast, Queensland, we provide website development, E-commerce, digital marketing and custom technology solutions to businesses across Australia.',
    },
  ];

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. HERO INTRO & WORKSTATION SHOWCASE (ATMOSPHERIC BACKDROP)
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
            {/* Left Verbatim Intro & CTA Column */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <h2
                className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight leading-[1.14]"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">
                  Professional Website Development, Custom Programming and{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Scalable Digital Solutions
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed font-medium">
                Looking for professional website development on the Gold Coast?
                Chine Digital develops modern, responsive and functional
                websites designed around your business objectives, customers and
                long-term growth.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                We specialise in custom website development using{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('php-website-development')}
                  className={inlineLinkClass}
                >
                  PHP
                </button>
                , HTML, CSS, JavaScript and modern web technologies. Our
                solutions range from professional business websites and
                E-commerce stores to custom web applications, integrated
                platforms and advanced business systems.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                As a Gold Coast-based digital agency, we combine technical
                development expertise with{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-design')}
                  className={inlineLinkClass}
                >
                  website design
                </button>
                , search engine optimisation (SEO) and digital marketing
                knowledge to create websites that support your business beyond
                launch.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Whether you need a new website, improved functionality or a
                completely customised solution, Chine Digital can help you plan
                and develop a platform that meets your requirements.
              </p>

              <div className="pt-2 space-y-3.5">
                <p className="text-base sm:text-lg font-bold tracking-tight">
                  <span className="text-white">Ready to discuss </span>
                  <span className="text-[#38BDF8]">your project?</span>
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="tel:0485921955"
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call 0485 921 955</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="px-6 py-3.5 rounded-xl bg-[#0D162C]/85 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Request a Website Development Quote</span>
                    <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Bespoke Generated Showcase Visual */}
            <div className="lg:col-span-6 flex items-center">
              <div className="php-float w-full rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C]/80 p-2.5 shadow-[0_24px_70px_-18px_rgba(8,102,255,0.45)]">
                {!heroImgFailed ? (
                  <img
                    src={heroWorkstationImg}
                    alt="Website Development Gold Coast custom programming workstation at Chine Digital"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full min-h-[260px] lg:min-h-[420px] aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex flex-col items-center justify-center gap-3 border border-white/10">
                    <Code2 className="w-12 h-12 text-[#38BDF8]" />
                    <span className="text-sm font-semibold text-white">
                      Website Development Gold Coast
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. PROFESSIONAL WEBSITE DEVELOPMENT SERVICES ON THE GOLD COAST
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1 flex items-center">
              <div className="hologram-frame w-full bg-[#0D162C]/80 p-2.5">
                {!studioImgFailed ? (
                  <img
                    src={architectureStudioImg}
                    alt="Professional Website Development Services on the Gold Coast team collaboration"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setStudioImgFailed(true)}
                    className="w-full h-full min-h-[260px] lg:min-h-[410px] aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex flex-col items-center justify-center gap-3">
                    <Layers className="w-12 h-12 text-[#38BDF8]" />
                    <span className="text-sm font-semibold text-white">
                      Gold Coast Web Architecture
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
                <span className="text-white">
                  Professional Website Development{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Services on the Gold Coast
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Your website should do more than provide information about your
                business. It should help customers understand your services,
                establish confidence in your brand and make it easy to enquire,
                book or purchase.
              </p>

              <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed">
                At Chine Digital, we approach website development with three
                priorities: functionality, user experience and business
                performance.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Professional web development involves creating the technical
                structure, functionality and integrations that allow a website
                to operate effectively. This includes front-end development,
                back-end programming, content management, database functionality
                and connections with other business systems.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                We develop websites for small businesses, growing companies and
                organisations that require dependable digital solutions.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Our approach focuses on selecting suitable technologies,
                providing a straightforward user experience and building a
                foundation that can evolve as your business grows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. OUR CUSTOM WEBSITE DEVELOPMENT SERVICES (CENTERED 2x2 GRID)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">Our Custom Website </span>
              <span className="text-[#38BDF8]">Development Services</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {coreServices.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.number}
                  className={`${
                    service.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-7 sm:p-9 flex flex-col items-center text-center gap-5 relative overflow-hidden`}
                >
                  {service.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                    />
                  )}

                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold tabular-nums text-[#38BDF8]">
                    {service.number}
                  </span>

                  <div
                    className={
                      service.featured
                        ? 'nexus-icon-box nexus-icon-box-active'
                        : 'nexus-icon-box'
                    }
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  <h3
                    className="text-xl sm:text-2xl font-bold leading-snug max-w-xl"
                    style={{ textWrap: 'balance' }}
                  >
                    <span className="text-white">{service.titleWhite}</span>
                    <span className="text-[#38BDF8]">
                      {service.titleAccent}
                    </span>
                  </h3>

                  <div className="space-y-3.5 max-w-2xl">
                    {service.paragraphs.map((para, pIdx) => (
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
          4. SEO-FRIENDLY WEBSITE DEVELOPMENT AND AI SEARCH READINESS (PHOTO BAND)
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

        <div className={`${SITE_CONTAINER} relative z-10 space-y-12`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">
                SEO-Friendly Website Development and{' '}
              </span>
              <span className="text-[#38BDF8]">AI Search Readiness</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
              A professionally developed website needs to be accessible to
              customers and understandable to search engines.
            </p>
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              At Chine Digital, we consider SEO requirements during website
              planning and development rather than treating search visibility as
              an afterthought.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {/* Technical SEO Foundations */}
            <div className="nexus-card rounded-3xl p-7 sm:p-9 border-t-2 border-t-[#38BDF8] flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-center gap-3.5">
                  <div className="nexus-icon-box nexus-icon-box-active shrink-0">
                    <Search className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                    <span className="text-white">Technical SEO </span>
                    <span className="text-[#38BDF8]">Foundations</span>
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#E2E8F0] font-medium">
                  Our SEO-focused development approach considers:
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {technicalSeoList.map((item, idx) => (
                    <li
                      key={idx}
                      className="p-3.5 rounded-2xl bg-[#060A17]/75 border border-white/10 flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-2 border-t border-white/10">
                <p className="text-sm text-[#A8B3C7] leading-relaxed">
                  These foundations follow the principles in Google’s SEO
                  Starter Guide and support website usability and search engine
                  discoverability.
                </p>
                <p className="text-sm text-[#A8B3C7] leading-relaxed">
                  Our dedicated{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('seo')}
                    className={inlineLinkClass}
                  >
                    SEO services
                  </button>{' '}
                  can also help businesses develop keyword strategies, improve
                  website content, optimise their{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('google-business-profile')}
                    className={inlineLinkClass}
                  >
                    Google Business Profile
                  </button>{' '}
                  and strengthen local search visibility.
                </p>
              </div>
            </div>

            {/* AEO and GEO – Preparing for AI-Driven Search */}
            <div className="nexus-card rounded-3xl p-7 sm:p-9 border-t-2 border-t-[#38BDF8] flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-center gap-3.5">
                  <div className="nexus-icon-box nexus-icon-box-active shrink-0">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                    <span className="text-white">AEO and GEO – </span>
                    <span className="text-[#38BDF8]">
                      Preparing for AI-Driven Search
                    </span>
                  </h3>
                </div>

                <div className="space-y-4">
                  <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                    Online discovery now includes traditional search engines,
                    AI-generated answers and conversational search experiences.
                  </p>
                  <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                    Answer Engine Optimisation (AEO) and Generative Engine
                    Optimisation (GEO) describe approaches intended to improve
                    how information is understood and discovered through these
                    experiences.
                  </p>
                  <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                    We help businesses establish clear content structures,
                    informative service pages, descriptive headings and accurate
                    business information.
                  </p>
                  <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                    These practices can make website content easier for visitors
                    and search systems to interpret.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#060A17]/80 border border-[#38BDF8]/30">
                <p className="text-sm text-[#E2E8F0] leading-relaxed">
                  While no agency can guarantee placement in Google AI
                  Overviews, building helpful, people-first content on a
                  technically accessible website provides a sound foundation for
                  organic and AI-assisted search discovery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. WEBSITES DESIGNED TO GENERATE BUSINESS ENQUIRIES (EDITORIAL + VISUAL)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">
                  Websites Designed to Generate{' '}
                </span>
                <span className="text-[#38BDF8]">Business Enquiries</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                A successful business website should make it straightforward for
                visitors to take the next step.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                We consider how customers navigate your website, locate relevant
                information and contact your business.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Depending on your requirements, we can incorporate enquiry
                forms, clickable phone numbers, booking options, WhatsApp
                contact buttons,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-chatbot-development')}
                  className={inlineLinkClass}
                >
                  AI chatbots
                </button>
                , quotation requests and other relevant conversion features.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Clear service descriptions, consistent navigation and
                well-positioned calls to action help visitors make informed
                decisions.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Where appropriate, website analytics and conversion tracking can
                also provide useful information about customer interactions,
                opportunities for improvement and the performance of campaigns
                such as{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('google-ads')}
                  className={inlineLinkClass}
                >
                  pay-per-click advertising
                </button>
                .
              </p>

              <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed pt-1">
                Need a website that supports lead generation?{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className={inlineLinkClass}
                >
                  Contact Chine Digital
                </button>{' '}
                to discuss your requirements.
              </p>
            </div>

            <div className="lg:col-span-6 flex items-center">
              <div className="hologram-frame w-full bg-[#0D162C]/80 p-2.5">
                {!conversionImgFailed ? (
                  <img
                    src={conversionShowcaseImg}
                    alt="Responsive business website and E-commerce conversion showcase on laptop and mobile"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setConversionImgFailed(true)}
                    className="w-full h-full min-h-[260px] lg:min-h-[420px] aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex flex-col items-center justify-center gap-3">
                    <TrendingUp className="w-12 h-12 text-[#38BDF8]" />
                    <span className="text-sm font-semibold text-white">
                      Conversion-Focused Web Engineering
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. OUR WEBSITE DEVELOPMENT PROCESS (CENTERED 4-STAGE STEPPER)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">Our Website </span>
              <span className="text-[#38BDF8]">Development Process</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              We follow a structured approach to help businesses understand the
              development process and make informed decisions.
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-16 right-16 h-[2px] bg-[#38BDF8]/35"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((stage) => (
                <article
                  key={stage.step}
                  className="relative nexus-card rounded-3xl p-7 flex flex-col items-center text-center gap-4"
                >
                  <div className="relative z-10 w-11 h-11 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] text-white font-mono text-xs font-bold tabular-nums flex items-center justify-center shadow-md shadow-[#0866FF]/30">
                    {stage.step}
                  </div>

                  <h3
                    className="text-lg sm:text-xl font-bold leading-snug"
                    style={{ textWrap: 'balance' }}
                  >
                    <span className="text-white">{stage.titleWhite}</span>
                    <span className="text-[#38BDF8]">{stage.titleAccent}</span>
                  </h3>

                  <div className="space-y-3">
                    {stage.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className="text-sm text-[#A8B3C7] leading-relaxed"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. WHY CHOOSE CHINE DIGITAL FOR WEBSITE DEVELOPMENT?
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Why Choose Chine Digital for </span>
                <span className="text-[#38BDF8]">Website Development?</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Chine Digital is a Gold Coast digital agency established in
                2017, providing website development, digital marketing and
                business technology services.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Our approach combines development expertise with an
                understanding of how websites support customer acquisition and
                business operations.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="divide-y divide-white/10 border-y border-white/10">
                {whyChinePoints.map((pt) => (
                  <div
                    key={pt.num}
                    className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                  >
                    <div className="sm:col-span-2 font-mono text-sm font-semibold tabular-nums text-[#38BDF8]">
                      {pt.num}
                    </div>
                    <div className="sm:col-span-10 space-y-1.5">
                      <h3 className="text-lg sm:text-xl font-bold leading-snug">
                        <span className="text-white">{pt.titleWhite}</span>
                        <span className="text-[#38BDF8]">{pt.titleAccent}</span>
                      </h3>
                      <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                        {pt.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="nexus-card rounded-3xl p-6 sm:p-8 space-y-3">
                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                  Rather than recommending the same platform for every business,
                  we help identify an approach that suits the project&apos;s
                  complexity, functionality and long-term needs.
                </p>
                <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed">
                  To see the type of work we deliver, explore our{' '}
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
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. WEBSITE DEVELOPMENT FOR GOLD COAST AND AUSTRALIAN BUSINESSES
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
              <span className="text-white">Website Development for </span>
              <span className="text-[#38BDF8]">
                Gold Coast and Australian Businesses
              </span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />

            <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed max-w-4xl mx-auto">
              Chine Digital primarily serves businesses throughout the Gold
              Coast, including Southport, Surfers Paradise, Broadbeach, Robina,
              Nerang, Burleigh Heads and surrounding areas.
            </p>

            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-4xl mx-auto">
              We also provide website development and digital technology
              services to businesses throughout Queensland and across Australia.
            </p>

            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-4xl mx-auto">
              Whether you operate a trade business, cleaning company, healthcare
              practice, restaurant, retail store or growing organisation, we can
              discuss a website solution suited to your customers and
              operational requirements.
            </p>

            <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed max-w-4xl mx-auto pt-1">
              Explore the{' '}
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className={inlineLinkClass}
              >
                industries we work with
              </button>{' '}
              to see how we support businesses in your sector.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. FREQUENTLY ASKED QUESTIONS – WEBSITE DEVELOPMENT
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Frequently Asked Questions – </span>
                <span className="text-[#38BDF8]">Website Development</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm text-[#A8B3C7] leading-relaxed pt-2">
                Have another question? Visit our{' '}
                <a
                  href="https://chinedigital.com.au/faqs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={inlineLinkClass}
                >
                  FAQs page
                </a>{' '}
                or read the latest website and digital marketing insights on our{' '}
                <a
                  href="https://chinedigital.com.au/blog/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={inlineLinkClass}
                >
                  blog
                </a>
                .
              </p>
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `wdv-faq-panel-${idx}`;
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
          10. START YOUR WEBSITE DEVELOPMENT PROJECT WITH CHINE DIGITAL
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
                <span className="text-white">
                  Start Your Website Development Project{' '}
                </span>
                <span className="text-[#38BDF8]">with Chine Digital</span>
              </h2>
              <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                Whether you are launching a new business, replacing an outdated
                website or developing a more advanced online platform, Chine
                Digital can help you explore suitable website development
                options.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                We combine custom programming, practical design and digital
                technology knowledge to develop solutions aligned with your
                business needs.
              </p>

              <div className="pt-1 space-y-2">
                <p className="text-base sm:text-lg font-bold">
                  <span className="text-white">
                    Looking for a website development company{' '}
                  </span>
                  <span className="text-[#38BDF8]">on the Gold Coast?</span>
                </p>
                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                  Contact Chine Digital to discuss your project, required
                  functionality and development goals.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all whitespace-nowrap"
                >
                  <span>Request a Website Development Quote</span>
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

              <div className="pt-5 border-t border-white/10 space-y-2">
                <p className="text-sm sm:text-base font-bold">
                  <span className="text-white">Chine Digital – </span>
                  <span className="text-[#38BDF8]">
                    Website Development Gold Coast
                  </span>
                </p>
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
