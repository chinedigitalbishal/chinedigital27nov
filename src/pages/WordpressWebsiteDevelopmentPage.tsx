import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Code2,
  Cpu,
  ExternalLink,
  FileEdit,
  Gauge,
  Globe,
  Mail,
  Minus,
  Phone,
  Plus,
  RefreshCw,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { PageRoute } from '../types';
import wpHeroImg from '../assets/images/wordpress-website-development-custom-hero.webp';
import wpSeoStudioImg from '../assets/images/wordpress-website-development-seo-cms-studio.webp';
import wpWooCommerceImg from '../assets/images/wordpress-website-development-woocommerce-dashboard.webp';
import techBackdropImg from '../assets/images/website-development-tech-backdrop.webp';
import goldCoastBgImg from '../assets/images/small-business-website-design-goldcoast-studio-bg.webp';

interface WordpressWebsiteDevelopmentPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx (max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8)
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';

export const WordpressWebsiteDevelopmentPage: React.FC<
  WordpressWebsiteDevelopmentPageProps
> = ({ onNavigate }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [seoImgFailed, setSeoImgFailed] = useState(false);
  const [wooImgFailed, setWooImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inject Schema.org JSON-LD (Service, BreadcrumbList, FAQPage) for WordPress Website Development Gold Coast
  useEffect(() => {
    const scriptId = 'wordpress-website-development-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id':
            'https://chinedigital.com.au/wordpress-website-development-gold-coast/#service',
          name: 'WordPress Website Development Gold Coast',
          alternateName: [
            'WordPress Website Development Gold Coast',
            'Custom WordPress Websites Gold Coast',
            'WooCommerce Development Gold Coast',
            'WordPress Redesign and Migration Gold Coast',
            'WordPress Developer Gold Coast',
          ],
          serviceType: 'WordPress & WooCommerce Website Development',
          url: 'https://chinedigital.com.au/wordpress-website-development-gold-coast/',
          description:
            'WordPress website development on the Gold Coast by Chine Digital. Custom business websites, WooCommerce and SEO foundations. Request a website quote.',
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
              name: 'WordPress Website Development Gold Coast',
              item: 'https://chinedigital.com.au/wordpress-website-development-gold-coast/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How much does a WordPress website cost?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Cost depends on the number of pages, design requirements, content, custom functionality and integrations. A straightforward business website will have different requirements from an online store. Contact us for a quote, including clarification of hosting, licences and ongoing support costs.',
              },
            },
            {
              '@type': 'Question',
              name: 'How long does WordPress website development take?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Timing depends on the agreed scope, content readiness, integrations and review stages. We discuss a suitable schedule after understanding your requirements. Providing approved copy, images and feedback helps the project progress.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I update my WordPress website myself?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. With suitable access and an appropriate editing setup, you can update everyday content such as text, images and blog posts. Changes to custom functionality or complex layouts may require a developer.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you improve my existing WordPress website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We can review your website and discuss changes to its design, structure or functionality. The condition of the current site helps determine whether targeted improvements or a rebuild would be more practical.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will my website rank on Google and appear in AI Overviews?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'SEO foundations and useful content support search visibility. Google’s guidance on AI search features explains how established SEO practices apply. Rankings and AI Overview inclusion cannot be guaranteed. We can plan ongoing SEO around your services, competition and business priorities.',
              },
            },
            {
              '@type': 'Question',
              name: 'What happens after my website launches?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Your website needs appropriate website hosting, backups and ongoing updates to WordPress, themes and plugins. We can discuss website maintenance, technical support and further development according to your requirements. Agreed arrangements cover what is included, who manages each task and any recurring fees.',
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

  const wpServices: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    titleWhite: string;
    titleAccent: string;
    featured?: boolean;
    content: React.ReactNode;
  }[] = [
    {
      number: '01',
      icon: Code2,
      titleWhite: 'Custom WordPress Design and ',
      titleAccent: 'Functionality',
      featured: true,
      content: (
        <>
          We develop WordPress websites around your services, audience and
          enquiry process. This can include tailored page layouts, service
          directories, project galleries and forms that collect the information
          your team needs. Where your requirements call for custom
          functionality, our{' '}
          <button
            type="button"
            onClick={() => onNavigate('php-website-development')}
            className={inlineLinkClass}
          >
            PHP
          </button>
          , HTML, CSS and JavaScript capabilities support development beyond
          standard layouts.
        </>
      ),
    },
    {
      number: '02',
      icon: Gauge,
      titleWhite: 'Responsive Layouts and ',
      titleAccent: 'Website Performance',
      featured: true,
      content: (
        <>
          We develop responsive layouts with readable text, clear navigation and
          usable enquiry forms across phones, tablets and desktop computers. Our
          approach to{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-speed-optimisation')}
            className={inlineLinkClass}
          >
            website speed optimisation
          </button>{' '}
          considers image sizes, plugin choices, caching and hosting to support
          page speed and keep the website manageable.
        </>
      ),
    },
    {
      number: '03',
      icon: FileEdit,
      titleWhite: 'Straightforward ',
      titleAccent: 'Content Management',
      content:
        'The WordPress content management features let you update text, publish articles and manage images through an administration area. We plan editing layouts around the content you need to maintain, such as services, team information and completed projects. We agree the editing access and guidance you need during project scoping, including which changes need development assistance.',
    },
    {
      number: '04',
      icon: RefreshCw,
      titleWhite: 'WordPress Redesign and ',
      titleAccent: 'Migration',
      content: (
        <>
          An existing website may need clearer navigation, refreshed content or
          better functionality. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-redesign')}
            className={inlineLinkClass}
          >
            website redesign services
          </button>{' '}
          can include reviewing your current WordPress setup and planning
          improvements. For migrations, we assess content, links and
          integrations, with redirects planned where addresses change to help
          customers and search engines reach the correct pages.
        </>
      ),
    },
    {
      number: '05',
      icon: ShoppingBag,
      titleWhite: 'WooCommerce ',
      titleAccent: 'Online Stores',
      content: (
        <>
          For businesses selling online, WooCommerce adds E-commerce
          functionality to WordPress. We can develop product pages, categories
          and checkout journeys, with payment and shipping requirements
          considered during scoping. Explore our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-website-design')}
            className={inlineLinkClass}
          >
            E-commerce website development services
          </button>{' '}
          to discuss a store that suits your catalogue, customers and day-to-day
          operations.
        </>
      ),
    },
    {
      number: '06',
      icon: Cpu,
      titleWhite: 'Business Integrations and ',
      titleAccent: 'Automation',
      content: (
        <>
          Your website can connect with suitable booking, email marketing and
          customer management tools. Where supported by your chosen tools, our{' '}
          <button
            type="button"
            onClick={() => onNavigate('api-integration')}
            className={inlineLinkClass}
          >
            API integration services
          </button>{' '}
          can connect website enquiries with your sales workflow. We assess
          compatibility, subscription costs and data requirements before
          recommending an integration. AI functionality can also be considered
          where it solves a defined business need.
        </>
      ),
    },
  ];

  const processSteps: {
    step: string;
    titleWhite: string;
    titleAccent: string;
    desc: string;
  }[] = [
    {
      step: '01',
      titleWhite: 'Discovery and ',
      titleAccent: 'scope.',
      desc: 'We discuss your audience, existing website, required features and priorities. This helps establish the work involved and any ongoing costs.',
    },
    {
      step: '02',
      titleWhite: 'Structure and ',
      titleAccent: 'design.',
      desc: 'We plan pages, navigation and enquiry paths, then develop the visual direction around your brand and content.',
    },
    {
      step: '03',
      titleWhite: 'Development and ',
      titleAccent: 'testing.',
      desc: 'We build the agreed functionality and review mobile layouts, forms, links and key customer journeys. Relevant integrations are tested before launch.',
    },
    {
      step: '04',
      titleWhite: 'Launch and ',
      titleAccent: 'handover.',
      desc: 'After approval, we prepare the site for launch and explain the agreed access, editing and support arrangements. Further improvements can follow as your needs develop.',
    },
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'How much does a WordPress website cost?',
      a: 'Cost depends on the number of pages, design requirements, content, custom functionality and integrations. A straightforward business website will have different requirements from an online store. Contact us for a quote, including clarification of hosting, licences and ongoing support costs.',
    },
    {
      q: 'How long does WordPress website development take?',
      a: 'Timing depends on the agreed scope, content readiness, integrations and review stages. We discuss a suitable schedule after understanding your requirements. Providing approved copy, images and feedback helps the project progress.',
    },
    {
      q: 'Can I update my WordPress website myself?',
      a: 'Yes. With suitable access and an appropriate editing setup, you can update everyday content such as text, images and blog posts. Changes to custom functionality or complex layouts may require a developer.',
    },
    {
      q: 'Can you improve my existing WordPress website?',
      a: 'Yes. We can review your website and discuss changes to its design, structure or functionality. The condition of the current site helps determine whether targeted improvements or a rebuild would be more practical.',
    },
    {
      q: 'Will my website rank on Google and appear in AI Overviews?',
      a: (
        <>
          SEO foundations and useful content support search visibility.{' '}
          <a
            href="https://developers.google.com/search/docs/appearance/ai-features"
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>Google’s guidance on AI search features</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>{' '}
          explains how established SEO practices apply. Rankings and AI Overview
          inclusion cannot be guaranteed. We can plan ongoing SEO around your
          services, competition and business priorities.
        </>
      ),
    },
    {
      q: 'What happens after my website launches?',
      a: (
        <>
          Your website needs appropriate{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-hosting')}
            className={inlineLinkClass}
          >
            website hosting
          </button>
          , backups and ongoing updates to WordPress, themes and plugins. We can
          discuss{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            website maintenance
          </button>
          , technical support and further development according to your
          requirements. Agreed arrangements cover what is included, who manages
          each task and any recurring fees.
        </>
      ),
    },
  ];

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. CUSTOM WORDPRESS WEBSITES FOR GOLD COAST BUSINESSES (HERO SECTION)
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
                <span className="text-white">Custom WordPress Websites for </span>
                <span className="text-[#38BDF8]">Gold Coast Businesses</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed">
                Your website should explain what you do, give customers reasons
                to choose you and make getting in touch straightforward. It
                should also be manageable when your services, team or business
                priorities change.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Our WordPress website development services bring these
                requirements together. We plan the structure around your
                customers, develop layouts that reflect your brand and organise
                content so visitors can find useful information quickly.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Whether you need a new business website, an online store or
                improvements to an existing site, we help you identify suitable
                features and a practical starting point. We serve businesses
                throughout the Gold Coast, including Southport, Surfers
                Paradise, Broadbeach, Robina, Nerang and Burleigh Heads.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Chine Digital designs and develops WordPress websites for Gold
                Coast businesses and clients across Australia. We combine
                tailored design, practical functionality and SEO planning to
                create a website that supports your business goals.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Request a WordPress Website Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="tel:0485921955"
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/85 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call 0485 921 955</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-center">
              <div className="php-float w-full rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C]/80 p-2.5 shadow-[0_24px_70px_-18px_rgba(8,102,255,0.45)]">
                {!heroImgFailed ? (
                  <img
                    src={wpHeroImg}
                    alt="WordPress Website Development Gold Coast custom content editor and responsive site workstation"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full min-h-[260px] lg:min-h-[430px] aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex flex-col items-center justify-center gap-3 border border-white/10">
                    <Globe className="w-12 h-12 text-[#38BDF8]" />
                    <span className="text-sm font-semibold text-white">
                      WordPress Website Development Gold Coast
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WORDPRESS DEVELOPMENT SERVICES BUILT AROUND YOUR BUSINESS (6 CARDS)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">WordPress Development Services </span>
              <span className="text-[#38BDF8]">Built Around Your Business</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              The right starting point depends on how customers use your
              business. A local service provider may need clear service pages
              and a quote form, while a retailer may need product search and
              online payments. We discuss these priorities before recommending
              the design, tools and functionality for your WordPress website.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wpServices.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.number}
                  className={`${
                    service.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-7 sm:p-8 flex flex-col items-center text-center gap-4 relative overflow-hidden`}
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
                    className="text-lg sm:text-xl font-bold leading-snug"
                    style={{ textWrap: 'balance' }}
                  >
                    <span className="text-white">{service.titleWhite}</span>
                    <span className="text-[#38BDF8]">
                      {service.titleAccent}
                    </span>
                  </h3>

                  <p className="text-sm text-[#A8B3C7] leading-relaxed">
                    {service.content}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. WORDPRESS WEBSITES PLANNED FOR SEO AND AI SEARCH (PHOTO BAND)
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

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <div className="nexus-icon-box nexus-icon-box-active">
                <Sparkles className="w-5 h-5 text-white" />
              </div>

              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">
                  WordPress Websites Planned for{' '}
                </span>
                <span className="text-[#38BDF8]">SEO and AI Search</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed">
                Search visibility starts with a website that people can use and
                search engines can understand. We consider page structure,
                descriptive headings, meaningful links and relevant service
                content during planning.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Depending on the agreed scope, SEO setup can include page
                titles, meta descriptions, image descriptions, XML sitemaps and
                checks that important pages can be indexed. Local content should
                accurately explain your services and the areas you serve.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Answer engine optimisation, or AEO, focuses on making useful
                answers clear and accessible. Our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-search-optimisation')}
                  className={inlineLinkClass}
                >
                  AI search optimisation
                </button>{' '}
                approach applies that thinking through specific service
                explanations, relevant FAQs and consistent business information.
                Our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('seo')}
                  className={inlineLinkClass}
                >
                  SEO services
                </button>{' '}
                can support further content development, local search visibility
                and ongoing improvements after launch.
              </p>
            </div>

            <div className="lg:col-span-6 flex items-center">
              <div className="hologram-frame w-full bg-[#0D162C]/80 p-2.5">
                {!seoImgFailed ? (
                  <img
                    src={wpSeoStudioImg}
                    alt="Gold Coast WordPress SEO page hierarchy and mobile sitemap planning studio"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setSeoImgFailed(true)}
                    className="w-full h-full min-h-[260px] lg:min-h-[390px] aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex flex-col items-center justify-center gap-3">
                    <Sparkles className="w-12 h-12 text-[#38BDF8]" />
                    <span className="text-sm font-semibold text-white">
                      WordPress SEO &amp; AI Search Planning
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. OUR WORDPRESS WEBSITE DEVELOPMENT PROCESS (CENTERED 4-STAGE STEPPER)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">Our WordPress Website </span>
              <span className="text-[#38BDF8]">Development Process</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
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

                  <p className="text-sm text-[#A8B3C7] leading-relaxed">
                    {stage.desc}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. WHY CHOOSE CHINE DIGITAL FOR WORDPRESS DEVELOPMENT (PHOTO BAND)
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1 flex items-center">
              <div className="hologram-frame w-full bg-[#0D162C]/80 p-2.5">
                {!wooImgFailed ? (
                  <img
                    src={wpWooCommerceImg}
                    alt="WooCommerce storefront and WordPress content management dashboard showcase"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setWooImgFailed(true)}
                    className="w-full h-full min-h-[260px] lg:min-h-[390px] aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex flex-col items-center justify-center gap-3">
                    <ShoppingBag className="w-12 h-12 text-[#38BDF8]" />
                    <span className="text-sm font-semibold text-white">
                      WordPress &amp; WooCommerce Craft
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
                <span className="text-white">Why Choose Chine Digital for </span>
                <span className="text-[#38BDF8]">WordPress Development</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed">
                Chine Digital brings together website development, SEO, digital
                marketing and business technology services. This allows us to
                consider how your website connects with customer enquiries,
                marketing activity and internal processes.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Our approach starts with understanding what your business needs
                to achieve. We explain suitable options, discuss the
                implications of custom features and help you prioritise the
                work. You can begin with essential functionality and plan
                additional services as your requirements grow.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                We discuss content supply, required access, third-party
                subscriptions and support expectations so you can assess the
                investment and understand what happens next.
              </p>

              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                Based on the Gold Coast, we support local businesses and work
                with clients Australia-wide. Explore our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className={inlineLinkClass}
                >
                  website portfolio
                </button>{' '}
                and talk to us about the type of site you have in mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. FREQUENTLY ASKED QUESTIONS
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Frequently Asked </span>
                <span className="text-[#38BDF8]">Questions</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `wp-faq-panel-${idx}`;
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
          7. DISCUSS YOUR WORDPRESS WEBSITE WITH CHINE DIGITAL (CLOSING CTA)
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
                  Discuss Your WordPress Website{' '}
                </span>
                <span className="text-[#38BDF8]">with Chine Digital</span>
              </h2>
              <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                Planning a new website or ready to improve an existing one? Tell
                us what your business needs, share your current website if you
                have one, and let’s discuss a suitable approach.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
                <a
                  href="tel:0485921955"
                  className="px-6 py-3.5 rounded-xl bg-[#060A17]/90 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call 0485 921 955</span>
                </a>

                <a
                  href="mailto:admin@chinedigital.com.au"
                  className="px-6 py-3.5 rounded-xl bg-[#060A17]/90 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 text-[#38BDF8]" />
                  <span>Email admin@chinedigital.com.au</span>
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all whitespace-nowrap"
                >
                  <span>Request a Website Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
