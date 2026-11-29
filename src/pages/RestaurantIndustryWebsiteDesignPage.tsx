import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CalendarCheck,
  CheckCircle2,
  Coffee,
  Cpu,
  ExternalLink,
  Gauge,
  Globe,
  Layers,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  RefreshCw,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  TrendingUp,
  UtensilsCrossed,
  Wine,
  Wrench,
} from 'lucide-react';
import { PageRoute } from '../types';
import restaurantHero3dImg from '../assets/images/restaurant-industry-website-design-web-hero-3d.webp';
import restaurantDiningImg from '../assets/images/restaurant-industry-website-design-dining-goldcoast.webp';
import restaurantOrdering3dImg from '../assets/images/restaurant-industry-website-design-3d-ordering-iso.webp';
import restaurantSeoAi3dImg from '../assets/images/restaurant-industry-website-design-3d-seo-ai-hub.webp';
import restaurantBackdropImg from '../assets/images/restaurant-industry-website-design-seo-backdrop.webp';

interface RestaurantIndustryWebsiteDesignPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx and WebsiteDesignPage.tsx
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';
const GOOGLE_GBP_PLATFORM_URL = 'https://www.google.com/business/';

// Colorful tactile 3D glossy icon badge palettes (website & hospitality themed)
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

export const RestaurantIndustryWebsiteDesignPage: React.FC<
  RestaurantIndustryWebsiteDesignPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [diningImgFailed, setDiningImgFailed] = useState(false);
  const [ordering3dFailed, setOrdering3dFailed] = useState(false);
  const [seoAi3dFailed, setSeoAi3dFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const scriptId = 'restaurant-website-design-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id':
            'https://chinedigital.com.au/industries/restaurants/#service',
          name: 'Restaurant Website Design Gold Coast',
          alternateName: [
            'restaurant website design Gold Coast',
            'café website design Gold Coast',
            'hospitality website design Gold Coast',
            'restaurant SEO Gold Coast',
          ],
          serviceType:
            'Restaurant Website Design, Online Reservations, Ordering & Local SEO',
          url: 'https://chinedigital.com.au/industries/restaurants/',
          description:
            'Custom restaurant website design on the Gold Coast. Mobile-friendly websites with menus, bookings, ordering, local SEO and AI search optimisation. Get a quote.',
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
            'Broadbeach',
            'Surfers Paradise',
            'Burleigh Heads',
            'Robina',
            'Nerang',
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
              name: 'Restaurant Website Design Gold Coast',
              item: 'https://chinedigital.com.au/industries/restaurants/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How much does restaurant website design cost on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Restaurant website design costs depend on the required pages, custom design, development complexity and functionality. A straightforward restaurant website will generally have different requirements from one with online ordering, advanced reservations and custom integrations. Chine Digital can provide a tailored quotation after discussing your project requirements.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you build a restaurant website with online bookings?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We can develop restaurant websites incorporating booking functionality or integrations with suitable third-party reservation platforms. Available features depend on the chosen system and the agreed project scope.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can my restaurant website accept online food orders?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Depending on your requirements, we can develop E-commerce functionality or integrate compatible ordering platforms. Options may include takeaway ordering, online payments and customer ordering interfaces. We assess the most appropriate solution during project planning.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you provide SEO for restaurant websites?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Chine Digital provides SEO and local SEO services for Gold Coast businesses. We can optimise relevant website content, technical elements and local business information to support search visibility. Organic search rankings depend on multiple factors and cannot be guaranteed.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you help my restaurant appear in Google Maps?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "We provide Google Business Profile optimisation and local SEO services that can support your restaurant's online visibility. This includes reviewing relevant business information, website connections and profile completeness. Google determines local rankings using its own systems.",
              },
            },
            {
              '@type': 'Question',
              name: 'Can you optimise my website for Google AI Overviews?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "We can improve your website's content structure, technical accessibility and information clarity using SEO and AI search optimisation practices. These improvements may help search systems understand your content, but no agency can guarantee inclusion in Google AI Overviews.",
              },
            },
            {
              '@type': 'Question',
              name: 'Can you redesign my existing restaurant website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We can assess an existing website and recommend improvements to its design, functionality, mobile usability and SEO foundations. The scope may range from targeted improvements to a complete website redevelopment.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I update my restaurant menu myself?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Depending on the platform and functionality selected, we can provide a content management system that allows authorised users to update menu items, prices, images and other website information. WordPress and custom management solutions may be considered according to your needs.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you only work with restaurants on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. Chine Digital is based on the Gold Coast, Queensland, but provides website design, SEO, digital marketing and technology solutions to businesses throughout Australia.',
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

  const supportedCapabilities: string[] = [
    'Restaurant and café branding',
    'Online table reservations',
    'Digital food and beverage menus',
    'Takeaway and online ordering',
    'Function and event enquiries',
    'Search engine optimisation',
    'Google Business Profile visibility',
    'Mobile-friendly customer experiences',
    'Online payments and gift vouchers',
    'Ongoing website management',
  ];

  const whyNeedWebsiteCards: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    variant: Icon3DVariant;
    title: string;
    paragraphs: string[];
  }[] = [
    {
      number: '01',
      icon: Sparkles,
      variant: 'coral',
      title: 'Make a Strong First Impression',
      paragraphs: [
        "Your restaurant's website introduces customers to your business before they arrive.",
        "Professional design, high-quality food photography, clear menus and consistent branding help communicate your restaurant's atmosphere and offering.",
        'We focus on creating a polished website that reflects your venue rather than relying on generic templates that make every hospitality business look the same.',
      ],
    },
    {
      number: '02',
      icon: CalendarCheck,
      variant: 'emerald',
      title: 'Make Booking a Table Easier',
      paragraphs: [
        'Customers should not have to search through multiple pages to find a reservation option.',
        'A properly designed restaurant website can include prominent booking buttons, reservation-system integrations, contact information and clear calls to action.',
        'Making the booking process straightforward helps reduce unnecessary barriers between customer interest and a reservation.',
      ],
    },
    {
      number: '03',
      icon: Globe,
      variant: 'cyan',
      title: 'Give Customers Direct Access to Your Business',
      paragraphs: [
        "Third-party booking platforms, delivery services and social media can support your restaurant's marketing.",
        'However, your own website provides a central destination where customers can learn about your business and access your preferred booking or ordering channels.',
        'It also creates opportunities to communicate directly with customers through enquiries, promotions and function bookings.',
      ],
    },
  ];

  const customDevServices: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    variant: Icon3DVariant;
    title: string;
    featured?: boolean;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      number: '01',
      icon: UtensilsCrossed,
      variant: 'coral',
      title: 'Custom Web Design That Reflects Your Restaurant',
      featured: true,
      paragraphs: [
        'Your website should communicate the atmosphere and identity of your venue.',
        'Our design approach considers your branding, target customers, cuisine, imagery and preferred customer journey.',
        'We create layouts that balance visual presentation with practical functionality, helping visitors find relevant information without unnecessary complications.',
        <>
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ui-ux-design')}
            className={inlineLinkClass}
          >
            UI/UX design services
          </button>{' '}
          support intuitive navigation, readable content and clear customer actions.
        </>,
      ],
    },
    {
      number: '02',
      icon: Smartphone,
      variant: 'cyan',
      title: 'Mobile-Friendly Restaurant Websites',
      featured: true,
      paragraphs: [
        'Customers frequently research restaurants using smartphones.',
        'Your website should work effectively across mobile phones, tablets and desktop computers.',
        'We focus on responsive layouts, accessible navigation, clearly positioned booking buttons and appropriately optimised images.',
        'Mobile usability is particularly important for customers checking menus, directions or opening hours while travelling.',
      ],
    },
    {
      number: '03',
      icon: Layers,
      variant: 'amber',
      title: 'Digital Restaurant Menus',
      paragraphs: [
        'A restaurant menu is one of the most important sections of a hospitality website.',
        'We can create professionally presented digital menus displaying food categories, descriptions, prices and relevant dietary information.',
        'Where practical, HTML-based menus can make information easier to update and access than image-only or PDF-only menus.',
        'Your website can also accommodate seasonal menu changes, daily specials and separate food, drinks or takeaway menus.',
      ],
    },
    {
      number: '04',
      icon: CalendarCheck,
      variant: 'emerald',
      title: 'Online Reservations and Table Bookings',
      paragraphs: [
        "We can integrate suitable online reservation solutions into your website, subject to your chosen provider's technical capabilities.",
        'Potential functionality includes booking buttons, reservation forms, automated confirmations through supported systems and links to existing booking platforms.',
        "The objective is to help customers complete reservations conveniently while supporting your restaurant's established booking process.",
      ],
    },
    {
      number: '05',
      icon: ShoppingBag,
      variant: 'violet',
      title: 'Online Food Ordering and E-commerce',
      paragraphs: [
        'If your restaurant offers takeaway, catering or products for online purchase, your website can support appropriate E-commerce functionality.',
        'Depending on your requirements, features may include online menus, shopping carts, secure payment processing, pickup options and ordering-system integrations.',
        <>
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-website-design')}
            className={inlineLinkClass}
          >
            E-commerce website design services
          </button>{' '}
          can also support gift vouchers, merchandise and other suitable hospitality products.
        </>,
      ],
    },
    {
      number: '06',
      icon: RefreshCw,
      variant: 'rose',
      title: 'Restaurant Website Redesign',
      paragraphs: [
        'Already have a restaurant website that looks outdated or is difficult to use?',
        <>
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-redesign')}
            className={inlineLinkClass}
          >
            website redesign services
          </button>{' '}
          can improve your website&apos;s appearance, navigation, mobile usability and overall functionality.
        </>,
        'We assess the existing structure and identify opportunities to make important information more accessible.',
        'When redesigning an established website, we also consider existing URLs, redirects and SEO elements to help protect valuable search visibility.',
      ],
    },
  ];

  const restaurantSeoBullets: string[] = [
    'Keyword research based on cuisine, location and customer search intent',
    'Optimised page titles and meta descriptions',
    'Clear heading structures and descriptive website content',
    'Internal linking and logical navigation',
    'Technical SEO and indexing checks',
    'Mobile usability and website performance improvements',
    'Optimised image descriptions',
    'Relevant structured data implementation',
    'Google Search Console and analytics configuration',
  ];

  const aiSearchExamples: string[] = [
    '"Which Gold Coast restaurants offer vegetarian options and online bookings?"',
    '"What restaurants in Broadbeach are suitable for family dining?"',
    '"Where can I find a seafood restaurant near Surfers Paradise?"',
  ];

  const aeoGeoPractices: string[] = [
    "Clearly explaining your restaurant's cuisine and dining experience",
    'Publishing accurate menus and opening hours',
    'Answering genuine customer questions',
    'Providing accessible information about reservations and location',
    'Using descriptive headings and natural language',
    'Implementing appropriate restaurant structured data where supported',
    'Maintaining consistent business information across relevant platforms',
  ];

  const marketingCards: {
    icon: React.ComponentType<{ className?: string }>;
    variant: Icon3DVariant;
    title: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      icon: TrendingUp,
      variant: 'coral',
      title: 'Google Ads and Restaurant Marketing Campaigns',
      paragraphs: [
        <>
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('digital-marketing')}
            className={inlineLinkClass}
          >
            digital marketing services
          </button>{' '}
          can complement your restaurant website through relevant online campaigns.
        </>,
        'Marketing opportunities may include local search advertising, promotional landing pages, seasonal campaigns and social media marketing.',
        "Campaigns can be planned around your restaurant's commercial priorities, whether that means promoting special events, increasing awareness or encouraging function enquiries.",
      ],
    },
    {
      icon: Gauge,
      variant: 'amber',
      title: 'Website Speed and Performance Optimisation',
      paragraphs: [
        'Restaurant websites often feature extensive food photography and interactive functionality.',
        'Without appropriate optimisation, these elements can affect loading performance.',
        <>
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-speed-optimisation')}
            className={inlineLinkClass}
          >
            website speed optimisation services
          </button>{' '}
          focus on improving performance while maintaining an engaging visual experience.
        </>,
        'Image compression, efficient code, responsive design and appropriate hosting are among the factors we consider.',
      ],
    },
    {
      icon: Wrench,
      variant: 'teal',
      title: 'Website Maintenance and Ongoing Support',
      paragraphs: [
        'Restaurant menus, promotions, opening hours and business information may change regularly.',
        <>
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            website maintenance services
          </button>{' '}
          can help businesses keep their websites updated and functioning correctly.
        </>,
        'Ongoing support can include software updates, technical maintenance, content adjustments and website performance reviews, depending on the agreed service package.',
      ],
    },
  ];

  const techCards: {
    icon: React.ComponentType<{ className?: string }>;
    variant: Icon3DVariant;
    title: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      icon: Bot,
      variant: 'violet',
      title: 'AI Chatbots and Restaurant Customer Enquiries',
      paragraphs: [
        <>
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-automation')}
            className={inlineLinkClass}
          >
            AI automation services
          </button>{' '}
          can help businesses explore practical ways to reduce repetitive administrative work.
        </>,
        'For example, a restaurant may benefit from an AI-powered assistant that answers common questions about opening hours, menus, booking arrangements or available services.',
        'The system can be configured around approved business information, with appropriate safeguards and human assistance for enquiries requiring personal attention.',
      ],
    },
    {
      icon: Cpu,
      variant: 'royal',
      title: 'Custom Restaurant Management Solutions',
      paragraphs: [
        <>
          Restaurants with specific operational requirements may benefit from{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-software-development')}
            className={inlineLinkClass}
          >
            custom software development
          </button>
          .
        </>,
        'Potential applications include internal dashboards, customer databases, reporting tools, staff workflows and integrations with compatible booking or business management platforms.',
        'We assess technical requirements before recommending whether custom development or an existing software solution is more suitable.',
      ],
    },
    {
      icon: Smartphone,
      variant: 'emerald',
      title: 'Restaurant Mobile App Development',
      paragraphs: [
        <>
          For hospitality businesses considering branded customer experiences, our{' '}
          <button
            type="button"
            onClick={() => onNavigate('mobile-app-development')}
            className={inlineLinkClass}
          >
            mobile app development services
          </button>{' '}
          can support tailored digital applications.
        </>,
        'Depending on the project, a restaurant app might provide menu browsing, customer accounts, ordering, loyalty functionality or links to existing services.',
        'Our objective is to recommend technology that addresses a genuine business requirement rather than adding complexity without a clear benefit.',
      ],
    },
  ];

  const whyChoosePoints: {
    num: string;
    title: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      num: '01',
      title: 'A Gold Coast Digital Agency',
      paragraphs: [
        'We are based on the Gold Coast, Queensland, and provide digital services to local businesses and clients throughout Australia.',
        'We understand the importance of creating websites that communicate clearly with local audiences while supporting wider business opportunities.',
      ],
    },
    {
      num: '02',
      title: 'Custom Design and Development Expertise',
      paragraphs: [
        'Our capabilities include PHP, HTML, CSS, JavaScript, WordPress and other modern development technologies.',
        "This allows us to assess different technical approaches according to each project's requirements.",
      ],
    },
    {
      num: '03',
      title: 'Website Design and Marketing Together',
      paragraphs: [
        'We consider user experience, search visibility and customer actions as connected parts of an effective website.',
        'Rather than focusing exclusively on appearance, we plan websites around how people discover your business and interact with it.',
      ],
    },
    {
      num: '04',
      title: 'Flexible Solutions for Different Business Sizes',
      paragraphs: [
        'A small independent café has different requirements from a restaurant group operating across several locations.',
        'We tailor project recommendations to the functionality, budget and growth objectives discussed during consultation.',
      ],
    },
    {
      num: '05',
      title: 'Practical Communication and Ongoing Support',
      paragraphs: [
        'We aim to make the development process straightforward through clear discussions about requirements, design decisions, functionality and project expectations.',
        <>
          You can learn more about our company and services on our{' '}
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className={inlineLinkClass}
          >
            About Chine Digital
          </button>{' '}
          page.
        </>,
      ],
    },
  ];

  const processSteps: {
    step: string;
    variant: Icon3DVariant;
    title: string;
    paragraphs: string[];
  }[] = [
    {
      step: '01',
      variant: 'coral',
      title: '1. Initial Consultation and Business Discovery',
      paragraphs: [
        'We begin by learning about your restaurant, target customers, brand identity and website requirements.',
        'We discuss your menu structure, booking arrangements, preferred functionality and business priorities.',
      ],
    },
    {
      step: '02',
      variant: 'amber',
      title: '2. Website Planning and Content Structure',
      paragraphs: [
        "We plan the website's pages, navigation and customer journey.",
        'Important content may include your homepage, menu, reservations, gallery, about section, functions and contact information.',
        'SEO considerations are incorporated into the planning process.',
      ],
    },
    {
      step: '03',
      variant: 'cyan',
      title: '3. Custom Design and Development',
      paragraphs: [
        'We develop the agreed website design, incorporating your branding and approved content.',
        'Depending on the project, this may involve WordPress development, custom coding, E-commerce capabilities or third-party integrations.',
      ],
    },
    {
      step: '04',
      variant: 'violet',
      title: '4. Testing and Launch Preparation',
      paragraphs: [
        'Before launch, we review website functionality, mobile responsiveness, navigation, forms and other agreed features.',
        'We also check important technical elements, including basic SEO settings and website accessibility considerations.',
      ],
    },
    {
      step: '05',
      variant: 'emerald',
      title: '5. Website Launch and Ongoing Improvement',
      paragraphs: [
        'Once approved, the website can be launched.',
        'Where required, ongoing maintenance, performance monitoring and digital marketing services can help support future improvements.',
      ],
    },
  ];

  const hospitalityVenues: {
    icon: React.ComponentType<{ className?: string }>;
    variant: Icon3DVariant;
    title: string;
    desc: string;
  }[] = [
    {
      icon: UtensilsCrossed,
      variant: 'coral',
      title: 'Restaurants and Fine Dining',
      desc: 'Professional websites featuring menus, reservations, dining experiences and function enquiries.',
    },
    {
      icon: Coffee,
      variant: 'amber',
      title: 'Cafés and Coffee Shops',
      desc: 'Mobile-friendly websites displaying menus, opening hours, locations and customer information.',
    },
    {
      icon: ShoppingBag,
      variant: 'emerald',
      title: 'Takeaway and Fast Food Businesses',
      desc: 'Websites with convenient takeaway menus, online ordering options and clear pickup information.',
    },
    {
      icon: Wine,
      variant: 'rose',
      title: 'Bars, Pubs and Hospitality Venues',
      desc: 'Websites supporting events, functions, food and beverage menus, and booking enquiries.',
    },
    {
      icon: CalendarCheck,
      variant: 'violet',
      title: 'Catering Businesses',
      desc: 'Service-focused websites showcasing catering packages, event options and enquiry forms.',
    },
    {
      icon: Store,
      variant: 'cyan',
      title: 'Multi-Location Restaurant Businesses',
      desc: 'Structured websites that communicate individual venue details while maintaining consistent branding.',
    },
  ];

  const faqs: { q: string; a: string[] }[] = [
    {
      q: 'How much does restaurant website design cost on the Gold Coast?',
      a: [
        'Restaurant website design costs depend on the required pages, custom design, development complexity and functionality.',
        'A straightforward restaurant website will generally have different requirements from one with online ordering, advanced reservations and custom integrations.',
        'Chine Digital can provide a tailored quotation after discussing your project requirements.',
      ],
    },
    {
      q: 'Can you build a restaurant website with online bookings?',
      a: [
        'Yes. We can develop restaurant websites incorporating booking functionality or integrations with suitable third-party reservation platforms.',
        'Available features depend on the chosen system and the agreed project scope.',
      ],
    },
    {
      q: 'Can my restaurant website accept online food orders?',
      a: [
        'Yes. Depending on your requirements, we can develop E-commerce functionality or integrate compatible ordering platforms.',
        'Options may include takeaway ordering, online payments and customer ordering interfaces.',
        'We assess the most appropriate solution during project planning.',
      ],
    },
    {
      q: 'Do you provide SEO for restaurant websites?',
      a: [
        'Yes. Chine Digital provides SEO and local SEO services for Gold Coast businesses.',
        'We can optimise relevant website content, technical elements and local business information to support search visibility.',
        'Organic search rankings depend on multiple factors and cannot be guaranteed.',
      ],
    },
    {
      q: 'Can you help my restaurant appear in Google Maps?',
      a: [
        "We provide Google Business Profile optimisation and local SEO services that can support your restaurant's online visibility.",
        'This includes reviewing relevant business information, website connections and profile completeness.',
        'Google determines local rankings using its own systems.',
      ],
    },
    {
      q: 'Can you optimise my website for Google AI Overviews?',
      a: [
        "We can improve your website's content structure, technical accessibility and information clarity using SEO and AI search optimisation practices.",
        'These improvements may help search systems understand your content, but no agency can guarantee inclusion in Google AI Overviews.',
      ],
    },
    {
      q: 'Can you redesign my existing restaurant website?',
      a: [
        'Yes. We can assess an existing website and recommend improvements to its design, functionality, mobile usability and SEO foundations.',
        'The scope may range from targeted improvements to a complete website redevelopment.',
      ],
    },
    {
      q: 'Can I update my restaurant menu myself?',
      a: [
        'Depending on the platform and functionality selected, we can provide a content management system that allows authorised users to update menu items, prices, images and other website information.',
        'WordPress and custom management solutions may be considered according to your needs.',
      ],
    },
    {
      q: 'Do you only work with restaurants on the Gold Coast?',
      a: [
        'No. Chine Digital is based on the Gold Coast, Queensland, but provides website design, SEO, digital marketing and technology solutions to businesses throughout Australia.',
      ],
    },
  ];

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. HERO SHOWCASE DIRECTLY BELOW PAGE BANNER WITH 3D VISUAL ELEMENTS
      ===================================================================== */}
      <section className="sb-photo-band relative pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden bg-[#050814]">
        <img
          src={restaurantBackdropImg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/82 via-[#050814]/70 to-[#060A17]"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.55rem] font-bold tracking-tight leading-[1.12]">
                <span className="text-white">
                  Custom Restaurant &amp; Café Websites Designed to Attract More
                  Diners,{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Increase Bookings and Grow Your Business
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Create a professional online presence for your restaurant, café or hospitality business with Chine Digital.
              </p>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                We provide restaurant website design on the Gold Coast, combining custom web development, mobile-friendly design, online booking functionality and search engine optimisation to help hospitality businesses connect with more customers.
              </p>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Whether you&apos;re opening a new restaurant, improving an existing website or looking to increase direct reservations and takeaway orders, our digital solutions are designed around your business goals.
              </p>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                From restaurant menus and online reservations to Google visibility, E-commerce and automation, we help turn your website into a practical platform that supports your hospitality business.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-3">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Get a Free Website Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="tel:0485921955"
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#38BDF8]/35 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call: 0485 921 955</span>
                </a>
              </div>
            </div>

            {/* Right Visual Column — Colorful 3D Restaurant Website Showcase */}
            <div className="lg:col-span-6">
              <div className="php-float relative rounded-3xl overflow-hidden border border-[#38BDF8]/40 bg-[#0D162C]/80 p-2.5 shadow-[0_28px_75px_-16px_rgba(8,102,255,0.5)]">
                {!heroImgFailed ? (
                  <img
                    src={restaurantHero3dImg}
                    alt="Restaurant Website Design Gold Coast with 3D reservation calendar, digital menu card, and mobile booking showcase"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center border border-white/10">
                    <UtensilsCrossed className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. PROFESSIONAL RESTAURANT WEBSITE DESIGN FOR GOLD COAST VENUES
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-12`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!diningImgFailed ? (
                  <img
                    src={restaurantDiningImg}
                    alt="Gold Coast beachfront restaurant and cafe dining table overlooking the coast"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setDiningImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <UtensilsCrossed className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  Professional Restaurant Website Design for{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Gold Coast Restaurants, Cafés and Hospitality Businesses
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Your restaurant deserves more than an attractive website. It needs a professional digital presence that helps potential customers discover your venue, explore your menu and take the next step towards making a booking or placing an order.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                At Chine Digital, we provide custom restaurant website design and development services for hospitality businesses throughout the Gold Coast, Queensland, and across Australia.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                A successful restaurant website combines appealing design, simple navigation, accurate business information, mobile compatibility and convenient customer actions.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Our approach focuses on making essential information easy to find while creating an online experience that reflects your restaurant&apos;s personality, cuisine and brand.
              </p>
            </div>
          </div>

          {/* What our restaurant websites support */}
          <div className="nexus-card rounded-3xl p-7 sm:p-10 space-y-6 border border-[#38BDF8]/25">
            <p className="text-base sm:text-lg font-bold text-white">
              We build websites that can support:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {supportedCapabilities.map((item, idx) => {
                const variants: Icon3DVariant[] = [
                  'coral',
                  'emerald',
                  'amber',
                  'cyan',
                  'violet',
                  'royal',
                  'rose',
                  'teal',
                  'amber',
                  'cyan',
                ];
                return (
                  <div
                    key={item}
                    className="rounded-2xl bg-[#0D162C]/70 border border-white/10 p-4 flex items-center gap-3"
                  >
                    <span
                      className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center ${
                        ICON_3D_STYLES[variants[idx % variants.length]]
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#CBD5E1] leading-snug">
                      {item}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="space-y-2 pt-2 border-t border-white/10 text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              <p>
                Whether you operate a neighbourhood café, fine-dining restaurant, takeaway business or multi-location hospitality brand, we can develop a solution suited to your requirements.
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
                to understand how we create professional websites for Australian businesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. WHY YOUR RESTAURANT NEEDS A PROFESSIONAL WEBSITE
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Why Your Restaurant Needs </span>
              <span className="text-[#38BDF8]">a Professional Website</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Customers often research dining options online before deciding where to eat. They may search for nearby restaurants, compare menus, check opening hours, browse photographs or look for a convenient way to book a table. Your website should make these activities simple.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {whyNeedWebsiteCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.number}
                  className="nexus-card rounded-3xl p-7 sm:p-8 flex flex-col gap-5 relative overflow-hidden"
                >
                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8]">
                    {card.number}
                  </span>

                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${ICON_3D_STYLES[card.variant]}`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Single solid color subheading only */}
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug pr-8">
                    {card.title}
                  </h3>

                  <div className="space-y-3 text-sm text-[#A8B3C7] leading-relaxed">
                    {card.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. CUSTOM RESTAURANT WEBSITE DESIGN AND DEVELOPMENT SERVICES (WITH 3D VISUAL)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-12`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  Custom Restaurant Website Design{' '}
                </span>
                <span className="text-[#38BDF8]">and Development Services</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Every hospitality business operates differently.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                A small café may need a straightforward website displaying its menu and opening hours, while a larger restaurant may require reservations, online ordering, payment processing and integration with existing systems.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Chine Digital provides flexible custom website development based on your requirements.
              </p>
            </div>

            {/* Colorful 3D Isometric Digital Menu & Ordering Illustration */}
            <div className="lg:col-span-6">
              <div className="hologram-frame bg-[#0D162C]/85 p-2.5 shadow-[0_24px_70px_-20px_rgba(139,92,246,0.45)]">
                {!ordering3dFailed ? (
                  <img
                    src={restaurantOrdering3dImg}
                    alt="Colorful 3D isometric illustration of a mobile restaurant website with digital menu, table reservations, takeaway ordering, and contactless payments"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setOrdering3dFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Smartphone className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {customDevServices.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.number}
                  className={`${
                    service.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-7 sm:p-8 flex flex-col gap-5 relative overflow-hidden`}
                >
                  {service.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                    />
                  )}
                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8]">
                    {service.number}
                  </span>

                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${ICON_3D_STYLES[service.variant]}`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Single solid color subheading only */}
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug pr-8">
                    {service.title}
                  </h3>

                  <div className="space-y-2.5 text-sm text-[#A8B3C7] leading-relaxed">
                    {service.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. RESTAURANT SEO GOLD COAST – HELP CUSTOMERS DISCOVER YOUR VENUE (WITH 3D SEO VISUAL)
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={restaurantBackdropImg}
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  Restaurant SEO Gold Coast –{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Help Customers Discover Your Venue
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                An attractive restaurant website is valuable, but customers also need to find it.
              </p>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Search engine optimisation helps search engines understand your restaurant&apos;s website and connect relevant pages with people searching for dining options.
              </p>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Chine Digital offers{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('seo')}
                  className={inlineLinkClass}
                >
                  SEO services on the Gold Coast
                </button>{' '}
                to support sustainable organic search visibility.
              </p>
            </div>

            {/* Colorful 3D Isometric Local SEO & AI Search Illustration */}
            <div className="lg:col-span-6">
              <div className="php-float relative rounded-3xl overflow-hidden border border-[#38BDF8]/40 bg-[#0D162C]/85 p-2.5 shadow-[0_24px_70px_-18px_rgba(14,165,233,0.45)]">
                {!seoAi3dFailed ? (
                  <img
                    src={restaurantSeoAi3dImg}
                    alt="Colorful 3D isometric coastal cafe with Google Maps location pin, local SEO search magnifying glass, AI search orb, and organic growth bars"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setSeoAi3dFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <MapPin className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 9 Restaurant SEO Approach Items */}
          <div className="space-y-5">
            <p className="text-base font-bold text-white text-center">
              Our restaurant SEO approach can include:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {restaurantSeoBullets.map((item, idx) => (
                <div
                  key={item}
                  className="nexus-card rounded-2xl p-5 flex items-start gap-3.5 border border-white/10"
                >
                  <span className="font-mono text-xs font-bold text-[#38BDF8] mt-0.5">
                    0{idx + 1}
                  </span>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed text-center max-w-4xl mx-auto pt-1">
              The objective is to establish a technically sound website containing useful information that matches what potential customers are looking for.
            </p>
          </div>

          {/* Local SEO & Google Business Profile Split Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <article className="nexus-card-active rounded-3xl p-7 sm:p-8 space-y-4 border border-[#38BDF8]/35">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center ${ICON_3D_STYLES.coral}`}
              >
                <MapPin className="w-6 h-6 text-white" />
              </div>
              {/* Single solid color subheading only */}
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                Local SEO for Gold Coast Restaurants and Cafés
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Local search visibility is particularly important for restaurants serving customers within a defined geographic area.
                </p>
                <p>
                  Someone searching for a café in Broadbeach, a seafood restaurant in Surfers Paradise or a family restaurant in Robina has a specific local intention.
                </p>
                <p>
                  We help businesses develop relevant local content and improve the consistency of their online information. Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('local-seo')}
                    className={inlineLinkClass}
                  >
                    local SEO services Gold Coast
                  </button>{' '}
                  can support businesses operating throughout Southport, Broadbeach, Surfers Paradise, Burleigh Heads, Robina, Nerang, Coolangatta and surrounding Gold Coast areas.
                </p>
                <p>
                  Rather than creating unnecessary location pages, we focus on useful content that accurately describes your restaurant&apos;s location, services and customer offering.
                </p>
              </div>
            </article>

            <article className="nexus-card-active rounded-3xl p-7 sm:p-8 space-y-4 border border-[#38BDF8]/35">
              <div
                className={`w-12 h-12 rounded-2xl flex items-center justify-center ${ICON_3D_STYLES.emerald}`}
              >
                <Search className="w-6 h-6 text-white" />
              </div>
              {/* Single solid color subheading only */}
              <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                Google Business Profile Optimisation
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Your Google Business Profile is another important way customers discover your restaurant.
                </p>
                <p>
                  Accurate opening hours, contact information, business categories, photographs, website links and relevant profile details help customers understand your venue.
                </p>
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('google-business-profile')}
                    className={inlineLinkClass}
                  >
                    Google Business Profile optimisation services
                  </button>{' '}
                  can help align your website and profile information.
                </p>
                <p>
                  Restaurant owners can also explore the official{' '}
                  <a
                    href={GOOGLE_GBP_PLATFORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={extLinkClass}
                  >
                    <span>Google Business Profile platform</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                  </a>{' '}
                  for information about managing their business presence on Google.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. SEO, AEO AND GEO – PREPARING RESTAURANT WEBSITES FOR AI SEARCH
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">SEO, AEO and GEO – </span>
              <span className="text-[#38BDF8]">
                Preparing Restaurant Websites for AI Search
              </span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Online discovery continues to evolve. Customers can now use traditional search engines and AI-powered tools to research restaurants, compare dining options and ask detailed questions. For example, someone might search:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {aiSearchExamples.map((query, idx) => {
              const variants: Icon3DVariant[] = ['cyan', 'violet', 'amber'];
              return (
                <div
                  key={query}
                  className="nexus-card rounded-2xl p-6 flex items-start gap-4 border border-[#38BDF8]/25"
                >
                  <div
                    className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center ${
                      ICON_3D_STYLES[variants[idx]]
                    }`}
                  >
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-sm sm:text-base font-medium text-white leading-relaxed">
                    {query}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed text-center max-w-4xl mx-auto">
            For search systems to understand your business accurately, your website needs clear, accessible and reliable information. Chine Digital provides{' '}
            <button
              type="button"
              onClick={() => onNavigate('ai-search-optimisation')}
              className={inlineLinkClass}
            >
              AI search optimisation services
            </button>{' '}
            that complement established SEO practices.
          </p>

          <div className="nexus-card rounded-3xl p-7 sm:p-10 space-y-6 border border-[#38BDF8]/30">
            {/* Single solid color subheading only */}
            <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
              What Is AEO and GEO for Restaurants?
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              <p>
                Answer Engine Optimisation (AEO) focuses on presenting information clearly so search and answer systems can understand and retrieve relevant answers.
              </p>
              <p>
                Generative Engine Optimisation (GEO) describes approaches intended to improve how content is discovered and understood within AI-generated search experiences.
              </p>
            </div>

            <p className="text-sm sm:text-base font-semibold text-white">
              For restaurant websites, useful practices can include:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {aeoGeoPractices.map((practice, idx) => (
                <div
                  key={practice}
                  className="rounded-2xl bg-[#0D162C]/70 border border-white/10 p-4 flex items-start gap-3"
                >
                  <span className="font-mono text-xs font-bold text-[#38BDF8] mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="text-sm text-[#CBD5E1] leading-relaxed">
                    {practice}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-2 border-t border-white/10 text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              <p>
                These practices support content clarity and search accessibility, although placement in Google AI Overviews or other AI-generated answers cannot be guaranteed.
              </p>
              <p>
                Our approach connects AI search preparation with conventional SEO, creating a stronger foundation for discoverability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. RESTAURANT DIGITAL MARKETING BEYOND WEBSITE DESIGN
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Restaurant Digital Marketing </span>
              <span className="text-[#38BDF8]">Beyond Website Design</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Your restaurant website can serve as the central destination for your wider digital marketing activities. At Chine Digital, our services extend beyond website development to support customer acquisition and ongoing business growth.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {marketingCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="nexus-card rounded-3xl p-7 sm:p-8 flex flex-col gap-5"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${ICON_3D_STYLES[card.variant]}`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  {/* Single solid color subheading only */}
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {card.title}
                  </h3>
                  <div className="space-y-2.5 text-sm text-[#A8B3C7] leading-relaxed">
                    {card.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. AI AUTOMATION, CUSTOM SOFTWARE AND MOBILE APP DEVELOPMENT FOR RESTAURANTS
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">
                AI Automation, Custom Software and{' '}
              </span>
              <span className="text-[#38BDF8]">
                Mobile App Development for Restaurants
              </span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Chine Digital also provides digital technology solutions for businesses requiring more than a standard website. As your hospitality business grows, you may need systems that support operational efficiency, customer communication and internal processes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {techCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="nexus-card rounded-3xl p-7 sm:p-8 flex flex-col gap-5"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${ICON_3D_STYLES[card.variant]}`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  {/* Single solid color subheading only */}
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {card.title}
                  </h3>
                  <div className="space-y-2.5 text-sm text-[#A8B3C7] leading-relaxed">
                    {card.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. WHY CHOOSE CHINE DIGITAL FOR RESTAURANT WEBSITE DESIGN?
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  Why Choose Chine Digital for{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Restaurant Website Design?
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Choosing a web design agency involves more than comparing colours, templates or website prices. You need a digital partner who understands the importance of usability, technical reliability and long-term business objectives.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Chine Digital is a Gold Coast-based digital agency established in 2017, providing website design, development, SEO, digital marketing and custom technology solutions.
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
                  <div className="sm:col-span-10 space-y-2">
                    {/* Single solid color subheading only */}
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {pt.title}
                    </h3>
                    <div className="space-y-2 text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                      {pt.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. OUR RESTAURANT WEBSITE DESIGN PROCESS (5-STAGE TIMELINE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Our Restaurant Website </span>
              <span className="text-[#38BDF8]">Design Process</span>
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
                  <div
                    className={`relative z-10 w-11 h-11 rounded-2xl text-white font-mono text-xs font-bold flex items-center justify-center ${ICON_3D_STYLES[stage.variant]}`}
                  >
                    {stage.step}
                  </div>
                  <div className="space-y-2.5">
                    {/* Single solid color subheading only */}
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      {stage.title}
                    </h3>
                    <div className="space-y-2 text-xs sm:text-sm text-[#A8B3C7] leading-relaxed">
                      {stage.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          11. RESTAURANT WEBSITE DESIGN FOR DIFFERENT HOSPITALITY BUSINESSES
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">
                Restaurant Website Design for{' '}
              </span>
              <span className="text-[#38BDF8]">
                Different Hospitality Businesses
              </span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Our website design and development solutions can be adapted for different types of hospitality venues.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hospitalityVenues.map((venue) => {
              const Icon = venue.icon;
              return (
                <article
                  key={venue.title}
                  className="nexus-card rounded-3xl p-7 flex items-start gap-5"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl shrink-0 flex items-center justify-center ${ICON_3D_STYLES[venue.variant]}`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="space-y-2">
                    {/* Single solid color subheading only */}
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      {venue.title}
                    </h3>
                    <p className="text-sm text-[#A8B3C7] leading-relaxed">
                      {venue.desc}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="nexus-card rounded-2xl p-6 sm:p-7 border border-[#38BDF8]/30 text-center max-w-4xl mx-auto">
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Explore our{' '}
              <button
                type="button"
                onClick={() => onNavigate('service-industries')}
                className={inlineLinkClass}
              >
                industry-specific digital solutions
              </button>{' '}
              to see how we approach website and technology requirements across different business sectors.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          12. FREQUENTLY ASKED QUESTIONS - RESTAURANT WEBSITE DESIGN GOLD COAST
      ===================================================================== */}
      <section
        id="restaurant-faqs"
        className="py-16 sm:py-20 border-t border-white/10"
      >
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  Frequently Asked Questions -{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Restaurant Website Design Gold Coast
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `restaurant-faq-panel-${idx}`;
                const buttonId = `restaurant-faq-btn-${idx}`;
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
                        <div className="pt-4 space-y-2.5">
                          {faq.a.map((para, pIdx) => (
                            <p key={pIdx}>{para}</p>
                          ))}
                        </div>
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
          13. GET A PROFESSIONAL RESTAURANT WEBSITE THAT SUPPORTS YOUR BUSINESS GROWTH
      ===================================================================== */}
      <section className="pt-8 pb-4">
        <div className={SITE_CONTAINER}>
          <div className="sb-photo-band relative rounded-3xl overflow-hidden border border-[#38BDF8]/40 p-8 sm:p-12 lg:p-16 bg-[#050814]">
            <img
              src={restaurantBackdropImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-45"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/82 via-[#060A17]/80 to-[#050814]/92"
            />

            <div className="relative z-10 max-w-4xl mx-auto text-center space-y-5">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                <span className="text-white">
                  Get a Professional Restaurant Website{' '}
                </span>
                <span className="text-[#38BDF8]">
                  That Supports Your Business Growth
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-3xl mx-auto">
                Your restaurant website should make it easy for customers to discover your business, explore your menu and take action. Whether you need a new restaurant website, a complete redesign, online ordering functionality or a stronger local SEO foundation, Chine Digital can help you plan a solution that aligns with your goals.
              </p>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-3xl mx-auto">
                We bring together custom website design, development, SEO, digital marketing and technology expertise to create practical digital solutions for hospitality businesses.
              </p>

              <div className="pt-2 space-y-1">
                <p className="text-base sm:text-lg font-bold text-white">
                  Ready to improve your restaurant&apos;s online presence?
                </p>
                <p className="text-sm sm:text-base text-[#CBD5E1]">
                  Speak with Chine Digital about your restaurant website design requirements.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Request a Restaurant Website Design Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Contact Chine Digital</span>
                  <ArrowUpRight className="w-4 h-4 text-[#38BDF8]" />
                </button>
              </div>

              <div className="pt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-[#CBD5E1]">
                <a
                  href="tel:0485921955"
                  className="inline-flex items-center gap-2 hover:text-[#38BDF8] transition-colors font-medium"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Phone: 0485 921 955</span>
                </a>
                <span aria-hidden="true" className="text-[#64748B]">
                  ·
                </span>
                <a
                  href="mailto:admin@chinedigital.com.au"
                  className="inline-flex items-center gap-2 hover:text-[#38BDF8] transition-colors font-medium"
                >
                  <Mail className="w-4 h-4 text-[#38BDF8]" />
                  <span>Email: admin@chinedigital.com.au</span>
                </a>
                <span aria-hidden="true" className="text-[#64748B]">
                  ·
                </span>
                <span className="inline-flex items-center gap-2 font-medium">
                  <MapPin className="w-4 h-4 text-[#38BDF8]" />
                  <span>Location: Gold Coast, Queensland, Australia</span>
                </span>
              </div>

              <p className="text-xs sm:text-sm font-semibold text-[#94A3B8] pt-3 border-t border-white/10">
                Chine Digital – Your One-Stop Solutions for All Business Digital Needs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
