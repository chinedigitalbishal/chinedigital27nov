import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowRightLeft,
  CalendarCheck2,
  ExternalLink,
  Globe,
  Lock,
  Mail,
  MailCheck,
  Minus,
  Phone,
  Plus,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { PageRoute } from '../types';
import { BRAND_INFO } from '../data/chineContent';
import heroConsoleImg from '../assets/images/domain_mgmt_hero_console_1795180791715.webp';
import dnsSecurityImg from '../assets/images/domain_mgmt_dns_security_1795180736730.webp';
import agencyTeamImg from '../assets/images/domain_mgmt_agency_team_1795180732753.webp';
import seoBackdropImg from '../assets/images/wd_seo_ai_backdrop_1795164200286.webp';
import goldCoastBgImg from '../assets/images/sb_goldcoast_studio_bg_1795092015111.webp';

interface DomainManagementPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx (max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8)
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';

export const DomainManagementPage: React.FC<DomainManagementPageProps> = ({
  onNavigate,
  onOpenEstimator,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [dnsImgFailed, setDnsImgFailed] = useState(false);
  const [teamImgFailed, setTeamImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inject Schema.org JSON-LD (Service, BreadcrumbList, FAQPage) for Domain Management Gold Coast
  useEffect(() => {
    const scriptId = 'domain-management-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/domain-management/#service',
          name: 'Domain Management Gold Coast',
          alternateName: [
            'domain management Gold Coast',
            'Gold Coast Domain Name Management',
            'DNS Management & .com.au Renewals Gold Coast',
            'Domain Transfers & Email Records Gold Coast',
          ],
          serviceType: 'Domain Name Registration, Renewals, DNS & Security Management',
          url: 'https://chinedigital.com.au/domain-management/',
          description:
            'Gold Coast domain management by Chine Digital: .com.au registration, renewals, DNS, transfers and email records handled for you. Request a quote today.',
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
              name: 'Domain Management Gold Coast',
              item: 'https://chinedigital.com.au/domain-management/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What does domain management include?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Domain management covers registering your domain, renewing it on time, keeping ownership details accurate, managing DNS records and securing the registrar account. Chine Digital also sets up email authentication records and handles transfers between providers.',
              },
            },
            {
              '@type': 'Question',
              name: 'Who should own my business domain name?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Your business should be the registrant of its own domain. Your web agency can be listed as a technical contact, but ownership should sit with you so you keep control if you ever change providers.',
              },
            },
            {
              '@type': 'Question',
              name: 'Who is eligible for a .com.au domain?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A .com.au domain is for commercial entities with an Australian presence, such as an ABN or ACN. The domain name also needs a clear connection to your business name, trade mark or the products and services you provide.',
              },
            },
            {
              '@type': 'Question',
              name: 'How long can I register a .com.au domain for?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'You can register or renew a .com.au domain for 1 to 5 years at a time. Longer terms mean fewer renewals to track, but the registrant details still need to stay current.',
              },
            },
            {
              '@type': 'Question',
              name: 'What happens if my domain expires?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'When a domain expires, your website and business email can stop working. If it is not renewed in time, the name can be deleted and registered by someone else. Renewal tracking prevents this.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you transfer my domain from another provider?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We transfer domains between registrars and plan the move so your existing DNS records are kept, which helps your website and email stay online during the change.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does domain management affect SEO?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Indirectly, yes. An expired domain, a DNS error or a domain change without proper redirects can make pages unavailable to Google and visitors. Managing your domain carefully protects the search visibility you have built.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you only manage domains for Gold Coast businesses?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. We are based on the Gold Coast and work closely with local businesses, but we manage domains for clients across Australia.',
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

  const domainRisks: string[] = [
    'The domain expires because the renewal notice went to an old email address.',
    "The domain is registered in a former web developer's name, not the business's.",
    'Login details for the registrar account have been lost.',
    'Email stops working after a website move because the MX records were changed.',
    'Several domains sit with different providers, each with its own renewal date.',
  ];

  const domainServices: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    featured?: boolean;
    content: React.ReactNode;
  }[] = [
    {
      number: '01',
      icon: Globe,
      title: 'Domain Registration and .com.au Eligibility',
      featured: true,
      content: (
        <>
          We help you choose and register a domain that suits your brand,
          including .com.au, .au and .com names. Australian domains have their
          own rules. Under the{' '}
          <a
            href="https://www.auda.org.au/policy/au-domain-administration-rules-licensing"
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>auDA licensing rules</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>
          , a .com.au registrant must be a commercial entity with an Australian
          presence, such as an ABN or ACN, and the name must have a clear link
          to the business. We check eligibility before registering, so your
          domain is not at risk of cancellation later.
        </>
      ),
    },
    {
      number: '02',
      icon: CalendarCheck2,
      title: 'Domain Renewals and Expiry Tracking',
      featured: true,
      content:
        '.au domains can be registered or renewed for 1 to 5 years at a time. We track every renewal date, recommend sensible terms and renew on time, so your domain never lapses by accident.',
    },
    {
      number: '03',
      icon: Server,
      title: 'DNS Management',
      content:
        'DNS records tell the internet where your website, email and other services live. We set up and maintain A, CNAME, MX and TXT records, and we make changes carefully when you switch hosting, launch a new site or add a service.',
    },
    {
      number: '04',
      icon: MailCheck,
      title: 'Business Email Records (SPF, DKIM and DMARC)',
      content:
        'Major email providers now expect business senders to authenticate their email. We configure SPF, DKIM and DMARC records for your domain, which helps your messages reach inboxes and makes it harder for others to send email pretending to be you.',
    },
    {
      number: '05',
      icon: ArrowRightLeft,
      title: 'Domain Transfers and Ownership Recovery',
      content:
        "We move domains between registrars and consolidate scattered domains into one place. If your domain is held by a past supplier or registered under the wrong details, we guide you through updating the registrant so the domain is held in your business's name.",
    },
    {
      number: '06',
      icon: Lock,
      title: 'Domain Security',
      content:
        'We apply registrar locks, recommend two-factor authentication on registrar accounts and review who has access. These simple steps help prevent unauthorised transfers and changes.',
    },
  ];

  const processSteps: {
    step: string;
    title: string;
    desc: string;
  }[] = [
    {
      step: '01',
      title: 'Audit',
      desc: 'We list every domain you own, where it is registered, who it is registered to and when it expires.',
    },
    {
      step: '02',
      title: 'Consolidate',
      desc: "With your approval, we move domains into a single, secure account held in your business's name.",
    },
    {
      step: '03',
      title: 'Configure',
      desc: 'We check and correct DNS, email authentication and security settings.',
    },
    {
      step: '04',
      title: 'Maintain',
      desc: 'We track renewals and handle DNS changes whenever your website, hosting or email changes.',
    },
    {
      step: '05',
      title: 'Support',
      desc: 'You have a Gold Coast team to contact when you need a change or have a question.',
    },
  ];

  const whyChinePoints: {
    num: string;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      num: '01',
      title: 'Local and accessible',
      desc: 'We are a Gold Coast agency, established in 2017, and you can speak to the team directly.',
    },
    {
      num: '02',
      title: 'Your domain stays yours',
      desc: "We register and keep domains in your business's name, not ours.",
    },
    {
      num: '03',
      title: 'One team for your whole website',
      desc: (
        <>
          We also handle{' '}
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
            website development
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className={inlineLinkClass}
          >
            WordPress development
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-website-design')}
            className={inlineLinkClass}
          >
            E-commerce websites
          </button>
          , so changes are coordinated.
        </>
      ),
    },
    {
      num: '04',
      title: 'Plain-English advice',
      desc: 'We explain what each change does before we make it.',
    },
  ];

  const faqs: { q: string; a: string }[] = [
    {
      q: 'What does domain management include?',
      a: 'Domain management covers registering your domain, renewing it on time, keeping ownership details accurate, managing DNS records and securing the registrar account. Chine Digital also sets up email authentication records and handles transfers between providers.',
    },
    {
      q: 'Who should own my business domain name?',
      a: 'Your business should be the registrant of its own domain. Your web agency can be listed as a technical contact, but ownership should sit with you so you keep control if you ever change providers.',
    },
    {
      q: 'Who is eligible for a .com.au domain?',
      a: 'A .com.au domain is for commercial entities with an Australian presence, such as an ABN or ACN. The domain name also needs a clear connection to your business name, trade mark or the products and services you provide.',
    },
    {
      q: 'How long can I register a .com.au domain for?',
      a: 'You can register or renew a .com.au domain for 1 to 5 years at a time. Longer terms mean fewer renewals to track, but the registrant details still need to stay current.',
    },
    {
      q: 'What happens if my domain expires?',
      a: 'When a domain expires, your website and business email can stop working. If it is not renewed in time, the name can be deleted and registered by someone else. Renewal tracking prevents this.',
    },
    {
      q: 'Can you transfer my domain from another provider?',
      a: 'Yes. We transfer domains between registrars and plan the move so your existing DNS records are kept, which helps your website and email stay online during the change.',
    },
    {
      q: 'Does domain management affect SEO?',
      a: 'Indirectly, yes. An expired domain, a DNS error or a domain change without proper redirects can make pages unavailable to Google and visitors. Managing your domain carefully protects the search visibility you have built.',
    },
    {
      q: 'Do you only manage domains for Gold Coast businesses?',
      a: 'No. We are based on the Gold Coast and work closely with local businesses, but we manage domains for clients across Australia.',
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
                  Professional Domain Name Management for{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Gold Coast and Australian Businesses
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Your domain name is the foundation of your website, your
                business email and your brand online. Chine Digital is a Gold
                Coast web design and digital agency, established in 2017, that
                manages domains for small and medium-sized businesses across the
                Gold Coast and Australia. We keep your registration current,
                your DNS correct and your ownership details accurate, so nothing
                breaks when it matters most.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer"
                >
                  <span>Get a Quote</span>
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
                    src={heroConsoleImg}
                    alt="Domain Management Gold Coast workstation overlooking the coastline with .com.au renewals, DNS records and SSL status"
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
        </div>
      </section>

      {/* =====================================================================
          2. WHAT IS DOMAIN MANAGEMENT? (SPLIT VISUAL + EDITORIAL)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!dnsImgFailed ? (
                  <img
                    src={dnsSecurityImg}
                    alt="Verified .com.au domain DNS architecture showing SPF, DKIM, DMARC email authentication, MX records and registrar lock security"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setDnsImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <ShieldCheck className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">What Is </span>
                <span className="text-[#38BDF8]">Domain Management?</span>
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Domain management is the ongoing care of your domain name:
                keeping the registration renewed, the ownership details
                accurate, the DNS records correct and the account secure. Done
                well, it means your website loads, your emails arrive and your
                domain always belongs to your business. Done poorly, a missed
                renewal or a wrong DNS record can take your website and email
                offline without warning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. WHY DOMAIN MANAGEMENT MATTERS FOR GOLD COAST BUSINESSES
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  Why Domain Management Matters for{' '}
                </span>
                <span className="text-[#38BDF8]">Gold Coast Businesses</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Many business owners register a domain once and forget about it.
                Problems usually show up at the worst time:
              </p>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Our domain management service removes these risks. We take care
                of the technical work and keep you in control of an asset your
                whole online presence depends on.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="nexus-card rounded-3xl p-6 sm:p-8 border border-[#38BDF8]/25">
                <ul className="divide-y divide-white/10">
                  {domainRisks.map((risk, index) => (
                    <li
                      key={risk}
                      className="py-5 first:pt-1 last:pb-1 flex items-start gap-4"
                    >
                      <span className="w-8 h-8 rounded-xl bg-[#0D162C] border border-[#38BDF8]/30 flex items-center justify-center shrink-0 mt-0.5">
                        <AlertTriangle className="w-4 h-4 text-[#38BDF8]" />
                      </span>
                      <div className="space-y-1">
                        <span className="font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
                          0{index + 1}
                        </span>
                        <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                          {risk}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. OUR DOMAIN MANAGEMENT SERVICES (CENTERED 6-CARD GRID)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Our Domain </span>
              <span className="text-[#38BDF8]">Management Services</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {domainServices.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.number}
                  className={`${
                    service.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-7 sm:p-8 flex flex-col items-center justify-start text-center gap-5 relative overflow-hidden`}
                >
                  {service.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                    />
                  )}

                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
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

                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {service.title}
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
          5. DOMAIN MANAGEMENT, HOSTING AND SEO WORKING TOGETHER (PHOTO BAND)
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
                <span className="text-white">Domain Management, </span>
                <span className="text-[#38BDF8]">
                  Hosting and SEO Working Together
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Your domain, hosting and search visibility are closely linked. A
                website that goes offline because of an expired domain or a
                broken DNS record cannot be crawled by Google, and visitors who
                hit an error page leave. Because Chine Digital also provides{' '}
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
                  onClick={() => onNavigate('website-maintenance')}
                  className={inlineLinkClass}
                >
                  website maintenance
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-speed-optimisation')}
                  className={inlineLinkClass}
                >
                  website speed optimisation
                </button>
                , we can manage the whole setup together rather than in separate
                pieces.
              </p>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                This matters most during a{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-redesign')}
                  className={inlineLinkClass}
                >
                  website redesign
                </button>{' '}
                or a domain change. We plan DNS changes and 301 redirects so
                existing pages keep their search history. Google&apos;s own{' '}
                <a
                  href="https://developers.google.com/search/docs/appearance/ai-features"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>guidance on AI features and your website</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>{' '}
                notes that pages must be crawlable and technically sound before
                they can appear in AI Overviews. A well-managed domain is part
                of that foundation, supporting our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('seo')}
                  className={inlineLinkClass}
                >
                  SEO services on the Gold Coast
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('local-seo')}
                  className={inlineLinkClass}
                >
                  local SEO
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-search-optimisation')}
                  className={inlineLinkClass}
                >
                  AI search optimisation
                </button>
                .
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!teamImgFailed ? (
                  <img
                    src={agencyTeamImg}
                    alt="Chine Digital Gold Coast engineers reviewing unified domain DNS configuration, website hosting health and 301 SEO redirects"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setTeamImgFailed(true)}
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
          6. HOW OUR DOMAIN MANAGEMENT PROCESS WORKS (5-STAGE TIMELINE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">How Our Domain </span>
              <span className="text-[#38BDF8]">Management Process Works</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] bg-[#38BDF8]/40"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
              {processSteps.map((stage) => (
                <div
                  key={stage.step}
                  className="relative nexus-card rounded-2xl p-6 flex flex-col items-center text-center gap-4"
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
          7. WHO WE HELP (CENTERED EDITORIAL FEATURE CARD)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="nexus-card rounded-3xl p-8 sm:p-12 lg:p-14 border border-[#38BDF8]/25 max-w-5xl mx-auto text-center space-y-5">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Who We </span>
              <span className="text-[#38BDF8]">Help</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-3xl mx-auto">
              We manage domains for small and growing businesses across the Gold
              Coast and throughout Australia, including tradies, cleaning
              businesses, healthcare practices, real estate agencies, retailers
              and tourism operators. Whether you run one domain or several
              brands, the process is the same: clear ownership, correct settings
              and no surprise renewals. See the full list of{' '}
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className={inlineLinkClass}
              >
                industries we work with
              </button>
              .
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. WHY CHOOSE CHINE DIGITAL FOR DOMAIN MANAGEMENT? (STICKY + LIST)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Why Choose Chine Digital </span>
                <span className="text-[#38BDF8]">for Domain Management?</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="divide-y divide-white/10 border-y border-white/10">
                {whyChinePoints.map((pt) => (
                  <div
                    key={pt.num}
                    className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                  >
                    <div className="sm:col-span-2 font-mono text-sm font-semibold text-[#38BDF8] tabular-nums">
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

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Learn more{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className={inlineLinkClass}
                >
                  about us
                </button>{' '}
                or view our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className={inlineLinkClass}
                >
                  portfolio
                </button>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. DOMAIN MANAGEMENT FAQS (STICKY HEADING + INTERACTIVE ACCORDION)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Domain Management </span>
                <span className="text-[#38BDF8]">FAQs</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-3.5">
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

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                More answers are on our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className={inlineLinkClass}
                >
                  FAQs page
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className={inlineLinkClass}
                >
                  blog
                </button>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. FINAL CTA BAND (PUT YOUR DOMAIN IN SAFE HANDS)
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
                <span className="text-white">Put Your Domain </span>
                <span className="text-[#38BDF8]">in Safe Hands</span>
              </h2>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl mx-auto">
                Not sure where your domain is registered, who owns it or when it
                expires? Talk to Chine Digital. We will review your current
                setup, explain what needs attention and look after your domain
                so your website and email keep working.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-7 py-3.5 rounded-xl bg-[#0D162C]/85 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
                </button>
              </div>

              <p className="text-xs sm:text-sm text-[#94A3B8] pt-2 leading-relaxed">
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
                . Based on the Gold Coast, QLD, and working with businesses
                Australia-wide.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
