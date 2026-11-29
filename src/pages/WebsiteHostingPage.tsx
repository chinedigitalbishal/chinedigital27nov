import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Globe,
  HardDrive,
  Headphones,
  Layers,
  Mail,
  Minus,
  Phone,
  Plus,
  Server,
  ShieldCheck,
  ShoppingBag,
  Wrench,
  Zap,
} from 'lucide-react';
import { PageRoute } from '../types';
import { BRAND_INFO } from '../data/chineContent';
import heroHostingImg from '../assets/images/hosting_hero_infrastructure_1795409489998.webp';
import securityPerfImg from '../assets/images/hosting_security_performance_1795409490324.webp';
import seoTeamImg from '../assets/images/hosting_seo_team_review_1795409783003.webp';
import seoBackdropImg from '../assets/images/wd_seo_ai_backdrop_1795164200286.webp';
import goldCoastBgImg from '../assets/images/sb_goldcoast_studio_bg_1795092015111.webp';

interface WebsiteHostingPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx (max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8)
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';

export const WebsiteHostingPage: React.FC<WebsiteHostingPageProps> = ({
  onNavigate,
  onOpenEstimator,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [securityImgFailed, setSecurityImgFailed] = useState(false);
  const [seoTeamImgFailed, setSeoTeamImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inject Schema.org JSON-LD (Service, BreadcrumbList, FAQPage) for Website Hosting Gold Coast
  useEffect(() => {
    const scriptId = 'website-hosting-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/website-hosting/#service',
          name: 'Website Hosting Gold Coast',
          alternateName: [
            'website hosting Gold Coast',
            'Small Business Website Hosting Gold Coast',
            'WordPress Website Hosting Gold Coast',
            'Website Hosting Migration Australia',
          ],
          serviceType: 'Website Hosting, Migration and Technical Support',
          url: 'https://chinedigital.com.au/website-hosting/',
          description:
            'Website hosting on the Gold Coast by Chine Digital. Explore tailored hosting, migrations, security and ongoing care for Australian businesses. Request a quote.',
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
              name: 'Website Hosting Gold Coast',
              item: 'https://chinedigital.com.au/website-hosting/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How much does website hosting cost?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Pricing depends on the platform, resources, storage and support required. Migration, maintenance, email and software licences may be separate costs. Request a quote that explains setup charges, recurring fees, renewal terms and included services.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can Chine Digital help with an existing website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Contact us with your website address, platform and current hosting concerns. We can discuss whether a hosting review, migration or development work is the appropriate next step. Compatibility and access need to be checked before confirming a transfer.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do I need a server located on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "No. A local agency and a local server are different things. Assess hosting against your audience, technical requirements and any data-location needs. Ask for the proposed server location instead of assuming it from your provider's business address.",
              },
            },
            {
              '@type': 'Question',
              name: 'Are backups, SSL and maintenance included?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Inclusions depend on the agreed hosting arrangement. Confirm certificate management, backup frequency, retention and restoration terms in writing. Website updates and maintenance should also be clearly identified in your quote rather than assumed to be included.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will changing hosting affect my email?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'It can if domain or email records are changed incorrectly, or if email is tied to the account being cancelled. Identify your email provider and preserve the required records when planning a website hosting move.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will better hosting improve my Google rankings?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Better hosting may help when server performance or availability is causing problems. Rankings also depend on content, relevance, competition and other signals. A hosting change should address a verified technical need rather than be treated as a ranking guarantee.',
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

  const hostingOptions: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    featured?: boolean;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      number: '01',
      icon: Globe,
      title: 'Small Business Website Hosting',
      featured: true,
      paragraphs: [
        'A service website needs to present information clearly and make contacting your business straightforward. Hosting requirements should reflect your page content, images, enquiry forms and expected traffic. Paying for unnecessary capacity can waste budget, while an unsuitable setup can create avoidable limitations.',
        <>
          If you are starting from scratch, our{' '}
          <button
            type="button"
            onClick={() => onNavigate('small-business-website-design')}
            className={inlineLinkClass}
          >
            small business website design
          </button>{' '}
          service can help you plan the website and its hosting requirements
          together.
        </>,
      ],
    },
    {
      number: '02',
      icon: Layers,
      title: 'WordPress Website Hosting',
      featured: true,
      paragraphs: [
        'WordPress websites need a compatible hosting environment, appropriate resources and ongoing attention to their software. Themes, plugins, databases and background tasks can all influence performance. Hosting should therefore be assessed alongside the way your website has been built.',
        <>
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className={inlineLinkClass}
          >
            WordPress website development
          </button>{' '}
          services provide a useful starting point when a hosting concern also
          involves outdated functionality or development issues.
        </>,
      ],
    },
    {
      number: '03',
      icon: ShoppingBag,
      title: 'E-commerce and Custom Website Requirements',
      paragraphs: [
        'Online stores need careful planning around product browsing, customer accounts and checkout activity. Custom PHP websites may have specific software, database or integration requirements. Share these details before choosing a hosting arrangement so compatibility can be assessed.',
        <>
          For a new online store, explore our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-website-design')}
            className={inlineLinkClass}
          >
            E-commerce website design
          </button>{' '}
          services. We can discuss hosting requirements as part of the broader
          website scope.
        </>,
      ],
    },
  ];

  const comparisonFactors: {
    num: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      num: '01',
      icon: Zap,
      title: 'Performance and Capacity',
      paragraphs: [
        'Look beyond storage allowances. Server response, available resources, caching and the demands of your website all affect its performance. Consider whether your setup can accommodate additional content, new functionality or increased visitor activity without unnecessary complexity.',
        <>
          Slow loading may also involve oversized images, plugins or third-party
          scripts. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-speed-optimisation')}
            className={inlineLinkClass}
          >
            website speed optimisation
          </button>{' '}
          service can help investigate the wider causes rather than assuming
          that changing hosts will solve everything.
        </>,
      ],
    },
    {
      num: '02',
      icon: ShieldCheck,
      title: 'Security and Recovery',
      paragraphs: [
        'Ask how HTTPS certificates, account access, software updates and backups are handled. A backup is most useful when you know what it covers, how long copies are retained and how restoration works. No hosting environment removes every security risk.',
        'Your quote should distinguish between hosting infrastructure and website-level care, including who handles an incident and whether recovery work carries an additional charge.',
      ],
    },
    {
      num: '03',
      icon: Headphones,
      title: 'Support and Clear Responsibilities',
      paragraphs: [
        'Know who to contact when your website is unavailable or a form stops working. Confirm support hours, contact methods and the issues covered by your arrangement. Website edits, email faults and plugin conflicts may involve different services.',
        'Chine Digital can discuss these responsibilities with you so that hosting and ongoing support are scoped around your actual requirements.',
      ],
    },
  ];

  const serviceDistinctions: {
    icon: React.ComponentType<{ className?: string }>;
    label: string;
    desc: string;
  }[] = [
    {
      icon: Server,
      label: 'Website hosting',
      desc: 'provides the infrastructure and resources that serve your website online.',
    },
    {
      icon: Wrench,
      label: 'Website maintenance',
      desc: 'covers agreed work on the website itself, such as updates, checks and fixes.',
    },
    {
      icon: Globe,
      label: 'Domain management',
      desc: 'concerns your website address, renewals and related domain settings.',
    },
  ];

  const migrationSteps: {
    step: string;
    title: string;
    desc: string;
  }[] = [
    {
      step: '01',
      title: 'Review the current setup.',
      desc: 'Identify your platform, hosting access, website size and essential integrations.',
    },
    {
      step: '02',
      title: 'Agree on the scope.',
      desc: 'Clarify transfer costs, responsibilities, timing and any work needed before migration.',
    },
    {
      step: '03',
      title: 'Prepare and test.',
      desc: 'Plan backups and check the website in the destination environment where practical.',
    },
    {
      step: '04',
      title: 'Check after the switch.',
      desc: 'Review key pages, forms, HTTPS and relevant store functions.',
    },
  ];

  const faqs: { q: string; a: string }[] = [
    {
      q: 'How much does website hosting cost?',
      a: 'Pricing depends on the platform, resources, storage and support required. Migration, maintenance, email and software licences may be separate costs. Request a quote that explains setup charges, recurring fees, renewal terms and included services.',
    },
    {
      q: 'Can Chine Digital help with an existing website?',
      a: 'Contact us with your website address, platform and current hosting concerns. We can discuss whether a hosting review, migration or development work is the appropriate next step. Compatibility and access need to be checked before confirming a transfer.',
    },
    {
      q: 'Do I need a server located on the Gold Coast?',
      a: 'No. A local agency and a local server are different things. Assess hosting against your audience, technical requirements and any data-location needs. Ask for the proposed server location instead of assuming it from your provider’s business address.',
    },
    {
      q: 'Are backups, SSL and maintenance included?',
      a: 'Inclusions depend on the agreed hosting arrangement. Confirm certificate management, backup frequency, retention and restoration terms in writing. Website updates and maintenance should also be clearly identified in your quote rather than assumed to be included.',
    },
    {
      q: 'Will changing hosting affect my email?',
      a: 'It can if domain or email records are changed incorrectly, or if email is tied to the account being cancelled. Identify your email provider and preserve the required records when planning a website hosting move.',
    },
    {
      q: 'Will better hosting improve my Google rankings?',
      a: 'Better hosting may help when server performance or availability is causing problems. Rankings also depend on content, relevance, competition and other signals. A hosting change should address a verified technical need rather than be treated as a ranking guarantee.',
    },
  ];

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. HERO FEATURE BAND WITH BACKDROP IMAGE & SOLID DUAL-COLOR H2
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

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12]">
                <span className="text-white">
                  Website Hosting for Gold Coast Businesses,{' '}
                </span>
                <span className="text-[#38BDF8]">Built Around Your Needs</span>
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Website hosting provides the server resources that store your
                website’s files and make them accessible online. The right
                arrangement depends on your website’s technology, visitor
                demand, storage needs and the level of technical assistance you
                require.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Chine Digital is based on the Gold Coast, Queensland, and serves
                businesses Australia-wide. We bring website design, development
                and digital marketing into the hosting conversation, helping you
                consider how your website operates today and what it may need as
                your business grows.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Whether your site generates trade enquiries, promotes
                professional services or sells products, hosting decisions
                should support the actions your customers need to complete.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer"
                >
                  <span>Request a Hosting Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call {BRAND_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Right Visual Column — Bespoke Generated Hero Image */}
            <div className="lg:col-span-6">
              <div className="php-float relative rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C]/80 p-2.5 shadow-[0_24px_70px_-18px_rgba(8,102,255,0.45)]">
                {!heroImgFailed ? (
                  <img
                    src={heroHostingImg}
                    alt="Website Hosting Gold Coast control desk overlooking the coastline showing server response stability, HTTPS SSL and backup schedules"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center border border-white/10">
                    <Server className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. CHOOSE HOSTING THAT FITS YOUR WEBSITE (CENTERED 3-CARD GRID)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Choose Hosting That </span>
              <span className="text-[#38BDF8]">Fits Your Website</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {hostingOptions.map((option) => {
              const Icon = option.icon;
              return (
                <article
                  key={option.number}
                  className={`${
                    option.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-7 sm:p-8 flex flex-col items-center justify-start text-center gap-5 relative overflow-hidden`}
                >
                  {option.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                    />
                  )}

                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
                    {option.number}
                  </span>

                  <div className="flex flex-col items-center space-y-4">
                    <div
                      className={
                        option.featured
                          ? 'nexus-icon-box nexus-icon-box-active'
                          : 'nexus-icon-box'
                      }
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {option.title}
                    </h3>

                    <div className="space-y-3 text-sm text-[#A8B3C7] leading-relaxed">
                      {option.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. WHAT MATTERS WHEN COMPARING HOSTING OPTIONS? (STICKY + VISUAL + LIST)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                  <span className="text-white">What Matters When </span>
                  <span className="text-[#38BDF8]">
                    Comparing Hosting Options?
                  </span>
                </h2>
                <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
              </div>

              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!securityImgFailed ? (
                  <img
                    src={securityPerfImg}
                    alt="Website hosting infrastructure architecture showing edge caching, HTTPS SSL certificate protection, automated backup archive and uptime response stability"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setSecurityImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <HardDrive className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-white/10 border-y border-white/10">
                {comparisonFactors.map((factor) => {
                  const Icon = factor.icon;
                  return (
                    <div
                      key={factor.num}
                      className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start"
                    >
                      <div className="sm:col-span-2 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#0D162C] border border-[#38BDF8]/30 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#38BDF8]" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
                          {factor.num}
                        </span>
                      </div>

                      <div className="sm:col-span-10 space-y-3">
                        <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                          {factor.title}
                        </h3>
                        {factor.paragraphs.map((p, idx) => (
                          <p
                            key={idx}
                            className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed"
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. WEBSITE HOSTING, MAINTENANCE AND DOMAIN MANAGEMENT EXPLAINED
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
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/88 via-[#050814]/80 to-[#050814]/92"
        />

        <div className={`${SITE_CONTAINER} relative z-10 space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">
                Website Hosting, Maintenance and{' '}
              </span>
              <span className="text-[#38BDF8]">
                Domain Management Explained
              </span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-3xl mx-auto">
              These services work together, but each has a different purpose.
              Understanding the distinction makes it easier to compare quotes
              and avoid gaps in responsibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {serviceDistinctions.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="nexus-card rounded-3xl p-7 sm:p-8 flex flex-col items-center text-center gap-4 border border-[#38BDF8]/25"
                >
                  <div className="nexus-icon-box">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                    <strong className="text-white font-bold">
                      {item.label}:
                    </strong>{' '}
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="max-w-3xl mx-auto text-center space-y-4">
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Business email is another consideration and should not be assumed
              to be included with website hosting. Tell us which email service
              you use before any hosting or domain changes are planned.
            </p>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              Explore our{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-maintenance')}
                className={inlineLinkClass}
              >
                website maintenance
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('domain-management')}
                className={inlineLinkClass}
              >
                domain management
              </button>{' '}
              services to discuss the combination that suits your business.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. PLANNING A MOVE FROM YOUR CURRENT HOSTING PROVIDER (4-STAGE TIMELINE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Planning a Move From Your </span>
              <span className="text-[#38BDF8]">Current Hosting Provider</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-3xl mx-auto">
              A hosting migration should start with an understanding of your
              existing website and connected services. Access permissions,
              domain settings, email records and software compatibility can
              affect the work involved.
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] bg-[#38BDF8]/40"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {migrationSteps.map((stage) => (
                <div
                  key={stage.step}
                  className="relative nexus-card rounded-2xl p-6 sm:p-7 flex flex-col items-center text-center gap-4"
                >
                  <div className="relative z-10 w-10 h-10 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] text-white font-mono text-xs font-bold tabular-nums flex items-center justify-center shadow-md shadow-[#0866FF]/30">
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

          <p className="mt-10 text-center text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-3xl mx-auto">
            Migration timing depends on the website and the services connected
            to it. Avoid cancelling your current hosting until the transfer has
            been checked and the necessary files, records and services are
            accounted for.
          </p>
        </div>
      </section>

      {/* =====================================================================
          6. HOW HOSTING SUPPORTS SEO AND AI SEARCH DISCOVERABILITY
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  How Hosting Supports SEO and{' '}
                </span>
                <span className="text-[#38BDF8]">
                  AI Search Discoverability
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Hosting supports the technical foundations of an accessible
                website. Availability, responsive delivery and correctly
                configured access controls help visitors and search engines
                reach your content. However, hosting alone does not establish
                relevance, credibility or local search visibility.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Google’s{' '}
                <a
                  href="https://developers.google.com/search/docs/appearance/ai-features"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>guidance on AI features and websites</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>{' '}
                explains that established SEO practices remain relevant to AI
                Overviews and AI Mode. Helpful content, accessible pages and
                meaningful internal links remain important.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                For broader visibility, combine a suitable hosting setup with{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('local-seo')}
                  className={inlineLinkClass}
                >
                  local SEO
                </button>{' '}
                and a clear content strategy. Hosting is one part of that work;
                no hosting package can guarantee first-page rankings or AI
                Overview inclusion.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!seoTeamImgFailed ? (
                  <img
                    src={seoTeamImg}
                    alt="Gold Coast web engineers reviewing website hosting performance, HTTPS status and technical SEO crawl health"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setSeoTeamImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Server className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. WHY DISCUSS YOUR HOSTING WITH CHINE DIGITAL?
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="nexus-card rounded-3xl p-8 sm:p-12 lg:p-14 border border-[#38BDF8]/25 max-w-5xl mx-auto text-center space-y-5">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Why Discuss Your Hosting </span>
              <span className="text-[#38BDF8]">With Chine Digital?</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />

            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-3xl mx-auto">
              Hosting decisions are easier to assess when they are connected to
              your wider website needs. Chine Digital provides{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-design')}
                className={inlineLinkClass}
              >
                website design
              </button>
              ,{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-development')}
                className={inlineLinkClass}
              >
                custom development
              </button>
              ,{' '}
              <button
                type="button"
                onClick={() => onNavigate('seo')}
                className={inlineLinkClass}
              >
                SEO
              </button>{' '}
              and digital technology services, allowing you to discuss
              performance, functionality and future improvements in the same
              conversation.
            </p>

            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-3xl mx-auto">
              We work with Gold Coast businesses, including those in Southport,
              Surfers Paradise, Broadbeach, Robina, Nerang and Burleigh Heads,
              and provide services across Australia. Your location informs the
              conversation, while your website’s requirements guide the
              technical scope.
            </p>

            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-3xl mx-auto">
              Learn more{' '}
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className={inlineLinkClass}
              >
                about Chine Digital
              </button>{' '}
              or browse our{' '}
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className={inlineLinkClass}
              >
                portfolio
              </button>{' '}
              to explore our website work.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. WEBSITE HOSTING GOLD COAST: FREQUENTLY ASKED QUESTIONS
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  Website Hosting Gold Coast:{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Frequently Asked Questions
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'bg-[#0D162C]/90 border-[#38BDF8]/45'
                        : 'bg-[#090F20]/70 border-white/10 hover:border-[#38BDF8]/30'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                        {faq.q}
                      </h3>
                      <span className="w-8 h-8 rounded-lg bg-[#060A17] border border-white/15 flex items-center justify-center shrink-0 text-[#38BDF8]">
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-0 text-sm sm:text-base text-[#CBD5E1] leading-relaxed border-t border-white/5">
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
          9. FINAL CTA BAND (TALK TO CHINE DIGITAL ABOUT YOUR WEBSITE HOSTING)
      ===================================================================== */}
      <section className="pt-4">
        <div className={SITE_CONTAINER}>
          <div className="sb-photo-band relative rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#050814]">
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
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#050814]/92 via-[#091229]/86 to-[#050814]/94"
            />

            <div className="relative z-10 px-6 py-14 sm:px-12 sm:py-16 lg:py-20 text-center max-w-4xl mx-auto space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-tight">
                <span className="text-white">Talk to Chine Digital About </span>
                <span className="text-[#38BDF8]">Your Website Hosting</span>
              </h2>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl mx-auto">
                Tell us your website address, current platform and what you
                would like to improve. We will discuss your requirements and the
                next steps towards a suitable hosting arrangement.
              </p>

              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed max-w-2xl mx-auto">
                For website hosting on the Gold Coast or support for an
                Australia-wide business, call{' '}
                <a
                  href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                  className="text-white hover:text-[#38BDF8] font-semibold transition-colors inline-flex items-center gap-1"
                >
                  <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>{BRAND_INFO.phone}</span>
                </a>{' '}
                or email{' '}
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="text-[#38BDF8] hover:text-[#18C8FF] font-semibold transition-colors inline-flex items-center gap-1"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{BRAND_INFO.email}</span>
                </a>
                .
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer"
                >
                  <span>Request Your Website Hosting Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="px-7 py-3.5 rounded-xl bg-[#0D162C]/85 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <span>Estimate Your Scope</span>
                  <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
