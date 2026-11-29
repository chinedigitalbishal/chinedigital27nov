import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Building2,
  Bus,
  CalendarCheck,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  CreditCard,
  Gauge,
  Globe,
  Hotel,
  Layers,
  Mail,
  Map,
  MapPin,
  Megaphone,
  Minus,
  Phone,
  Plane,
  Plus,
  Search,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Ticket,
  TrendingUp,
  Workflow,
  Wrench,
} from 'lucide-react';
import { PageRoute } from '../types';
import tourismHero3dImg from '../assets/images/tourism-industry-website-design-web-hero-3d.webp';
import tourismCoastlineImg from '../assets/images/tourism-industry-website-design-goldcoast-coastline.webp';
import tourismBooking3dImg from '../assets/images/tourism-industry-website-design-3d-booking-suite.webp';
import tourismSeoAi3dImg from '../assets/images/tourism-industry-website-design-3d-seo-ai-hub.webp';
import tourismHorizonBackdropImg from '../assets/images/tourism-industry-website-design-premium-bg-horizon.webp';
import aiCommandBackdropImg from '../assets/images/services-ai-command-center.webp';

interface TourismIndustryWebsiteDesignPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx and WebsiteDesignPage.tsx
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';

// Colorful tactile 3D glossy icon badge palettes (coastal tourism & web design themed)
const ICON_3D_STYLES = {
  coral:
    'bg-gradient-to-br from-[#FF7A59] via-[#F97316] to-[#EA580C] shadow-[0_10px_22px_-6px_rgba(249,115,22,0.55),inset_0_2px_3px_rgba(255,255,255,0.45),inset_0_-3px_5px_rgba(154,52,18,0.45)] border border-white/25',
  cyan:
    'bg-gradient-to-br from-[#38BDF8] via-[#0EA5E9] to-[#0284C7] shadow-[0_10px_22px_-6px_rgba(14,165,233,0.55),inset_0_2px_3px_rgba(255,255,255,0.45),inset_0_-3px_5px_rgba(7,89,133,0.45)] border border-white/25',
  emerald:
    'bg-gradient-to-br from-[#34D399] via-[#10B981] to-[#059669] shadow-[0_10px_22px_-6px_rgba(16,185,129,0.55),inset_0_2px_3px_rgba(255,255,255,0.45),inset_0_-3px_5px_rgba(6,95,70,0.45)] border border-white/25',
  amber:
    'bg-gradient-to-br from-[#FBBF24] via-[#F59E0B] to-[#D97706] shadow-[0_10px_22px_-6px_rgba(245,158,11,0.55),inset_0_2px_3px_rgba(255,255,255,0.45),inset_0_-3px_5px_rgba(146,64,14,0.45)] border border-white/25',
  violet:
    'bg-gradient-to-br from-[#A78BFA] via-[#8B5CF6] to-[#6D28D9] shadow-[0_10px_22px_-6px_rgba(139,92,246,0.55),inset_0_2px_3px_rgba(255,255,255,0.45),inset_0_-3px_5px_rgba(76,29,149,0.45)] border border-white/25',
  rose:
    'bg-gradient-to-br from-[#FB7185] via-[#F43F5E] to-[#E11D48] shadow-[0_10px_22px_-6px_rgba(244,63,94,0.55),inset_0_2px_3px_rgba(255,255,255,0.45),inset_0_-3px_5px_rgba(136,19,55,0.45)] border border-white/25',
  royal:
    'bg-gradient-to-br from-[#60A5FA] via-[#2563EB] to-[#1D4ED8] shadow-[0_10px_22px_-6px_rgba(37,99,235,0.55),inset_0_2px_3px_rgba(255,255,255,0.45),inset_0_-3px_5px_rgba(30,58,138,0.45)] border border-white/25',
  teal:
    'bg-gradient-to-br from-[#2DD4BF] via-[#14B8A6] to-[#0D9488] shadow-[0_10px_22px_-6px_rgba(20,184,166,0.55),inset_0_2px_3px_rgba(255,255,255,0.45),inset_0_-3px_5px_rgba(17,94,89,0.45)] border border-white/25',
} as const;

type Icon3DVariant = keyof typeof ICON_3D_STYLES;

