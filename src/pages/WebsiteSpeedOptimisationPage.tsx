import React, { useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Code2,
  ExternalLink,
  Gauge,
  Image as ImageIcon,
  Mail,
  Minus,
  Phone,
  Plus,
  Server,
  Sparkles,
  Zap,
} from 'lucide-react';
import { PageRoute } from '../types';
import speedHeroImg from '../assets/images/website-speed-optimisation-hero.webp';
import diagnosticsMobileImg from '../assets/images/website-speed-optimisation-diagnostics-mobile.webp';
import seoCwvVisualImg from '../assets/images/website-speed-optimisation-seo-cwv-visual.webp';
import techBackdropImg from '../assets/images/website-development-tech-backdrop.webp';
import goldCoastBgImg from '../assets/images/small-business-website-design-goldcoast-studio-bg.webp';

interface WebsiteSpeedOptimisationPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx (max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8)
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';

export const WebsiteSpeedOptimisationPage: React.FC<
  WebsiteSpeedOptimisationPageProps
> = ({ onNavigate }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [diagImgFailed, setDiagImgFailed] = useState(false);
  const [seoImgFailed, setSeoImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inject Schema.org JSON-LD (Service, BreadcrumbList, FAQPage) for Website Speed Optimisation Gold Coast
  useEffect(() => {
    const scriptId = 'website-speed-optimisation-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id':
            'https://chinedigital.com.au/website-speed-optimisation/#service',
          name: 'Website Speed Optimisation Gold Coast',
          alternateName: [
            'website speed optimisation Gold Coast',
            'Website Performance Optimisation Gold Coast',
            'Core Web Vitals Optimisation Gold Coast',
            'PageSpeed Optimisation Gold Coast',
            'WordPress Speed Optimisation Australia',
          ],
          serviceType: 'Website Performance & Core Web Vitals Optimisation',
          url: 'https://chinedigital.com.au/website-speed-optimisation/',
          description:
            'Improve website speed, mobile usability and Core Web Vitals with Chine Digital on the Gold Coast. Request a tailored website performance assessment today.',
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
              name: 'Website Speed Optimisation Gold Coast',
              item: 'https://chinedigital.com.au/website-speed-optimisation/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Can you improve my existing website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Often, yes. We first assess its platform, hosting and technical limitations. If substantial redevelopment would be more practical, we explain the reasons before recommending a direction.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do I need a perfect PageSpeed score?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. A score is a diagnostic indicator. Real-user loading, responsiveness, layout stability and working business features provide a more useful basis for decisions.',
              },
            },
            {
              '@type': 'Question',
              name: 'How much does website speed optimisation cost?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Pricing depends on the platform, affected templates, access requirements and complexity of the fixes. Send us your website address so we can discuss an appropriate scope and quote.',
              },
            },
            {
              '@type': 'Question',
              name: 'How long will improvements take?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Timing depends on the changes required. Test results may improve after implementation, while real-user reports need time and sufficient visits to reflect the updated experience.',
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

  const coverageCards: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    titleWhite: string;
    titleAccent: string;
    featured?: boolean;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      number: '01',
      icon: Gauge,
      titleWhite: 'Performance Assessment and ',
      titleAccent: 'Core Web Vitals',
      featured: true,
      paragraphs: [
        'We review representative pages using tools such as Google PageSpeed Insights, alongside real-user performance data where available. Core Web Vitals help assess how quickly main content appears, how promptly pages respond and how stable the layout remains.',
        'We distinguish diagnostic test results from real visitor experience and explain which issues deserve attention first.',
      ],
    },
    {
      number: '02',
      icon: ImageIcon,
      titleWhite: 'Image and ',
      titleAccent: 'Frontend Optimisation',
      featured: true,
      paragraphs: [
        'Depending on your website, improvements may include resizing images, using suitable modern formats, reducing unnecessary CSS and JavaScript, and adjusting font loading. We also review loading priorities so important content can appear sooner without delaying essential functionality.',
      ],
    },
    {
      number: '03',
      icon: Server,
      titleWhite: 'Caching and ',
      titleAccent: 'Hosting Review',
      paragraphs: [
        <>
          We assess caching, server response and content delivery options.
          Dynamic areas such as shopping carts and customer accounts need
          appropriate exclusions. If infrastructure is limiting performance, we
          explain suitable{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-hosting')}
            className={inlineLinkClass}
          >
            website hosting
          </button>{' '}
          options and any migration considerations.
        </>,
      ],
    },
    {
      number: '04',
      icon: Code2,
      titleWhite: 'WordPress, E-commerce and ',
      titleAccent: 'Custom Websites',
      paragraphs: [
        'Our approach suits the platform and access available. For WordPress, this may involve theme, plugin and database reviews. For custom websites, we investigate frontend assets and application behaviour. Online stores require particular care around product selection, checkout and payment integrations.',
        <>
          Where deeper changes are needed, our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-development')}
            className={inlineLinkClass}
          >
            website development services
          </button>{' '}
          can support the agreed work.
        </>,
      ],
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
      titleWhite: 'Understand your ',
      titleAccent: 'priorities:',
      desc: 'Discuss your website, customer journeys and current concerns.',
    },
    {
      step: '02',
      titleWhite: 'Establish a ',
      titleAccent: 'baseline:',
      desc: 'Review important page types and document performance issues.',
    },
    {
      step: '03',
      titleWhite: 'Agree on ',
      titleAccent: 'the scope:',
      desc: 'Explain recommended changes, dependencies, pricing and likely limitations.',
    },
    {
      step: '04',
      titleWhite: 'Implement and ',
      titleAccent: 'check:',
      desc: 'Plan backups and use staging where appropriate, then test affected forms, navigation and transactions.',
    },
    {
      step: '05',
      titleWhite: 'Compare and ',
      titleAccent: 'advise:',
      desc: 'Retest under comparable conditions and outline any remaining priorities.',
    },
  ];

  const faqs: { q: string; a: string }[] = [
    {
      q: 'Can you improve my existing website?',
      a: 'Often, yes. We first assess its platform, hosting and technical limitations. If substantial redevelopment would be more practical, we explain the reasons before recommending a direction.',
    },
    {
      q: 'Do I need a perfect PageSpeed score?',
      a: 'No. A score is a diagnostic indicator. Real-user loading, responsiveness, layout stability and working business features provide a more useful basis for decisions.',
    },
    {
      q: 'How much does website speed optimisation cost?',
      a: 'Pricing depends on the platform, affected templates, access requirements and complexity of the fixes. Send us your website address so we can discuss an appropriate scope and quote.',
    },
    {
      q: 'How long will improvements take?',
      a: 'Timing depends on the changes required. Test results may improve after implementation, while real-user reports need time and sufficient visits to reflect the updated experience.',
    },
  ];

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. WEBSITE PERFORMANCE OPTIMISATION FOR GOLD COAST BUSINESSES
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
                <span className="text-white">
                  Website Performance Optimisation for{' '}
                </span>
                <span className="text-[#38BDF8]">Gold Coast Businesses</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed">
                Website speed optimisation identifies and addresses the
                technical issues that make pages slow to load or difficult to
                use. This can involve images, code, hosting, caching and
                third-party tools.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                At Chine Digital, we approach performance through your
                customers’ experience: can they view your services, use the menu
                and submit an enquiry comfortably? Our website speed
                optimisation Gold Coast service focuses on practical
                improvements that support these everyday actions.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Whether you run a local trade business, professional practice or
                online store, we assess the pages and features that matter to
                your business before recommending changes.
              </p>
            </div>

            <div className="lg:col-span-6 flex items-center">
              <div className="php-float w-full rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C]/80 p-2.5 shadow-[0_24px_70px_-18px_rgba(8,102,255,0.45)]">
                {!heroImgFailed ? (
                  <img
                    src={speedHeroImg}
                    alt="Website Speed Optimisation Gold Coast Core Web Vitals workstation and loading waterfall analysis"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full min-h-[260px] lg:min-h-[390px] aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex flex-col items-center justify-center gap-3 border border-white/10">
                    <Zap className="w-12 h-12 text-[#38BDF8]" />
                    <span className="text-sm font-semibold text-white">
                      Website Speed Optimisation Gold Coast
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WHAT CAN MAKE YOUR WEBSITE SLOW?
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1 flex items-center">
              <div className="hologram-frame w-full bg-[#0D162C]/80 p-2.5">
                {!diagImgFailed ? (
                  <img
                    src={diagnosticsMobileImg}
                    alt="Mobile usability and website loading speed diagnostics in Gold Coast studio"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setDiagImgFailed(true)}
                    className="w-full h-full min-h-[260px] lg:min-h-[380px] aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex flex-col items-center justify-center gap-3">
                    <Activity className="w-12 h-12 text-[#38BDF8]" />
                    <span className="text-sm font-semibold text-white">
                      Real-User Performance Diagnostics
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
                <span className="text-white">What Can Make Your </span>
                <span className="text-[#38BDF8]">Website Slow?</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed">
                Large images, heavy themes, unnecessary plugins and slow server
                responses can delay loading. Booking widgets, advertising tags
                and embedded videos can add further overhead.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                The cause is not always obvious from a single score. A homepage
                might load well while a service page struggles, or a site might
                look fast on desktop but respond poorly on a phone. We
                investigate the underlying issues so recommendations address the
                actual problem.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. WHAT OUR WEBSITE SPEED OPTIMISATION COVERS (CENTERED 2x2 GRID)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">What Our Website Speed </span>
              <span className="text-[#38BDF8]">Optimisation Covers</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {coverageCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.number}
                  className={`${
                    card.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-7 sm:p-9 flex flex-col items-center text-center gap-5 relative overflow-hidden`}
                >
                  {card.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                    />
                  )}

                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold tabular-nums text-[#38BDF8]">
                    {card.number}
                  </span>

                  <div
                    className={
                      card.featured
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
                    <span className="text-white">{card.titleWhite}</span>
                    <span className="text-[#38BDF8]">{card.titleAccent}</span>
                  </h3>

                  <div className="space-y-3.5 max-w-2xl">
                    {card.paragraphs.map((para, pIdx) => (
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
          4. A CLEAR PROCESS FROM ASSESSMENT TO TESTING (5-STAGE CENTERED STEPPER)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">A Clear Process from </span>
              <span className="text-[#38BDF8]">Assessment to Testing</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden xl:block absolute top-11 left-16 right-16 h-[2px] bg-[#38BDF8]/35"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
              {processSteps.map((stage) => (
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

          <div className="nexus-card rounded-3xl p-6 sm:p-8 border border-[#38BDF8]/30 text-center max-w-4xl mx-auto">
            <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
              We explain what changed and what still needs attention. Ongoing{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-maintenance')}
                className={inlineLinkClass}
              >
                website maintenance
              </button>{' '}
              can help identify performance issues introduced by updates, new
              content or additional integrations.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. HOW WEBSITE SPEED SUPPORTS SEO AND AI SEARCH (PHOTO BAND + VISUAL)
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
                <span className="text-white">How Website Speed Supports </span>
                <span className="text-[#38BDF8]">SEO and AI Search</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed">
                Google’s ranking systems use Core Web Vitals, but strong scores
                alone do not guarantee higher rankings. Useful content,
                relevance, accessibility and other search signals also matter.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                For AI Overviews and AI Mode, Google recommends the same
                foundational SEO practices used for ordinary search. There is no
                special speed score or AI markup that guarantees inclusion.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Performance improvements should therefore sit within a broader
                strategy. Our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('seo')}
                  className={inlineLinkClass}
                >
                  Gold Coast SEO services
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-search-optimisation')}
                  className={inlineLinkClass}
                >
                  AI search optimisation services
                </button>{' '}
                can address related priorities. Read{' '}
                <a
                  href="https://developers.google.com/search/docs/appearance/ai-features"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>Google’s guidance on AI features and websites</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>{' '}
                for the underlying requirements.
              </p>
            </div>

            <div className="lg:col-span-6 flex items-center">
              <div className="hologram-frame w-full bg-[#0D162C]/80 p-2.5">
                {!seoImgFailed ? (
                  <img
                    src={seoCwvVisualImg}
                    alt="Site speed dashboard showing Core Web Vitals and organic search performance"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setSeoImgFailed(true)}
                    className="w-full h-full min-h-[260px] lg:min-h-[390px] aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex flex-col items-center justify-center gap-3">
                    <Gauge className="w-12 h-12 text-[#38BDF8]" />
                    <span className="text-sm font-semibold text-white">
                      Core Web Vitals &amp; Search Visibility
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. LOCAL SUPPORT WITH A PRACTICAL BUSINESS FOCUS (GOLD COAST SKYLINE)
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
              <span className="text-white">Local Support with a </span>
              <span className="text-[#38BDF8]">Practical Business Focus</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />

            <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed max-w-4xl mx-auto">
              Chine Digital is based on the Gold Coast, supporting businesses in
              Southport, Surfers Paradise, Broadbeach, Robina, Nerang, Burleigh
              Heads and surrounding areas. We also work with businesses across
              Australia.
            </p>

            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-4xl mx-auto">
              Our{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-development')}
                className={inlineLinkClass}
              >
                website development
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('digital-marketing')}
                className={inlineLinkClass}
              >
                digital marketing services
              </button>{' '}
              allow performance work to connect with your wider business needs.
              We focus on clear recommendations, an agreed scope and
              understandable reporting.{' '}
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className={inlineLinkClass}
              >
                Learn more about Chine Digital
              </button>
              .
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. WEBSITE SPEED OPTIMISATION FAQS
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Website Speed Optimisation </span>
                <span className="text-[#38BDF8]">FAQs</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `wsp-faq-panel-${idx}`;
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
          8. READY TO IMPROVE YOUR WEBSITE’S PERFORMANCE? (CLOSING CTA)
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
                <span className="text-white">Ready to Improve Your </span>
                <span className="text-[#38BDF8]">Website’s Performance?</span>
              </h2>
              <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                Send Chine Digital your website address and tell us where
                customers experience delays. We will discuss the next steps for
                assessing your website and prioritising improvements.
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
                  <span>Request a Quote</span>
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
