import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Building2,
  ClipboardCheck,
  Code2,
  Cpu,
  ExternalLink,
  Home,
  KeyRound,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
} from 'lucide-react';
import { PageRoute } from '../types';
import realEstateHeroImg from '../assets/images/real-estate-industry-website-design-web-hero.webp';
import realEstateCoastalImg from '../assets/images/real-estate-industry-website-design-coastal-home.webp';
import realEstateBackdropImg from '../assets/images/real-estate-industry-website-design-seo-backdrop.webp';
import realEstateAgentImg from '../assets/images/real-estate-industry-website-design-agent-studio.webp';

interface RealEstateIndustryWebsiteDesignPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx and WebsiteDesignPage.tsx
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';
const APP_PRIVACY_URL =
  'https://www.oaic.gov.au/privacy/australian-privacy-principles';
const WCAG_22_URL = 'https://www.w3.org/TR/WCAG22/';
const QLD_PROPERTY_ADVERTISING_URL =
  'https://www.qld.gov.au/law/laws-regulated-industries-and-accountability/queensland-laws-and-regulations/regulated-industries-and-licensing/regulated-industries-licensing-and-legislation/property-industry-regulation/selling-or-leasing-property/advertising-property';
const SCHEMA_REAL_ESTATE_URL = 'https://schema.org/RealEstateAgent';
const GOOGLE_AI_SEARCH_URL =
  'https://developers.google.com/search/docs/appearance/ai-features';