export const TourismIndustryWebsiteDesignPage: React.FC<
  TourismIndustryWebsiteDesignPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [coastlineImgFailed, setCoastlineImgFailed] = useState(false);
  const [booking3dFailed, setBooking3dFailed] = useState(false);
  const [seoAi3dFailed, setSeoAi3dFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const scriptId = 'tourism-industry-website-design-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/industries/tourism/#service',
          name: 'Tourism Industry Website Design Gold Coast',
          alternateName: [
            'tourism industry website design Gold Coast',
            'tourism website design Gold Coast',
            'tour operator website design Gold Coast',
            'accommodation website design Gold Coast',
            'tourism SEO Gold Coast',
          ],
          serviceType:
            'Tourism Website Design, Online Booking Integration, Local SEO & AI Search Optimisation',
          url: 'https://chinedigital.com.au/industries/tourism/',
          description:
            'Tourism industry website design on the Gold Coast for tour operators, experiences and accommodation providers. Mobile-ready sites with online bookings and SEO.',
          provider: {
            '@type': 'LocalBusiness',
            name: 'Chine Digital',
            url: 'https://chinedigital.com.au/',
            telephone: '+61485921955',
            email: 'admin@chinedigital.com.au',
            foundingDate: '2017',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Gold Coast',
              addressRegion: 'QLD',
              addressCountry: 'AU',
            },
          },
          areaServed: [
            'Gold Coast',
            'Surfers Paradise',
            'Broadbeach',
            'Burleigh Heads',
            'Southport',
            'Main Beach',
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
              name: 'Tourism Industry Website Design Gold Coast',
              item: 'https://chinedigital.com.au/industries/tourism/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How much does a tourism website cost on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "The cost depends on the website's size, design requirements, number of pages, booking functionality and technical integrations. A straightforward tourism information website will generally have different requirements from a custom platform with multiple booking systems and advanced functionality. Chine Digital provides project-specific quotations based on your business needs.",
              },
            },
            {
              '@type': 'Question',
              name: 'Can you integrate an online booking system into my tourism website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Yes. We can assess options for integrating compatible booking platforms, reservation tools and payment systems. The available functionality depends on the provider's integration capabilities, your existing software and the agreed project scope.",
              },
            },
            {
              '@type': 'Question',
              name: 'Can you redesign my existing tourism website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. If your current website looks outdated, performs poorly on mobile devices or makes bookings unnecessarily difficult, we can review your requirements and recommend improvements. Our website redesign services can support businesses seeking a more modern and functional online presence.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will my tourism website be optimised for Google Search?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We can incorporate SEO foundations into the website development process, including logical page structure, relevant headings, mobile-friendly design, technical considerations and search-focused content planning. Ongoing SEO may be recommended for businesses competing for high-value tourism searches. Search rankings cannot be guaranteed.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can my tourism website appear in Google AI Overviews?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "A properly indexed website with useful, reliable and relevant content may be eligible to appear as a supporting source in Google's AI search experiences. However, Google determines when AI Overviews appear and which sources are included. Chine Digital focuses on established SEO practices and clear, accessible content rather than promising guaranteed AI Overview placements.",
              },
            },
            {
              '@type': 'Question',
              name: 'How long does it take to develop a tourism website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Development time depends on the project's complexity, content availability, design requirements and integrations. A straightforward website may require considerably less development work than a platform involving custom bookings, complex data management or multiple external systems. We discuss the expected project stages and delivery requirements during planning.",
              },
            },
            {
              '@type': 'Question',
              name: 'Do you develop tourism websites outside the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Although Chine Digital is based on the Gold Coast, Queensland, we provide website design, development and digital services to businesses across Australia.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you help with website maintenance and marketing after launch?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We provide ongoing website-related services, including maintenance, SEO and digital marketing. The appropriate support arrangements depend on your website, marketing objectives and operational needs.',
              },
            },
            {
              '@type': 'Question',
              name: 'What information should I prepare before starting my tourism website project?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Useful information includes your business description, target audience, available experiences, service locations, photographs, pricing structure and booking requirements. If you already have a website or booking platform, details about those systems can help us assess the project more accurately. You do not need to have every detail finalised before making an enquiry.',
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

  const localSearchExamples: string[] = [
    'Gold Coast sightseeing tours',
    'Family activities Gold Coast',
    'Private tours Gold Coast',
    'Gold Coast holiday accommodation',
    'Water activities Gold Coast',
    'Tourist attractions near Surfers Paradise',
    'Guided experiences Gold Coast',
  ];

  const processSteps: {
    number: string;
    title: string;
    icon: React.ComponentType<{ className?: string }>;
    variant: Icon3DVariant;
    body: React.ReactNode;
  }[] = [
    {
      number: '01',
      title: '1. Business Discovery and Website Planning',
      icon: Search,
      variant: 'cyan',
      body: (
        <>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            We discuss your tourism services, target customers, existing
            website, booking requirements and business objectives.
          </p>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            This helps establish the website&apos;s purpose, required features
            and recommended development approach.
          </p>
        </>
      ),
    },
    {
      number: '02',
      title: '2. Website Structure and Design',
      icon: Layers,
      variant: 'violet',
      body: (
        <>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            We plan a logical website structure that helps visitors discover
            experiences and access important information.
          </p>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            The design considers branding, visual presentation, usability,
            mobile responsiveness and clear calls to action.
          </p>
        </>
      ),
    },
    {
      number: '03',
      title: '3. Development and Integration',
      icon: Code2,
      variant: 'coral',
      body: (
        <>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            We develop the agreed website functionality and integrate suitable
            services where required.
          </p>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            This stage may include content management features, booking systems,
            payment options and other approved technical requirements.
          </p>
        </>
      ),
    },
    {
      number: '04',
      title: '4. Testing and Launch Preparation',
      icon: ShieldCheck,
      variant: 'amber',
      body: (
        <>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            Before launch, we review important website functions, navigation,
            responsive layouts and the agreed technical requirements.
          </p>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            We also consider foundational SEO settings and search engine
            accessibility.
          </p>
        </>
      ),
    },
    {
      number: '05',
      title: '5. Ongoing Website Support',
      icon: Wrench,
      variant: 'emerald',
      body: (
        <>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            Tourism websites often require regular updates to experiences,
            pricing, booking information and seasonal content.
          </p>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            Our{' '}
            <button
              type="button"
              onClick={() => onNavigate('website-maintenance')}
              className={inlineLinkClass}
            >
              website maintenance services
            </button>{' '}
            can help businesses manage website updates and ongoing technical
            requirements.
          </p>
        </>
      ),
    },
  ];

  const faqs: { question: string; body: React.ReactNode }[] = [
    {
      question: 'How much does a tourism website cost on the Gold Coast?',
      body: (
        <>
          <p>
            The cost depends on the website&apos;s size, design requirements,
            number of pages, booking functionality and technical integrations.
          </p>
          <p>
            A straightforward tourism information website will generally have
            different requirements from a custom platform with multiple booking
            systems and advanced functionality.
          </p>
          <p>
            Chine Digital provides project-specific quotations based on your
            business needs.
          </p>
        </>
      ),
    },
    {
      question:
        'Can you integrate an online booking system into my tourism website?',
      body: (
        <>
          <p>
            Yes. We can assess options for integrating compatible booking
            platforms, reservation tools and payment systems.
          </p>
          <p>
            The available functionality depends on the provider&apos;s
            integration capabilities, your existing software and the agreed
            project scope.
          </p>
        </>
      ),
    },
    {
      question: 'Can you redesign my existing tourism website?',
      body: (
        <>
          <p>
            Yes. If your current website looks outdated, performs poorly on
            mobile devices or makes bookings unnecessarily difficult, we can
            review your requirements and recommend improvements.
          </p>
          <p>
            Our{' '}
            <button
              type="button"
              onClick={() => onNavigate('website-redesign')}
              className={inlineLinkClass}
            >
              website redesign services
            </button>{' '}
            can support businesses seeking a more modern and functional online
            presence.
          </p>
        </>
      ),
    },
    {
      question: 'Will my tourism website be optimised for Google Search?',
      body: (
        <>
          <p>
            We can incorporate SEO foundations into the website development
            process, including logical page structure, relevant headings,
            mobile-friendly design, technical considerations and search-focused
            content planning.
          </p>
          <p>
            Ongoing SEO may be recommended for businesses competing for
            high-value tourism searches.
          </p>
          <p>Search rankings cannot be guaranteed.</p>
        </>
      ),
    },
    {
      question: 'Can my tourism website appear in Google AI Overviews?',
      body: (
        <>
          <p>
            A properly indexed website with useful, reliable and relevant
            content may be eligible to appear as a supporting source in
            Google&apos;s AI search experiences.
          </p>
          <p>
            However, Google determines when AI Overviews appear and which
            sources are included.
          </p>
          <p>
            Chine Digital focuses on established SEO practices and clear,
            accessible content rather than promising guaranteed AI Overview
            placements.
          </p>
        </>
      ),
    },
    {
      question: 'How long does it take to develop a tourism website?',
      body: (
        <>
          <p>
            Development time depends on the project&apos;s complexity, content
            availability, design requirements and integrations.
          </p>
          <p>
            A straightforward website may require considerably less development
            work than a platform involving custom bookings, complex data
            management or multiple external systems.
          </p>
          <p>
            We discuss the expected project stages and delivery requirements
            during planning.
          </p>
        </>
      ),
    },
    {
      question: 'Do you develop tourism websites outside the Gold Coast?',
      body: (
        <p>
          Yes. Although Chine Digital is based on the Gold Coast, Queensland, we
          provide website design, development and digital services to businesses
          across Australia.
        </p>
      ),
    },
    {
      question:
        'Can you help with website maintenance and marketing after launch?',
      body: (
        <>
          <p>
            Yes. We provide ongoing website-related services, including
            maintenance, SEO and digital marketing.
          </p>
          <p>
            The appropriate support arrangements depend on your website,
            marketing objectives and operational needs.
          </p>
        </>
      ),
    },
    {
      question:
        'What information should I prepare before starting my tourism website project?',
      body: (
        <>
          <p>
            Useful information includes your business description, target
            audience, available experiences, service locations, photographs,
            pricing structure and booking requirements.
          </p>
          <p>
            If you already have a website or booking platform, details about
            those systems can help us assess the project more accurately.
          </p>
          <p>
            You do not need to have every detail finalised before making an
            enquiry.
          </p>
        </>
      ),
    },
  ];

  const render3DIcon = (
    Icon: React.ComponentType<{ className?: string }>,
    variant: Icon3DVariant,
    size: 'md' | 'lg' = 'md'
  ) => (
    <div
      className={`${
        size === 'lg' ? 'w-14 h-14 rounded-2xl' : 'w-12 h-12 rounded-xl'
      } ${ICON_3D_STYLES[variant]} flex items-center justify-center shrink-0 transform -rotate-2 group-hover:rotate-0 group-hover:scale-105 transition-transform duration-300`}
    >
      <Icon
        className={`${
          size === 'lg' ? 'w-6 h-6' : 'w-5 h-5'
        } text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]`}
      />
    </div>
  );

  return (
    <div className="php-page-typography bg-transparent text-white">
      {/* =================================================================
          1. HERO SECTION (Ocean Twilight Backdrop + Dual-Color H2 + 3D Tourism Showcase)
         ================================================================= */}
      <section className="sb-photo-band relative overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-24 border-b border-white/10">
        <div
          aria-hidden="true"
          className="sb-photo-band-bg pointer-events-none absolute inset-0 bg-cover bg-center opacity-50"
          style={{ backgroundImage: `url(${tourismHorizonBackdropImg})` }}
        />
        <div
          aria-hidden="true"
          className="sb-photo-band-overlay pointer-events-none absolute inset-0 bg-gradient-to-br from-[#040916]/88 via-[#071630]/82 to-[#061830]/90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full bg-[#F97316]/12 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-[460px] h-[460px] rounded-full bg-[#38BDF8]/15 blur-[120px]"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold font-['Space_Grotesk'] leading-[1.16] tracking-tight">
                <span className="text-white">
                  Custom Tourism Websites Designed to Inspire Travellers,{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Increase Enquiries and Simplify Online Bookings
                </span>
              </h2>

              <div className="space-y-4 text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Turn online visitors into potential customers with
                  professional tourism website design from Chine Digital. We
                  create attractive, mobile-friendly and search
                  engine-optimised websites for tour operators, accommodation
                  providers, travel businesses, attractions and tourism
                  experiences across the Gold Coast and Australia.
                </p>
                <p>
                  From custom website development and online booking integration
                  to SEO, AI search optimisation and digital marketing, we
                  provide tailored solutions that help tourism businesses
                  strengthen their online presence and make it easier for
                  travellers to discover, explore and book their experiences.
                </p>
                <p className="text-white font-semibold">
                  Bring your tourism business to life online with Chine Digital.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#0EA5E9] hover:from-[#1877FF] hover:to-[#38BDF8] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer"
                >
                  <span>Request a Free Website Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="tel:0485921955"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#0D1930]/90 hover:bg-[#132547] border border-[#38BDF8]/35 text-white font-semibold text-sm sm:text-base transition-all"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call Us: 0485 921 955</span>
                </a>
              </div>
            </div>

            {/* Right Colorful 3D Tourism Website Showcase */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-[#0866FF]/25 via-[#2DD4BF]/20 to-[#F97316]/20 blur-2xl opacity-75"
                />
                <div className="hologram-frame relative rounded-2xl overflow-hidden border border-[#38BDF8]/35 bg-[#081226] shadow-2xl shadow-[#0866FF]/20">
                  {!heroImgFailed ? (
                    <img
                      src={tourismHero3dImg}
                      alt="Tourism industry website design Gold Coast laptop and mobile booking experience with colorful 3D travel elements"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full aspect-[16/11] object-cover block"
                    />
                  ) : (
                    <div className="w-full aspect-[16/11] bg-gradient-to-br from-[#0A1D3D] via-[#071429] to-[#050C1B] flex items-center justify-center p-8">
                      {render3DIcon(Compass, 'coral', 'lg')}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. PROFESSIONAL TOURISM WEBSITE DESIGN FOR GOLD COAST BUSINESSES
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-[26px] bg-gradient-to-br from-[#38BDF8]/20 via-transparent to-[#F59E0B]/18 blur-xl"
                />
                <div className="hologram-frame relative rounded-2xl overflow-hidden border border-white/15 bg-[#081226] shadow-2xl">
                  {!coastlineImgFailed ? (
                    <img
                      src={tourismCoastlineImg}
                      alt="Gold Coast Queensland coastline, sandy beaches, ocean catamaran tour and coastal skyline at golden hour"
                      onError={() => setCoastlineImgFailed(true)}
                      className="w-full aspect-[4/3] object-cover block"
                    />
                  ) : (
                    <div className="w-full aspect-[4/3] bg-gradient-to-br from-[#0A1D3D] to-[#050C1B] flex items-center justify-center p-8">
                      {render3DIcon(Map, 'teal', 'lg')}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
                <span className="text-white">
                  Professional Tourism Website Design for Gold Coast{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Travel, Tour and Accommodation Businesses
                </span>
              </h2>

              <div className="space-y-4 text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  A successful tourism website does more than showcase beautiful
                  destinations. It helps potential customers understand your
                  experiences, find reliable information, compare options and
                  complete bookings with confidence.
                </p>
                <p>
                  At Chine Digital, we provide tourism industry website design
                  on the Gold Coast, combining professional design, custom web
                  development, search engine optimisation and practical digital
                  solutions.
                </p>
                <p>
                  We understand that tourism businesses have different website
                  requirements from many traditional service-based businesses.
                  Your customers may be planning holidays months in advance,
                  searching for last-minute activities, comparing accommodation
                  options or researching local attractions from overseas.
                </p>
                <p>
                  Your website needs to support these different customer
                  journeys while communicating what makes your business worth
                  choosing.
                </p>
                <p>
                  Whether you operate a small local tour company, manage holiday
                  accommodation, run a popular attraction or provide specialised
                  travel experiences, we can develop a website that reflects
                  your brand and supports your business objectives.
                </p>
                <p>
                  Our approach combines engaging design with clear navigation,
                  useful information, reliable technology and a straightforward
                  booking or enquiry process.
                </p>
                <p>
                  Explore our broader{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('website-design')}
                    className={inlineLinkClass}
                  >
                    website design services on the Gold Coast
                  </button>{' '}
                  to learn how we help businesses establish a stronger digital
                  presence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. WHY YOUR TOURISM BUSINESS NEEDS A PROFESSIONAL WEBSITE
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-4xl mb-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">
                Why Your Tourism Business Needs{' '}
              </span>
              <span className="text-[#38BDF8]">a Professional Website</span>
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              Tourism customers often begin their journey online. Before making
              a booking, they may research destinations, review photographs,
              compare available experiences, check customer feedback and explore
              pricing.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Your website is often one of the first direct interactions a
              potential customer has with your business.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              A professionally designed tourism website can help you establish
              credibility, communicate your unique offering and provide the
              information visitors need to make informed decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Benefit 1 */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#F97316]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Sparkles, 'coral')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Create a Memorable First Impression
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Tourism is an experience-driven industry. Your website should
                  communicate the excitement, comfort, adventure or relaxation
                  customers can expect when booking with your business.
                </p>
                <p>
                  We focus on attractive layouts, carefully selected imagery,
                  engaging content and consistent branding that communicate the
                  character of your tourism offering.
                </p>
              </div>
            </div>

            {/* Benefit 2 */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#38BDF8]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(CalendarCheck, 'cyan')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Make Online Bookings Easier
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Visitors should be able to move from discovering an experience
                  to making an enquiry or reservation without unnecessary
                  confusion.
                </p>
                <p>
                  Clear booking buttons, accessible contact information,
                  transparent pricing and a logical booking process help reduce
                  friction.
                </p>
                <p>
                  Where suitable, we can explore integrations with existing
                  reservation platforms, booking software and payment providers.
                </p>
              </div>
            </div>

            {/* Benefit 3 */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#34D399]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(ShieldCheck, 'emerald')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Build Trust Before Customers Book
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  A trustworthy tourism website should clearly explain what
                  customers are purchasing.
                </p>
                <p>
                  Important information may include experience duration,
                  inclusions, meeting locations, cancellation conditions,
                  accessibility details, booking requirements and contact
                  information.
                </p>
                <p>
                  Displaying genuine customer feedback, relevant accreditations
                  and authentic business photographs can also help visitors
                  evaluate your business.
                </p>
              </div>
            </div>

            {/* Benefit 4 */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#A78BFA]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(TrendingUp, 'violet')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Reach More Potential Travellers
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  A website developed with search visibility in mind gives your
                  business a stronger foundation for attracting relevant organic
                  traffic.
                </p>
                <p>
                  Through our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('seo')}
                    className={inlineLinkClass}
                  >
                    SEO services on the Gold Coast
                  </button>
                  , we can help tourism businesses improve their technical
                  website foundations, develop relevant content and target
                  searches connected to their services and destinations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. CUSTOM WEBSITE DESIGN FOR DIFFERENT TOURISM BUSINESSES
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-4xl mb-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">Custom Website Design for </span>
              <span className="text-[#38BDF8]">
                Different Tourism Businesses
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              Every tourism operator has a different offering, target audience
              and booking process. We tailor website design and functionality
              around these requirements rather than relying on a single approach
              for every business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Sector 1: Tour Operators and Adventure Experiences */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#F97316]/40 transition-all">
              <div className="mb-5">{render3DIcon(Compass, 'coral')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Tour Operators and Adventure Experiences
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  From guided sightseeing and wildlife tours to water
                  activities, adventure experiences and private excursions, tour
                  operators need websites that communicate the experience
                  clearly.
                </p>
                <p>
                  We design tour operator websites that can include dedicated
                  experience pages, tour descriptions, itineraries, image
                  galleries, availability information, booking options and
                  customer enquiries.
                </p>
                <p>
                  Well-organised tour pages help visitors compare experiences
                  and understand important details before committing to a
                  booking.
                </p>
              </div>
            </div>

            {/* Sector 2: Hotels, Resorts and Holiday Accommodation */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#38BDF8]/40 transition-all">
              <div className="mb-5">{render3DIcon(Hotel, 'cyan')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Hotels, Resorts and Holiday Accommodation
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Accommodation businesses require websites that communicate
                  comfort, convenience, location and available facilities.
                </p>
                <p>
                  We develop websites for hotels, boutique accommodation,
                  holiday rentals, resorts and other accommodation providers.
                </p>
                <p>
                  Depending on your requirements, features may include room or
                  property galleries, accommodation descriptions, availability
                  enquiries, booking integrations, location information and
                  direct contact options.
                </p>
              </div>
            </div>

            {/* Sector 3: Tourist Attractions and Entertainment Venues */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#FBBF24]/40 transition-all">
              <div className="mb-5">{render3DIcon(Ticket, 'amber')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Tourist Attractions and Entertainment Venues
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Attractions need websites that help potential visitors plan
                  their experience.
                </p>
                <p>
                  We can create websites for wildlife attractions, family
                  entertainment venues, cultural experiences, activity providers
                  and visitor destinations.
                </p>
                <p>
                  Useful features include attraction information, ticketing
                  integrations, opening hours, event details, visitor guides and
                  frequently asked questions.
                </p>
              </div>
            </div>

            {/* Sector 4: Travel Agencies and Holiday Planning Services */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#A78BFA]/40 transition-all lg:col-span-1">
              <div className="mb-5">{render3DIcon(Plane, 'violet')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Travel Agencies and Holiday Planning Services
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Travel agencies and holiday specialists often need websites
                  that present multiple destinations, packages or customised
                  experiences.
                </p>
                <p>
                  We build clear, structured websites featuring travel packages,
                  destination information, itinerary details and enquiry forms.
                </p>
                <p>
                  For businesses requiring additional functionality, our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('website-development')}
                    className={inlineLinkClass}
                  >
                    custom website development services
                  </button>{' '}
                  can support more complex digital requirements.
                </p>
              </div>
            </div>

            {/* Sector 5: Tourism Transport and Visitor Services */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#34D399]/40 transition-all md:col-span-2 lg:col-span-2">
              <div className="mb-5">{render3DIcon(Bus, 'emerald')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Tourism Transport and Visitor Services
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Tourism-related transport companies, transfer operators and
                  visitor service providers also benefit from well-designed
                  websites.
                </p>
                <p>
                  We can develop websites that explain service areas, available
                  routes, vehicle options, booking procedures and customer
                  requirements.
                </p>
                <p>
                  Our goal is to make essential information accessible while
                  creating straightforward opportunities for customers to
                  enquire or book.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          5. OUR TOURISM WEBSITE DESIGN AND DEVELOPMENT SERVICES
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          {/* Intro + Colorful 3D Isometric Booking Suite Artwork */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12 lg:mb-14">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
                <span className="text-white">Our Tourism Website Design </span>
                <span className="text-[#38BDF8]">and Development Services</span>
              </h2>
              <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
                Chine Digital provides tailored website design and development
                services that combine visual presentation with practical
                business functionality.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="hologram-frame rounded-2xl overflow-hidden border border-[#38BDF8]/30 bg-[#081226] shadow-2xl shadow-[#0866FF]/15">
                {!booking3dFailed ? (
                  <img
                    src={tourismBooking3dImg}
                    alt="Colorful 3D isometric tourism booking website, mobile itinerary screen, resort pin and payment confirmation badge"
                    onError={() => setBooking3dFailed(true)}
                    className="w-full aspect-[16/10] object-cover block"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] bg-gradient-to-br from-[#0A1D3D] to-[#050C1B] flex items-center justify-center p-8">
                    {render3DIcon(CalendarCheck, 'cyan', 'lg')}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Service 1: Custom Website Design and User Experience */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#38BDF8]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Layers, 'cyan')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Custom Website Design and User Experience
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Your tourism website should reflect your brand rather than
                  look like a generic template.
                </p>
                <p>
                  We consider your target audience, services, branding, content
                  structure and business objectives when developing the website
                  layout.
                </p>
                <p>
                  Our approach to{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ui-ux-design')}
                    className={inlineLinkClass}
                  >
                    UI/UX design
                  </button>{' '}
                  focuses on helping visitors navigate pages, understand
                  available experiences and complete important actions.
                </p>
                <p>
                  Clear menus, readable content, accessible controls and
                  well-positioned calls to action are central to this approach.
                </p>
              </div>
            </div>

            {/* Service 2: Mobile-Friendly and Responsive Website Development */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#2DD4BF]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Smartphone, 'teal')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Mobile-Friendly and Responsive Website Development
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Travellers frequently research attractions, accommodation and
                  activities using smartphones.
                </p>
                <p>
                  Your website must therefore provide a practical experience
                  across mobile phones, tablets, laptops and desktop computers.
                </p>
                <p>
                  We focus on responsive layouts, readable text, appropriately
                  sized images and navigation that works effectively on
                  different screen sizes.
                </p>
                <p>
                  Mobile usability is considered throughout the design process
                  rather than treated as an afterthought.
                </p>
              </div>
            </div>

            {/* Service 3: WordPress and Custom Website Development */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#A78BFA]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Globe, 'violet')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  WordPress and Custom Website Development
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Different tourism businesses require different website
                  technologies.
                </p>
                <p>
                  For businesses that need an accessible content management
                  system, we offer{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('wordpress-website-development')}
                    className={inlineLinkClass}
                  >
                    WordPress website development
                  </button>
                  .
                </p>
                <p>
                  WordPress can provide a practical solution for managing tour
                  descriptions, destination guides, photographs, blog articles
                  and general website information.
                </p>
                <p>
                  For more specialised functionality, our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('php-website-development')}
                    className={inlineLinkClass}
                  >
                    PHP website development services
                  </button>{' '}
                  allow us to explore custom-built website solutions.
                </p>
                <p>
                  We recommend development technologies based on the project
                  requirements, budget, maintainability and integration needs.
                </p>
              </div>
            </div>

            {/* Service 4: Online Booking and Payment Integration */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#F97316]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(CreditCard, 'coral')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Online Booking and Payment Integration
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  A booking process should be convenient for customers and
                  manageable for your team.
                </p>
                <p>
                  Depending on the systems used by your business, we can assess
                  options for integrating booking calendars, reservation tools,
                  availability information and online payments.
                </p>
                <p>
                  Where appropriate, our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ecommerce-website-design')}
                    className={inlineLinkClass}
                  >
                    E-commerce website design services
                  </button>{' '}
                  can support businesses selling tickets, experiences, packages,
                  vouchers or related products.
                </p>
                <p>
                  Integration capabilities depend on the booking platform,
                  available APIs and project scope.
                </p>
              </div>
            </div>

            {/* Service 5: Website Speed, Security and Performance */}
            <div className="group nexus-card-active rounded-2xl p-7 lg:p-8 border border-[#38BDF8]/35 lg:col-span-2">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Gauge, 'emerald', 'lg')}
                <h3 className="text-xl sm:text-2xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Website Speed, Security and Performance
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-5xl">
                <p>
                  An attractive website should also load efficiently and
                  function reliably.
                </p>
                <p>
                  Large image galleries, videos, third-party booking tools and
                  other tourism website features require careful implementation.
                </p>
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('website-speed-optimisation')}
                    className={inlineLinkClass}
                  >
                    website speed optimisation services
                  </button>{' '}
                  focus on identifying performance issues and improving the
                  website experience.
                </p>
                <p>
                  We also consider secure connections, appropriate hosting,
                  software maintenance and dependable website functionality.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          6. TOURISM SEO GOLD COAST – HELPING TRAVELLERS DISCOVER YOUR BUSINESS
         ================================================================= */}
      <section className="sb-photo-band relative overflow-hidden py-16 lg:py-24 border-b border-white/10">
        <div
          aria-hidden="true"
          className="sb-photo-band-bg pointer-events-none absolute inset-0 bg-cover bg-center opacity-45"
          style={{ backgroundImage: `url(${tourismHorizonBackdropImg})` }}
        />
        <div
          aria-hidden="true"
          className="sb-photo-band-overlay pointer-events-none absolute inset-0 bg-gradient-to-b from-[#040916]/90 via-[#07152D]/88 to-[#050C1B]/94"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
                <span className="text-white">Tourism SEO Gold Coast – </span>
                <span className="text-[#38BDF8]">
                  Helping Travellers Discover Your Business Online
                </span>
              </h2>
              <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
                Professional tourism website design should be supported by a
                clear search engine optimisation strategy.
              </p>
              <p className="text-base text-[#CBD5E1] leading-relaxed">
                A visually appealing website has limited value if potential
                customers cannot discover it when researching relevant
                experiences.
              </p>
              <p className="text-base text-[#CBD5E1] leading-relaxed">
                At Chine Digital, we consider SEO throughout the website
                planning, development and content process.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="hologram-frame rounded-2xl overflow-hidden border border-[#38BDF8]/35 bg-[#081226] shadow-2xl shadow-[#0866FF]/20">
                {!seoAi3dFailed ? (
                  <img
                    src={tourismSeoAi3dImg}
                    alt="Colorful 3D isometric Gold Coast tourism SEO, local search map, compass and AI insights hub"
                    onError={() => setSeoAi3dFailed(true)}
                    className="w-full aspect-[16/10] object-cover block"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] bg-gradient-to-br from-[#0A1D3D] to-[#050C1B] flex items-center justify-center p-8">
                    {render3DIcon(Search, 'cyan', 'lg')}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Local SEO Featured Card with Search Examples */}
            <div className="group nexus-card-active rounded-2xl p-7 lg:p-9 border border-[#38BDF8]/35 bg-[#071226]/85 backdrop-blur-md">
              <div className="flex items-start gap-4 mb-5">
                {render3DIcon(MapPin, 'coral', 'lg')}
                <h3 className="text-xl sm:text-2xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Local SEO for Gold Coast Tourism Operators
                </h3>
              </div>

              <div className="space-y-4 text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Local search visibility is particularly important for
                  businesses offering experiences in specific destinations.
                </p>
                <p>Potential customers may search for terms such as:</p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1 pb-2">
                  {localSearchExamples.map((term) => (
                    <li
                      key={term}
                      className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#091832]/80 border border-white/10 text-sm sm:text-base text-[#E2E8F0]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                      <span>{term}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  These are examples of traveller searches that may be relevant
                  to individual tourism operators, depending on their services.
                </p>
                <p>
                  We help businesses develop website structures and content that
                  target appropriate search intent.
                </p>
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('local-seo')}
                    className={inlineLinkClass}
                  >
                    local SEO Gold Coast services
                  </button>{' '}
                  can support location-focused search strategies.
                </p>
                <p>
                  We also provide{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('google-business-profile')}
                    className={inlineLinkClass}
                  >
                    Google Business Profile optimisation
                  </button>{' '}
                  for eligible businesses seeking to improve the accuracy and
                  presentation of their information across Google Search and
                  Maps.
                </p>
              </div>
            </div>

            {/* SEO Content & Technical SEO Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
                <div className="flex items-start gap-4 mb-4">
                  {render3DIcon(Search, 'cyan')}
                  <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                    SEO-Friendly Tourism Website Content
                  </h3>
                </div>
                <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    Search engines need to understand what your business offers,
                    where it operates and which customer needs its pages
                    address.
                  </p>
                  <p>
                    We recommend clearly organised content with descriptive
                    headings, relevant page titles, useful experience
                    information and logical internal linking.
                  </p>
                  <p>
                    Individual services, tours or accommodation options may
                    benefit from dedicated pages when they offer distinct value
                    to visitors.
                  </p>
                  <p>
                    Destination guides, travel information and frequently asked
                    questions can also support a helpful website content
                    strategy.
                  </p>
                  <p>
                    However, content should be written for genuine customer
                    needs rather than created simply to repeat keywords or
                    generate additional pages.
                  </p>
                </div>
              </div>

              <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
                <div className="flex items-start gap-4 mb-4">
                  {render3DIcon(Code2, 'emerald')}
                  <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                    Technical SEO and Website Structure
                  </h3>
                </div>
                <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    Technical SEO helps search engines discover, understand and
                    index website content.
                  </p>
                  <p>
                    Relevant considerations include crawl accessibility,
                    indexability, canonical URLs, mobile usability, internal
                    links, XML sitemaps and appropriate structured data.
                  </p>
                  <p>
                    We also consider website performance and how content is
                    displayed across different devices.
                  </p>
                  <p>
                    Technical optimisation provides a foundation for search
                    visibility, although rankings depend on multiple factors
                    beyond website development alone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          7. AI SEARCH OPTIMISATION, AEO AND GEO FOR TOURISM WEBSITES
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-4xl mb-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">
                AI Search Optimisation, AEO and GEO{' '}
              </span>
              <span className="text-[#38BDF8]">for Tourism Websites</span>
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              The way travellers research destinations and experiences continues
              to evolve.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Traditional search engines remain important, while AI-powered
              search experiences are providing additional ways for people to
              explore travel options, compare activities and discover
              businesses.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Chine Digital provides{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-search-optimisation')}
                className={inlineLinkClass}
              >
                AI search optimisation services
              </button>{' '}
              alongside traditional SEO.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Our approach considers Answer Engine Optimisation (AEO) and
              Generative Engine Optimisation (GEO) as complementary aspects of a
              broader search visibility strategy.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#A78BFA]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Sparkles, 'violet')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Make Your Tourism Information Easier to Understand
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Clear, accurate and well-organised website content helps
                  customers understand what your business provides.
                </p>
                <p>
                  For example, a tour page should answer practical questions
                  such as:
                </p>
                <p className="p-4 rounded-xl bg-[#071428]/70 border border-[#38BDF8]/25 text-[#E2E8F0] font-medium">
                  What does the tour include? How long does it last? Where does
                  it depart? Is it suitable for children? What should visitors
                  bring? How can customers make a booking?
                </p>
                <p>
                  Providing direct answers improves the usefulness of the page
                  for visitors and helps search systems interpret relevant
                  information.
                </p>
              </div>
            </div>

            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#38BDF8]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Globe, 'royal')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Support Discoverability in AI-Powered Search
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  We focus on established SEO principles that also support AI
                  search discoverability.
                </p>
                <p>
                  These include clear page structure, relevant content, accurate
                  business information, descriptive headings, strong internal
                  linking and technically accessible pages.
                </p>
                <p>
                  Where appropriate, structured data can provide additional
                  context about the business and its content.
                </p>
                <p>
                  No agency can guarantee inclusion in Google AI Overviews or
                  other AI-generated answers. Our objective is to build a
                  credible, useful and technically sound online presence that
                  supports discoverability as search experiences evolve.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          8. DIGITAL MARKETING FOR TOURISM BUSINESSES
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-4xl mb-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">Digital Marketing </span>
              <span className="text-[#38BDF8]">for Tourism Businesses</span>
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              A professional website is an important part of your digital
              presence, but attracting relevant visitors may also require
              ongoing marketing.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Chine Digital offers solutions that connect website development
              with broader customer acquisition strategies.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#FBBF24]/40 transition-all">
              <div className="mb-5">{render3DIcon(Megaphone, 'amber')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Google Ads and Paid Search Campaigns
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('google-ads')}
                    className={inlineLinkClass}
                  >
                    pay-per-click advertising services
                  </button>{' '}
                  can help tourism businesses reach prospective customers
                  searching for relevant activities, accommodation and travel
                  services.
                </p>
                <p>
                  Campaigns can be planned around suitable keywords, geographic
                  targeting, seasonal demand and business objectives.
                </p>
              </div>
            </div>

            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#FB7185]/40 transition-all">
              <div className="mb-5">{render3DIcon(Share2, 'rose')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Social Media Marketing
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Tourism businesses often have engaging photography, videos and
                  customer experiences that are suitable for social media.
                </p>
                <p>
                  Through our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('social-media-marketing')}
                    className={inlineLinkClass}
                  >
                    social media marketing services
                  </button>
                  , we can help businesses develop a more coordinated digital
                  presence.
                </p>
                <p>
                  Website landing pages can support campaigns by directing
                  visitors towards relevant experiences, enquiries and booking
                  opportunities.
                </p>
              </div>
            </div>

            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#38BDF8]/40 transition-all">
              <div className="mb-5">{render3DIcon(Layers, 'cyan')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Dedicated Tourism Landing Pages
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Seasonal promotions, special experiences and targeted
                  advertising campaigns may benefit from dedicated pages.
                </p>
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('landing-page-design')}
                    className={inlineLinkClass}
                  >
                    landing page design services
                  </button>{' '}
                  focus on clear messaging and conversion-oriented layouts.
                </p>
                <p>
                  A dedicated landing page can help connect a specific
                  advertisement or promotion with the information a visitor
                  expects to find.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          9. AI AUTOMATION, CUSTOM SOFTWARE AND MOBILE APPS FOR TOURISM
         ================================================================= */}
      <section className="sb-photo-band relative overflow-hidden py-16 lg:py-24 border-b border-white/10">
        <div
          aria-hidden="true"
          className="sb-photo-band-bg pointer-events-none absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${aiCommandBackdropImg})` }}
        />
        <div
          aria-hidden="true"
          className="sb-photo-band-overlay pointer-events-none absolute inset-0 bg-gradient-to-br from-[#040916]/94 via-[#07152D]/90 to-[#061124]/95"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="max-w-4xl mb-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">
                AI Automation, Custom Software and Mobile Apps{' '}
              </span>
              <span className="text-[#38BDF8]">for Tourism Businesses</span>
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              Some tourism businesses require more than a conventional website.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              As operations expand, managing customer enquiries, reservations,
              administration and communications across multiple systems can
              become increasingly complex.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Chine Digital also provides technology solutions designed around
              specific business workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Tech 1: AI Chatbots */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Bot, 'teal')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  AI Chatbots and Customer Enquiry Assistance
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-chatbot-development')}
                    className={inlineLinkClass}
                  >
                    AI chatbot development services
                  </button>{' '}
                  can support businesses exploring automated responses to common
                  customer questions.
                </p>
                <p>
                  An appropriately configured chatbot may help visitors find
                  information about tour availability, booking procedures,
                  opening hours or general services.
                </p>
                <p>
                  For more complex requests, systems should provide a clear path
                  to human assistance.
                </p>
              </div>
            </div>

            {/* Tech 2: AI Automation */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Workflow, 'royal')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  AI Automation and Business Workflows
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Through our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-automation')}
                    className={inlineLinkClass}
                  >
                    AI automation services
                  </button>
                  , we can explore opportunities to streamline repetitive
                  administrative activities.
                </p>
                <p>
                  Depending on business requirements, this may involve enquiry
                  routing, follow-up workflows, internal notifications or
                  customer information management.
                </p>
              </div>
            </div>

            {/* Tech 3: Custom Software & System Integration */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Cpu, 'amber')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Custom Software and System Integration
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Tourism operators may use separate systems for bookings,
                  customer records, payments and operational management.
                </p>
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('custom-software-development')}
                    className={inlineLinkClass}
                  >
                    custom software development
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('api-integration')}
                    className={inlineLinkClass}
                  >
                    API integration services
                  </button>{' '}
                  can support businesses that require more connected technology.
                </p>
                <p>
                  We assess integration options according to the capabilities
                  and permissions available within existing platforms.
                </p>
              </div>
            </div>

            {/* Tech 4: Mobile App Development */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Smartphone, 'coral')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Mobile App Development
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  For tourism businesses planning a dedicated customer or
                  operational application, Chine Digital also offers{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('mobile-app-development')}
                    className={inlineLinkClass}
                  >
                    mobile app development
                  </button>
                  .
                </p>
                <p>
                  Potential applications include visitor information, customer
                  accounts, booking management and specialised business tools,
                  subject to project requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          10. OUR TOURISM WEBSITE DEVELOPMENT PROCESS
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-3xl mb-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">Our Tourism Website </span>
              <span className="text-[#38BDF8]">Development Process</span>
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              We believe a successful website project starts with understanding
              the business rather than immediately choosing a design.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step) => (
              <div
                key={step.number}
                className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#38BDF8]/40 transition-all flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  {render3DIcon(step.icon, step.variant)}
                  <span className="text-2xl font-extrabold font-['Space_Grotesk'] text-white/15 group-hover:text-[#38BDF8]/40 transition-colors">
                    {step.number}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white font-['Space_Grotesk'] mb-3.5">
                  {step.title}
                </h3>
                <div className="space-y-3">{step.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          11. WHY CHOOSE CHINE DIGITAL FOR TOURISM WEBSITE DESIGN?
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Left Heading Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
                <span className="text-white">Why Choose Chine Digital </span>
                <span className="text-[#38BDF8]">
                  for Tourism Website Design?
                </span>
              </h2>
              <div className="space-y-3.5 text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Choosing a website development company involves more than
                  comparing visual designs.
                </p>
                <p>
                  You need a digital partner that understands your commercial
                  objectives, communicates clearly and recommends technology
                  appropriate to your business.
                </p>
                <p>
                  Chine Digital is a Gold Coast-based web design and digital
                  technology agency established in 2017.
                </p>
                <p>
                  We work with small businesses and growing organisations across
                  the Gold Coast and Australia.
                </p>
                <p>
                  Our services combine website design, custom development,
                  search optimisation, digital marketing, artificial
                  intelligence and software solutions.
                </p>
              </div>
            </div>

            {/* Right 4 Editorial Cards + Closing Link */}
            <div className="lg:col-span-7 space-y-4">
              <div className="group nexus-card rounded-2xl p-6 sm:p-7 border border-white/10">
                <div className="flex items-start gap-4 mb-3">
                  {render3DIcon(Building2, 'cyan')}
                  <h3 className="text-lg sm:text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                    Custom Solutions Built Around Your Business
                  </h3>
                </div>
                <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    We consider your services, customers and operational
                    requirements before recommending a website solution.
                  </p>
                  <p>
                    Our approach is to provide practical functionality rather
                    than unnecessary features that add complexity.
                  </p>
                </div>
              </div>

              <div className="group nexus-card rounded-2xl p-6 sm:p-7 border border-white/10">
                <div className="flex items-start gap-4 mb-3">
                  {render3DIcon(TrendingUp, 'coral')}
                  <h3 className="text-lg sm:text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                    Website Development and Marketing Expertise
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  By combining website development with SEO and digital
                  marketing services, we can consider both the customer
                  experience and how potential customers discover your business
                  online.
                </p>
              </div>

              <div className="group nexus-card rounded-2xl p-6 sm:p-7 border border-white/10">
                <div className="flex items-start gap-4 mb-3">
                  {render3DIcon(Code2, 'violet')}
                  <h3 className="text-lg sm:text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                    Modern Technology and Integration Options
                  </h3>
                </div>
                <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    Our technical capabilities include WordPress, PHP, HTML,
                    CSS, JavaScript, custom software and integration solutions.
                  </p>
                  <p>
                    This allows us to assess different development approaches
                    according to the needs of each project.
                  </p>
                </div>
              </div>

              <div className="group nexus-card rounded-2xl p-6 sm:p-7 border border-white/10">
                <div className="flex items-start gap-4 mb-3">
                  {render3DIcon(MapPin, 'emerald')}
                  <h3 className="text-lg sm:text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                    Gold Coast Focus, Australia-Wide Service
                  </h3>
                </div>
                <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    We understand the importance of local visibility for Gold
                    Coast businesses while also supporting organisations
                    throughout Australia.
                  </p>
                  <p>
                    Whether your tourism business operates locally or serves
                    customers across multiple destinations, we can discuss a
                    solution suited to your audience.
                  </p>
                </div>
              </div>

              <p className="pt-2 text-base text-[#CBD5E1] leading-relaxed">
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
                  website design portfolio
                </button>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          12. TOURISM WEBSITE DESIGN GOLD COAST – FREQUENTLY ASKED QUESTIONS
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-4xl mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">
                Tourism Website Design Gold Coast –{' '}
              </span>
              <span className="text-[#38BDF8]">Frequently Asked Questions</span>
            </h2>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border transition-all ${
                    isOpen
                      ? 'nexus-card-active border-[#38BDF8]/40'
                      : 'nexus-card border-white/10 hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                  >
                    <h3 className="text-base sm:text-lg font-bold text-white font-['Space_Grotesk'] leading-snug">
                      {faq.question}
                    </h3>
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                        isOpen
                          ? 'bg-[#0866FF] border-[#38BDF8]/50 text-white'
                          : 'bg-white/5 border-white/15 text-[#38BDF8]'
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
                    <div className="px-5 sm:px-6 pb-6 pt-0 text-sm sm:text-base text-[#CBD5E1] leading-relaxed border-t border-white/10 mt-1">
                      <div className="pt-4 space-y-3">{faq.body}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          13. FINAL CTA: START YOUR PROJECT WITH CHINE DIGITAL
         ================================================================= */}
      <section className="sb-photo-band relative overflow-hidden py-16 lg:py-24">
        <div
          aria-hidden="true"
          className="sb-photo-band-bg pointer-events-none absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: `url(${tourismCoastlineImg})` }}
        />
        <div
          aria-hidden="true"
          className="sb-photo-band-overlay pointer-events-none absolute inset-0 bg-gradient-to-br from-[#040916]/94 via-[#071630]/90 to-[#061228]/95"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.45rem] font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">
                Professional Tourism Website Design Gold Coast –{' '}
              </span>
              <span className="text-[#38BDF8]">
                Start Your Project with Chine Digital
              </span>
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              <p>
                Your tourism website should do more than provide an online
                introduction to your business.
              </p>
              <p>
                It should communicate your experiences professionally, make
                important information easy to access and provide a clear path
                towards enquiries and bookings.
              </p>
              <p>
                At Chine Digital, we combine custom website design, website
                development, SEO, AI search optimisation, digital marketing and
                modern technology solutions to help tourism businesses create a
                more effective digital presence.
              </p>
              <p>
                Whether you are launching a new tourism business, improving an
                existing website or exploring advanced booking and automation
                features, we can help you plan the next stage of your digital
                development.
              </p>
              <p className="text-white font-semibold">
                Build a tourism website that inspires confidence and makes it
                easier for customers to choose your business.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href="tel:0485921955"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#0B172E]/85 border border-[#38BDF8]/30 text-white hover:border-[#38BDF8] transition-colors text-sm sm:text-base font-medium"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" />
                <span>Phone: 0485 921 955</span>
              </a>
              <a
                href="mailto:admin@chinedigital.com.au"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#0B172E]/85 border border-[#38BDF8]/30 text-white hover:border-[#38BDF8] transition-colors text-sm sm:text-base font-medium"
              >
                <Mail className="w-4 h-4 text-[#38BDF8]" />
                <span>Email: admin@chinedigital.com.au</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#0EA5E9] hover:from-[#1877FF] hover:to-[#38BDF8] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#0866FF]/35 transition-all cursor-pointer"
              >
                <span>Get a Website Design Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#0D1930]/90 hover:bg-[#132547] border border-[#38BDF8]/35 text-white font-semibold text-sm sm:text-base transition-all cursor-pointer"
              >
                <span>Contact Chine Digital</span>
                <ArrowUpRight className="w-4 h-4 text-[#38BDF8]" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
