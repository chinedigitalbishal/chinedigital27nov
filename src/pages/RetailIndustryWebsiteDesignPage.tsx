import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Building2,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Gauge,
  Gift,
  Globe,
  Laptop,
  Layers,
  Mail,
  MapPin,
  Megaphone,
  Minus,
  MousePointerClick,
  PackageCheck,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sofa,
  Sparkles,
  Store,
  TrendingUp,
  Workflow,
  Wrench,
} from 'lucide-react';
import { PageRoute } from '../types';
import retailHero3dImg from '../assets/images/retail-industry-website-design-web-hero-3d.webp';
import retailBoutiqueImg from '../assets/images/retail-industry-website-design-boutique-goldcoast.webp';
import retailEcommerce3dImg from '../assets/images/retail-industry-website-design-3d-ecommerce-suite.webp';
import retailSeoGrowth3dImg from '../assets/images/retail-industry-website-design-3d-seo-growth-hub.webp';
import retailPrismBackdropImg from '../assets/images/retail-industry-website-design-premium-bg-prism.webp';
import ecommerceMetaverseBackdropImg from '../assets/images/services-ecommerce-metaverse.webp';

interface RetailIndustryWebsiteDesignPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx and WebsiteDesignPage.tsx
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';
const ACCC_SELLING_ONLINE_URL =
  'https://www.accc.gov.au/business/selling-products-and-services/selling-online';
const GOOGLE_ECOMMERCE_SEO_URL =
  'https://developers.google.com/search/docs/specialty/ecommerce';

// Colorful tactile 3D glossy icon badge palettes (retail & E-commerce themed)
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

