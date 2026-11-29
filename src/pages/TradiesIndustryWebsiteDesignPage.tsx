import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Code2,
  Cpu,
  Droplets,
  ExternalLink,
  Gauge,
  Globe,
  Hammer,
  HardHat,
  Layers,
  MapPin,
  Megaphone,
  Minus,
  Paintbrush,
  Phone,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trees,
  TrendingUp,
  Users,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react';
import { PageRoute } from '../types';
import tradiesHero3dImg from '../assets/images/tradies-industry-website-design-web-hero-3d.webp';
import tradiesCraftImg from '../assets/images/tradies-industry-website-design-goldcoast-craft.webp';
import tradiesSuite3dImg from '../assets/images/tradies-industry-website-design-3d-trades-suite.webp';
import tradiesSeo3dImg from '../assets/images/tradies-industry-website-design-3d-local-seo-hub.webp';
import tradiesBlueprintBackdropImg from '../assets/images/tradies-industry-website-design-premium-bg-blueprint.webp';
import aiCommandBackdropImg from '../assets/images/services-ai-command-center.webp';

interface TradiesIndustryWebsiteDesignPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx and WebsiteDesignPage.tsx
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';
const GOOGLE_PAGESPEED_URL = 'https://pagespeed.web.dev/';
const GOOGLE_GBP_GUIDELINES_URL =
  'https://support.google.com/business/answer/3038177';

// Colorful tactile 3D glossy icon badge palettes (trades & web engineering themed)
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