export const RealEstateIndustryWebsiteDesignPage: React.FC<
  RealEstateIndustryWebsiteDesignPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [coastalImgFailed, setCoastalImgFailed] = useState(false);
  const [agentImgFailed, setAgentImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const scriptId = 'real-estate-website-design-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id':
            'https://chinedigital.com.au/industries/real-estate/#service',
          name: 'Real Estate Website Design Gold Coast',
          alternateName: [
            'real estate website design gold coast',
            'real estate agency website design Gold Coast',
            'property management website design Gold Coast',
            'REAXML website integration Australia',
          ],
          serviceType: 'Real Estate Website Design, CRM Feeds & Local SEO',
          url: 'https://chinedigital.com.au/industries/real-estate/',
          description:
            'Real estate website design on the Gold Coast for agencies, agents and property managers. CRM listing feeds, local SEO and lead capture. Get a free quote.',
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
            'Coolangatta',
            'Palm Beach',
            'Burleigh Heads',
            'Robina',
            'Southport',
            'Hope Island',
            'Coomera',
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
              name: 'Industries We Serve',
              item: 'https://chinedigital.com.au/industries/',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Real Estate Website Design Gold Coast',
              item: 'https://chinedigital.com.au/industries/real-estate/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How much does a real estate website cost on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The cost depends on the number of pages, your CRM integration and any custom features such as advanced property search, client portals or AI tools. A straightforward agency website costs far less than a custom platform for a multi-office network. We provide a clear quote after a free consultation, so you know what is included before any work begins. Request a free quote.',
              },
            },
            {
              '@type': 'Question',
              name: 'How long does it take to build a real estate website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Timing depends on the size of the site, how quickly content and approvals come through, and how complex your CRM feed is. We set out a timeline with your quote and keep you updated at each stage, from design through to launch.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can my website show listings from my CRM automatically?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Most Australian real estate CRMs can send listings to your website in the REAXML format or through an API. Once connected, new listings, price changes and sold results update on your site without manual entry.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will a new website help my agency appear in Google AI Overviews?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A well-built website gives you the best chance, but no one can guarantee placement. Google says AI Overviews and AI Mode rely on the same foundations as regular search: helpful, original content on pages that are indexed and crawlable. We build those foundations into your site and can support you with ongoing AI search optimisation.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you redesign our existing real estate website without losing rankings?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Before launch we map your old URLs to the new ones, set up 301 redirects, carry over the content that already ranks and check everything in Google Search Console. This helps protect the search visibility you have already built.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you build websites for property managers and developers?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Yes. We build websites for property management teams, buyer's agents, project marketers and developers, including rental appraisal forms, landlord enquiry pages and off-the-plan launch sites.",
              },
            },
            {
              '@type': 'Question',
              name: 'Do you only work with Gold Coast real estate agencies?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. We are based on the Gold Coast and focus on local agencies, but we design and build real estate websites for businesses across Queensland and Australia-wide. We work with clients outside the Gold Coast by phone, video call and email.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you add an AI chatbot to my real estate website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Yes. We can build an AI chatbot set up with your agency's information to answer common buyer, seller and tenant questions, capture contact details and pass enquiries to the right agent. You can find more answers on our FAQs page or read our latest tips on the blog.",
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

  const coreFeatures: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    featured?: boolean;
    content: React.ReactNode;
  }[] = [
    {
      number: '01',
      icon: RefreshCw,
      title: 'Live Listings Synced From Your CRM',
      featured: true,
      content: (
        <>
          We can connect your website to the CRM you already use, such as Rex, AgentBox or Reapit, through the REAXML listing feed or API it provides. New listings, price updates and sold results then appear on your site automatically, so your team never enters a property twice. See how our{' '}
          <button
            type="button"
            onClick={() => onNavigate('api-integration')}
            className={inlineLinkClass}
          >
            API integration
          </button>{' '}
          service works.
        </>
      ),
    },
    {
      number: '02',
      icon: ClipboardCheck,
      title: 'Appraisal Requests and Lead Capture',
      featured: true,
      content: (
        <>
          Online appraisal forms, rental appraisal requests, inspection registrations and property alerts are each routed to the right agent with the details they need. For listing campaigns, auctions and new project launches, we design focused{' '}
          <button
            type="button"
            onClick={() => onNavigate('landing-page-design')}
            className={inlineLinkClass}
          >
            landing pages
          </button>{' '}
          that turn ad clicks into enquiries.
        </>
      ),
    },
    {
      number: '03',
      icon: MapPin,
      title: 'Suburb Pages and Sold Results',
      content:
        'Dedicated pages for the suburbs you cover show your recent sales, local knowledge and the agents who work each area. Each page is written with genuine local insight rather than copied from a template, which gives vendors real proof and gives search engines clear, location-specific content.',
    },
    {
      number: '04',
      icon: Users,
      title: 'Agent Profiles That Build Trust',
      content:
        'People choose people in real estate. Each agent and property manager gets a profile page with a professional photo, specialties, current listings, sold results and direct contact options, so vendors can get to know them before they pick up the phone.',
    },
    {
      number: '05',
      icon: Smartphone,
      title: 'Fast, Mobile-First Design',
      content: (
        <>
          Buyers scroll listings on their phones between open homes, so every page is designed mobile-first and built to load quickly. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ui-ux-design')}
            className={inlineLinkClass}
          >
            UI/UX design
          </button>{' '}
          process keeps search filters, galleries and forms simple to use, and our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-speed-optimisation')}
            className={inlineLinkClass}
          >
            website speed optimisation
          </button>{' '}
          work stops large property photos from slowing the site down.
        </>
      ),
    },
    {
      number: '06',
      icon: ShieldCheck,
      title: 'Secure, Accessible and Privacy-Conscious',
      content: (
        <>
          Your website collects names, phone numbers and property details, so security and privacy matter. We secure every form with SSL, set up privacy notices and consent fields with the{' '}
          <a
            href={APP_PRIVACY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>Australian Privacy Principles</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>{' '}
          in mind, and design to the{' '}
          <a
            href={WCAG_22_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>Web Content Accessibility Guidelines (WCAG) 2.2</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>
          . Because listings flow from your CRM, the price and description on your website match what you publish elsewhere, which helps your team stay consistent with the{' '}
          <a
            href={QLD_PROPERTY_ADVERTISING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>Queensland Government&apos;s property advertising guidance</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>
          .
        </>
      ),
    },
  ];

  const seoItems: {
    icon: React.ComponentType<{ className?: string }>;
    content: React.ReactNode;
  }[] = [
    {
      icon: Search,
      content:
        'Clear page structure, headings and internal links so Google can crawl and understand every listing and suburb page',
    },
    {
      icon: Code2,
      content: (
        <>
          Structured data for your agency and agents using the{' '}
          <a
            href={SCHEMA_REAL_ESTATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>schema.org RealEstateAgent</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>{' '}
          type
        </>
      ),
    },
    {
      icon: MapPin,
      content: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('google-business-profile')}
            className={inlineLinkClass}
          >
            Google Business Profile optimisation
          </button>{' '}
          so your office appears in local map results
        </>
      ),
    },
    {
      icon: Sparkles,
      content: (
        <>
          Answer-first content that AI Overviews, AI Mode and tools like ChatGPT can understand and cite, through our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-search-optimisation')}
            className={inlineLinkClass}
          >
            AI search optimisation
          </button>{' '}
          service
        </>
      ),
    },
    {
      icon: TrendingUp,
      content: (
        <>
          Ongoing{' '}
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
            onClick={() => onNavigate('seo')}
            className={inlineLinkClass}
          >
            SEO Gold Coast
          </button>{' '}
          campaigns when you are ready to grow
        </>
      ),
    },
  ];

  const automationTools: {
    icon: React.ComponentType<{ className?: string }>;
    content: React.ReactNode;
  }[] = [
    {
      icon: Bot,
      content: (
        <>
          An{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-chatbot-development')}
            className={inlineLinkClass}
          >
            AI chatbot
          </button>{' '}
          that answers common buyer and tenant questions after hours and passes qualified leads to your team
        </>
      ),
    },
    {
      icon: Workflow,
      content: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('business-workflow-automation')}
            className={inlineLinkClass}
          >
            Business workflow automation
          </button>{' '}
          that sends new enquiries into your CRM, alerts the right agent and starts follow-up emails
        </>
      ),
    },
    {
      icon: Sparkles,
      content: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('ai-business-assistants')}
            className={inlineLinkClass}
          >
            AI business assistants
          </button>{' '}
          that help draft listing copy and appraisal follow-ups for your team to check before sending
        </>
      ),
    },
    {
      icon: Cpu,
      content: (
        <>
          Custom{' '}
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
            onClick={() => onNavigate('web-application-development')}
            className={inlineLinkClass}
          >
            web applications
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('mobile-app-development')}
            className={inlineLinkClass}
          >
            mobile apps
          </button>{' '}
          when off-the-shelf tools don&apos;t fit
        </>
      ),
    },
  ];

  const propertyBusinessMatrix = [
    {
      businessType: 'Independent agencies',
      focus: 'Brand, listings, sold results and appraisal requests',
    },
    {
      businessType: 'Franchise offices',
      focus:
        'A local presence that fits group brand guidelines and ranks for your area',
    },
    {
      businessType: 'Property managers',
      focus: 'Rental appraisals, landlord enquiries and tenant information',
    },
    {
      businessType: "Buyer's agents",
      focus: 'Your expertise, your process and consultation bookings',
    },
    {
      businessType: 'Developers and project marketers',
      focus: 'Off-the-plan launch sites, floor plans and buyer registrations',
    },
  ];

  const processSteps: {
    step: string;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      step: '01',
      title: 'Discovery and audit.',
      desc: 'We learn how your agency wins listings, review your current website and check where you rank today.',
    },
    {
      step: '02',
      title: 'Plan.',
      desc: 'We map the sitemap, suburb pages, CRM feed and enquiry flows before any design starts.',
    },
    {
      step: '03',
      title: 'Design.',
      desc: 'You review custom page designs on desktop and mobile and request changes before we build.',
    },
    {
      step: '04',
      title: 'Build and integrate.',
      desc: 'We develop the site, connect your CRM, forms and analytics, and test every enquiry path.',
    },
    {
      step: '05',
      title: 'SEO setup and launch.',
      desc: 'Redirects, schema, Google Search Console and your Google Business Profile are in place before go-live.',
    },
    {
      step: '06',
      title: 'Support and growth.',
      desc: (
        <>
          Ongoing{' '}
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
            hosting
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('domain-management')}
            className={inlineLinkClass}
          >
            domain management
          </button>
          , plus{' '}
          <button
            type="button"
            onClick={() => onNavigate('digital-marketing')}
            className={inlineLinkClass}
          >
            digital marketing
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-ads')}
            className={inlineLinkClass}
          >
            pay-per-click
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('social-media-marketing')}
            className={inlineLinkClass}
          >
            social media marketing
          </button>{' '}
          when you want more leads.
        </>
      ),
    },
  ];

  const whyChoosePoints: {
    num: string;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      num: '01',
      title: 'Local and easy to reach.',
      desc: (
        <>
          We have been based on the Gold Coast since 2017, so you deal with a local team you can call directly on{' '}
          <a href="tel:0485921955" className={inlineLinkClass}>
            0485 921 955
          </a>
          .
        </>
      ),
    },
    {
      num: '02',
      title: 'One team for everything.',
      desc: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('website-design')}
            className={inlineLinkClass}
          >
            Website design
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
            onClick={() => onNavigate('seo')}
            className={inlineLinkClass}
          >
            SEO
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-solutions')}
            className={inlineLinkClass}
          >
            AI
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-software-development')}
            className={inlineLinkClass}
          >
            custom software
          </button>{' '}
          sit under one roof, so your website, listings feed and marketing work together.
        </>
      ),
    },
    {
      num: '03',
      title: 'Custom, not cookie-cutter.',
      desc: 'Every site is designed for your brand, your suburbs and your way of working.',
    },
    {
      num: '04',
      title: 'Australia-wide.',
      desc: 'The Gold Coast is home, but we build real estate websites for agencies anywhere in Australia.',
    },
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'How much does a real estate website cost on the Gold Coast?',
      a: (
        <>
          The cost depends on the number of pages, your CRM integration and any custom features such as advanced property search, client portals or AI tools. A straightforward agency website costs far less than a custom platform for a multi-office network. We provide a clear quote after a free consultation, so you know what is included before any work begins.{' '}
          <button
            type="button"
            onClick={onOpenEstimator}
            className={inlineLinkClass}
          >
            Request a free quote.
          </button>
        </>
      ),
    },
    {
      q: 'How long does it take to build a real estate website?',
      a: 'Timing depends on the size of the site, how quickly content and approvals come through, and how complex your CRM feed is. We set out a timeline with your quote and keep you updated at each stage, from design through to launch.',
    },
    {
      q: 'Can my website show listings from my CRM automatically?',
      a: 'Yes. Most Australian real estate CRMs can send listings to your website in the REAXML format or through an API. Once connected, new listings, price changes and sold results update on your site without manual entry.',
    },
    {
      q: 'Will a new website help my agency appear in Google AI Overviews?',
      a: (
        <>
          A well-built website gives you the best chance, but no one can guarantee placement. Google says AI Overviews and AI Mode rely on the same foundations as regular search: helpful, original content on pages that are indexed and crawlable. We build those foundations into your site and can support you with ongoing{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-search-optimisation')}
            className={inlineLinkClass}
          >
            AI search optimisation
          </button>
          .
        </>
      ),
    },
    {
      q: 'Can you redesign our existing real estate website without losing rankings?',
      a: 'Yes. Before launch we map your old URLs to the new ones, set up 301 redirects, carry over the content that already ranks and check everything in Google Search Console. This helps protect the search visibility you have already built.',
    },
    {
      q: 'Do you build websites for property managers and developers?',
      a: "Yes. We build websites for property management teams, buyer's agents, project marketers and developers, including rental appraisal forms, landlord enquiry pages and off-the-plan launch sites.",
    },
    {
      q: 'Do you only work with Gold Coast real estate agencies?',
      a: 'No. We are based on the Gold Coast and focus on local agencies, but we design and build real estate websites for businesses across Queensland and Australia-wide. We work with clients outside the Gold Coast by phone, video call and email.',
    },
    {
      q: 'Can you add an AI chatbot to my real estate website?',
      a: (
        <>
          Yes. We can build an AI chatbot set up with your agency&apos;s information to answer common buyer, seller and tenant questions, capture contact details and pass enquiries to the right agent. You can find more answers on our{' '}
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className={inlineLinkClass}
          >
            FAQs page
          </button>{' '}
          or read our latest tips on the{' '}
          <button
            type="button"
            onClick={() => onNavigate('case-studies')}
            className={inlineLinkClass}
          >
            blog
          </button>
          .
        </>
      ),
    },
  ];

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. HERO SHOWCASE DIRECTLY BELOW PAGE BANNER (DUAL-COLOR SOLID H2)
      ===================================================================== */}
      <section className="sb-photo-band relative pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden bg-[#050814]">
        <img
          src={realEstateBackdropImg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/82 via-[#050814]/72 to-[#060A17]"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-5">
              <p className="text-base sm:text-lg text-[#E2E8F0] font-medium leading-relaxed">
                Custom websites for Gold Coast real estate agencies, agents and property managers, with live listings, suburb pages, local SEO and appraisal forms built in from day one.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>See Our Work</span>
                  <ArrowUpRight className="w-4 h-4 text-[#38BDF8]" />
                </button>

                <a
                  href="tel:0485921955"
                  className="px-2 py-2 text-sm font-semibold text-[#38BDF8] hover:text-[#18C8FF] inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call 0485 921 955</span>
                </a>
              </div>

              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed pb-2 border-b border-white/10">
                Gold Coast-based since 2017 · Design, development, SEO and AI under one roof · Real estate websites for agencies Australia-wide
              </p>

              <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-tight leading-[1.15] pt-1">
                <span className="text-white">
                  Real Estate Web Design for Gold Coast Agencies,{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Agents and Property Managers
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Our real estate website design Gold Coast service is built for independent agencies, franchise offices, property managers, buyer&apos;s agents and property developers. Your website is where vendors check you out before they book an appraisal, so it has to look the part, load quickly on a phone and make the next step obvious. At Chine Digital, we design and build each site around your brand, connect it to your CRM and structure it to rank for the suburbs you actually sell in.
              </p>
            </div>

            {/* Right Visual Column — Bespoke Real Estate Web Showcase */}
            <div className="lg:col-span-6">
              <div className="php-float relative rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C]/80 p-2.5 shadow-[0_24px_70px_-18px_rgba(8,102,255,0.45)]">
                {!heroImgFailed ? (
                  <img
                    src={realEstateHeroImg}
                    alt="Real Estate Website Design Gold Coast showcased on desktop and mobile with live listings and appraisal capture"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center border border-white/10">
                    <KeyRound className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WHY YOUR AGENCY NEEDS MORE THAN PORTAL LISTINGS
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!coastalImgFailed ? (
                  <img
                    src={realEstateCoastalImg}
                    alt="Prestige Gold Coast waterfront residence showcased for local real estate agency marketing"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setCoastalImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Home className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  Why Your Agency Needs More{' '}
                </span>
                <span className="text-[#38BDF8]">Than Portal Listings</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Buyers may find a property on realestate.com.au or Domain, but vendors choose an agent differently. Before they book an appraisal, they look you up, read your agent profiles and check what you have sold nearby. If your website looks dated or is hard to use on a phone, that first impression can cost you the listing.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Portals rent you visibility. Your website is the one channel you fully own. It holds your brand, your sold results, your reviews and your appraisal requests, and every enquiry it captures comes straight to your team. A well-built real estate website gives vendors confidence before your first meeting and gives buyers a reason to register with your agency, not just the portal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. WHAT WE BUILD INTO EVERY REAL ESTATE WEBSITE (6-CARD GRID)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">What We Build Into </span>
              <span className="text-[#38BDF8]">
                Every Real Estate Website
              </span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Every site is planned around how property businesses win work: listings for buyers, proof for vendors and simple ways to make contact. Depending on your agency, that includes the features below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.number}
                  className={`${
                    feature.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-7 sm:p-8 flex flex-col gap-5 relative overflow-hidden`}
                >
                  {feature.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                    />
                  )}
                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8]">
                    {feature.number}
                  </span>

                  <div
                    className={
                      feature.featured
                        ? 'nexus-icon-box nexus-icon-box-active'
                        : 'nexus-icon-box'
                    }
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Single solid color subheading only */}
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug pr-8">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-[#A8B3C7] leading-relaxed">
                    {feature.content}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. REAL ESTATE SEO AND AI SEARCH OPTIMISATION FOR GOLD COAST SUBURBS
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={realEstateBackdropImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/88 via-[#050814]/78 to-[#050814]/92"
        />

        <div className={`${SITE_CONTAINER} relative z-10 space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">
                Real Estate SEO and AI Search Optimisation{' '}
              </span>
              <span className="text-[#38BDF8]">for Gold Coast Suburbs</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              A great-looking website only helps if people can find it. When someone searches &quot;real estate agent Burleigh Heads&quot; or &quot;property management Robina&quot;, or asks an AI assistant who to call, you want your agency in the answer. We build websites for agencies right across the Gold Coast, from Coolangatta and Palm Beach to Southport, Hope Island and Coomera, with search visibility built in from day one:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {seoItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="nexus-card rounded-3xl p-6 flex flex-col gap-4 border-t-2 border-t-[#38BDF8]"
                >
                  <div className="nexus-icon-box nexus-icon-box-active">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {item.content}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="nexus-card-active rounded-2xl p-6 sm:p-8 border border-[#38BDF8]/35 text-center max-w-4xl mx-auto">
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              <a
                href={GOOGLE_AI_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={extLinkClass}
              >
                <span>Google&apos;s guidance on generative AI features in Search</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
              </a>{' '}
              confirms there are no shortcuts for AI Overviews. The same principles apply as for regular rankings: original, helpful, people-first content on a fast, crawlable website. That is how we build every real estate site.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. AI AUTOMATION AND SMART TOOLS FOR REAL ESTATE TEAMS
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">
                AI Automation and Smart Tools{' '}
              </span>
              <span className="text-[#38BDF8]">for Real Estate Teams</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Agents lose hours to admin that software can handle. We add practical AI and automation that fits the way your office already works:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {automationTools.map((tool, idx) => {
              const Icon = tool.icon;
              return (
                <div
                  key={idx}
                  className="nexus-card rounded-3xl p-7 flex items-start gap-5 relative overflow-hidden"
                >
                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8]">
                    0{idx + 1}
                  </span>
                  <div className="nexus-icon-box shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed pr-8">
                    {tool.content}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="nexus-card rounded-2xl p-6 sm:p-7 border border-[#38BDF8]/30 text-center max-w-4xl mx-auto">
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Explore our wider{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-solutions')}
                className={inlineLinkClass}
              >
                AI solutions
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-automation')}
                className={inlineLinkClass}
              >
                AI automation
              </button>{' '}
              services.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. REAL ESTATE WEBSITES FOR EVERY TYPE OF PROPERTY BUSINESS
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Real Estate Websites for </span>
              <span className="text-[#38BDF8]">
                Every Type of Property Business
              </span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="max-w-5xl mx-auto nexus-card rounded-3xl border border-[#38BDF8]/25 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-[#0866FF]/10">
                    <th className="py-4 px-6 sm:px-8 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#38BDF8]">
                      Business type
                    </th>
                    <th className="py-4 px-6 sm:px-8 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#38BDF8]">
                      What the website focuses on
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {propertyBusinessMatrix.map((row) => (
                    <tr
                      key={row.businessType}
                      className="transition-colors hover:bg-white/[0.02]"
                    >
                      <td className="py-4 sm:py-5 px-6 sm:px-8 text-sm sm:text-base font-bold text-white whitespace-nowrap">
                        {row.businessType}
                      </td>
                      <td className="py-4 sm:py-5 px-6 sm:px-8 text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                        {row.focus}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="nexus-card rounded-2xl p-6 sm:p-8 border border-[#38BDF8]/30 text-center max-w-5xl mx-auto">
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Already have a site? Our{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-redesign')}
                className={inlineLinkClass}
              >
                website redesign
              </button>{' '}
              service rebuilds it with careful redirects to protect the rankings you have already earned. We build in{' '}
              <button
                type="button"
                onClick={() => onNavigate('wordpress-website-development')}
                className={inlineLinkClass}
              >
                WordPress
              </button>{' '}
              when your team wants to edit pages easily, or with{' '}
              <button
                type="button"
                onClick={() => onNavigate('php-website-development')}
                className={inlineLinkClass}
              >
                custom PHP development
              </button>{' '}
              when you need advanced property search, client portals or deeper integrations. We also build websites for property-related businesses, including{' '}
              <button
                type="button"
                onClick={() => onNavigate('industries-construction')}
                className={inlineLinkClass}
              >
                builders
              </button>
              ,{' '}
              <button
                type="button"
                onClick={() => onNavigate('industries-removalist')}
                className={inlineLinkClass}
              >
                removalists
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('industries-cleaning')}
                className={inlineLinkClass}
              >
                cleaning companies
              </button>
              .
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. OUR REAL ESTATE WEBSITE DESIGN PROCESS (6-STAGE TIMELINE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Our Real Estate Website </span>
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
                    {/* Single solid color subheading only */}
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
          8. WHY CHOOSE CHINE DIGITAL FOR YOUR REAL ESTATE WEBSITE
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                  <span className="text-white">
                    Why Choose Chine Digital for{' '}
                  </span>
                  <span className="text-[#38BDF8]">
                    Your Real Estate Website
                  </span>
                </h2>
                <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
              </div>

              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!agentImgFailed ? (
                  <img
                    src={realEstateAgentImg}
                    alt="Gold Coast real estate agency team reviewing suburb listings and vendor appraisal data"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setAgentImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Building2 className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="divide-y divide-white/10 border-y border-white/10">
                {whyChoosePoints.map((pt) => (
                  <div
                    key={pt.num}
                    className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                  >
                    <div className="sm:col-span-2 font-mono text-sm font-semibold text-[#38BDF8]">
                      {pt.num}
                    </div>
                    <div className="sm:col-span-10 space-y-1.5">
                      {/* Single solid color subheading only */}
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
                See our work in the{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className={inlineLinkClass}
                >
                  portfolio
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('case-studies')}
                  className={inlineLinkClass}
                >
                  case studies
                </button>
                , or browse the other{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('service-industries')}
                  className={inlineLinkClass}
                >
                  industries we work with
                </button>
                . Running a smaller or boutique office? Our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('small-business-website-design')}
                  className={inlineLinkClass}
                >
                  small business website design
                </button>{' '}
                service is a good place to start.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. REAL ESTATE WEBSITE DESIGN FAQS (INTERACTIVE ACCORDION)
      ===================================================================== */}
      <section
        id="real-estate-faqs"
        className="py-16 sm:py-20 border-t border-white/10"
      >
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Real Estate Website Design </span>
                <span className="text-[#38BDF8]">FAQs</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `real-estate-faq-panel-${idx}`;
                const buttonId = `real-estate-faq-btn-${idx}`;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'nexus-card-active border-[#38BDF8]/55'
                        : 'nexus-card border-white/10'
                    }`}
                  >
                    {/* Single solid color subheading only */}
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
          10. LET'S BUILD A REAL ESTATE WEBSITE THAT WINS YOU MORE APPRAISALS
      ===================================================================== */}
      <section className="pt-8 pb-4">
        <div className={SITE_CONTAINER}>
          <div className="sb-photo-band relative rounded-3xl overflow-hidden border border-[#38BDF8]/40 p-8 sm:p-12 lg:p-16 bg-[#050814]">
            <img
              src={realEstateBackdropImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-40"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/82 via-[#060A17]/80 to-[#050814]/92"
            />

            <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                <span className="text-white">
                  Let&apos;s Build a Real Estate Website{' '}
                </span>
                <span className="text-[#38BDF8]">
                  That Wins You More Appraisals
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-3xl mx-auto">
                Tell us about your agency, the suburbs you cover and the CRM you use. We&apos;ll talk through your goals and recommend the right approach for your business, with no obligation.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Contact Us</span>
                  <ArrowUpRight className="w-4 h-4 text-[#38BDF8]" />
                </button>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-[#CBD5E1]">
                <a
                  href="tel:0485921955"
                  className="inline-flex items-center gap-2 hover:text-[#38BDF8] transition-colors font-medium"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Phone 0485 921 955</span>
                </a>
                <span aria-hidden="true" className="text-[#64748B]">
                  ·
                </span>
                <a
                  href="mailto:admin@chinedigital.com.au"
                  className="inline-flex items-center gap-2 hover:text-[#38BDF8] transition-colors font-medium"
                >
                  <Mail className="w-4 h-4 text-[#38BDF8]" />
                  <span>Email admin@chinedigital.com.au</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