export const RetailIndustryWebsiteDesignPage: React.FC<
  RetailIndustryWebsiteDesignPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [boutiqueImgFailed, setBoutiqueImgFailed] = useState(false);
  const [ecommerce3dFailed, setEcommerce3dFailed] = useState(false);
  const [seoGrowth3dFailed, setSeoGrowth3dFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const scriptId = 'retail-website-design-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/industries/retail/#service',
          name: 'Retail Website Design Gold Coast',
          alternateName: [
            'retail website design gold coast',
            'Shopify website design Gold Coast',
            'WooCommerce retail websites',
            'E-commerce website design Gold Coast',
          ],
          serviceType:
            'Retail Website Design, Shopify, WooCommerce, E-commerce SEO & AI Search Optimisation',
          url: 'https://chinedigital.com.au/industries/retail/',
          description:
            'Custom retail website design on the Gold Coast. Shopify, WooCommerce, SEO-ready online stores and professional retail websites. Contact Chine Digital.',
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
            'Mermaid Beach',
            'Burleigh Heads',
            'Robina',
            'Varsity Lakes',
            'Nerang',
            'Carrara',
            'Helensvale',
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
              name: 'Retail Website Design Gold Coast',
              item: 'https://chinedigital.com.au/industries/retail/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How much does retail website design cost on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Retail website design costs depend on the size of your website, number of products, required functionality, selected platform and any custom integrations. A straightforward retail business website will generally have different development requirements from a comprehensive E-commerce store. Contact Chine Digital to discuss your project and request a tailored quotation.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you build a website for my physical retail store?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Retail businesses do not necessarily need a complete online shopping system. We can design professional websites that showcase products, provide store information, display opening hours and encourage customers to visit or make an enquiry. Online purchasing functionality can also be considered if your business needs it.',
              },
            },
            {
              '@type': 'Question',
              name: 'Which platform is better for a retail website: Shopify or WooCommerce?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The most suitable platform depends on your business requirements. Shopify offers a hosted E-commerce environment with established online selling tools. WooCommerce provides flexible E-commerce functionality within WordPress. We consider product complexity, management preferences, integrations, ongoing costs and future requirements before recommending an approach.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will my retail website be mobile-friendly?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Responsive design is an important part of our website development approach. We design websites to accommodate mobile phones, tablets and desktop screens while considering navigation, readability and customer interactions.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you help my retail website appear on Google?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We provide SEO services and can help establish a search-friendly website foundation. Our approach may include technical SEO, relevant page content, internal linking, local SEO and E-commerce optimisation. However, Google rankings depend on competition and other factors, and no agency can guarantee a particular search position.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can my retail website appear in Google AI Overviews?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Google determines which sources appear in AI Overviews based on its own systems. A useful, technically accessible website with original content, clear business information and relevant answers to customer questions can support eligibility for search discovery. Chine Digital can help retailers improve their website's SEO and AI search readiness, but inclusion in AI-generated results cannot be guaranteed.",
              },
            },
            {
              '@type': 'Question',
              name: 'Can you connect my retail website with inventory or accounting software?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Depending on the software involved, suitable integrations may be possible. We can review your existing systems, available integration methods and operational requirements before recommending a solution.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you offer retail website maintenance and digital marketing?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Chine Digital provides complementary website maintenance, SEO, digital marketing and technology services. These services can help businesses manage their digital presence and plan future improvements after their website launches.',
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

  const ecommerceCapabilities: string[] = [
    'Organised product categories and searchable catalogues.',
    'Detailed product descriptions and image galleries.',
    'Product variations, including sizes, colours and styles.',
    'Shopping cart functionality and secure payment gateway integrations.',
    'Customer accounts and order management.',
    'Delivery, shipping and local collection options.',
    'Promotional offers and discount codes.',
    'Mobile-friendly product pages and checkout experiences.',
  ];

  const retailStoreTypes: {
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    variant: Icon3DVariant;
  }[] = [
    {
      title: 'Fashion and clothing retailers',
      description:
        'Product collections, size variations, promotional campaigns and mobile shopping experiences.',
      icon: Shirt,
      variant: 'coral',
    },
    {
      title: 'Furniture and homewares stores',
      description:
        'Detailed catalogues, product specifications, image galleries and delivery information.',
      icon: Sofa,
      variant: 'amber',
    },
    {
      title: 'Beauty and lifestyle retailers',
      description:
        'Visually engaging storefronts, organised collections and consistent brand presentation.',
      icon: Sparkles,
      variant: 'rose',
    },
    {
      title: 'Electronics and speciality stores',
      description:
        'Detailed product information, specifications, comparisons and customer enquiries.',
      icon: Laptop,
      variant: 'cyan',
    },
    {
      title: 'Gift shops and independent boutiques',
      description:
        'Distinctive website design, seasonal collections and opportunities to promote local shopping.',
      icon: Gift,
      variant: 'violet',
    },
    {
      title: 'Multi-location and growing retailers',
      description:
        'Structured store information, scalable catalogues and suitable operational integrations.',
      icon: Building2,
      variant: 'emerald',
    },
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
      title: '1. Business Discovery and Planning',
      icon: Search,
      variant: 'cyan',
      body: (
        <>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            We begin by understanding your retail business, products, customers
            and website objectives.
          </p>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            This helps establish the appropriate website structure,
            functionality and development requirements.
          </p>
        </>
      ),
    },
    {
      number: '02',
      title: '2. Website Design and User Experience',
      icon: Layers,
      variant: 'violet',
      body: (
        <>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            We plan a professional design that reflects your brand while making
            it easy for customers to navigate products and important
            information.
          </p>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            Considerations include mobile usability, page layouts, product
            presentation and calls to action.
          </p>
        </>
      ),
    },
    {
      number: '03',
      title: '3. Development and Testing',
      icon: Code2,
      variant: 'coral',
      body: (
        <>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            We develop the agreed website functionality and test important user
            journeys, responsive layouts and integrations.
          </p>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            For online stores, testing may include product navigation, shopping
            cart behaviour and checkout processes.
          </p>
        </>
      ),
    },
    {
      number: '04',
      title: '4. Launch and Ongoing Improvement',
      icon: Wrench,
      variant: 'emerald',
      body: (
        <>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            After launch, ongoing website management can support performance,
            functionality and changing business requirements.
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
            provide an option for businesses seeking continued technical
            assistance.
          </p>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            We can also discuss future SEO, marketing and functionality
            improvements as your retail business develops.
          </p>
        </>
      ),
    },
  ];

  const faqs: { question: string; paragraphs: string[] }[] = [
    {
      question: 'How much does retail website design cost on the Gold Coast?',
      paragraphs: [
        'Retail website design costs depend on the size of your website, number of products, required functionality, selected platform and any custom integrations.',
        'A straightforward retail business website will generally have different development requirements from a comprehensive E-commerce store.',
        'Contact Chine Digital to discuss your project and request a tailored quotation.',
      ],
    },
    {
      question: 'Can you build a website for my physical retail store?',
      paragraphs: [
        'Yes. Retail businesses do not necessarily need a complete online shopping system.',
        'We can design professional websites that showcase products, provide store information, display opening hours and encourage customers to visit or make an enquiry.',
        'Online purchasing functionality can also be considered if your business needs it.',
      ],
    },
    {
      question:
        'Which platform is better for a retail website: Shopify or WooCommerce?',
      paragraphs: [
        'The most suitable platform depends on your business requirements.',
        'Shopify offers a hosted E-commerce environment with established online selling tools.',
        'WooCommerce provides flexible E-commerce functionality within WordPress.',
        'We consider product complexity, management preferences, integrations, ongoing costs and future requirements before recommending an approach.',
      ],
    },
    {
      question: 'Will my retail website be mobile-friendly?',
      paragraphs: [
        'Responsive design is an important part of our website development approach.',
        'We design websites to accommodate mobile phones, tablets and desktop screens while considering navigation, readability and customer interactions.',
      ],
    },
    {
      question: 'Can you help my retail website appear on Google?',
      paragraphs: [
        'Yes. We provide SEO services and can help establish a search-friendly website foundation.',
        'Our approach may include technical SEO, relevant page content, internal linking, local SEO and E-commerce optimisation.',
        'However, Google rankings depend on competition and other factors, and no agency can guarantee a particular search position.',
      ],
    },
    {
      question: 'Can my retail website appear in Google AI Overviews?',
      paragraphs: [
        'Google determines which sources appear in AI Overviews based on its own systems.',
        'A useful, technically accessible website with original content, clear business information and relevant answers to customer questions can support eligibility for search discovery.',
        "Chine Digital can help retailers improve their website's SEO and AI search readiness, but inclusion in AI-generated results cannot be guaranteed.",
      ],
    },
    {
      question:
        'Can you connect my retail website with inventory or accounting software?',
      paragraphs: [
        'Depending on the software involved, suitable integrations may be possible.',
        'We can review your existing systems, available integration methods and operational requirements before recommending a solution.',
      ],
    },
    {
      question:
        'Do you offer retail website maintenance and digital marketing?',
      paragraphs: [
        'Yes. Chine Digital provides complementary website maintenance, SEO, digital marketing and technology services.',
        'These services can help businesses manage their digital presence and plan future improvements after their website launches.',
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
          1. HERO SECTION (Premium Prism Backdrop + Dual-Color H2 + 3D Retail Showcase)
         ================================================================= */}
      <section className="sb-photo-band relative overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-24 border-b border-white/10">
        <div
          aria-hidden="true"
          className="sb-photo-band-bg pointer-events-none absolute inset-0 bg-cover bg-center opacity-45"
          style={{ backgroundImage: `url(${retailPrismBackdropImg})` }}
        />
        <div
          aria-hidden="true"
          className="sb-photo-band-overlay pointer-events-none absolute inset-0 bg-gradient-to-br from-[#040916]/90 via-[#07152B]/84 to-[#081A36]/92"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full bg-[#F97316]/12 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-[460px] h-[460px] rounded-full bg-[#38BDF8]/14 blur-[120px]"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold font-['Space_Grotesk'] leading-[1.16] tracking-tight">
                <span className="text-white">
                  Professional Retail Websites Designed to Attract Shoppers,{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Build Trust and Support Business Growth
                </span>
              </h2>

              <div className="space-y-4 text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Transform your retail business with professional website
                  design and E-commerce development from Chine Digital, a Gold
                  Coast-based digital agency.
                </p>
                <p>
                  We design and develop modern, mobile-friendly retail websites
                  that showcase your products, strengthen your brand and make it
                  easier for customers to connect with your business.
                </p>
                <p>
                  Whether you operate a local boutique, independent shop,
                  speciality retail business or growing online store, we deliver
                  tailored digital solutions that bring together attractive
                  design, practical functionality and long-term marketing
                  opportunities.
                </p>
                <p>
                  From custom websites and Shopify stores to search engine
                  optimisation (SEO), AI search optimisation and business
                  automation, Chine Digital helps retailers establish a stronger
                  digital presence.
                </p>
                <p className="text-white font-semibold">
                  Looking to launch a new retail website or improve your
                  existing online store?
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#0EA5E9] hover:from-[#1877FF] hover:to-[#38BDF8] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer"
                >
                  <span>Get a Retail Website Quote</span>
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

            {/* Right Colorful 3D Retail Website Showcase */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-[#0866FF]/25 via-[#F97316]/15 to-[#38BDF8]/25 blur-2xl opacity-75"
                />
                <div className="hologram-frame relative rounded-2xl overflow-hidden border border-[#38BDF8]/35 bg-[#081226] shadow-2xl shadow-[#0866FF]/20">
                  {!heroImgFailed ? (
                    <img
                      src={retailHero3dImg}
                      alt="Retail website design Gold Coast desktop and mobile online storefront with colorful 3D shopping elements"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full aspect-[16/11] object-cover block"
                    />
                  ) : (
                    <div className="w-full aspect-[16/11] bg-gradient-to-br from-[#0A1D3D] via-[#071429] to-[#050C1B] flex items-center justify-center p-8">
                      {render3DIcon(ShoppingBag, 'coral', 'lg')}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. PROFESSIONAL RETAIL WEBSITE DESIGN SERVICES FOR GOLD COAST BUSINESSES
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-[26px] bg-gradient-to-br from-[#38BDF8]/20 via-transparent to-[#F59E0B]/15 blur-xl"
                />
                <div className="hologram-frame relative rounded-2xl overflow-hidden border border-white/15 bg-[#081226] shadow-2xl">
                  {!boutiqueImgFailed ? (
                    <img
                      src={retailBoutiqueImg}
                      alt="Modern Gold Coast retail boutique interior displaying apparel, homewares and lifestyle products"
                      onError={() => setBoutiqueImgFailed(true)}
                      className="w-full aspect-[4/3] object-cover block"
                    />
                  ) : (
                    <div className="w-full aspect-[4/3] bg-gradient-to-br from-[#0A1D3D] to-[#050C1B] flex items-center justify-center p-8">
                      {render3DIcon(Store, 'amber', 'lg')}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
                <span className="text-white">
                  Professional Retail Website Design Services{' '}
                </span>
                <span className="text-[#38BDF8]">
                  for Gold Coast Businesses
                </span>
              </h2>

              <div className="space-y-4 text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  A successful retail website needs to do more than look
                  attractive. It should help potential customers discover your
                  business, explore your products, understand what makes your
                  store different and take the next step towards purchasing.
                </p>
                <p>
                  At Chine Digital, we provide retail website design services on
                  the Gold Coast for businesses that want a professional online
                  presence and a practical platform for future growth.
                </p>
                <p>
                  Our approach combines custom website design, responsive
                  development, user experience (UX), E-commerce functionality and
                  search-friendly website architecture.
                </p>
                <p>
                  We understand that different retailers have different
                  requirements. A fashion boutique may need product variations
                  and size guides, while a furniture retailer may require
                  detailed product galleries, delivery information and customer
                  enquiries. A local speciality store may benefit from a product
                  catalogue that encourages customers to visit its physical
                  location.
                </p>
                <p>
                  Rather than applying the same design to every business, we
                  focus on your products, customers, brand identity and
                  operational requirements.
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
                  to see how we approach professional business websites.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. RETAIL WEBSITE DESIGN SOLUTIONS TAILORED TO YOUR BUSINESS
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          {/* Intro + Colorful 3D Isometric Retail Suite Artwork */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12 lg:mb-14">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
                <span className="text-white">
                  Retail Website Design Solutions{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Tailored to Your Business
                </span>
              </h2>
              <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
                We provide flexible retail website development solutions for new
                businesses, established retailers and growing E-commerce brands.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="hologram-frame rounded-2xl overflow-hidden border border-[#38BDF8]/30 bg-[#081226] shadow-2xl shadow-[#0866FF]/15">
                {!ecommerce3dFailed ? (
                  <img
                    src={retailEcommerce3dImg}
                    alt="Colorful 3D isometric retail E-commerce storefront and mobile shopping experience illustration"
                    onError={() => setEcommerce3dFailed(true)}
                    className="w-full aspect-[16/10] object-cover block"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] bg-gradient-to-br from-[#0A1D3D] to-[#050C1B] flex items-center justify-center p-8">
                    {render3DIcon(ShoppingCart, 'cyan', 'lg')}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 5 Solution Cards — Single-Color H3s + Colorful 3D Icon Tiles */}
          <div className="space-y-6">
            {/* Solution 1: Custom Retail Website Design */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-9 border border-white/10 hover:border-[#38BDF8]/40 transition-all">
              <div className="flex items-start gap-4 mb-5">
                {render3DIcon(Layers, 'cyan', 'lg')}
                <h3 className="text-xl sm:text-2xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Custom Retail Website Design
                </h3>
              </div>
              <div className="space-y-3.5 text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Your website should represent your business professionally and
                  make a strong first impression.
                </p>
                <p>
                  Our custom retail website design services focus on clear
                  navigation, engaging layouts, consistent branding and
                  strategically positioned calls to action.
                </p>
                <p>
                  We consider how customers browse your products, access store
                  information and move from initial interest to making an
                  enquiry or purchase.
                </p>
                <p>
                  Whether you need a simple retail business website or a more
                  advanced digital platform, our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('website-development')}
                    className={inlineLinkClass}
                  >
                    custom website development services
                  </button>{' '}
                  can be tailored to your requirements.
                </p>
              </div>
            </div>

            {/* Solution 2: E-commerce Website Design and Development (Featured Card with 8 Bullets) */}
            <div className="group nexus-card-active rounded-2xl p-7 lg:p-9 border border-[#38BDF8]/35">
              <div className="flex items-start gap-4 mb-5">
                {render3DIcon(ShoppingCart, 'coral', 'lg')}
                <h3 className="text-xl sm:text-2xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  E-commerce Website Design and Development
                </h3>
              </div>

              <div className="space-y-4 text-base text-[#CBD5E1] leading-relaxed">
                <p className="text-white font-semibold">
                  Want to sell products online?
                </p>
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ecommerce-website-design')}
                    className={inlineLinkClass}
                  >
                    E-commerce website design services
                  </button>{' '}
                  help retailers create professional online shopping
                  experiences.
                </p>
                <p>
                  Depending on your business requirements, an E-commerce website
                  can include:
                </p>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 pb-2">
                  {ecommerceCapabilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-[#071428]/70 border border-white/10 text-sm sm:text-base text-[#E2E8F0]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  We focus on making the shopping journey clear, accessible and
                  convenient while allowing your business to manage products and
                  orders efficiently.
                </p>
              </div>
            </div>

            {/* Solutions 3, 4 & 5 Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Solution 3: Shopify Website Development for Retailers */}
              <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#34D399]/40 transition-all flex flex-col">
                <div className="mb-5">{render3DIcon(ShoppingBag, 'emerald')}</div>
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                  Shopify Website Development for Retailers
                </h3>
                <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    Shopify can be an excellent choice for retailers seeking a
                    hosted E-commerce platform with established tools for
                    managing online sales.
                  </p>
                  <p>
                    Our{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('shopify-website-development')}
                      className={inlineLinkClass}
                    >
                      Shopify website development services
                    </button>{' '}
                    can help businesses establish a customised online storefront
                    that reflects their brand.
                  </p>
                  <p>
                    Depending on the project, we can assist with store design,
                    product organisation, navigation, payment configuration and
                    suitable third-party integrations.
                  </p>
                  <p>
                    For businesses with physical stores, we can also assess
                    opportunities to connect online sales with compatible retail
                    systems.
                  </p>
                </div>
              </div>

              {/* Solution 4: WordPress and WooCommerce Retail Websites */}
              <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#A78BFA]/40 transition-all flex flex-col">
                <div className="mb-5">{render3DIcon(Globe, 'violet')}</div>
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                  WordPress and WooCommerce Retail Websites
                </h3>
                <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    For retailers who need flexibility in website design,
                    content management and E-commerce functionality, WordPress
                    and WooCommerce offer another practical solution.
                  </p>
                  <p>
                    Our{' '}
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('wordpress-website-development')
                      }
                      className={inlineLinkClass}
                    >
                      WordPress website development services
                    </button>{' '}
                    support businesses looking for customisable websites with
                    content and product management capabilities.
                  </p>
                  <p>
                    A WooCommerce retail website can be particularly useful for
                    businesses that want to combine an online store with
                    educational content, product guides, landing pages and
                    broader digital marketing.
                  </p>
                  <p>
                    We help assess the appropriate technology based on your
                    requirements rather than recommending a platform solely
                    because it is popular.
                  </p>
                </div>
              </div>

              {/* Solution 5: Retail Website Redesign and Modernisation */}
              <div className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#FBBF24]/40 transition-all flex flex-col">
                <div className="mb-5">{render3DIcon(RefreshCw, 'amber')}</div>
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                  Retail Website Redesign and Modernisation
                </h3>
                <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    An outdated website can make it difficult for customers to
                    find products, navigate your catalogue or contact your
                    store.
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
                    focus on improving appearance, usability, responsiveness and
                    website structure.
                  </p>
                  <p>
                    We can assess existing navigation, product presentation,
                    calls to action and technical limitations before
                    recommending improvements.
                  </p>
                  <p>
                    For established retail websites, redesign planning should
                    also consider existing search rankings, important URLs,
                    redirects and customer purchasing workflows.
                  </p>
                  <p>
                    The objective is to modernise your website without
                    unnecessarily disrupting the parts of your existing digital
                    presence that already work.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. RETAIL WEBSITE FEATURES THAT IMPROVE THE CUSTOMER EXPERIENCE
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-3xl mb-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">Retail Website Features That </span>
              <span className="text-[#38BDF8]">
                Improve the Customer Experience
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              A well-designed retail website should make shopping
              straightforward for customers while supporting the day-to-day
              needs of your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Feature 1: Mobile-Friendly Design */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#38BDF8]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Smartphone, 'cyan')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Mobile-Friendly Design
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Customers may discover your products while travelling,
                  browsing social media or searching from their phones.
                </p>
                <p>
                  We design responsive retail websites that adapt to desktop
                  computers, tablets and mobile devices.
                </p>
                <p>
                  Clear menus, readable text, appropriately sized buttons and
                  mobile-friendly product layouts help visitors navigate your
                  website more comfortably.
                </p>
              </div>
            </div>

            {/* Feature 2: Fast Loading and User-Friendly Navigation */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#34D399]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(Gauge, 'emerald')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Fast Loading and User-Friendly Navigation
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Website performance affects how easily visitors interact with
                  your store.
                </p>
                <p>
                  Our approach considers image optimisation, sensible page
                  structure, efficient development and unnecessary code that
                  could slow down the shopping experience.
                </p>
                <p>
                  We can also assist with{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('website-speed-optimisation')}
                    className={inlineLinkClass}
                  >
                    website speed optimisation
                  </button>{' '}
                  for existing retail websites.
                </p>
              </div>
            </div>

            {/* Feature 3: Product Information That Builds Confidence */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#F97316]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(PackageCheck, 'coral')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Product Information That Builds Confidence
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Customers should be able to understand what they are buying
                  before making a decision.
                </p>
                <p>
                  Useful product information may include accurate descriptions,
                  dimensions, available variations, delivery details, stock
                  availability and return policies.
                </p>
                <p>
                  We recommend clear customer service information and
                  transparent purchasing conditions that reflect the
                  retailer&apos;s actual policies.
                </p>
                <p>
                  Australian retailers should also consider the{' '}
                  <a
                    href={ACCC_SELLING_ONLINE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={extLinkClass}
                  >
                    <span>
                      Australian Competition and Consumer Commission&apos;s
                      guidance on selling online
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* Feature 4: Conversion-Focused User Experience */}
            <div className="group nexus-card rounded-2xl p-7 lg:p-8 border border-white/10 hover:border-[#A78BFA]/40 transition-all">
              <div className="flex items-start gap-4 mb-4">
                {render3DIcon(MousePointerClick, 'violet')}
                <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] pt-2">
                  Conversion-Focused User Experience
                </h3>
              </div>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>Attractive design alone does not guarantee sales.</p>
                <p>
                  Effective retail website design also considers the steps
                  visitors take before making a purchase or enquiry.
                </p>
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ui-ux-design')}
                    className={inlineLinkClass}
                  >
                    UI/UX design services
                  </button>{' '}
                  can support improvements to navigation, product discovery,
                  page layouts and calls to action.
                </p>
                <p>
                  The goal is to reduce unnecessary friction and help customers
                  find relevant information without confusion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          5. SEO-FRIENDLY RETAIL WEBSITES DESIGNED FOR GOOGLE AND AI SEARCH
         ================================================================= */}
      <section className="sb-photo-band relative overflow-hidden py-16 lg:py-24 border-b border-white/10">
        <div
          aria-hidden="true"
          className="sb-photo-band-bg pointer-events-none absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url(${retailPrismBackdropImg})` }}
        />
        <div
          aria-hidden="true"
          className="sb-photo-band-overlay pointer-events-none absolute inset-0 bg-gradient-to-b from-[#040916]/90 via-[#071429]/88 to-[#050C1B]/94"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
                <span className="text-white">SEO-Friendly Retail Websites </span>
                <span className="text-[#38BDF8]">
                  Designed for Google and AI Search
                </span>
              </h2>
              <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
                A professional website should provide a strong foundation for
                online visibility.
              </p>
              <p className="text-base text-[#CBD5E1] leading-relaxed">
                At Chine Digital, we consider search engine optimisation during
                the website planning and development process rather than
                treating it as an afterthought.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="hologram-frame rounded-2xl overflow-hidden border border-[#38BDF8]/35 bg-[#081226] shadow-2xl shadow-[#0866FF]/20">
                {!seoGrowth3dFailed ? (
                  <img
                    src={retailSeoGrowth3dImg}
                    alt="Colorful 3D isometric retail SEO, local maps and AI search optimisation ecosystem"
                    onError={() => setSeoGrowth3dFailed(true)}
                    className="w-full aspect-[16/10] object-cover block"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] bg-gradient-to-br from-[#0A1D3D] to-[#050C1B] flex items-center justify-center p-8">
                    {render3DIcon(TrendingUp, 'teal', 'lg')}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Pillar 1: Retail SEO and E-commerce Search Visibility */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
              <div className="mb-5">{render3DIcon(Search, 'cyan')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Retail SEO and E-commerce Search Visibility
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Our approach to retail website SEO considers important
                  elements such as descriptive page titles, logical heading
                  structures, internal links, mobile usability and crawlable
                  website content.
                </p>
                <p>
                  For online stores, product categories, individual product
                  pages and useful purchasing information are particularly
                  important.
                </p>
                <p>
                  Through our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ecommerce-seo')}
                    className={inlineLinkClass}
                  >
                    E-commerce SEO services
                  </button>
                  , retailers can explore opportunities to improve the
                  visibility of relevant products and categories in organic
                  search.
                </p>
                <p>
                  Where appropriate, we also consider structured product
                  information, Google Merchant Center requirements and technical
                  recommendations from{' '}
                  <a
                    href={GOOGLE_ECOMMERCE_SEO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={extLinkClass}
                  >
                    <span>Google&apos;s official E-commerce SEO guidance</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  .
                </p>
                <p>
                  Search performance depends on several factors, including
                  competition, website quality, content relevance and ongoing
                  optimisation.
                </p>
              </div>
            </div>

            {/* Pillar 2: Local SEO for Gold Coast Retail Businesses */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
              <div className="mb-5">{render3DIcon(MapPin, 'coral')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Local SEO for Gold Coast Retail Businesses
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Retail businesses with a physical location often need to reach
                  customers searching for products and shops nearby.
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
                  can complement your website with a location-focused digital
                  strategy.
                </p>
                <p>
                  This may involve accurately presenting your business details,
                  explaining your products and services, and connecting relevant
                  website content with your local presence.
                </p>
                <p>
                  We also offer{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('google-business-profile')}
                    className={inlineLinkClass}
                  >
                    Google Business Profile optimisation
                  </button>{' '}
                  to help eligible local businesses maintain accurate
                  information across Google&apos;s local search experiences.
                </p>
                <p>
                  A coordinated local website and Business Profile strategy can
                  support customers looking for shops in Southport, Robina,
                  Burleigh Heads, Broadbeach, Surfers Paradise and other Gold
                  Coast locations.
                </p>
              </div>
            </div>

            {/* Pillar 3: AI Search Optimisation, AEO and GEO */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
              <div className="mb-5">{render3DIcon(Sparkles, 'violet')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                AI Search Optimisation, AEO and GEO
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Customers increasingly use conversational search tools and
                  AI-powered search experiences to research products, compare
                  options and discover businesses.
                </p>
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-search-optimisation')}
                    className={inlineLinkClass}
                  >
                    AI search optimisation services
                  </button>{' '}
                  focus on helping businesses present useful, accurate and
                  accessible information for both traditional and AI-assisted
                  search.
                </p>
                <p>
                  Answer Engine Optimisation (AEO) and Generative Engine
                  Optimisation (GEO) build on established SEO principles.
                </p>
                <p>
                  For retailers, this means developing descriptive product
                  information, clear category structures, helpful answers to
                  customer questions and credible information about the
                  business.
                </p>
                <p>
                  We focus on practical improvements that support
                  discoverability rather than promising guaranteed appearances
                  in Google AI Overviews or other AI-generated responses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          6. DIGITAL MARKETING SOLUTIONS FOR RETAIL BUSINESS GROWTH
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="group nexus-card-active rounded-3xl p-8 sm:p-10 lg:p-12 border border-[#38BDF8]/30 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#38BDF8]/12 blur-[90px]"
            />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-5">
                {render3DIcon(Megaphone, 'rose', 'lg')}
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
                  <span className="text-white">
                    Digital Marketing Solutions{' '}
                  </span>
                  <span className="text-[#38BDF8]">
                    for Retail Business Growth
                  </span>
                </h2>
                <p className="text-base text-[#CBD5E1] leading-relaxed">
                  Launching a professional retail website is an important step,
                  but reaching the right customers also requires a considered
                  marketing strategy.
                </p>
              </div>

              <div className="lg:col-span-7 space-y-4 text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Chine Digital provides complementary{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('digital-marketing')}
                    className={inlineLinkClass}
                  >
                    digital marketing services
                  </button>{' '}
                  for businesses seeking to build awareness and attract relevant
                  visitors.
                </p>
                <p>
                  Depending on your goals and budget, your strategy may include
                  organic SEO, Google Ads, social media marketing and
                  conversion-focused landing pages.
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
                  can support campaigns targeting customers actively searching
                  for relevant products.
                </p>
                <p>
                  Meanwhile,{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('social-media-marketing')}
                    className={inlineLinkClass}
                  >
                    social media marketing
                  </button>{' '}
                  can help retailers promote collections, product launches and
                  seasonal offers.
                </p>
                <p>
                  We believe website design and digital marketing should work
                  together so that visitors arriving from search engines,
                  advertisements or social platforms encounter a consistent
                  brand experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          7. AI AUTOMATION AND CUSTOM RETAIL SOFTWARE SOLUTIONS
         ================================================================= */}
      <section className="sb-photo-band relative overflow-hidden py-16 lg:py-24 border-b border-white/10">
        <div
          aria-hidden="true"
          className="sb-photo-band-bg pointer-events-none absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: `url(${ecommerceMetaverseBackdropImg})`,
          }}
        />
        <div
          aria-hidden="true"
          className="sb-photo-band-overlay pointer-events-none absolute inset-0 bg-gradient-to-br from-[#040916]/93 via-[#07152D]/90 to-[#061124]/95"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="max-w-3xl mb-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">AI Automation and </span>
              <span className="text-[#38BDF8]">
                Custom Retail Software Solutions
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              Modern retail businesses often depend on several connected systems
              to manage products, customers, orders and operations.
            </p>
            <p className="text-base text-[#CBD5E1] leading-relaxed">
              Alongside website development, Chine Digital offers AI and
              software solutions that can help businesses explore opportunities
              to streamline repetitive work.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Card 1: AI Chatbots and Customer Enquiry Assistance */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
              <div className="mb-5">{render3DIcon(Bot, 'teal')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                AI Chatbots and Customer Enquiry Assistance
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  A suitable AI-powered chatbot may help customers access
                  information about products, store policies, opening hours or
                  common enquiries.
                </p>
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-chatbot-development')}
                    className={inlineLinkClass}
                  >
                    AI chatbot development services
                  </button>{' '}
                  can be tailored to specific business requirements.
                </p>
                <p>
                  Automation should be designed around accurate information,
                  customer privacy and appropriate options for human assistance.
                </p>
              </div>
            </div>

            {/* Card 2: Retail Workflow Automation and System Integrations */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
              <div className="mb-5">{render3DIcon(Workflow, 'royal')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Retail Workflow Automation and System Integrations
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Retail operations may involve separate inventory, accounting,
                  customer management and order processing systems.
                </p>
                <p>
                  Through our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('business-workflow-automation')}
                    className={inlineLinkClass}
                  >
                    business workflow automation services
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('api-integration')}
                    className={inlineLinkClass}
                  >
                    API integration solutions
                  </button>
                  , we can assess opportunities to connect compatible
                  applications and reduce repetitive administration.
                </p>
                <p>
                  Integration feasibility depends on the platforms involved,
                  available APIs and project requirements.
                </p>
              </div>
            </div>

            {/* Card 3: Custom Software and Mobile Applications */}
            <div className="group nexus-card rounded-2xl p-7 border border-white/15 bg-[#071226]/85 backdrop-blur-md">
              <div className="mb-5">{render3DIcon(Cpu, 'amber')}</div>
              <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] mb-4">
                Custom Software and Mobile Applications
              </h3>
              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Some retailers need functionality beyond what a standard
                  E-commerce platform can provide.
                </p>
                <p>
                  Chine Digital also offers{' '}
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
                    onClick={() => onNavigate('mobile-app-development')}
                    className={inlineLinkClass}
                  >
                    mobile app development
                  </button>{' '}
                  for businesses with more specialised requirements.
                </p>
                <p>
                  Potential applications include customer portals, internal
                  management tools, loyalty-related functionality and
                  purpose-built retail workflows.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          8. RETAIL WEBSITE DESIGN FOR DIFFERENT TYPES OF STORES
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-3xl mb-12 space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">Retail Website Design for </span>
              <span className="text-[#38BDF8]">Different Types of Stores</span>
            </h2>
            <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              Our retail website design services can be adapted to a variety of
              retail business models.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {retailStoreTypes.map((store) => (
              <div
                key={store.title}
                className="group nexus-card rounded-2xl p-7 border border-white/10 hover:border-[#38BDF8]/40 transition-all"
              >
                <div className="mb-5">
                  {render3DIcon(store.icon, store.variant)}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white font-['Space_Grotesk'] mb-3">
                  {store.title}
                </h3>
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  {store.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-base text-[#CBD5E1] leading-relaxed max-w-4xl">
            Whether customers purchase online, visit your physical premises or
            contact you before ordering, we can discuss a website structure that
            supports your preferred retail model.
          </p>
        </div>
      </section>

      {/* =================================================================
          9. OUR RETAIL WEBSITE DESIGN AND DEVELOPMENT PROCESS
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">Our Retail Website Design </span>
              <span className="text-[#38BDF8]">and Development Process</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
          10. WHY CHOOSE CHINE DIGITAL FOR RETAIL WEBSITE DESIGN?
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Left Heading Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
                <span className="text-white">Why Choose Chine Digital </span>
                <span className="text-[#38BDF8]">
                  for Retail Website Design?
                </span>
              </h2>
              <p className="text-base text-[#CBD5E1] leading-relaxed">
                Choosing a website development agency involves more than
                comparing design styles.
              </p>
              <p className="text-base text-[#CBD5E1] leading-relaxed">
                You need a digital partner who understands your business
                objectives and can recommend suitable solutions.
              </p>
            </div>

            {/* Right 5 Numbered Editorial Rows */}
            <div className="lg:col-span-7 space-y-4">
              <div className="nexus-card rounded-2xl p-6 sm:p-7 border border-white/10">
                <h3 className="text-lg sm:text-xl font-bold text-white font-['Space_Grotesk'] mb-3">
                  Established Gold Coast Digital Agency
                </h3>
                <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    Chine Digital was established in 2017 and provides website
                    design, digital marketing and technology services to
                    businesses on the Gold Coast and across Australia.
                  </p>
                  <p>
                    Learn more{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('about')}
                      className={inlineLinkClass}
                    >
                      about Chine Digital
                    </button>{' '}
                    and our approach to helping businesses strengthen their
                    digital presence.
                  </p>
                </div>
              </div>

              <div className="nexus-card rounded-2xl p-6 sm:p-7 border border-white/10">
                <h3 className="text-lg sm:text-xl font-bold text-white font-['Space_Grotesk'] mb-3">
                  Custom Solutions Rather Than One-Size-Fits-All Websites
                </h3>
                <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    We understand that retail businesses differ in their
                    products, operational needs and customer expectations.
                  </p>
                  <p>
                    Our focus is on recommending website features and
                    technologies that suit your actual business requirements.
                  </p>
                </div>
              </div>

              <div className="nexus-card rounded-2xl p-6 sm:p-7 border border-white/10">
                <h3 className="text-lg sm:text-xl font-bold text-white font-['Space_Grotesk'] mb-3">
                  Website Design, Marketing and Technology Expertise
                </h3>
                <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    Chine Digital combines website design and development with
                    SEO, AI search optimisation, digital marketing, E-commerce
                    and custom software services.
                  </p>
                  <p>
                    This connected approach helps businesses plan their website
                    with future marketing and technology requirements in mind.
                  </p>
                </div>
              </div>

              <div className="nexus-card rounded-2xl p-6 sm:p-7 border border-white/10">
                <h3 className="text-lg sm:text-xl font-bold text-white font-['Space_Grotesk'] mb-3">
                  Clear Communication and Practical Recommendations
                </h3>
                <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    We aim to explain technical options clearly so business
                    owners can make informed decisions.
                  </p>
                  <p>
                    Our recommendations consider usability, business objectives,
                    ongoing management and the practicality of future upgrades.
                  </p>
                </div>
              </div>

              <div className="nexus-card rounded-2xl p-6 sm:p-7 border border-white/10">
                <h3 className="text-lg sm:text-xl font-bold text-white font-['Space_Grotesk'] mb-3">
                  Support for Growing Retail Businesses
                </h3>
                <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>Your initial website may be only the beginning.</p>
                  <p>
                    As your requirements change, we can discuss additional
                    functionality, website improvements, digital marketing and
                    compatible business integrations.
                  </p>
                  <p>
                    You can also explore our{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('portfolio')}
                      className={inlineLinkClass}
                    >
                      website portfolio
                    </button>{' '}
                    for more information about our digital work.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          11. RETAIL WEBSITE DESIGN ACROSS THE GOLD COAST AND AUSTRALIA
         ================================================================= */}
      <section className="py-16 lg:py-20 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="group nexus-card rounded-3xl p-8 sm:p-10 lg:p-12 border border-white/10">
            <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-10">
              <div className="shrink-0">{render3DIcon(MapPin, 'royal', 'lg')}</div>
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
                  <span className="text-white">
                    Retail Website Design Across{' '}
                  </span>
                  <span className="text-[#38BDF8]">
                    the Gold Coast and Australia
                  </span>
                </h2>
                <div className="space-y-3.5 text-base text-[#CBD5E1] leading-relaxed max-w-4xl">
                  <p>
                    Chine Digital provides retail website design and development
                    services for businesses throughout the Gold Coast,
                    Queensland.
                  </p>
                  <p>
                    Our primary service area includes Southport, Surfers
                    Paradise, Broadbeach, Mermaid Beach, Burleigh Heads, Robina,
                    Varsity Lakes, Nerang, Carrara, Helensvale, Coomera and
                    surrounding communities.
                  </p>
                  <p>
                    We also work with businesses across Australia seeking
                    professional retail websites, E-commerce development and
                    digital technology solutions.
                  </p>
                  <p>
                    Whether you operate an independent Gold Coast shop or an
                    Australian retail business planning to expand online, we can
                    help you explore a suitable digital solution.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          12. FREQUENTLY ASKED QUESTIONS - RETAIL WEBSITE DESIGN
         ================================================================= */}
      <section className="py-16 lg:py-24 border-b border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-3xl mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">Frequently Asked Questions - </span>
              <span className="text-[#38BDF8]">Retail Website Design</span>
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
                    <div className="px-5 sm:px-6 pb-6 pt-0 space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed border-t border-white/10 mt-1">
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

      {/* =================================================================
          13. FINAL CTA: BUILD A PROFESSIONAL RETAIL WEBSITE WITH CHINE DIGITAL
         ================================================================= */}
      <section className="sb-photo-band relative overflow-hidden py-16 lg:py-24">
        <div
          aria-hidden="true"
          className="sb-photo-band-bg pointer-events-none absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: `url(${retailBoutiqueImg})` }}
        />
        <div
          aria-hidden="true"
          className="sb-photo-band-overlay pointer-events-none absolute inset-0 bg-gradient-to-br from-[#040916]/94 via-[#071630]/90 to-[#061228]/95"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.5rem] font-extrabold font-['Space_Grotesk'] leading-tight">
              <span className="text-white">
                Build a Professional Retail Website{' '}
              </span>
              <span className="text-[#38BDF8]">with Chine Digital</span>
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              <p>
                Your retail website is an important part of how customers
                discover, evaluate and connect with your business.
              </p>
              <p>
                Whether you need a professional website for your physical store,
                a custom online shopping platform or a complete retail website
                redesign, Chine Digital can help you plan a solution suited to
                your goals.
              </p>
              <p>
                We combine retail website design, E-commerce development, SEO, AI
                search optimisation and digital technology expertise to support
                businesses looking to build a stronger digital presence.
              </p>
              <p className="text-white font-semibold">
                Ready to discuss your retail website project?
              </p>
              <p>
                Contact Chine Digital for a tailored consultation and website
                quotation.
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
                <span>Request Your Retail Website Quote</span>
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
