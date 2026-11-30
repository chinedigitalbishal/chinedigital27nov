import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Code2,
  DatabaseBackup,
  ExternalLink,
  FileEdit,
  Gauge,
  Layers,
  Mail,
  Minus,
  Phone,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Wrench,
} from 'lucide-react';
import { PageRoute } from '../types';
import { BRAND_INFO } from '../data/chineContent';
import heroMaintImg from '../assets/images/website-maintenance-hero-dashboard.webp';
import platformArchImg from '../assets/images/website-maintenance-platform-architecture.webp';
import supportTeamImg from '../assets/images/website-maintenance-gc-support-team.webp';
import seoBackdropImg from '../assets/images/website-design-seo-ai-backdrop.webp';
import goldCoastBgImg from '../assets/images/small-business-website-design-goldcoast-studio-bg.webp';

interface WebsiteMaintenancePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx (max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8)
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';

export const WebsiteMaintenancePage: React.FC<WebsiteMaintenancePageProps> = ({
  onNavigate,
  onOpenEstimator,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [archImgFailed, setArchImgFailed] = useState(false);
  const [teamImgFailed, setTeamImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inject Schema.org JSON-LD (Service, BreadcrumbList, FAQPage) for Website Maintenance Gold Coast
  useEffect(() => {
    const scriptId = 'website-maintenance-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/website-maintenance/#service',
          name: 'Website Maintenance Gold Coast',
          alternateName: [
            'website maintenance Gold Coast',
            'WordPress Website Maintenance Gold Coast',
            'WooCommerce and Shopify Website Support',
            'Ongoing Website Care Australia',
          ],
          serviceType: 'Website Maintenance, Updates, Backups & Security Checks',
          url: 'https://chinedigital.com.au/website-maintenance/',
          description:
            'Website maintenance on the Gold Coast by Chine Digital. Software updates, backups, security checks and ongoing care for Australian websites. Request a quote.',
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
              name: 'Website Maintenance Gold Coast',
              item: 'https://chinedigital.com.au/website-maintenance/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How often does a website need maintenance?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The schedule depends on the platform, site activity and business risk. Critical security updates may need prompt attention, while routine checks can follow an agreed schedule. Stores accepting frequent orders may need more frequent backups than websites with occasional content changes.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you maintain a website built by another developer?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We can assess an existing website before confirming support. Suitability depends on its platform, code quality, licences, access and hosting. Initial repairs or documentation may be required before ongoing maintenance is practical.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is website hosting the same as maintenance?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Hosting provides the infrastructure that serves your website. Maintenance addresses the website's software, content and functionality. Some arrangements combine both. Review our website hosting service and confirm exactly what your proposal includes.",
              },
            },
            {
              '@type': 'Question',
              name: 'Will maintenance improve my Google rankings?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Fixing technical problems can support search performance and protect usability. Maintenance alone does not guarantee higher rankings. Search results also depend on relevance, content quality, competition and other factors.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you help if my website stops working?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Contact us with the website address, symptoms and when the issue began. We will discuss assessment and available support. Timing, recovery options and costs depend on the fault, access and any existing service agreement.',
              },
            },
            {
              '@type': 'Question',
              name: 'When should I consider a redesign?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A redesign may be appropriate when unsupported technology, poor usability or structural limitations make repeated repairs impractical. We can discuss website redesign options alongside maintenance so you can assess the next step.',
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

  const maintenanceInclusions: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    featured?: boolean;
    content: React.ReactNode;
  }[] = [
    {
      number: '01',
      icon: RefreshCw,
      title: 'Software, Theme and Plugin Updates',
      featured: true,
      content:
        'For supported platforms, maintenance can cover updates to the content management system, themes, plugins and relevant dependencies. We consider compatibility, licensing and existing customisations before making changes. Higher-risk updates may require a staging environment and additional testing.',
    },
    {
      number: '02',
      icon: DatabaseBackup,
      title: 'Website Backups and Recovery Planning',
      featured: true,
      content:
        'A backup is useful when it contains the right information and can be restored. We can review backup arrangements, including website files, databases, storage locations and retention. Backup frequency should reflect how often your content or orders change. Recovery work and testing requirements are agreed within your scope.',
    },
    {
      number: '03',
      icon: ShieldCheck,
      title: 'Security and Website Health Checks',
      content:
        'Maintenance can include checking for outdated components, reviewing administrator access and investigating security warnings. Where relevant, we assess HTTPS issues and available protective settings. These measures help manage risk, although no maintenance service can remove every security threat.',
    },
    {
      number: '04',
      icon: Gauge,
      title: 'Speed, Mobile Usability and Functionality',
      content: (
        <>
          Slow pages, shifting layouts and broken buttons can interrupt a
          customer&apos;s visit. We can investigate performance concerns and
          test agreed forms, navigation and key pages across relevant screen
          sizes. More extensive work can be scoped through our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-speed-optimisation')}
            className={inlineLinkClass}
          >
            website speed optimisation
          </button>{' '}
          service.
        </>
      ),
    },
    {
      number: '05',
      icon: FileEdit,
      title: 'Content Updates and Broken Links',
      content:
        'Accurate service details, contact information and calls to action make your website more useful. Maintenance can include agreed text and image changes, broken-link fixes and small layout adjustments. New features, substantial copywriting and additional pages are quoted according to the work required.',
    },
  ];

  const platformSupports: {
    num: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    content: React.ReactNode;
  }[] = [
    {
      num: '01',
      icon: Layers,
      title: 'WordPress Website Maintenance',
      content: (
        <>
          WordPress websites depend on a combination of core software, themes,
          plugins and hosting. Updates need to account for how those parts
          interact. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className={inlineLinkClass}
          >
            WordPress development
          </button>{' '}
          services can support maintenance and help address compatibility
          issues, ageing components or functionality that needs improvement.
        </>
      ),
    },
    {
      num: '02',
      icon: ShoppingBag,
      title: 'WooCommerce and Shopify Website Support',
      content: (
        <>
          Online stores need attention to products, navigation, integrations and
          the path to purchase. For WooCommerce, this may include software
          compatibility and checkout checks. Shopify manages its underlying
          platform infrastructure, while merchant-controlled themes, apps,
          content and integrations can still need attention. Discuss your store
          through our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-website-design')}
            className={inlineLinkClass}
          >
            E-commerce website
          </button>{' '}
          services.
        </>
      ),
    },
    {
      num: '03',
      icon: Code2,
      title: 'Custom PHP Websites and Integrations',
      content: (
        <>
          Custom websites require maintenance suited to their codebase, server
          environment and connected systems. We assess the available
          documentation, access and dependencies before recommending work. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('php-website-development')}
            className={inlineLinkClass}
          >
            PHP website development
          </button>{' '}
          capability is relevant where an issue requires code changes beyond
          standard administration.
        </>
      ),
    },
  ];

  const careProcessSteps: {
    step: string;
    title: string;
    desc: string;
  }[] = [
    {
      step: '01',
      title: 'Review Your Website',
      desc: 'Share your website address, platform and concerns. We review the accessible setup and identify any limitations, existing faults or access requirements that could affect maintenance.',
    },
    {
      step: '02',
      title: 'Agree on Priorities and Scope',
      desc: 'We discuss essential tasks, update frequency, support arrangements and any separate remediation. Your proposal should make responsibilities and exclusions clear before work starts.',
    },
    {
      step: '03',
      title: 'Complete Changes and Check Key Functions',
      desc: 'Agreed work is carried out with precautions appropriate to the task. Relevant checks focus on the pages and functions affected, including forms or purchasing journeys where applicable.',
    },
    {
      step: '04',
      title: 'Review Further Recommendations',
      desc: 'Maintenance can reveal improvements beyond the original scope. We explain the issue and proposed next step so you can decide whether to proceed with additional work.',
    },
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'How often does a website need maintenance?',
      a: 'The schedule depends on the platform, site activity and business risk. Critical security updates may need prompt attention, while routine checks can follow an agreed schedule. Stores accepting frequent orders may need more frequent backups than websites with occasional content changes.',
    },
    {
      q: 'Can you maintain a website built by another developer?',
      a: 'We can assess an existing website before confirming support. Suitability depends on its platform, code quality, licences, access and hosting. Initial repairs or documentation may be required before ongoing maintenance is practical.',
    },
    {
      q: 'Is website hosting the same as maintenance?',
      a: (
        <>
          Hosting provides the infrastructure that serves your website.
          Maintenance addresses the website&apos;s software, content and
          functionality. Some arrangements combine both. Review our{' '}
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
          </button>{' '}
          services and confirm exactly what your proposal includes.
        </>
      ),
    },
    {
      q: 'Will maintenance improve my Google rankings?',
      a: 'Fixing technical problems can support search performance and protect usability. Maintenance alone does not guarantee higher rankings. Search results also depend on relevance, content quality, competition and other factors.',
    },
    {
      q: 'Can you help if my website stops working?',
      a: 'Contact us with the website address, symptoms and when the issue began. We will discuss assessment and available support. Timing, recovery options and costs depend on the fault, access and any existing service agreement.',
    },
    {
      q: 'When should I consider a redesign?',
      a: (
        <>
          A redesign may be appropriate when unsupported technology, poor
          usability or structural limitations make repeated repairs impractical.
          We can discuss{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-redesign')}
            className={inlineLinkClass}
          >
            website redesign
          </button>{' '}
          options alongside maintenance so you can assess the next step.
        </>
      ),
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
                  Professional Website Maintenance{' '}
                </span>
                <span className="text-[#38BDF8]">
                  for Gold Coast Businesses
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Website maintenance is the ongoing work involved in keeping a
                website functional, current and usable. Depending on the
                platform, it can include software updates, backups, security
                checks, performance reviews, content changes and testing
                important customer journeys.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                A website may look fine while an enquiry form fails, a plugin
                becomes unsupported or a booking link stops working. Regular
                attention helps identify these issues and gives your business a
                clearer approach to resolving them.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Based on the Gold Coast, Queensland, Chine Digital supports
                local businesses and clients across Australia. Our wider{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-development')}
                  className={inlineLinkClass}
                >
                  website development
                </button>{' '}
                services also provide a pathway when maintenance reveals a need
                for deeper technical improvements.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer"
                >
                  <span>Request a Maintenance Quote</span>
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
                    src={heroMaintImg}
                    alt="Website Maintenance Gold Coast workstation displaying verified core updates, backup restore points, security health and enquiry form checks"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center border border-white/10">
                    <Wrench className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WHAT CAN WEBSITE MAINTENANCE INCLUDE? (CENTERED 5-CARD GRID)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">What Can Website </span>
              <span className="text-[#38BDF8]">Maintenance Include?</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-3xl mx-auto">
              Every website has different dependencies. We discuss the work your
              site needs and confirm inclusions, schedules and responsibilities
              before an ongoing arrangement begins.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {maintenanceInclusions.map((item, idx) => {
              const Icon = item.icon;
              const colSpanClass =
                idx < 3
                  ? 'lg:col-span-2'
                  : idx === 3
                    ? 'lg:col-span-3'
                    : 'lg:col-span-3';
              return (
                <article
                  key={item.number}
                  className={`${colSpanClass} ${
                    item.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-7 sm:p-8 flex flex-col items-center justify-start text-center gap-5 relative overflow-hidden`}
                >
                  {item.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                    />
                  )}

                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
                    {item.number}
                  </span>

                  <div className="flex flex-col items-center space-y-4">
                    <div
                      className={
                        item.featured
                          ? 'nexus-icon-box nexus-icon-box-active'
                          : 'nexus-icon-box'
                      }
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#A8B3C7] leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. SUPPORT FOR WORDPRESS, ECOMMERCE AND CUSTOM WEBSITES
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                  <span className="text-white">Support for WordPress, </span>
                  <span className="text-[#38BDF8]">
                    E-commerce and Custom Websites
                  </span>
                </h2>
                <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
              </div>

              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!archImgFailed ? (
                  <img
                    src={platformArchImg}
                    alt="Website maintenance systems architecture showing staging test node, software and plugin updates, encrypted backup recovery vault and security shield"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setArchImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <ShieldCheck className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-white/10 border-y border-white/10">
                {platformSupports.map((platform) => {
                  const Icon = platform.icon;
                  return (
                    <div
                      key={platform.num}
                      className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start"
                    >
                      <div className="sm:col-span-2 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#0D162C] border border-[#38BDF8]/30 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#38BDF8]" />
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
                          {platform.num}
                        </span>
                      </div>

                      <div className="sm:col-span-10 space-y-2.5">
                        <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                          {platform.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                          {platform.content}
                        </p>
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
          4. WEBSITE MAINTENANCE THAT SUPPORTS SEO AND SEARCH VISIBILITY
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

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  Website Maintenance That Supports{' '}
                </span>
                <span className="text-[#38BDF8]">
                  SEO and Search Visibility
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Maintenance helps preserve the technical foundations that search
                engines and visitors need. Problems such as inaccessible pages,
                accidental indexing restrictions, broken internal links or
                incorrect redirects can affect discovery and usability.
              </p>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Within an agreed scope, we can check important pages after
                changes and investigate technical issues that may affect
                crawling or indexing. We also consider whether updates have
                disrupted headings, navigation, page titles or valuable existing
                content.
              </p>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <a
                  href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>Google&apos;s helpful content guidance</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>{' '}
                emphasises useful, reliable information written for people.
                Keeping your services and business details accurate supports
                that approach. Ongoing keyword research, content development and
                campaign work can be discussed through our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('seo')}
                  className={inlineLinkClass}
                >
                  Gold Coast SEO
                </button>{' '}
                services.
              </p>

              <div className="pt-4 border-t border-white/10 space-y-2.5">
                <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                  Supporting AI Search Discoverability
                </h3>
                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                  Clear service explanations, accessible text and direct answers
                  help people understand your business. Google explains that its{' '}
                  <a
                    href="https://developers.google.com/search/docs/appearance/ai-features"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={extLinkClass}
                  >
                    <span>AI search features</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                  </a>{' '}
                  use the same foundational SEO practices as Search. Maintenance
                  can help keep those foundations intact. Inclusion in AI
                  Overviews remains Google&apos;s decision and cannot be
                  guaranteed.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!teamImgFailed ? (
                  <img
                    src={supportTeamImg}
                    alt="Gold Coast website maintenance specialists reviewing broken link reports, maintenance logs and mobile usability checks"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setTeamImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Wrench className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. A CLEAR PROCESS FOR ONGOING WEBSITE CARE (4-STAGE TIMELINE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">A Clear Process for </span>
              <span className="text-[#38BDF8]">Ongoing Website Care</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] bg-[#38BDF8]/40"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {careProcessSteps.map((stage) => (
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
        </div>
      </section>

      {/* =====================================================================
          6. HOW MUCH DOES WEBSITE MAINTENANCE COST? & WHY CHOOSE CHINE DIGITAL?
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Cost Overview Card */}
            <div className="nexus-card rounded-3xl p-8 sm:p-10 border border-[#38BDF8]/25 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
                  <span className="text-white">How Much Does Website </span>
                  <span className="text-[#38BDF8]">Maintenance Cost?</span>
                </h2>
                <div className="h-[3px] w-14 rounded-full bg-[#38BDF8]" />
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  The cost depends on your platform, website condition,
                  integrations and support requirements. A small informational
                  website usually has different needs from an online store or a
                  custom application.
                </p>
                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                  Ask us for a quote covering the work you need. We can discuss
                  ongoing care or a defined maintenance task, with suitability
                  assessed first. Your proposal should identify service time,
                  update schedules, backup arrangements, paid licences and any
                  additional charges. Hosting, domain renewals and substantial
                  development should be clearly addressed in the scope.
                </p>
              </div>

              <p className="pt-4 border-t border-white/10 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className={inlineLinkClass}
                >
                  Request a website maintenance quote
                </button>{' '}
                with your website URL and a brief description of your
                priorities.
              </p>
            </div>

            {/* Why Choose Chine Digital Card */}
            <div className="nexus-card rounded-3xl p-8 sm:p-10 border border-[#38BDF8]/25 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
                  <span className="text-white">Why Choose </span>
                  <span className="text-[#38BDF8]">Chine Digital?</span>
                </h2>
                <div className="h-[3px] w-14 rounded-full bg-[#38BDF8]" />
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  Chine Digital brings{' '}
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
                    development
                  </button>
                  ,{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('seo')}
                    className={inlineLinkClass}
                  >
                    SEO
                  </button>{' '}
                  and business technology services together. That breadth helps
                  us consider how a technical change affects your customers,
                  search visibility and connected business systems.
                </p>
                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                  We support businesses throughout the Gold Coast, including
                  Southport, Surfers Paradise, Broadbeach, Robina, Nerang and
                  Burleigh Heads, alongside Australia-wide clients. Whether you
                  need help with a service website or an online store, the
                  starting point is understanding what your business needs.
                </p>
              </div>

              <p className="pt-4 border-t border-white/10 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Learn more{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className={inlineLinkClass}
                >
                  about Chine Digital
                </button>{' '}
                or explore our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className={inlineLinkClass}
                >
                  website portfolio
                </button>{' '}
                before discussing your requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. WEBSITE MAINTENANCE FAQS (STICKY HEADING + INTERACTIVE ACCORDION)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Website Maintenance </span>
                <span className="text-[#38BDF8]">FAQs</span>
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
          8. FINAL CTA BAND (DISCUSS YOUR WEBSITE MAINTENANCE NEEDS)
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
                <span className="text-white">Discuss Your Website </span>
                <span className="text-[#38BDF8]">Maintenance Needs</span>
              </h2>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl mx-auto">
                Give your website the attention it needs to support your
                business. Contact Chine Digital for website maintenance on the
                Gold Coast or Australia-wide. Tell us what is working, what
                needs fixing and what you want your website to achieve.
              </p>

              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed max-w-2xl mx-auto">
                Call{' '}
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
                  <span>Discuss Website Maintenance</span>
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