export const TradiesIndustryWebsiteDesignPage: React.FC<
  TradiesIndustryWebsiteDesignPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [craftImgFailed, setCraftImgFailed] = useState(false);
  const [suite3dFailed, setSuite3dFailed] = useState(false);
  const [seo3dFailed, setSeo3dFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const scriptId = 'tradies-website-design-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/industries/tradies/#service',
          name: 'Tradies Website Design Gold Coast',
          alternateName: [
            'tradies website design gold coast',
            'tradie website design Gold Coast',
            'plumber website design Gold Coast',
            'electrician website design Gold Coast',
            'builder website design Gold Coast',
          ],
          serviceType:
            'Tradies Website Design, Quote Forms, Local SEO & AI Search Visibility',
          url: 'https://chinedigital.com.au/industries/tradies/',
          description:
            'Custom tradies website design on the Gold Coast. Fast, mobile-friendly websites with SEO, quote forms and lead-focused features. Enquire with Chine Digital.',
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
            'Southport',
            'Surfers Paradise',
            'Broadbeach',
            'Robina',
            'Burleigh Heads',
            'Nerang',
            'Helensvale',
            'Coomera',
            'Upper Coomera',
            'Palm Beach',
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
              name: 'Tradies Website Design Gold Coast',
              item: 'https://chinedigital.com.au/industries/tradies/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How much does a tradie website cost on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "The cost depends on the website's size, design requirements, number of pages and functionality. A straightforward trade business website will generally have different requirements from a custom platform incorporating appointment scheduling, customer management or advanced integrations. Chine Digital can discuss your requirements and prepare a tailored quotation based on the agreed scope of work.",
              },
            },
            {
              '@type': 'Question',
              name: 'What should a professional tradie website include?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A professional tradie website should clearly explain your services, display accurate contact details and make it straightforward for customers to request a quote. Useful features may include mobile-friendly design, individual service pages, genuine project photographs, relevant trade credentials, customer reviews, service area information and enquiry forms. The most appropriate features depend on your trade and customer requirements.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you build websites for plumbers, electricians and builders?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Chine Digital provides website design solutions that can be tailored to plumbers, electricians, builders, carpenters, roofers, painters, landscapers and other trade businesses. The website structure and content are developed according to the services offered and the customers each business wants to reach.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will my tradie website appear on the first page of Google?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "A professionally developed website with relevant content and sound technical foundations can support search visibility. However, Google rankings depend on multiple factors, including competition, website quality, relevance and broader search signals. No reputable agency can guarantee first-page rankings for every keyword. Chine Digital focuses on practical SEO strategies intended to improve your website's opportunities for organic discovery over time.",
              },
            },
            {
              '@type': 'Question',
              name: 'Can my trade business appear in Google AI Overviews?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Google AI Overviews may reference websites that provide relevant, reliable and useful information. Clear service explanations, original content, accurate business details and technically accessible pages can support a website's eligibility for discovery. However, inclusion in AI Overviews is determined by Google's systems and cannot be guaranteed.",
              },
            },
            {
              '@type': 'Question',
              name: 'Do I need a website if I already have a Google Business Profile?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A Google Business Profile and a professional website serve complementary purposes. Your Business Profile can provide important information through Google Search and Maps, while your website offers greater space to explain individual services, showcase projects and answer customer questions. Using both can provide potential customers with a more complete picture of your business.',
              },
            },
            {
              '@type': 'Question',
              name: 'How long does it take to develop a tradie website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Development time varies depending on the number of pages, complexity of the design, availability of content and required functionality. A relatively simple website may require less development time than a customised project involving integrations or specialised features. We discuss the project scope and anticipated delivery schedule before development begins.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I update my website after it launches?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Depending on the platform and agreed development approach, websites can be designed to allow convenient content updates. WordPress is one option for businesses that want to manage service descriptions, photographs and other website information through a content management system. Ongoing maintenance and technical assistance can also be arranged where required.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you improve my existing tradie website instead of building a new one?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. If you already have a website, Chine Digital can review its current design, functionality and technical requirements. Depending on its condition and objectives, improvements may involve updating the layout, refining content, improving mobile usability or undertaking a more comprehensive redesign.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you provide SEO and digital marketing after website launch?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Chine Digital provides SEO, local search optimisation, digital marketing and related services that can support ongoing website visibility. The appropriate marketing approach depends on your trade, service locations, competition and business objectives. Website development and ongoing marketing can be discussed as separate or complementary services.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you connect my website to booking or customer management systems?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Depending on your website platform and the systems involved, integrations may be possible. These can include enquiry management, booking workflows, customer databases and other business applications. We assess the technical requirements and available integration options before recommending a suitable solution.',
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

  const processSteps: {
    number: string;
    title: string;
    icon: React.ComponentType<{ className?: string }>;
    variant: Icon3DVariant;
    body: React.ReactNode;
  }[] = [
    {
      number: '01',
      title: 'Step 1: Understanding Your Trade Business',
      icon: Search,
      variant: 'cyan',
      body: (
        <>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            We begin by discussing your services, target customers, service
            locations and website objectives.
          </p>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            We also consider the types of enquiries you want to attract and
            whether your business has any specific functionality requirements.
          </p>
        </>
      ),
    },
    {
      number: '02',
      title: 'Step 2: Planning the Website Structure',
      icon: Layers,
      variant: 'violet',
      body: (
        <>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            Next, we establish a logical website structure.
          </p>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            This may include a homepage, individual service pages, about page,
            project gallery, service area information, FAQs and contact page.
          </p>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            The structure is planned around your actual services and the
            information potential customers need.
          </p>
        </>
      ),
    },
    {
      number: '03',
      title: 'Step 3: Website Design and Development',
      icon: Code2,
      variant: 'coral',
      body: (
        <>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            We develop a professional website that reflects your brand and
            prioritises usability.
          </p>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            This includes responsive layouts, organised content, clear
            navigation and appropriate enquiry options.
          </p>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            We also consider foundational SEO requirements during development.
          </p>
        </>
      ),
    },
    {
      number: '04',
      title: 'Step 4: Testing and Launch',
      icon: ShieldCheck,
      variant: 'amber',
      body: (
        <>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            Before launch, the website is reviewed for functionality, mobile
            presentation, navigation and important technical requirements.
          </p>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            Contact forms, links and key customer interactions should be tested
            to help identify issues before the website becomes publicly
            available.
          </p>
        </>
      ),
    },
    {
      number: '05',
      title: 'Step 5: Ongoing Website Support',
      icon: Wrench,
      variant: 'emerald',
      body: (
        <>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            After launch, some businesses require ongoing website updates,
            security maintenance, content improvements and performance
            monitoring.
          </p>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            Chine Digital provides{' '}
            <button
              type="button"
              onClick={() => onNavigate('website-maintenance')}
              className={inlineLinkClass}
            >
              website maintenance services
            </button>{' '}
            to support websites as business requirements change.
          </p>
        </>
      ),
    },
  ];

  const faqs: { question: string; paragraphs: string[] }[] = [
    {
      question: 'How much does a tradie website cost on the Gold Coast?',
      paragraphs: [
        "The cost depends on the website's size, design requirements, number of pages and functionality.",
        'A straightforward trade business website will generally have different requirements from a custom platform incorporating appointment scheduling, customer management or advanced integrations.',
        'Chine Digital can discuss your requirements and prepare a tailored quotation based on the agreed scope of work.',
      ],
    },
    {
      question: 'What should a professional tradie website include?',
      paragraphs: [
        'A professional tradie website should clearly explain your services, display accurate contact details and make it straightforward for customers to request a quote.',
        'Useful features may include mobile-friendly design, individual service pages, genuine project photographs, relevant trade credentials, customer reviews, service area information and enquiry forms.',
        'The most appropriate features depend on your trade and customer requirements.',
      ],
    },
    {
      question:
        'Can you build websites for plumbers, electricians and builders?',
      paragraphs: [
        'Yes. Chine Digital provides website design solutions that can be tailored to plumbers, electricians, builders, carpenters, roofers, painters, landscapers and other trade businesses.',
        'The website structure and content are developed according to the services offered and the customers each business wants to reach.',
      ],
    },
    {
      question: 'Will my tradie website appear on the first page of Google?',
      paragraphs: [
        'A professionally developed website with relevant content and sound technical foundations can support search visibility.',
        'However, Google rankings depend on multiple factors, including competition, website quality, relevance and broader search signals.',
        'No reputable agency can guarantee first-page rankings for every keyword.',
        "Chine Digital focuses on practical SEO strategies intended to improve your website's opportunities for organic discovery over time.",
      ],
    },
    {
      question: 'Can my trade business appear in Google AI Overviews?',
      paragraphs: [
        'Google AI Overviews may reference websites that provide relevant, reliable and useful information.',
        "Clear service explanations, original content, accurate business details and technically accessible pages can support a website's eligibility for discovery.",
        "However, inclusion in AI Overviews is determined by Google's systems and cannot be guaranteed.",
      ],
    },
    {
      question:
        'Do I need a website if I already have a Google Business Profile?',
      paragraphs: [
        'A Google Business Profile and a professional website serve complementary purposes.',
        'Your Business Profile can provide important information through Google Search and Maps, while your website offers greater space to explain individual services, showcase projects and answer customer questions.',
        'Using both can provide potential customers with a more complete picture of your business.',
      ],
    },
    {
      question: 'How long does it take to develop a tradie website?',
      paragraphs: [
        'Development time varies depending on the number of pages, complexity of the design, availability of content and required functionality.',
        'A relatively simple website may require less development time than a customised project involving integrations or specialised features.',
        'We discuss the project scope and anticipated delivery schedule before development begins.',
      ],
    },
    {
      question: 'Can I update my website after it launches?',
      paragraphs: [
        'Yes. Depending on the platform and agreed development approach, websites can be designed to allow convenient content updates.',
        'WordPress is one option for businesses that want to manage service descriptions, photographs and other website information through a content management system.',
        'Ongoing maintenance and technical assistance can also be arranged where required.',
      ],
    },
    {
      question:
        'Can you improve my existing tradie website instead of building a new one?',
      paragraphs: [
        'Yes. If you already have a website, Chine Digital can review its current design, functionality and technical requirements.',
        'Depending on its condition and objectives, improvements may involve updating the layout, refining content, improving mobile usability or undertaking a more comprehensive redesign.',
      ],
    },
    {
      question:
        'Do you provide SEO and digital marketing after website launch?',
      paragraphs: [
        'Yes. Chine Digital provides SEO, local search optimisation, digital marketing and related services that can support ongoing website visibility.',
        'The appropriate marketing approach depends on your trade, service locations, competition and business objectives.',
        'Website development and ongoing marketing can be discussed as separate or complementary services.',
      ],
    },
    {
      question:
        'Can you connect my website to booking or customer management systems?',
      paragraphs: [
        'Depending on your website platform and the systems involved, integrations may be possible.',
        'These can include enquiry management, booking workflows, customer databases and other business applications.',
        'We assess the technical requirements and available integration options before recommending a suitable solution.',
      ],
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
          1. HERO SECTION (Architectural Blueprint Backdrop + Dual-Color H2 + 3D Tradies Showcase)
         ================================================================= */}
      <section className="sb-photo-band relative overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-24 border-b border-white/10">
        <div
          aria-hidden="true"
          className="sb-photo-band-bg pointer-events-none absolute inset-0 bg-cover bg-center opacity-50"
          style={{ backgroundImage: `url(${tradiesBlueprintBackdropImg})` }}
        />
        <div
          aria-hidden="true"
          className="sb-photo-band-overlay pointer-events-none absolute inset-0 bg-gradient-to-br from-[#040916]/90 via-[#07152B]/84 to-[#081A36]/92"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full bg-[#F59E0B]/12 blur-[120px]"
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
                  Professional, Mobile-Friendly Websites That Help Tradies{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Attract More Customers and Generate Quality Enquiries
                </span>
              </h2>

              <div className="space-y-4 text-base text-[#CBD5E1] leading-relaxed">
                <p className="text-white font-semibold">
                  Your work speaks for itself. Your website should do the same.
                </p>
                <p>
                  At Chine Digital, we design and develop professional websites
                  for tradies across the Gold Coast, helping local trade
                  businesses showcase their expertise, build customer trust and
                  turn online searches into valuable enquiries.
                </p>
                <p>
                  Whether you&apos;re a plumber, electrician, builder,
                  carpenter, roofer, painter or landscaping contractor, we
                  create custom websites designed around your services,
                  customers and business goals.
                </p>
                <p>
                  From responsive website development and local SEO to Google
                  Business Profile optimisation, AI search visibility and
                  business automation, we provide practical digital solutions
                  that support your growth.
                </p>
                <p className="text-sm font-medium text-[#94A3B8]">
                  Based on the Gold Coast, Queensland | Supporting Trade
                  Businesses Australia-Wide
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#0EA5E9] hover:from-[#1877FF] hover:to-[#38BDF8] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer"
                >
                  <span>Get a Free Website Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="tel:0485921955"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#0D1930]/90 hover:bg-[#132547] border border-[#38BDF8]/35 text-white font-semibold text-sm sm:text-base transition-all"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call 0485 921 955</span>
                </a>
              </div>
            </div>

            {/* Right Colorful 3D Tradies Website Showcase */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-[#0866FF]/25 via-[#F59E0B]/18 to-[#38BDF8]/25 blur-2xl opacity-75"
                />
                <div className="hologram-frame relative rounded-2xl overflow-hidden border border-[#38BDF8]/35 bg-[#081226] shadow-2xl shadow-[#0866FF]/20">
                  {!heroImgFailed ? (
                    <img
                      src={tradiesHero3dImg}
                      alt="Tradies website design Gold Coast laptop and mobile quote interface with colorful 3D trade icons"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full aspect-[16/11] object-cover block"
                    />
                  ) : (
                    <div className="w-full aspect-[16/11] bg-gradient-to-br from-[#0A1D3D] via-[#071429] to-[#050C1B] flex items-center justify-center p-8">
                      {render3DIcon(Wrench, 'amber', 'lg')}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. PROFESSIONAL WEBSITE DESIGN FOR GOLD COAST TRADIES WHO WANT MORE ENQUIRIES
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
                  {!craftImgFailed ? (
                    <img
                      src={tradiesCraftImg}
                      alt="Licensed Gold Coast tradesperson reviewing digital plans on a tablet at a coastal residence"
                      onError={() => setCraftImgFailed(true)}
                      className="w-full aspect-[4/3] object-cover block"
                    />
                  ) : (
                    <div className="w-full aspect-[4/3] bg-gradient-to-br from-[#0A1D3D] to-[#050C1B] flex items-center justify-center p-8">
                      {render3DIcon(HardHat, 'coral', 'lg')}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
                <span className="text-white">
                  Professional Website Design for Gold Coast Tradies{' '}
                </span>
                <span className="text-[#38BDF8]">Who Want More Enquiries</span>
              </h2>

              <div className="space-y-4 text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  A professional tradie website should do more than simply
                  display your business name and contact number. It should
                  clearly communicate your services, demonstrate your
                  experience, establish credibility and make it easy for
                  potential customers to contact you.
                </p>
                <p>
                  When homeowners, property managers and commercial clients need
                  a tradesperson, they often begin by searching online. They
                  want to understand what a business offers, where it operates
                  and whether it appears trustworthy before making an enquiry.
                </p>
                <p>
                  Chine Digital provides custom tradies website design on the
                  Gold Coast, combining modern web development with practical
                  marketing strategies.
                </p>
                <p>
                  We focus on creating websites that answer the questions
                  potential customers are already asking.
                </p>
                <p>
                  A well-structured trade website should explain what work you
                  undertake, which locations you service, how customers can
                  request a quote and what makes your business a suitable
                  choice.
                </p>
                <p>
                  Our approach brings together professional website
                  presentation, mobile usability, clear calls to action and
                  search-friendly content.
                </p>
                <p>
                  For businesses seeking broader digital support, our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('website-design')}
                    className={inlineLinkClass}
                  >
                    website design services on the Gold Coast
                  </button>{' '}
                  provide tailored solutions for businesses at different stages
                  of growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. WHY EVERY TRADE BUSINESS NEEDS A PROFESSIONAL WEBSITE
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-4xl mb-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">
                Why Every Trade Business Needs{' '}
              </span>
              <span className="text-[#38BDF8]">a Professional Website</span>
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              Whether you operate independently or manage a growing team, your
              website can become an important part of your customer acquisition
              strategy.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Social media pages and third-party directories can help customers
              discover your services. However, having your own professional
              website gives you greater control over how your business is
              presented online.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              It provides a central location for your services, contact
              information, project photographs, customer reviews and business
              credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Card 1: Build Trust */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#34D399]/40 transition-all">
              <div className="mb-5">{render3DIcon(ShieldCheck, 'emerald')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Build Trust Before Customers Contact You
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Before requesting a quote, potential customers want
                  reassurance that they are dealing with a legitimate and
                  capable business.
                </p>
                <p>
                  A professionally designed website can communicate that trust
                  through consistent branding, clear service descriptions,
                  genuine customer feedback and relevant business information.
                </p>
                <p>
                  Where applicable, we can help present your ABN, trade licence
                  information, insurance details, professional qualifications
                  and industry memberships.
                </p>
                <p>
                  These details should always be accurate, relevant and
                  supported by genuine credentials.
                </p>
              </div>
            </div>

            {/* Card 2: Request Quotes */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#38BDF8]/40 transition-all">
              <div className="mb-5">{render3DIcon(Phone, 'cyan')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Make It Easy for Customers to Request Quotes
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Customers should not have to search through multiple pages to
                  find your contact information.
                </p>
                <p>
                  We design websites with clear contact buttons, straightforward
                  enquiry forms and intuitive navigation.
                </p>
                <p>
                  Depending on your requirements, your website can include
                  mobile click-to-call buttons, service-specific quote forms,
                  appointment enquiries and options for customers to submit
                  photographs of the work they need completed.
                </p>
                <p>
                  A simpler enquiry process helps reduce unnecessary obstacles
                  between discovering your business and contacting you.
                </p>
              </div>
            </div>

            {/* Card 3: Local Digital Presence */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#F97316]/40 transition-all">
              <div className="mb-5">{render3DIcon(MapPin, 'coral')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Establish a Stronger Local Digital Presence
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  A dedicated website creates opportunities to explain
                  individual services in more detail and target searches
                  relevant to your business.
                </p>
                <p>
                  For example, an electrical contractor may require separate
                  pages for residential electrical work, switchboard upgrades,
                  lighting installations and commercial electrical services.
                </p>
                <p>
                  Similarly, a roofing company may benefit from dedicated
                  content covering roof repairs, restoration and maintenance.
                </p>
                <p>
                  Chine Digital can develop a website structure that reflects
                  your actual services and supports your long-term digital
                  marketing objectives.
                </p>
                <p>
                  Learn more about our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('small-business-website-design')}
                    className={inlineLinkClass}
                  >
                    small business website design services
                  </button>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. CUSTOM WEBSITE DESIGN AND DEVELOPMENT FOR TRADIES
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          {/* Split Header + Colorful 3D Isometric Trade Suite Artwork */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12 lg:mb-14">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
                <span className="text-white">Custom Website Design </span>
                <span className="text-[#38BDF8]">
                  and Development for Tradies
                </span>
              </h2>
              <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
                No two trade businesses operate in exactly the same way.
              </p>
              <p className="text-base text-[#CBD5E1] leading-relaxed">
                An emergency plumbing company may prioritise immediate phone
                enquiries, while a residential builder may require detailed
                project galleries and comprehensive quote forms.
              </p>
              <p className="text-base text-[#CBD5E1] leading-relaxed">
                That is why we approach each website around the services,
                audience and enquiry process of the individual business.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="hologram-frame rounded-2xl overflow-hidden border border-[#38BDF8]/30 bg-[#081226] shadow-2xl shadow-[#0866FF]/15">
                {!suite3dFailed ? (
                  <img
                    src={tradiesSuite3dImg}
                    alt="Colorful 3D isometric tradies website dashboard, mobile quote form and trade service icons"
                    onError={() => setSuite3dFailed(true)}
                    className="w-full aspect-[16/10] object-cover block"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] bg-gradient-to-br from-[#0A1D3D] to-[#050C1B] flex items-center justify-center p-8">
                    {render3DIcon(Layers, 'cyan', 'lg')}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Pillar 1: Mobile-Friendly */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#38BDF8]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Smartphone, 'cyan')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Mobile-Friendly Website Design
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Many customers search for tradespeople using their
                  smartphones.
                </p>
                <p>
                  Your website needs to display clearly, load efficiently and
                  allow customers to contact you without unnecessary steps.
                </p>
                <p>
                  Our responsive website designs are developed to work across
                  mobile phones, tablets, laptops and desktop computers.
                </p>
                <p>
                  We focus on readable text, accessible navigation,
                  appropriately sized images and clear contact actions.
                </p>
              </div>
            </div>

            {/* Pillar 2: Custom WordPress & Dev */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#A78BFA]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Code2, 'violet')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Custom WordPress and Website Development
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Chine Digital provides flexible website development options
                  depending on your business requirements.
                </p>
                <p>
                  These include{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('wordpress-website-development')}
                    className={inlineLinkClass}
                  >
                    WordPress website development
                  </button>{' '}
                  and custom solutions using PHP, HTML, CSS, JavaScript and
                  other modern technologies.
                </p>
                <p>
                  WordPress can be suitable for trade businesses that want to
                  manage service information, publish project updates and
                  maintain their websites through a user-friendly content
                  management system.
                </p>
                <p>
                  Where more specialised functionality is required, our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('website-development')}
                    className={inlineLinkClass}
                  >
                    custom website development services
                  </button>{' '}
                  can support a more tailored approach.
                </p>
              </div>
            </div>

            {/* Pillar 3: Layout & UX */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#F97316]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Layers, 'coral')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Professional Website Layout and User Experience
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  A good website should be straightforward for customers to use.
                </p>
                <p>
                  Our design approach considers how visitors move from the
                  homepage to relevant services, review supporting information
                  and submit enquiries.
                </p>
                <p>
                  We use clear headings, logical page structures, consistent
                  design elements and carefully positioned calls to action.
                </p>
                <p>
                  For more complex projects, our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ui-ux-design')}
                    className={inlineLinkClass}
                  >
                    UI/UX design services
                  </button>{' '}
                  help create a more intuitive website experience.
                </p>
              </div>
            </div>

            {/* Pillar 4: Speed & Performance */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#34D399]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Gauge, 'emerald')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Website Speed and Technical Performance
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Website performance matters for both customer experience and
                  technical SEO.
                </p>
                <p>
                  Unnecessarily large images, excessive scripts and inefficient
                  page layouts can make websites frustrating to use.
                </p>
                <p>
                  We consider practical improvements such as image optimisation,
                  responsive layouts, efficient code, appropriate caching and
                  sensible loading behaviour.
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
                  can also help businesses review and improve existing website
                  performance.
                </p>
                <p>
                  Website performance can be evaluated using tools such as{' '}
                  <a
                    href={GOOGLE_PAGESPEED_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={extLinkClass}
                  >
                    <span>Google PageSpeed Insights</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          5. WEBSITE DESIGN FOR PLUMBERS, ELECTRICIANS, BUILDERS AND OTHER TRADES
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-4xl mb-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">
                Website Design for Plumbers, Electricians,{' '}
              </span>
              <span className="text-[#38BDF8]">Builders and Other Trades</span>
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              Chine Digital provides website design solutions for a wide range
              of trade and service businesses across the Gold Coast.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              We tailor the website structure and functionality to the type of
              services you provide and the customers you want to attract.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Plumbing */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#38BDF8]/40 transition-all">
              <div className="mb-5">{render3DIcon(Droplets, 'cyan')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Plumbing Website Design
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Plumbing businesses often need to communicate their service
                  availability, areas covered and types of plumbing work
                  clearly.
                </p>
                <p>
                  We can develop websites with individual service pages for
                  blocked drains, hot water systems, plumbing repairs,
                  installations and emergency plumbing, where those services are
                  genuinely offered.
                </p>
                <p>
                  Prominent phone buttons and straightforward enquiry forms can
                  help customers contact your business quickly.
                </p>
              </div>
            </div>

            {/* Electrician */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#FBBF24]/40 transition-all">
              <div className="mb-5">{render3DIcon(Zap, 'amber')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Electrician Website Design
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Electrical contractors benefit from websites that explain
                  their services and demonstrate their professional credentials.
                </p>
                <p>
                  A well-organised electrical website can feature residential
                  electrical services, commercial electrical work, lighting
                  installation, switchboard upgrades, safety inspections and
                  other relevant offerings.
                </p>
                <p>
                  Professional photographs, licence information and clearly
                  explained services can help prospective customers evaluate
                  your business.
                </p>
              </div>
            </div>

            {/* Builder & Construction */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#F97316]/40 transition-all">
              <div className="mb-5">{render3DIcon(HardHat, 'coral')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Builder and Construction Website Design
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Building and construction businesses often require a different
                  website approach from emergency trade services.
                </p>
                <p>
                  Potential customers may want to review completed projects,
                  understand the type of construction work offered and learn
                  about the consultation process.
                </p>
                <p>
                  We can develop construction websites with project galleries,
                  detailed service information, company profiles and quote
                  enquiry forms.
                </p>
                <p>
                  Explore our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('industries-construction')}
                    className={inlineLinkClass}
                  >
                    website solutions for the construction industry
                  </button>
                  .
                </p>
              </div>
            </div>

            {/* Roofing, Painting & Carpentry */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#FB7185]/40 transition-all">
              <div className="mb-5">{render3DIcon(Paintbrush, 'rose')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Roofing, Painting and Carpentry Websites
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Roofing companies, painting contractors and carpentry
                  businesses can benefit from websites that visually demonstrate
                  their workmanship.
                </p>
                <p>
                  Project galleries, before-and-after photographs, service
                  descriptions and relevant customer feedback help potential
                  clients understand the type of work undertaken.
                </p>
                <p>
                  We can organise content around your specialisations and
                  provide clear pathways for requesting inspections,
                  consultations or quotations.
                </p>
              </div>
            </div>

            {/* Landscaping & Property Maintenance */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#34D399]/40 transition-all md:col-span-2 lg:col-span-2">
              <div className="mb-5">{render3DIcon(Trees, 'emerald')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Landscaping and Property Maintenance Websites
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Landscapers, fencing contractors, pressure cleaning companies
                  and property maintenance businesses often work across multiple
                  service categories.
                </p>
                <p>
                  We can help organise these offerings into clear website
                  sections so visitors can quickly identify the services
                  relevant to their property.
                </p>
                <p>
                  Where appropriate, booking enquiries, photograph uploads and
                  service-location information can make the initial contact
                  process more convenient.
                </p>
                <p>
                  Chine Digital also provides{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('industries-cleaning')}
                    className={inlineLinkClass}
                  >
                    website solutions for cleaning and related service
                    businesses
                  </button>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          6. SEO-FRIENDLY TRADIE WEBSITES DESIGNED FOR LOCAL SEARCH
         ================================================================= */}
      <section className="sb-photo-band relative overflow-hidden py-16 lg:py-24 border-b border-white/10">
        <div
          aria-hidden="true"
          className="sb-photo-band-bg pointer-events-none absolute inset-0 bg-cover bg-center opacity-45"
          style={{ backgroundImage: `url(${tradiesBlueprintBackdropImg})` }}
        />
        <div
          aria-hidden="true"
          className="sb-photo-band-overlay pointer-events-none absolute inset-0 bg-gradient-to-b from-[#040916]/90 via-[#071429]/88 to-[#050C1B]/94"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
                <span className="text-white">SEO-Friendly Tradie Websites </span>
                <span className="text-[#38BDF8]">
                  Designed for Local Search
                </span>
              </h2>
              <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
                A professional website provides the foundation for digital
                visibility, but its structure and content also need to support
                search engine discovery.
              </p>
              <p className="text-base text-[#CBD5E1] leading-relaxed">
                Chine Digital combines website development with practical search
                engine optimisation strategies to help trade businesses improve
                their online presence.
              </p>
              <p className="text-base text-[#CBD5E1] leading-relaxed">
                Our approach prioritises genuine service relevance, useful
                information, technical accessibility and a clear website
                structure.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="hologram-frame rounded-2xl overflow-hidden border border-[#38BDF8]/35 bg-[#081226] shadow-2xl shadow-[#0866FF]/20">
                {!seo3dFailed ? (
                  <img
                    src={tradiesSeo3dImg}
                    alt="Colorful 3D isometric Gold Coast local SEO map, magnifying glass, AI search orb and booking badge"
                    onError={() => setSeo3dFailed(true)}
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Service-Based SEO Content */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Layers, 'cyan')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Service-Based SEO Content
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Different customers search for different types of trade
                  services.
                </p>
                <p>
                  Rather than relying on one generic page, a trade website may
                  benefit from dedicated pages for its most important offerings.
                </p>
                <p>
                  For example, a plumbing business might need separate
                  information about blocked drains, hot water repairs and
                  general plumbing services.
                </p>
                <p>
                  Each page should provide meaningful information about the
                  relevant service, explain the work involved and guide
                  customers towards the next step.
                </p>
                <p>
                  We focus on natural keyword usage rather than repetitive
                  phrases or unnecessary keyword stuffing.
                </p>
              </div>
            </div>

            {/* Local SEO for Gold Coast Tradies */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(MapPin, 'coral')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Local SEO for Gold Coast Tradies
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Trade businesses often depend on customers within specific
                  geographic areas.
                </p>
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('local-seo')}
                    className={inlineLinkClass}
                  >
                    local SEO services on the Gold Coast
                  </button>{' '}
                  can support businesses seeking greater visibility for relevant
                  local searches.
                </p>
                <p>
                  Depending on your genuine service coverage, this may involve
                  content relating to Southport, Surfers Paradise, Broadbeach,
                  Robina, Burleigh Heads, Nerang, Coomera, Upper Coomera,
                  Helensvale and other Gold Coast locations.
                </p>
                <p>
                  We recommend developing genuinely useful location information
                  rather than creating numerous near-identical suburb pages
                  simply to target keywords.
                </p>
                <p>
                  Your website should accurately explain where your business
                  operates and which services are available in those areas.
                </p>
              </div>
            </div>

            {/* Google Business Profile Optimisation */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Globe, 'emerald')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Google Business Profile Optimisation
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  For eligible local trade businesses, a Google Business Profile
                  can be another important part of their online presence.
                </p>
                <p>
                  A properly maintained profile allows customers to find
                  relevant business details through Google Search and Google
                  Maps.
                </p>
                <p>
                  Chine Digital offers{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('google-business-profile')}
                    className={inlineLinkClass}
                  >
                    Google Business Profile optimisation
                  </button>{' '}
                  to support accurate business information, relevant categories,
                  service details and profile management.
                </p>
                <p>
                  Businesses that travel to customers should also follow
                  Google&apos;s requirements for service-area businesses,
                  including the appropriate display of business addresses.
                </p>
                <p>
                  You can review the{' '}
                  <a
                    href={GOOGLE_GBP_GUIDELINES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={extLinkClass}
                  >
                    <span>official Google Business Profile guidelines</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* Technical SEO and Website Structure */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Code2, 'violet')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Technical SEO and Website Structure
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Technical SEO helps search engines access and understand
                  website content.
                </p>
                <p>
                  Depending on the project, our website development and SEO work
                  can address page titles, meta descriptions, heading hierarchy,
                  descriptive URLs, internal linking, XML sitemaps,
                  crawlability, mobile usability and relevant structured data.
                </p>
                <p>
                  We also consider image optimisation and accessibility so
                  important information remains available to customers and
                  search engines.
                </p>
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('seo')}
                    className={inlineLinkClass}
                  >
                    SEO services on the Gold Coast
                  </button>{' '}
                  can support ongoing search visibility beyond the initial
                  website launch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          7. SEO, AEO AND GEO: PREPARING TRADIE WEBSITES FOR MODERN SEARCH
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-4xl mb-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">SEO, AEO and GEO: </span>
              <span className="text-[#38BDF8]">
                Preparing Tradie Websites for Modern Search
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              Online search continues to evolve.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Customers now discover businesses through traditional search
              results, Google Maps and AI-powered search experiences.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Chine Digital considers these different discovery methods when
              developing digital strategies for trade businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#38BDF8]/40 transition-all">
              <div className="mb-5">{render3DIcon(Search, 'cyan')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Search Engine Optimisation (SEO)
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  SEO focuses on improving a website&apos;s relevance, technical
                  accessibility and ability to attract suitable visitors through
                  organic search.
                </p>
                <p>
                  For trade businesses, this can include service-specific pages,
                  accurate business information, relevant local content and
                  ongoing website improvements.
                </p>
                <p>
                  The objective is to increase opportunities for potential
                  customers to discover your business when searching for the
                  services you provide.
                </p>
              </div>
            </div>

            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#2DD4BF]/40 transition-all">
              <div className="mb-5">{render3DIcon(Sparkles, 'teal')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Answer Engine Optimisation (AEO)
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Answer Engine Optimisation focuses on making business
                  information clear, useful and easy for search systems to
                  interpret.
                </p>
                <p>
                  For a trade website, this may involve answering practical
                  customer questions about services, quote requests, service
                  areas, qualifications and booking processes.
                </p>
                <p>
                  We recommend direct, informative answers supported by accurate
                  business information rather than vague promotional statements.
                </p>
              </div>
            </div>

            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#A78BFA]/40 transition-all">
              <div className="mb-5">{render3DIcon(TrendingUp, 'violet')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Generative Engine Optimisation (GEO)
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Generative Engine Optimisation refers to approaches intended
                  to improve a business&apos;s visibility and representation in
                  AI-generated search responses.
                </p>
                <p>
                  For trade businesses, a practical strategy begins with useful,
                  original website content, consistent business details, clearly
                  explained services and evidence of genuine experience.
                </p>
                <p>
                  Google&apos;s AI search features continue to rely on
                  established search quality and technical principles.
                </p>
                <p>
                  There is no guaranteed method for securing an AI Overview
                  mention, and specialised AI markup is not required for
                  inclusion.
                </p>
                <p>
                  Chine Digital&apos;s{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-search-optimisation')}
                    className={inlineLinkClass}
                  >
                    AI search optimisation services
                  </button>{' '}
                  help businesses develop a considered approach to both
                  traditional and emerging search experiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          8. MORE THAN WEBSITE DESIGN: DIGITAL MARKETING FOR TRADE BUSINESSES
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-4xl mb-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">More Than Website Design: </span>
              <span className="text-[#38BDF8]">
                Digital Marketing for Trade Businesses
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              A professional website is an important starting point, but some
              businesses also require ongoing marketing support.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Chine Digital provides digital services that can work alongside
              your website to support customer acquisition and business
              development.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#FBBF24]/40 transition-all">
              <div className="mb-5">{render3DIcon(Megaphone, 'amber')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Google Ads and Lead Generation
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Search advertising can help trade businesses reach potential
                  customers who are actively looking for particular services.
                </p>
                <p>
                  For example, a roofing contractor may want to promote roof
                  repair enquiries, while a builder may focus on renovation
                  consultations.
                </p>
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('google-ads')}
                    className={inlineLinkClass}
                  >
                    pay-per-click advertising services
                  </button>{' '}
                  can support campaigns based on suitable keywords, geographic
                  targeting and defined business objectives.
                </p>
                <p>
                  Clear landing pages, relevant advertising messages and
                  conversion tracking are important components of an effective
                  campaign.
                </p>
              </div>
            </div>

            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#FB7185]/40 transition-all">
              <div className="mb-5">{render3DIcon(TrendingUp, 'rose')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Digital Marketing Strategy
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Businesses may benefit from combining organic search, paid
                  advertising and other marketing channels.
                </p>
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('digital-marketing')}
                    className={inlineLinkClass}
                  >
                    digital marketing services
                  </button>{' '}
                  can support a coordinated approach based on your services,
                  target customers and available budget.
                </p>
                <p>
                  We focus on creating a practical connection between how
                  customers discover your business and how they enquire about
                  your services.
                </p>
              </div>
            </div>

            <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#38BDF8]/40 transition-all">
              <div className="mb-5">{render3DIcon(Layers, 'cyan')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Dedicated Landing Pages
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  For businesses running targeted advertising campaigns,
                  dedicated landing pages can provide a more focused experience
                  than sending every visitor to a general homepage.
                </p>
                <p>
                  A landing page may concentrate on a particular trade service,
                  explain the offer and provide a straightforward enquiry
                  process.
                </p>
                <p>
                  Explore our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('landing-page-design')}
                    className={inlineLinkClass}
                  >
                    landing page design services
                  </button>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          9. AI AUTOMATION AND SMART BUSINESS SOLUTIONS FOR TRADIES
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
              <span className="text-white">AI Automation and </span>
              <span className="text-[#38BDF8]">
                Smart Business Solutions for Tradies
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              Running a trade business involves more than completing work on
              site.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Customer enquiries, quotations, scheduling, administration and
              follow-ups can require considerable time.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Depending on your operations and existing systems, digital
              automation may help simplify certain repetitive tasks.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Chine Digital provides{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-automation')}
                className={inlineLinkClass}
              >
                AI automation solutions
              </button>{' '}
              and business technology services that can be tailored to practical
              business requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="group nexus-card rounded-2xl p-7 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
              <div className="mb-5">{render3DIcon(Workflow, 'teal')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Automated Customer Enquiry Workflows
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  A website enquiry form can potentially connect with internal
                  systems to help organise incoming requests.
                </p>
                <p>
                  Depending on your requirements, this could include sending
                  enquiry notifications, recording customer details,
                  categorising requests or creating follow-up tasks.
                </p>
                <p>
                  These functions can help make the enquiry process more
                  organised, particularly when your team is working on site.
                </p>
              </div>
            </div>

            <div className="group nexus-card rounded-2xl p-7 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
              <div className="mb-5">{render3DIcon(Users, 'royal')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                CRM and Customer Management
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  For growing trade businesses, keeping customer details and job
                  enquiries organised becomes increasingly important.
                </p>
                <p>
                  Chine Digital offers{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('crm-software-development')}
                    className={inlineLinkClass}
                  >
                    CRM software development
                  </button>{' '}
                  and tailored integrations that can help businesses manage
                  customer information and internal workflows.
                </p>
              </div>
            </div>

            <div className="group nexus-card rounded-2xl p-7 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
              <div className="mb-5">{render3DIcon(Cpu, 'amber')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Custom Software and Mobile Applications
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Some trade businesses require capabilities beyond a standard
                  website.
                </p>
                <p>
                  This may include specialised job management, customer portals,
                  internal reporting tools or integration with existing business
                  applications.
                </p>
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('custom-software-development')}
                    className={inlineLinkClass}
                  >
                    custom software development services
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('mobile-app-development')}
                    className={inlineLinkClass}
                  >
                    mobile app development
                  </button>{' '}
                  solutions can be considered where these capabilities align
                  with your operational requirements.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-8 text-base text-[#CBD5E1] leading-relaxed max-w-4xl">
            Not every trade business needs advanced software or AI automation.
            We focus on understanding the actual requirement before recommending
            a suitable solution.
          </p>
        </div>
      </section>

      {/* =================================================================
          10. WHY CHOOSE CHINE DIGITAL FOR TRADIES WEBSITE DESIGN?
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Left Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
                <span className="text-white">Why Choose Chine Digital </span>
                <span className="text-[#38BDF8]">
                  for Tradies Website Design?
                </span>
              </h2>
              <div className="space-y-3.5 text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Choosing a website design agency involves more than comparing
                  visual designs.
                </p>
                <p>
                  Your website is an investment in how customers discover,
                  understand and contact your business.
                </p>
                <p>
                  Chine Digital combines website development expertise with
                  digital marketing knowledge and modern business technology
                  solutions.
                </p>
              </div>
            </div>

            {/* Right 4 Cards + Closing Link */}
            <div className="lg:col-span-7 space-y-4">
              <div className="group nexus-card rounded-2xl p-6 sm:p-7 border border-white/10">
                <div className="flex items-start gap-4 mb-3">
                  {render3DIcon(MapPin, 'coral')}
                  <h3 className="text-lg sm:text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                    Gold Coast-Based Digital Agency
                  </h3>
                </div>
                <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    Established in 2017, Chine Digital is a Gold Coast-based
                    digital agency providing website design, development and
                    digital technology services.
                  </p>
                  <p>
                    We primarily support local businesses across the Gold Coast
                    and surrounding areas, while also working with businesses
                    throughout Australia.
                  </p>
                  <p>
                    Our understanding of local service-based marketing helps us
                    develop website strategies that reflect the needs of
                    customers searching for trade services.
                  </p>
                </div>
              </div>

              <div className="group nexus-card rounded-2xl p-6 sm:p-7 border border-white/10">
                <div className="flex items-start gap-4 mb-3">
                  {render3DIcon(Hammer, 'cyan')}
                  <h3 className="text-lg sm:text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                    Custom Solutions Based on Your Business
                  </h3>
                </div>
                <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    We recognise that a sole trader and a larger contracting
                    company may have very different website requirements.
                  </p>
                  <p>
                    Our approach begins with your services, target market,
                    existing digital presence and business objectives.
                  </p>
                  <p>
                    We then recommend a suitable website structure and
                    functionality.
                  </p>
                  <p>
                    This may involve a straightforward professional website or a
                    more customised digital solution.
                  </p>
                </div>
              </div>

              <div className="group nexus-card rounded-2xl p-6 sm:p-7 border border-white/10">
                <div className="flex items-start gap-4 mb-3">
                  {render3DIcon(Code2, 'violet')}
                  <h3 className="text-lg sm:text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                    Website Development and Marketing Expertise
                  </h3>
                </div>
                <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>Our services extend beyond website presentation.</p>
                  <p>
                    With experience in PHP, HTML, CSS, JavaScript, WordPress and
                    other web technologies, we can consider both the technical
                    and marketing requirements of your website.
                  </p>
                  <p>
                    We also provide SEO, digital marketing, AI search
                    optimisation and automation services for businesses seeking
                    additional capabilities.
                  </p>
                </div>
              </div>

              <div className="group nexus-card rounded-2xl p-6 sm:p-7 border border-white/10">
                <div className="flex items-start gap-4 mb-3">
                  {render3DIcon(Bot, 'emerald')}
                  <h3 className="text-lg sm:text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                    Clear Communication and Practical Recommendations
                  </h3>
                </div>
                <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    We believe business owners should understand what their
                    digital investment involves.
                  </p>
                  <p>
                    Our approach prioritises discussing your requirements,
                    explaining suitable options and defining the agreed project
                    scope.
                  </p>
                  <p>
                    We focus on practical solutions relevant to your business
                    rather than adding unnecessary features.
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
                </button>{' '}
                to review examples of our digital work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          11. OUR TRADIE WEBSITE DESIGN PROCESS
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-3xl mb-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">Our Tradie Website </span>
              <span className="text-[#38BDF8]">Design Process</span>
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              A structured development process helps ensure your website
              reflects your business and provides customers with the information
              they need.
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
          12. WEBSITE REDESIGN FOR ESTABLISHED TRADE BUSINESSES
         ================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="group nexus-card-active rounded-3xl p-8 sm:p-10 lg:p-12 border border-[#38BDF8]/30">
            <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-10">
              <div className="shrink-0">
                {render3DIcon(RefreshCw, 'amber', 'lg')}
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
                  <span className="text-white">Website Redesign for </span>
                  <span className="text-[#38BDF8]">
                    Established Trade Businesses
                  </span>
                </h2>
                <div className="space-y-3.5 text-base text-[#CBD5E1] leading-relaxed max-w-4xl">
                  <p className="text-white font-semibold">
                    Already have a website but feel it no longer represents your
                    business?
                  </p>
                  <p>
                    An outdated layout, confusing navigation or poor mobile
                    experience can make it harder for customers to find the
                    information they need.
                  </p>
                  <p>
                    A redesign may help improve the presentation of your
                    services, simplify enquiries and address technical
                    limitations.
                  </p>
                  <p>
                    We can review your existing website and discuss
                    opportunities to improve its design, functionality, content
                    and search foundations.
                  </p>
                  <p>
                    Where an established website already attracts organic
                    traffic, preserving valuable URLs and implementing
                    appropriate redirects are important considerations.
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
                    can support businesses looking to modernise their digital
                    presence without overlooking existing search visibility.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          13. GOLD COAST TRADIE WEBSITE DESIGN WITH AUSTRALIA-WIDE SERVICE
         ================================================================= */}
      <section className="sb-photo-band relative overflow-hidden py-16 lg:py-24 border-b border-white/10">
        <div
          aria-hidden="true"
          className="sb-photo-band-bg pointer-events-none absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${tradiesCraftImg})` }}
        />
        <div
          aria-hidden="true"
          className="sb-photo-band-overlay pointer-events-none absolute inset-0 bg-gradient-to-br from-[#040916]/94 via-[#071630]/90 to-[#061228]/95"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="max-w-4xl space-y-5">
            <div className="inline-block">
              {render3DIcon(MapPin, 'royal', 'lg')}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">
                Gold Coast Tradie Website Design{' '}
              </span>
              <span className="text-[#38BDF8]">With Australia-Wide Service</span>
            </h2>
            <div className="space-y-4 text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              <p>
                Chine Digital is based on the Gold Coast, Queensland, and
                provides website design and digital technology services for
                trade businesses throughout the region.
              </p>
              <p>
                Our primary focus includes businesses serving Southport, Surfers
                Paradise, Broadbeach, Robina, Burleigh Heads, Nerang,
                Helensvale, Coomera, Upper Coomera, Palm Beach and surrounding
                Gold Coast areas.
              </p>
              <p>We also work with businesses across Australia.</p>
              <p>
                Whether you operate a small local trade business or manage
                services across several regions, we can discuss a website
                solution suited to your actual operating locations and business
                requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          14. FREQUENTLY ASKED QUESTIONS - TRADIES WEBSITE DESIGN
         ================================================================= */}
      <section className="py-16 lg:py-24">
        <div className={SITE_CONTAINER}>
          <div className="max-w-4xl mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">Frequently Asked Questions - </span>
              <span className="text-[#38BDF8]">Tradies Website Design</span>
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
                      <div className="pt-4 space-y-3">
                        {faq.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
