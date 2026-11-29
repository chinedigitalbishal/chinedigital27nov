import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Cpu,
  ExternalLink,
  FolderKanban,
  Globe,
  HardHat,
  Image as ImageIcon,
  LayoutTemplate,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Workflow,
  Wrench,
} from 'lucide-react';
import { PageRoute } from '../types';
import constructionHeroImg from '../assets/images/construction-industry-website-design-web-hero.webp';
import constructionArchImg from '../assets/images/construction-industry-website-design-arch-build.webp';
import constructionBlueprintImg from '../assets/images/construction-industry-website-design-seo-blueprint.webp';
import constructionStudioImg from '../assets/images/construction-industry-website-design-builder-studio.webp';

interface ConstructionIndustryWebsiteDesignPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx and WebsiteDesignPage.tsx
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';
const QBCC_ADVERTISING_URL =
  'https://www.qbcc.qld.gov.au/running-business/advertising-your-business';
const GOOGLE_AI_SEARCH_GUIDE_URL =
  'https://developers.google.com/search/docs/appearance/ai-features';

export const ConstructionIndustryWebsiteDesignPage: React.FC<
  ConstructionIndustryWebsiteDesignPageProps
> = ({ onNavigate }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [archImgFailed, setArchImgFailed] = useState(false);
  const [studioImgFailed, setStudioImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const scriptId = 'construction-company-website-design-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id':
            'https://chinedigital.com.au/industries/construction/#service',
          name: 'Construction Company Website Design Gold Coast',
          alternateName: [
            'construction company website design gold coast',
            'builder website design Gold Coast',
            'construction website development Gold Coast',
            'custom home builder websites Gold Coast',
          ],
          serviceType: 'Construction Company Website Design & Local SEO',
          url: 'https://chinedigital.com.au/industries/construction/',
          description:
            'Construction company website design Gold Coast: custom builder websites with project galleries, quote forms and local SEO. Talk to Chine Digital today.',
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
            'Coomera',
            'Helensvale',
            'Southport',
            'Robina',
            'Burleigh Heads',
            'Coolangatta',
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
              name: 'Construction Company Website Design Gold Coast',
              item: 'https://chinedigital.com.au/industries/construction/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How much does construction company website design cost on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "The cost depends on the number of pages, project galleries, custom features and integrations you need. A simple brochure site costs less than a site with a client portal or CRM connection. We give you a clear, itemised quote after a short discovery chat, so you know exactly what's included.",
              },
            },
            {
              '@type': 'Question',
              name: 'How long does it take to build a construction website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Timeframes depend on the size of the site and how quickly content, photos and feedback are ready. We map out each stage in your proposal, from design to launch, so you know what to expect. Having project photos and service details ready early is the best way to keep things moving.',
              },
            },
            {
              '@type': 'Question',
              name: "What should a builder's website include?",
              acceptedAnswer: {
                '@type': 'Answer',
                text: "A builder's website should include a project portfolio, clear service pages, the areas you service, your licence and insurance details, a simple quote request form, click-to-call buttons, client reviews, and an about page that introduces your team. It should also load quickly and work well on mobile.",
              },
            },
            {
              '@type': 'Question',
              name: 'Do I need to show my QBCC licence number on my website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Yes, if you're a QBCC licensee. The QBCC treats websites and social media pages as advertising, which must show the name you're licensed under and your licence number in a legible, reasonably prominent way. Check the QBCC's advertising page for the rules that apply to your licence.",
              },
            },
            {
              '@type': 'Question',
              name: 'Can you redesign my existing website without losing my Google rankings?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Yes. Our website redesign process includes a review of your current rankings and traffic, keeping or redirecting important URLs, and carrying over content that already performs. This protects the search visibility you've built while giving you a better-looking, better-performing site.",
              },
            },
            {
              '@type': 'Question',
              name: 'Will my construction website appear in Google AI Overviews?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "No one can guarantee placement in AI Overviews. Google says these features draw on the same ranking systems as regular search, so the best approach is helpful, original content, a fast and well-structured site and a strong Google Business Profile. That's what we build into every construction website.",
              },
            },
            {
              '@type': 'Question',
              name: 'Do you only work with Gold Coast construction companies?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Our main focus is the Gold Coast, Queensland, but we also design and build websites for construction and trade businesses across Australia, working together online.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I update the website myself?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Yes. When we build your site on WordPress, you can add projects, photos and news without technical skills. We show you how at launch, and our website maintenance service is there if you'd rather we handle updates for you.",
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

  const builderSectors = [
    'Residential and custom home builders',
    'Renovation and extension specialists',
    'Commercial and industrial builders',
    'Civil construction and earthmoving contractors',
    'Concreters, carpenters, roofers and landscapers',
    'Building designers, drafters and property developers',
    'Electricians, plumbers and other trades businesses',
  ];

  const includedFeatures: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    featured?: boolean;
    content: React.ReactNode;
  }[] = [
    {
      number: '01',
      icon: ImageIcon,
      title: 'Project galleries that sell your work',
      featured: true,
      content:
        'Your completed projects are your strongest sales tool. We build project portfolios that can be filtered by project type or suburb, with room for photos, a short brief, the scope of work and the outcome. Each project can have its own page, giving Google and AI search tools more useful content to understand what you do and where.',
    },
    {
      number: '02',
      icon: ClipboardCheck,
      title: 'Quote request forms that qualify leads',
      featured: true,
      content: (
        <>
          We design enquiry forms that ask the right questions up front, such as project type, location, timeframe and budget range, with the option to upload plans. Click-to-call buttons, clear calls to action and a dedicated{' '}
          <button
            type="button"
            onClick={() => onNavigate('landing-page-design')}
            className={inlineLinkClass}
          >
            landing page design
          </button>{' '}
          for campaigns make it easy for ready-to-build clients to get in touch.
        </>
      ),
    },
    {
      number: '03',
      icon: ShieldCheck,
      title: 'Licence, insurance and credential display',
      content: (
        <>
          Trust matters in construction. We give your licences, insurance, industry memberships and warranties a clear, consistent place on the site. If you&apos;re a Queensland builder, the{' '}
          <a
            href={QBCC_ADVERTISING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>QBCC advertising requirements</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>{' '}
          treat your website and social media pages as advertising, so your licensed name and licence number need to be easy to read. We build that into your header or footer from day one.
        </>
      ),
    },
    {
      number: '04',
      icon: MapPin,
      title: 'Service and location pages built for search',
      content:
        'We structure your site with dedicated pages for each service you offer, such as new homes, renovations, extensions or commercial fit-outs, plus the areas you service. This helps you rank for the specific searches your clients actually type.',
    },
    {
      number: '05',
      icon: Smartphone,
      title: 'Fast, mobile-first and easy to use',
      content: (
        <>
          Many clients will first view your site on a phone, often on site or on the move. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ui-ux-design')}
            className={inlineLinkClass}
          >
            UI/UX design
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-speed-optimisation')}
            className={inlineLinkClass}
          >
            website speed optimisation
          </button>{' '}
          services make sure pages load quickly, read clearly and work on every screen size.
        </>
      ),
    },
    {
      number: '06',
      icon: Settings,
      title: 'A website you can manage',
      content: (
        <>
          With our{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className={inlineLinkClass}
          >
            WordPress website development
          </button>{' '}
          service, you get a site you can update yourself whenever a new project is finished. When you need features that off-the-shelf platforms can&apos;t handle, our custom{' '}
          <button
            type="button"
            onClick={() => onNavigate('php-website-development')}
            className={inlineLinkClass}
          >
            PHP website development
          </button>{' '}
          team builds them from scratch. Ongoing{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            website maintenance
          </button>
          , secure{' '}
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
          keep your site updated and protected.
        </>
      ),
    },
  ];

  const getFoundItems: {
    icon: React.ComponentType<{ className?: string }>;
    label: string;
    content: React.ReactNode;
  }[] = [
    {
      icon: Search,
      label: 'Construction keyword research:',
      content:
        'we find the services, suburbs and questions your clients are actually searching for.',
    },
    {
      icon: LayoutTemplate,
      label: 'On-page SEO from the ground up:',
      content: (
        <>
          clear headings, service and suburb pages, internal links and technical setup through our{' '}
          <button
            type="button"
            onClick={() => onNavigate('seo')}
            className={inlineLinkClass}
          >
            SEO Gold Coast
          </button>{' '}
          service.
        </>
      ),
    },
    {
      icon: MapPin,
      label: 'Local SEO:',
      content: (
        <>
          consistent business details, location pages and local signals with{' '}
          <button
            type="button"
            onClick={() => onNavigate('local-seo')}
            className={inlineLinkClass}
          >
            local SEO Gold Coast
          </button>
          .
        </>
      ),
    },
    {
      icon: Building2,
      label: 'Google Business Profile:',
      content: (
        <>
          categories, services, project photos and review strategy through{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-business-profile')}
            className={inlineLinkClass}
          >
            Google Business Profile optimisation
          </button>
          .
        </>
      ),
    },
    {
      icon: Sparkles,
      label: 'AI search visibility:',
      content: (
        <>
          helpful, well-structured content that answers real client questions, plus structured data, via our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-search-optimisation')}
            className={inlineLinkClass}
          >
            AI search optimisation
          </button>{' '}
          service.
        </>
      ),
    },
  ];

  const softwareSolutions: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    content: React.ReactNode;
  }[] = [
    {
      number: '01',
      icon: Bot,
      title: 'AI chatbots:',
      content: (
        <>
          answer common questions and capture enquiry details after hours with{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-chatbot-development')}
            className={inlineLinkClass}
          >
            AI chatbot development
          </button>
          .
        </>
      ),
    },
    {
      number: '02',
      icon: Workflow,
      title: 'Automated follow-ups:',
      content: (
        <>
          send new leads straight to the right person, trigger follow-up emails and cut admin with{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-automation')}
            className={inlineLinkClass}
          >
            AI automation
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-workflow-automation')}
            className={inlineLinkClass}
          >
            business workflow automation
          </button>
          .
        </>
      ),
    },
    {
      number: '03',
      icon: FolderKanban,
      title: 'CRM and job management:',
      content: (
        <>
          track leads, quotes and jobs in one place with{' '}
          <button
            type="button"
            onClick={() => onNavigate('crm-software-development')}
            className={inlineLinkClass}
          >
            CRM software development
          </button>{' '}
          or{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-management-software')}
            className={inlineLinkClass}
          >
            business management software
          </button>
          .
        </>
      ),
    },
    {
      number: '04',
      icon: Globe,
      title: 'Client portals and web apps:',
      content: (
        <>
          give clients a secure place to view progress, documents and variations through{' '}
          <button
            type="button"
            onClick={() => onNavigate('web-application-development')}
            className={inlineLinkClass}
          >
            web application development
          </button>
          .
        </>
      ),
    },
    {
      number: '05',
      icon: Smartphone,
      title: 'Mobile apps for site teams:',
      content: (
        <>
          checklists, photos and daily reports from the field with{' '}
          <button
            type="button"
            onClick={() => onNavigate('mobile-app-development')}
            className={inlineLinkClass}
          >
            mobile app development
          </button>
          .
        </>
      ),
    },
    {
      number: '06',
      icon: Cpu,
      title: 'Connected systems:',
      content: (
        <>
          link your website, CRM, accounting and scheduling tools with{' '}
          <button
            type="button"
            onClick={() => onNavigate('api-integration')}
            className={inlineLinkClass}
          >
            API integration
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-software-development')}
            className={inlineLinkClass}
          >
            custom software development
          </button>
          .
        </>
      ),
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Discovery:',
      desc: 'we learn about your business, services, ideal projects, service areas and what sets you apart from other builders.',
    },
    {
      step: '02',
      title: 'Strategy and sitemap:',
      desc: 'we research the keywords your clients use and map out the pages, project galleries and enquiry paths your site needs.',
    },
    {
      step: '03',
      title: 'Design:',
      desc: 'we create a custom design that reflects your brand and puts your best work front and centre. You review and give feedback before we build.',
    },
    {
      step: '04',
      title: 'Development:',
      desc: 'we build a fast, secure, mobile-first website with your forms, galleries, integrations and tracking set up.',
    },
    {
      step: '05',
      title: 'Content and SEO setup:',
      desc: 'we add your content, optimise every page, set up structured data and connect Google Search Console and analytics.',
    },
    {
      step: '06',
      title: 'Launch and support:',
      desc: 'we test everything, go live, show you how to manage your site and stay on hand for updates, maintenance and growth.',
    },
  ];

  const whyChoosePoints = [
    {
      num: '01',
      title: 'Local and established:',
      desc: "we've been a Gold Coast-based digital agency since 2017, working with local businesses that want to grow online.",
    },
    {
      num: '02',
      title: 'One team for everything digital:',
      desc: 'custom web design and development, SEO, AEO and GEO, digital marketing, AI automation, E-commerce, software and mobile apps, all under one roof.',
    },
    {
      num: '03',
      title: 'Custom, not cookie-cutter:',
      desc: 'every site is planned around your services, your clients and the projects you want to win.',
    },
    {
      num: '04',
      title: 'Built for enquiries:',
      desc: 'clear calls to action, smart forms and fast pages designed to turn visitors into quote requests.',
    },
    {
      num: '05',
      title: 'Search-ready from launch:',
      desc: 'SEO, local SEO and AI search best practice are part of the build, not an afterthought.',
    },
    {
      num: '06',
      title: 'Ongoing support:',
      desc: 'hosting, maintenance and marketing options to keep your site working long after launch.',
    },
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'How much does construction company website design cost on the Gold Coast?',
      a: "The cost depends on the number of pages, project galleries, custom features and integrations you need. A simple brochure site costs less than a site with a client portal or CRM connection. We give you a clear, itemised quote after a short discovery chat, so you know exactly what's included.",
    },
    {
      q: 'How long does it take to build a construction website?',
      a: 'Timeframes depend on the size of the site and how quickly content, photos and feedback are ready. We map out each stage in your proposal, from design to launch, so you know what to expect. Having project photos and service details ready early is the best way to keep things moving.',
    },
    {
      q: "What should a builder's website include?",
      a: "A builder's website should include a project portfolio, clear service pages, the areas you service, your licence and insurance details, a simple quote request form, click-to-call buttons, client reviews, and an about page that introduces your team. It should also load quickly and work well on mobile.",
    },
    {
      q: 'Do I need to show my QBCC licence number on my website?',
      a: (
        <>
          Yes, if you&apos;re a QBCC licensee. The QBCC treats websites and social media pages as advertising, which must show the name you&apos;re licensed under and your licence number in a legible, reasonably prominent way. Check the{' '}
          <a
            href={QBCC_ADVERTISING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>QBCC&apos;s advertising page</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>{' '}
          for the rules that apply to your licence.
        </>
      ),
    },
    {
      q: 'Can you redesign my existing website without losing my Google rankings?',
      a: (
        <>
          Yes. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-redesign')}
            className={inlineLinkClass}
          >
            website redesign
          </button>{' '}
          process includes a review of your current rankings and traffic, keeping or redirecting important URLs, and carrying over content that already performs. This protects the search visibility you&apos;ve built while giving you a better-looking, better-performing site.
        </>
      ),
    },
    {
      q: 'Will my construction website appear in Google AI Overviews?',
      a: "No one can guarantee placement in AI Overviews. Google says these features draw on the same ranking systems as regular search, so the best approach is helpful, original content, a fast and well-structured site and a strong Google Business Profile. That's what we build into every construction website.",
    },
    {
      q: 'Do you only work with Gold Coast construction companies?',
      a: 'Our main focus is the Gold Coast, Queensland, but we also design and build websites for construction and trade businesses across Australia, working together online.',
    },
    {
      q: 'Can I update the website myself?',
      a: (
        <>
          Yes. When we build your site on WordPress, you can add projects, photos and news without technical skills. We show you how at launch, and our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            website maintenance
          </button>{' '}
          service is there if you&apos;d rather we handle updates for you.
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
          src={constructionBlueprintImg}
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
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-[1.12]">
                <span className="text-white">
                  Gold Coast Website Design for{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Builders, Contractors and Construction Businesses
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Chine Digital is a Gold Coast web design and digital technology agency, established in 2017. We design and develop construction websites that look as solid as the work you deliver, and we build them to be found on Google and in AI-powered search.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/85 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>View Our Portfolio</span>
                </button>

                <a
                  href="tel:0485921955"
                  className="px-5 py-3.5 rounded-xl bg-[#0D162C]/70 border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call 0485 921 955</span>
                </a>
              </div>
            </div>

            {/* Right Visual Column — Bespoke Construction Web Showcase */}
            <div className="lg:col-span-6">
              <div className="php-float relative rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C]/80 p-2.5 shadow-[0_24px_70px_-18px_rgba(8,102,255,0.45)]">
                {!heroImgFailed ? (
                  <img
                    src={constructionHeroImg}
                    alt="Construction Company Website Design Gold Coast showcased on desktop and mobile"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center border border-white/10">
                    <HardHat className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WHY YOUR CONSTRUCTION COMPANY NEEDS A WEBSITE + WHO WE BUILD FOR
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-12`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!archImgFailed ? (
                  <img
                    src={constructionArchImg}
                    alt="Modern coastal Gold Coast custom home build showcasing architectural construction quality"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setArchImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Building2 className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  Why Your Construction Company Needs a Website{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Built for How Clients Choose a Builder
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Construction company website design on the Gold Coast is about more than looking professional. Before a homeowner, developer or project manager calls you, they usually check your website. They want to see the projects you&apos;ve completed, confirm you&apos;re licensed, understand how you work and know you service their area. If that information is hard to find, they move on to the next builder in the search results.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                A generic template rarely answers those questions well. At Chine Digital, we plan every construction website around the decisions your clients are making, then design and build it to guide them from first visit to quote request. Our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-design')}
                  className={inlineLinkClass}
                >
                  website design Gold Coast
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-development')}
                  className={inlineLinkClass}
                >
                  website development Gold Coast
                </button>{' '}
                team handles strategy, design, development and SEO under one roof.
              </p>
            </div>
          </div>

          {/* Who we build construction websites for — Single solid color H3 */}
          <div className="nexus-card rounded-3xl p-7 sm:p-10 border border-[#38BDF8]/25 space-y-6">
            <div className="max-w-4xl space-y-2.5">
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                Who we build construction websites for
              </h3>
              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                We work with building and construction businesses of all sizes across the Gold Coast, from Coomera and Helensvale to Southport, Robina, Burleigh Heads and Coolangatta, as well as clients Australia-wide:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {builderSectors.map((sector) => (
                <div
                  key={sector}
                  className="p-4 rounded-2xl bg-[#060A17]/70 border border-white/10 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" />
                  <span className="text-sm text-[#CBD5E1] font-medium leading-snug">
                    {sector}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed pt-1">
              Smaller operators just getting started can also look at our{' '}
              <button
                type="button"
                onClick={() => onNavigate('small-business-website-design')}
                className={inlineLinkClass}
              >
                small business website design Gold Coast
              </button>{' '}
              service.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. WHAT'S INCLUDED IN OUR CONSTRUCTION WEBSITE DESIGN (6-CARD GRID)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">What&apos;s Included in Our </span>
              <span className="text-[#38BDF8]">
                Construction Website Design
              </span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Every construction website we build is custom-designed for your business, your services and the clients you want more of. Here&apos;s what we typically include.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {includedFeatures.map((feature) => {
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
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-[#A8B3C7] leading-relaxed">
                    {feature.content}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 nexus-card rounded-2xl p-6 sm:p-7 border border-[#38BDF8]/30 text-center max-w-4xl mx-auto">
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Already have a site that isn&apos;t bringing in work? Our{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-redesign')}
                className={inlineLinkClass}
              >
                website redesign
              </button>{' '}
              service rebuilds it while protecting the search rankings you&apos;ve already earned.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. LOCAL SEO AND AI SEARCH OPTIMISATION FOR GOLD COAST BUILDERS
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={constructionBlueprintImg}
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
              <span className="text-white">
                Local SEO and AI Search Optimisation{' '}
              </span>
              <span className="text-[#38BDF8]">for Gold Coast Builders</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              A great-looking website only works if the right people find it. When someone searches &quot;builders near me&quot;, &quot;home renovation builder Gold Coast&quot; or asks an AI assistant to recommend a construction company, you want your business in the answer.
            </p>
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Google has said that showing up in AI Overviews and AI Mode relies on the same foundations as regular search. Its{' '}
              <a
                href={GOOGLE_AI_SEARCH_GUIDE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={extLinkClass}
              >
                <span>guide to optimising for generative AI features</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
              </a>{' '}
              recommends original, useful content, a technically sound site and an up-to-date Google Business Profile, rather than shortcuts or special tricks. That&apos;s exactly how we approach answer engine optimisation (AEO) and generative engine optimisation (GEO) for construction businesses.
            </p>
          </div>

          <div className="space-y-6">
            {/* Single solid color subheading only */}
            <h3 className="text-xl sm:text-2xl font-bold text-white text-center">
              How we help your construction business get found
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
              {getFoundItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="nexus-card rounded-3xl p-6 flex flex-col gap-3.5 border-t-2 border-t-[#38BDF8]"
                  >
                    <div className="nexus-icon-box nexus-icon-box-active">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-sm text-[#A8B3C7] leading-relaxed">
                      <strong className="text-white font-semibold">
                        {item.label}
                      </strong>{' '}
                      {item.content}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="nexus-card-active rounded-2xl p-6 sm:p-8 border border-[#38BDF8]/40 text-center max-w-5xl mx-auto">
            <p className="text-sm sm:text-base text-white leading-relaxed">
              Want faster results while your organic rankings grow? We also run{' '}
              <button
                type="button"
                onClick={() => onNavigate('google-ads')}
                className={inlineLinkClass}
              >
                Google Ads
              </button>{' '}
              and pay-per-click campaigns,{' '}
              <button
                type="button"
                onClick={() => onNavigate('social-media-marketing')}
                className={inlineLinkClass}
              >
                social media marketing
              </button>{' '}
              and complete{' '}
              <button
                type="button"
                onClick={() => onNavigate('digital-marketing')}
                className={inlineLinkClass}
              >
                digital marketing Gold Coast
              </button>{' '}
              strategies for builders.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. MORE THAN A WEBSITE: AI, SOFTWARE AND APPS FOR CONSTRUCTION
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">More Than a Website: </span>
              <span className="text-[#38BDF8]">
                AI, Software and Apps for Construction Businesses
              </span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Construction businesses juggle quotes, site schedules, subcontractors and client updates. Because Chine Digital also delivers AI and custom software, your website can become the front end of a smarter way of working.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {softwareSolutions.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.number}
                  className="nexus-card rounded-3xl p-7 sm:p-8 flex flex-col gap-4 relative overflow-hidden"
                >
                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8]">
                    {item.number}
                  </span>

                  <div className="nexus-icon-box">
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Single solid color subheading only */}
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#A8B3C7] leading-relaxed">
                    {item.content}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-8 nexus-card rounded-2xl p-6 sm:p-7 border border-[#38BDF8]/30 text-center max-w-4xl mx-auto">
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Run a building supplies or hardware business? Our{' '}
              <button
                type="button"
                onClick={() => onNavigate('ecommerce-website-design')}
                className={inlineLinkClass}
              >
                E-commerce website design
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('shopify-website-development')}
                className={inlineLinkClass}
              >
                Shopify website development
              </button>{' '}
              services help you sell online to trade and retail customers.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. OUR CONSTRUCTION WEBSITE DESIGN PROCESS (6-STAGE TIMELINE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Our Construction </span>
              <span className="text-[#38BDF8]">Website Design Process</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              We keep the process clear and practical, so you always know what&apos;s happening and what we need from you.
            </p>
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
          7. WHY GOLD COAST CONSTRUCTION COMPANIES CHOOSE CHINE DIGITAL
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                  <span className="text-white">
                    Why Gold Coast Construction Companies{' '}
                  </span>
                  <span className="text-[#38BDF8]">Choose Chine Digital</span>
                </h2>
                <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
              </div>

              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!studioImgFailed ? (
                  <img
                    src={constructionStudioImg}
                    alt="Gold Coast construction website planning studio reviewing structural drawings and digital layouts"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setStudioImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Wrench className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Learn more{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className={inlineLinkClass}
                >
                  about us
                </button>
                , browse our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('case-studies')}
                  className={inlineLinkClass}
                >
                  case studies
                </button>
                , or see how we support other sectors on our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('service-industries')}
                  className={inlineLinkClass}
                >
                  industries page
                </button>
                , including construction and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('industries-real-estate')}
                  className={inlineLinkClass}
                >
                  real estate
                </button>
                .
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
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
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. CONSTRUCTION WEBSITE DESIGN FAQS
      ===================================================================== */}
      <section
        id="construction-faqs"
        className="py-16 sm:py-20 border-t border-white/10"
      >
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Construction Website Design </span>
                <span className="text-[#38BDF8]">FAQs</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
              <p className="text-sm text-[#A8B3C7] leading-relaxed pt-2">
                Have another question? Visit our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className={inlineLinkClass}
                >
                  FAQs page
                </button>{' '}
                or read the latest tips on our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('case-studies')}
                  className={inlineLinkClass}
                >
                  blog
                </button>
                .
              </p>
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `construction-faq-panel-${idx}`;
                const buttonId = `construction-faq-btn-${idx}`;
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
          9. READY TO BUILD A WEBSITE THAT WORKS AS HARD AS YOU DO? (FINAL CTA)
      ===================================================================== */}
      <section className="pt-8 pb-4">
        <div className={SITE_CONTAINER}>
          <div className="sb-photo-band relative rounded-3xl overflow-hidden border border-[#38BDF8]/40 p-8 sm:p-12 lg:p-16 bg-[#050814]">
            <img
              src={constructionBlueprintImg}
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

            <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                <span className="text-white">Ready to Build a Website </span>
                <span className="text-[#38BDF8]">
                  That Works as Hard as You Do?
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-3xl mx-auto">
                Your next big project could start with a Google search. Let&apos;s make sure it ends with a call to you. Talk to Chine Digital about construction company website design on the Gold Coast, and we&apos;ll show you how a custom website, local SEO and smart automation can help you win more of the work you want.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto pt-2 text-left">
                <a
                  href="tel:0485921955"
                  className="p-4 rounded-2xl bg-[#0D162C]/80 border border-white/10 hover:border-[#38BDF8]/50 flex items-center gap-3 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Phone
                    </div>
                    <div className="text-sm font-semibold text-white">
                      0485 921 955
                    </div>
                  </div>
                </a>

                <a
                  href="mailto:admin@chinedigital.com.au"
                  className="p-4 rounded-2xl bg-[#0D162C]/80 border border-white/10 hover:border-[#38BDF8]/50 flex items-center gap-3 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Email
                    </div>
                    <div className="text-sm font-semibold text-white truncate">
                      admin@chinedigital.com.au
                    </div>
                  </div>
                </a>

                <div className="p-4 rounded-2xl bg-[#0D162C]/80 border border-white/10 flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Location
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-white leading-snug">
                      Gold Coast, Queensland, servicing businesses Australia-wide
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Code2 className="w-4 h-4 text-[#38BDF8]" />
                  <span>Contact Us</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
