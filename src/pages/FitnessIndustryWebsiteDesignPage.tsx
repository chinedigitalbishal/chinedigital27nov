import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CalendarCheck,
  CheckCircle2,
  Cpu,
  Dumbbell,
  ExternalLink,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Users,
  Workflow,
} from 'lucide-react';
import { PageRoute } from '../types';
import fitnessWebHeroImg from '../assets/images/fitness-industry-website-design-web-hero.webp';
import fitnessStudioImg from '../assets/images/fitness-industry-website-design-studio-interior.webp';
import fitnessBackdropImg from '../assets/images/fitness-industry-website-design-seo-backdrop.webp';
import fitnessCoachImg from '../assets/images/fitness-industry-website-design-coach-session.webp';

interface FitnessIndustryWebsiteDesignPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx and WebsiteDesignPage.tsx
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';
const AUSACTIVE_URL = 'https://ausactive.org.au/';
const WCAG_URL = 'https://www.w3.org/WAI/standards-guidelines/wcag/';
const OAIC_HEALTH_PRIVACY_URL =
  'https://www.oaic.gov.au/privacy/your-privacy-rights/health-information';

export const FitnessIndustryWebsiteDesignPage: React.FC<
  FitnessIndustryWebsiteDesignPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [studioImgFailed, setStudioImgFailed] = useState(false);
  const [coachImgFailed, setCoachImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const scriptId = 'fitness-industry-website-design-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/industries/fitness/#service',
          name: 'Fitness Industry Website Design Gold Coast',
          alternateName: [
            'fitness industry website design gold coast',
            'gym website design Gold Coast',
            'personal trainer website design Gold Coast',
            'Pilates studio website design Gold Coast',
          ],
          serviceType: 'Fitness Industry Website Design & Local SEO',
          url: 'https://chinedigital.com.au/industries/fitness/',
          description:
            'Fitness industry website design on the Gold Coast for gyms, studios and personal trainers. Online bookings, local SEO and AI search. Get a quote today.',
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
              name: 'Fitness Industry Website Design Gold Coast',
              item: 'https://chinedigital.com.au/industries/fitness/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How much does a fitness website cost on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "It depends on what the site needs to do. A brochure site for a personal trainer costs less than a multi-location gym site with memberships, integrations and an online shop. We prepare a quote based on your goals after a short discovery chat, so you know what's included before work starts.",
              },
            },
            {
              '@type': 'Question',
              name: 'How long does it take to build a gym or studio website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Timeframes depend on the number of pages, integrations and how quickly content and feedback come through. A simple site is quicker than one with memberships, custom features or E-commerce. We'll give you a realistic timeline with your quote.",
              },
            },
            {
              '@type': 'Question',
              name: 'Can you connect my existing booking or membership software?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "In most cases, yes. Many fitness booking platforms offer embeddable widgets or APIs, and we integrate these so members can book directly from your website. We check your platform's options during discovery.",
              },
            },
            {
              '@type': 'Question',
              name: 'How can my gym appear in Google AI Overviews?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Google says there are no extra requirements for AI Overviews beyond standard SEO best practice. Your pages need to be indexed and crawlable, answer real customer questions clearly and be backed by an accurate Google Business Profile. We build these foundations into every fitness website.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do I need SEO if I already get members from Instagram?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Social media is great for awareness, but people still search Google to compare gyms, read reviews and get directions. SEO helps you show up at that moment, and it keeps working without paying for every click.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you redesign my fitness website without losing rankings?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Our website redesign process maps your existing pages, keeps what's working and sets up redirects to protect the search visibility you've already earned.",
              },
            },
            {
              '@type': 'Question',
              name: 'Do you work with fitness businesses outside the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Our main focus is the Gold Coast, and we also work with gyms, studios and trainers across Australia.',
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

  const fitnessFeatures: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    featured?: boolean;
    colSpanClass: string;
    content: React.ReactNode;
  }[] = [
    {
      number: '01',
      icon: CalendarCheck,
      title: 'Online Bookings, Timetables and Memberships',
      featured: true,
      colSpanClass: 'lg:col-span-3',
      content: (
        <>
          Your timetable, trial offer and membership options should be easy to reach from every page. We connect your website to the booking or membership software you already use, through embeds or{' '}
          <button
            type="button"
            onClick={() => onNavigate('api-integration')}
            className={inlineLinkClass}
          >
            API integration
          </button>{' '}
          where the platform allows. Members can see what&apos;s on, book a class or start a trial without phoning the front desk. For larger operators, we build custom{' '}
          <button
            type="button"
            onClick={() => onNavigate('web-application-development')}
            className={inlineLinkClass}
          >
            web applications
          </button>{' '}
          such as member portals and staff dashboards.
        </>
      ),
    },
    {
      number: '02',
      icon: Users,
      title: 'Trainer Profiles That Build Trust',
      featured: true,
      colSpanClass: 'lg:col-span-3',
      content: (
        <>
          People want to know who will be training them. Coach profiles show qualifications, specialities and industry registrations, such as membership of{' '}
          <a
            href={AUSACTIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>AUSactive</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>
          , Australia&apos;s peak body for exercise and active health. Real photos of your space, team and community build far more credibility than stock images, and this first-hand detail is the kind of content Google&apos;s guidance favours.
        </>
      ),
    },
    {
      number: '03',
      icon: Smartphone,
      title: 'Fast, Mobile-First and Accessible Design',
      colSpanClass: 'lg:col-span-2',
      content: (
        <>
          Most fitness searches happen on the go, so every page is designed for mobile first. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ui-ux-design')}
            className={inlineLinkClass}
          >
            UI/UX design
          </button>{' '}
          process keeps navigation simple and calls to action clear, while{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-speed-optimisation')}
            className={inlineLinkClass}
          >
            website speed optimisation
          </button>{' '}
          keeps pages loading quickly. We also design with the{' '}
          <a
            href={WCAG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>Web Content Accessibility Guidelines (WCAG)</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>{' '}
          in mind, so more people can use your site comfortably.
        </>
      ),
    },
    {
      number: '04',
      icon: ShieldCheck,
      title: 'Secure Enquiry and Health Forms',
      colSpanClass: 'lg:col-span-2',
      content: (
        <>
          Many gyms collect pre-exercise screening questionnaires. Under Australian privacy law, health details held by gyms are treated as sensitive information (
          <a
            href={OAIC_HEALTH_PRIVACY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>OAIC guidance</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>
          ). We build secure forms that send enquiries to the right person and can connect them to a{' '}
          <button
            type="button"
            onClick={() => onNavigate('crm-software-development')}
            className={inlineLinkClass}
          >
            custom CRM
          </button>
          , so every lead is followed up and personal data is handled with care.
        </>
      ),
    },
    {
      number: '05',
      icon: ShoppingBag,
      title: 'Online Shops for Supplements, Apparel and Class Packs',
      colSpanClass: 'lg:col-span-2',
      content: (
        <>
          Sell merchandise, supplements, gift cards or class packs with{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-website-design')}
            className={inlineLinkClass}
          >
            E-commerce website design
          </button>
          . We build on{' '}
          <button
            type="button"
            onClick={() => onNavigate('shopify-website-development')}
            className={inlineLinkClass}
          >
            Shopify
          </button>{' '}
          or WooCommerce, or create{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-ecommerce-development')}
            className={inlineLinkClass}
          >
            custom E-commerce solutions
          </button>{' '}
          for more complex needs, backed by{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-seo')}
            className={inlineLinkClass}
          >
            E-commerce SEO
          </button>{' '}
          so your products can be found.
        </>
      ),
    },
  ];

  const automationRoutes: {
    icon: React.ComponentType<{ className?: string }>;
    label: string;
    route: PageRoute;
  }[] = [
    {
      icon: Bot,
      label: 'AI Chatbot Development',
      route: 'ai-chatbot-development',
    },
    {
      icon: Sparkles,
      label: 'AI Automation',
      route: 'ai-automation',
    },
    {
      icon: Workflow,
      label: 'Business Workflow Automation',
      route: 'business-workflow-automation',
    },
    {
      icon: Smartphone,
      label: 'Mobile App Development',
      route: 'mobile-app-development',
    },
    {
      icon: Cpu,
      label: 'Custom Software Development',
      route: 'custom-software-development',
    },
  ];

  const fitnessBusinessTypes = [
    'Gyms and 24/7 fitness centres',
    'Boutique studios, including Pilates, reformer, yoga, barre and cycle',
    'CrossFit, functional training and HIIT studios',
    'Boxing, martial arts and MMA gyms',
    'Personal trainers and online coaches',
    'Swim schools, sports clubs and bootcamps',
    'Supplement, activewear and fitness equipment retailers',
  ];

  const processSteps: {
    step: string;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      step: '01',
      title: 'Discovery:',
      desc: 'We learn about your members, offers, software and local competitors.',
    },
    {
      step: '02',
      title: 'Plan:',
      desc: 'We map pages, keywords and the booking journey before design begins.',
    },
    {
      step: '03',
      title: 'Design:',
      desc: 'You review your key pages on mobile and desktop and give feedback.',
    },
    {
      step: '04',
      title: 'Build:',
      desc: (
        <>
          We develop on{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className={inlineLinkClass}
          >
            WordPress
          </button>{' '}
          or with{' '}
          <button
            type="button"
            onClick={() => onNavigate('php-website-development')}
            className={inlineLinkClass}
          >
            custom PHP development
          </button>
          , depending on your needs.
        </>
      ),
    },
    {
      step: '05',
      title: 'Launch:',
      desc: 'We set up SEO foundations, analytics, Google Search Console and redirects from your old site.',
    },
    {
      step: '06',
      title: 'Support:',
      desc: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            Website maintenance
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
          </button>{' '}
          keep your site secure, updated and fast.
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
      title: 'Local and established:',
      desc: (
        <>
          We&apos;re based on the Gold Coast and have been building websites for businesses since 2017. Learn more{' '}
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className={inlineLinkClass}
          >
            about us
          </button>
          .
        </>
      ),
    },
    {
      num: '02',
      title: 'One team, end to end:',
      desc: (
        <>
          Design,{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-development')}
            className={inlineLinkClass}
          >
            website development
          </button>
          , SEO, AI and software sit under one roof, so nothing gets lost between agencies.
        </>
      ),
    },
    {
      num: '03',
      title: 'Custom, not cookie-cutter:',
      desc: (
        <>
          Every site is designed around your brand and members, whether you&apos;re a solo PT needing a{' '}
          <button
            type="button"
            onClick={() => onNavigate('small-business-website-design')}
            className={inlineLinkClass}
          >
            small business website
          </button>{' '}
          or a multi-site gym.
        </>
      ),
    },
    {
      num: '04',
      title: 'Built for enquiries:',
      desc: 'We design for bookings, leads and rankings, then keep improving after launch.',
    },
    {
      num: '05',
      title: 'See the work:',
      desc: (
        <>
          Browse our{' '}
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
          .
        </>
      ),
    },
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'How much does a fitness website cost on the Gold Coast?',
      a: "It depends on what the site needs to do. A brochure site for a personal trainer costs less than a multi-location gym site with memberships, integrations and an online shop. We prepare a quote based on your goals after a short discovery chat, so you know what's included before work starts.",
    },
    {
      q: 'How long does it take to build a gym or studio website?',
      a: "Timeframes depend on the number of pages, integrations and how quickly content and feedback come through. A simple site is quicker than one with memberships, custom features or E-commerce. We'll give you a realistic timeline with your quote.",
    },
    {
      q: 'Can you connect my existing booking or membership software?',
      a: "In most cases, yes. Many fitness booking platforms offer embeddable widgets or APIs, and we integrate these so members can book directly from your website. We check your platform's options during discovery.",
    },
    {
      q: 'How can my gym appear in Google AI Overviews?',
      a: 'Google says there are no extra requirements for AI Overviews beyond standard SEO best practice. Your pages need to be indexed and crawlable, answer real customer questions clearly and be backed by an accurate Google Business Profile. We build these foundations into every fitness website.',
    },
    {
      q: 'Do I need SEO if I already get members from Instagram?',
      a: 'Social media is great for awareness, but people still search Google to compare gyms, read reviews and get directions. SEO helps you show up at that moment, and it keeps working without paying for every click.',
    },
    {
      q: 'Can you redesign my fitness website without losing rankings?',
      a: (
        <>
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-redesign')}
            className={inlineLinkClass}
          >
            website redesign
          </button>{' '}
          process maps your existing pages, keeps what&apos;s working and sets up redirects to protect the search visibility you&apos;ve already earned.
        </>
      ),
    },
    {
      q: 'Do you work with fitness businesses outside the Gold Coast?',
      a: 'Yes. Our main focus is the Gold Coast, and we also work with gyms, studios and trainers across Australia.',
    },
  ];

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. HERO SHOWCASE DIRECTLY BELOW PAGE BANNER (DUAL-COLOR SOLID H2)
      ===================================================================== */}
      <section className="sb-photo-band relative pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden bg-[#050814]">
        <img
          src={fitnessBackdropImg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/80 via-[#050814]/70 to-[#060A17]"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-[1.12]">
                <span className="text-white">
                  Gym, Studio and Personal Trainer Website Design{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Built for Gold Coast Search and Bookings
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Chine Digital is a Gold Coast web design and digital agency that has been building websites for local businesses since 2017. Our fitness industry website design service creates fast, mobile-first websites for gyms, boutique studios, personal trainers and fitness brands. We pair clean design with online bookings, membership sign-ups, local SEO and AI search optimisation. The result is a site that helps the right people find you, trust you and take the next step.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="tel:0485921955"
                  className="px-5 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call 0485 921 955</span>
                </a>
              </div>
            </div>

            {/* Right Visual Column — Bespoke Fitness Web Showcase */}
            <div className="lg:col-span-6">
              <div className="php-float relative rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C]/80 p-2.5 shadow-[0_24px_70px_-18px_rgba(8,102,255,0.45)]">
                {!heroImgFailed ? (
                  <img
                    src={fitnessWebHeroImg}
                    alt="Fitness Industry Website Design Gold Coast showcased on desktop and mobile with live class timetable"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center border border-white/10">
                    <Dumbbell className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WHY GOLD COAST FITNESS BUSINESSES NEED MORE THAN A TEMPLATE WEBSITE
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!studioImgFailed ? (
                  <img
                    src={fitnessStudioImg}
                    alt="Modern sunlit Gold Coast reformer Pilates and boutique gym studio interior"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setStudioImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Dumbbell className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  Why Gold Coast Fitness Businesses Need More{' '}
                </span>
                <span className="text-[#38BDF8]">Than a Template Website</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                People looking for a gym or class on the Gold Coast usually search on their phone, often with a suburb in the query, such as &quot;reformer Pilates Burleigh&quot; or &quot;24 hour gym Southport&quot;. They want your timetable, prices, location and how to start within a few taps. If your site is slow, awkward on mobile or vague about what you offer, they move on to the next result.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Social media builds awareness, but your website is where people compare options and commit. It&apos;s also the page Google and AI assistants read when deciding which local businesses to recommend. Our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-design')}
                  className={inlineLinkClass}
                >
                  Gold Coast website design
                </button>{' '}
                team plans every fitness site around how your members actually search, decide and book.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. WHAT WE BUILD INTO EVERY FITNESS WEBSITE (ASYMMETRIC BENTO GRID)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">What We Build Into </span>
              <span className="text-[#38BDF8]">Every Fitness Website</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {fitnessFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.number}
                  className={`${feature.colSpanClass} ${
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
          4. LOCAL SEO AND AI SEARCH VISIBILITY FOR GYMS AND STUDIOS
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={fitnessBackdropImg}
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

        <div className={`${SITE_CONTAINER} relative z-10 space-y-12`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">
                Local SEO and AI Search Visibility{' '}
              </span>
              <span className="text-[#38BDF8]">for Gyms and Studios</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left Local Search & GBP Panel */}
            <div className="lg:col-span-6 nexus-card rounded-3xl p-7 sm:p-9 border border-white/10 flex flex-col justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="nexus-icon-box nexus-icon-box-active shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  A great website still needs to be found. Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('local-seo')}
                    className={inlineLinkClass}
                  >
                    local SEO Gold Coast
                  </button>{' '}
                  service helps your gym or studio appear when people nearby search for your type of training. We optimise titles, headings, location details and service pages for the suburbs you genuinely serve, from Southport and Robina to Burleigh Heads and Coolangatta. We avoid thin, copy-and-paste suburb pages, which Google&apos;s spam policies warn against.
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-start gap-4">
                <div className="nexus-icon-box shrink-0">
                  <Search className="w-5 h-5 text-white" />
                </div>
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  Your Google Business Profile matters as much as your website.{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('google-business-profile')}
                    className={inlineLinkClass}
                  >
                    Google Business Profile optimisation
                  </button>{' '}
                  keeps your hours, categories, photos and reviews current, and Google&apos;s own guidance notes that Business Profiles help local businesses appear in its AI responses.
                </p>
              </div>
            </div>

            {/* Right AI Overviews & Assistants Panel */}
            <div className="lg:col-span-6 nexus-card-active rounded-3xl p-7 sm:p-9 border border-[#38BDF8]/40 flex flex-col justify-center gap-5 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
              />
              <div className="nexus-icon-box nexus-icon-box-active">
                <Sparkles className="w-5 h-5 text-white" />
              </div>

              {/* Single solid color subheading only */}
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                Built to Be Understood by Google and AI Assistants
              </h3>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                AI Overviews, AI Mode and assistants like ChatGPT summarise answers from pages they can crawl and trust. Google states there are no special tricks for its AI features; the same SEO fundamentals apply. So we focus on what counts: crawlable, well-structured pages, clear answers to real customer questions, accurate business details and content written from experience. Our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-search-optimisation')}
                  className={inlineLinkClass}
                >
                  AI search optimisation (AEO and GEO)
                </button>{' '}
                service builds on that foundation. When you want to grow faster, we add{' '}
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
                  onClick={() => onNavigate('google-ads')}
                  className={inlineLinkClass}
                >
                  pay-per-click advertising
                </button>{' '}
                with dedicated{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('landing-page-design')}
                  className={inlineLinkClass}
                >
                  landing pages
                </button>{' '}
                for challenges and promotions, and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('social-media-marketing')}
                  className={inlineLinkClass}
                >
                  social media marketing
                </button>{' '}
                as part of a wider{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('digital-marketing')}
                  className={inlineLinkClass}
                >
                  digital marketing
                </button>{' '}
                plan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. SMARTER OPERATIONS WITH AI AND AUTOMATION
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="nexus-card rounded-3xl p-7 sm:p-10 lg:p-12 border border-[#38BDF8]/30">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                  <span className="text-white">Smarter Operations With </span>
                  <span className="text-[#38BDF8]">AI and Automation</span>
                </h2>
                <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                  Fitness businesses answer the same questions every day: prices, class times, parking and how to get started. An{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-chatbot-development')}
                    className={inlineLinkClass}
                  >
                    AI chatbot
                  </button>{' '}
                  can answer these after hours and capture the enquiry for your team.{' '}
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
                  </button>{' '}
                  can send trial reminders, follow up new leads and cut admin time. If you want members to book, track progress or access programs on their phone, we also offer{' '}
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
                    onClick={() => onNavigate('custom-software-development')}
                    className={inlineLinkClass}
                  >
                    custom software development
                  </button>
                  .
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {automationRoutes.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.route}
                      type="button"
                      onClick={() => onNavigate(item.route)}
                      className="p-4 rounded-2xl bg-[#060A17]/75 border border-white/10 hover:border-[#38BDF8]/55 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-[#38BDF8]" />
                        </div>
                        <span className="text-sm font-semibold text-white group-hover:text-[#38BDF8] transition-colors truncate">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. FITNESS BUSINESSES WE BUILD WEBSITES FOR
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Fitness Businesses We </span>
              <span className="text-[#38BDF8]">Build Websites For</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {fitnessBusinessTypes.map((biz, idx) => (
              <div
                key={biz}
                className={`nexus-card rounded-2xl p-5 sm:p-6 flex items-start gap-3.5 ${
                  idx === fitnessBusinessTypes.length - 1
                    ? 'md:col-span-2 lg:col-span-3 lg:max-w-2xl lg:mx-auto lg:w-full'
                    : ''
                }`}
              >
                <CheckCircle2 className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base text-[#CBD5E1] font-medium leading-snug">
                  {biz}
                </span>
              </div>
            ))}
          </div>

          <div className="nexus-card rounded-2xl p-6 sm:p-7 border border-[#38BDF8]/30 text-center max-w-4xl mx-auto">
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Allied health practices such as physiotherapy and exercise physiology can explore our{' '}
              <button
                type="button"
                onClick={() => onNavigate('industries-healthcare')}
                className={inlineLinkClass}
              >
                healthcare websites
              </button>
              , and fitness stores can see our{' '}
              <button
                type="button"
                onClick={() => onNavigate('industries-retail')}
                className={inlineLinkClass}
              >
                retail websites
              </button>
              . You can also browse all the{' '}
              <button
                type="button"
                onClick={() => onNavigate('service-industries')}
                className={inlineLinkClass}
              >
                industries we serve
              </button>
              .
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. OUR FITNESS WEBSITE DESIGN PROCESS (6-STAGE TIMELINE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Our Fitness Website </span>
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
          8. WHY GOLD COAST FITNESS BUSINESSES CHOOSE CHINE DIGITAL
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                  <span className="text-white">
                    Why Gold Coast Fitness Businesses{' '}
                  </span>
                  <span className="text-[#38BDF8]">Choose Chine Digital</span>
                </h2>
                <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
              </div>

              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!coachImgFailed ? (
                  <img
                    src={fitnessCoachImg}
                    alt="Gold Coast personal trainer reviewing a training plan with a studio member"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setCoachImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Users className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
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
          9. FITNESS WEBSITE DESIGN FAQS (INTERACTIVE ACCORDION)
      ===================================================================== */}
      <section
        id="fitness-faqs"
        className="py-16 sm:py-20 border-t border-white/10"
      >
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Fitness Website Design </span>
                <span className="text-[#38BDF8]">FAQs</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
              <p className="text-sm text-[#A8B3C7] leading-relaxed pt-2">
                For more answers, visit our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className={inlineLinkClass}
                >
                  FAQs page
                </button>{' '}
                or read fitness and digital marketing tips on our{' '}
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
                const panelId = `fitness-faq-panel-${idx}`;
                const buttonId = `fitness-faq-btn-${idx}`;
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
          10. READY TO GROW YOUR FITNESS BUSINESS ONLINE? (FINAL CTA)
      ===================================================================== */}
      <section className="pt-8 pb-4">
        <div className={SITE_CONTAINER}>
          <div className="sb-photo-band relative rounded-3xl overflow-hidden border border-[#38BDF8]/40 p-8 sm:p-12 lg:p-16 bg-[#050814]">
            <img
              src={fitnessBackdropImg}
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
                <span className="text-white">Ready to Grow Your </span>
                <span className="text-[#38BDF8]">
                  Fitness Business Online?
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-3xl mx-auto">
                Let&apos;s build a website that brings in more trial bookings, enquiries and members. Talk to our Gold Coast team about your fitness industry website design project today.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto pt-2 text-left">
                <a
                  href="tel:0485921955"
                  className="p-4 rounded-2xl bg-[#0D162C]/80 border border-white/10 hover:border-[#38BDF8]/50 flex items-center gap-3 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Call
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
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Get a Quote</span>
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
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
