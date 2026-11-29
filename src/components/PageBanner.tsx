import React from 'react';
import {
  ArrowRight,
  BarChart3,
  Bot,
  ChevronRight,
  Code2,
  Cpu,
  CreditCard,
  Database,
  Globe,
  Home,
  Layers,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { BRAND_INFO } from '../data/chineContent';
import {
  getServiceCategoryBySlug,
  getSubServiceBySlug,
} from '../data/servicesCatalog';
import { PageRoute } from '../types';

interface PageBannerProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
  isDarkMode?: boolean;
}

interface FloatingBgIcon {
  Icon: React.ElementType;
  positionClass: string;
  sizeClass: string;
  colorClass: string;
  rotateClass: string;
}

interface BannerConfig {
  eyebrow: string;
  badgeTag: string;
  titlePrefix: string;
  titleAccent: string;
  subtitle: string;
  breadcrumbs: { label: string; route?: PageRoute }[];
  iconSet: FloatingBgIcon[];
}

function splitTitleForAccent(fullTitle: string): {
  prefix: string;
  accent: string;
} {
  const words = fullTitle.trim().split(/\s+/);
  if (words.length <= 1) {
    return { prefix: '', accent: fullTitle };
  }
  const splitCount = words.length >= 4 ? 2 : 1;
  return {
    prefix: words.slice(0, words.length - splitCount).join(' '),
    accent: words.slice(words.length - splitCount).join(' '),
  };
}

function buildIconSet(
  icons: [
    React.ElementType,
    React.ElementType,
    React.ElementType,
    React.ElementType,
    React.ElementType,
    React.ElementType,
    React.ElementType,
    React.ElementType,
  ]
): FloatingBgIcon[] {
  const [I1, I2, I3, I4, I5, I6, I7, I8] = icons;
  return [
    {
      Icon: I1,
      positionClass: 'top-4 left-[4%] lg:left-[7%]',
      sizeClass: 'w-12 h-12',
      colorClass: 'text-[#38BDF8]',
      rotateClass: '-rotate-12',
    },
    {
      Icon: I2,
      positionClass: 'top-1/2 -translate-y-1/2 left-[2%] lg:left-[13%]',
      sizeClass: 'w-14 h-14',
      colorClass: 'text-[#60A5FA]',
      rotateClass: 'rotate-6',
    },
    {
      Icon: I3,
      positionClass: 'bottom-4 left-[6%] lg:left-[7%]',
      sizeClass: 'w-11 h-11',
      colorClass: 'text-[#0866FF]',
      rotateClass: 'rotate-12',
    },
    {
      Icon: I4,
      positionClass: 'top-6 left-[19%] hidden xl:flex',
      sizeClass: 'w-10 h-10',
      colorClass: 'text-[#22D3EE]',
      rotateClass: '-rotate-6',
    },
    {
      Icon: I5,
      positionClass: 'top-4 right-[4%] lg:right-[7%]',
      sizeClass: 'w-12 h-12',
      colorClass: 'text-[#38BDF8]',
      rotateClass: 'rotate-12',
    },
    {
      Icon: I6,
      positionClass: 'top-1/2 -translate-y-1/2 right-[2%] lg:right-[13%]',
      sizeClass: 'w-14 h-14',
      colorClass: 'text-[#60A5FA]',
      rotateClass: '-rotate-6',
    },
    {
      Icon: I7,
      positionClass: 'bottom-4 right-[6%] lg:right-[7%]',
      sizeClass: 'w-11 h-11',
      colorClass: 'text-[#22D3EE]',
      rotateClass: '-rotate-12',
    },
    {
      Icon: I8,
      positionClass: 'bottom-6 right-[19%] hidden xl:flex',
      sizeClass: 'w-10 h-10',
      colorClass: 'text-[#38BDF8]',
      rotateClass: 'rotate-6',
    },
  ];
}

function getBannerConfig(currentRoute: PageRoute): BannerConfig {
  const defaultIcons = buildIconSet([
    Cpu,
    Code2,
    Globe,
    Sparkles,
    Layers,
    TrendingUp,
    ShieldCheck,
    Zap,
  ]);

  if (currentRoute === 'home') {
    return {
      eyebrow: 'Welcome to Chine Digital',
      badgeTag: 'Gold Coast, QLD · Est. 2017',
      titlePrefix: 'A House of',
      titleAccent: 'Global Digital Needs',
      subtitle:
        'AI automation, custom software, mobile apps, high-converting websites and SEO built around how your business operates.',
      breadcrumbs: [{ label: 'Home' }],
      iconSet: defaultIcons,
    };
  }

  if (currentRoute === 'about') {
    return {
      eyebrow: 'Gold Coast Digital Agency',
      badgeTag: 'Established 2017 · Carrara, QLD',
      titlePrefix: 'About',
      titleAccent: 'Chine Digital',
      subtitle:
        'Websites, custom software, SEO, AI automation and long-term digital support under one roof in Carrara, Gold Coast.',
      breadcrumbs: [
        { label: 'Home', route: 'home' },
        { label: 'About Us' },
      ],
      iconSet: buildIconSet([
        ShieldCheck,
        Globe,
        Cpu,
        Sparkles,
        Code2,
        TrendingUp,
        Layers,
        Zap,
      ]),
    };
  }

  if (currentRoute === 'services') {
    return {
      eyebrow: 'Full-Stack Digital Capabilities',
      badgeTag: 'Gold Coast & Australia-Wide',
      titlePrefix: 'Digital Services',
      titleAccent: 'Gold Coast',
      subtitle:
        'Explore custom websites, SEO, Google Ads, E-commerce, AI automation, software systems and mobile apps tailored for growth.',
      breadcrumbs: [
        { label: 'Home', route: 'home' },
        { label: 'Services' },
      ],
      iconSet: defaultIcons,
    };
  }

  if (currentRoute === 'portfolio') {
    return {
      eyebrow: 'Selected Client Websites',
      badgeTag: 'Gold Coast & Australia-Wide',
      titlePrefix: 'Web Design Portfolio',
      titleAccent: 'Gold Coast',
      subtitle: '',
      breadcrumbs: [
        { label: 'Home', route: 'home' },
        { label: 'Portfolio' },
      ],
      iconSet: buildIconSet([
        Layers,
        Globe,
        ShoppingBag,
        Sparkles,
        Code2,
        BarChart3,
        Smartphone,
        ShieldCheck,
      ]),
    };
  }

  if (currentRoute === 'case-studies') {
    return {
      eyebrow: 'Selected Client Case Studies',
      badgeTag: 'Gold Coast, Brisbane, Perth & Geelong',
      titlePrefix: 'Web Design & Digital Marketing',
      titleAccent: 'Case Studies',
      subtitle: '',
      breadcrumbs: [
        { label: 'Home', route: 'home' },
        { label: 'Case Studies' },
      ],
      iconSet: buildIconSet([
        Layers,
        Globe,
        TrendingUp,
        Search,
        Code2,
        BarChart3,
        Sparkles,
        ShieldCheck,
      ]),
    };
  }

  if (currentRoute === 'industries-cleaning') {
    return {
      eyebrow: 'INDUSTRY WEBSITE DESIGN | CLEANING BUSINESSES',
      badgeTag: 'Gold Coast & Australia-Wide',
      titlePrefix: 'Cleaning Company Website Design Gold Coast –',
      titleAccent: 'Professional Websites That Generate Enquiries',
      subtitle:
        'Custom Cleaning Business Websites | Local SEO | AI Search Optimisation | Digital Marketing',
      breadcrumbs: [
        { label: 'Home', route: 'home' },
        { label: 'Services', route: 'services' },
        { label: 'Industries We Serve', route: 'service-industries' },
        { label: 'Cleaning Companies' },
      ],
      iconSet: buildIconSet([
        Globe,
        Sparkles,
        Search,
        Smartphone,
        Code2,
        TrendingUp,
        Layers,
        ShieldCheck,
      ]),
    };
  }

  if (currentRoute === 'industries-construction') {
    return {
      eyebrow: 'INDUSTRY WEBSITE DESIGN | CONSTRUCTION',
      badgeTag: 'Gold Coast & Australia-Wide',
      titlePrefix: 'Construction Company Website Design Gold Coast –',
      titleAccent: 'Built to Win Your Next Project',
      subtitle:
        'Custom, mobile-first websites for builders, contractors and construction companies. Show off your projects, prove your credentials and turn local searches into quote requests.',
      breadcrumbs: [
        { label: 'Home', route: 'home' },
        { label: 'Services', route: 'services' },
        { label: 'Industries We Serve', route: 'service-industries' },
        { label: 'Construction Companies' },
      ],
      iconSet: buildIconSet([
        Layers,
        Globe,
        ShieldCheck,
        Search,
        Smartphone,
        Code2,
        TrendingUp,
        Sparkles,
      ]),
    };
  }

  if (currentRoute === 'industries-fitness') {
    return {
      eyebrow: 'INDUSTRY WEBSITE DESIGN | FITNESS & GYMS',
      badgeTag: 'Gold Coast & Australia-Wide',
      titlePrefix: 'Fitness Industry Website Design',
      titleAccent: 'Gold Coast',
      subtitle:
        "Custom websites for gyms, studios and personal trainers. They're built to be found on Google and AI search, and to make booking a first session easy.",
      breadcrumbs: [
        { label: 'Home', route: 'home' },
        { label: 'Services', route: 'services' },
        { label: 'Industries We Serve', route: 'service-industries' },
        { label: 'Fitness & Gyms' },
      ],
      iconSet: buildIconSet([
        Zap,
        Globe,
        Smartphone,
        Search,
        TrendingUp,
        ShieldCheck,
        Sparkles,
        Layers,
      ]),
    };
  }

  if (currentRoute === 'industries-healthcare') {
    return {
      eyebrow: 'INDUSTRY WEBSITE DESIGN | HEALTHCARE & MEDICAL',
      badgeTag: 'Gold Coast & Australia-Wide',
      titlePrefix: 'Healthcare Website Design Gold Coast:',
      titleAccent: 'Websites That Earn Patient Trust',
      subtitle:
        'Secure, accessible and search-ready websites for GPs, dentists, specialists and allied health clinics, designed and built on the Gold Coast by Chine Digital.',
      breadcrumbs: [
        { label: 'Home', route: 'home' },
        { label: 'Services', route: 'services' },
        { label: 'Industries We Serve', route: 'service-industries' },
        { label: 'Healthcare & Medical' },
      ],
      iconSet: buildIconSet([
        ShieldCheck,
        Globe,
        Search,
        Smartphone,
        Layers,
        Sparkles,
        Code2,
        TrendingUp,
      ]),
    };
  }

  if (currentRoute === 'industries-real-estate') {
    return {
      eyebrow: 'INDUSTRY WEBSITE DESIGN | REAL ESTATE',
      badgeTag: 'Gold Coast & Australia-Wide',
      titlePrefix: 'Real Estate Website Design Gold Coast –',
      titleAccent: 'Built to Bring In Appraisals',
      subtitle: '',
      breadcrumbs: [
        { label: 'Home', route: 'home' },
        { label: 'Services', route: 'services' },
        { label: 'Industries We Serve', route: 'service-industries' },
        { label: 'Real Estate' },
      ],
      iconSet: buildIconSet([
        Home,
        Globe,
        Search,
        Smartphone,
        Layers,
        TrendingUp,
        ShieldCheck,
        Sparkles,
      ]),
    };
  }

  if (currentRoute === 'industries-removalist') {
    return {
      eyebrow: 'INDUSTRY WEBSITE DESIGN | REMOVALISTS',
      badgeTag: 'Gold Coast & Australia-Wide',
      titlePrefix: 'Removalist Website Design',
      titleAccent: 'Gold Coast',
      subtitle:
        'Websites that turn "removalists near me" searches into booked moves.',
      breadcrumbs: [
        { label: 'Home', route: 'home' },
        { label: 'Services', route: 'services' },
        { label: 'Industries We Serve', route: 'service-industries' },
        { label: 'Removalists' },
      ],
      iconSet: buildIconSet([
        MapPin,
        Globe,
        Search,
        Smartphone,
        Layers,
        TrendingUp,
        ShieldCheck,
        Sparkles,
      ]),
    };
  }

  if (currentRoute === 'industries-restaurant') {
    return {
      eyebrow: 'INDUSTRY WEBSITE DESIGN | RESTAURANTS & CAFÉS',
      badgeTag: 'Gold Coast & Australia-Wide',
      titlePrefix: 'Restaurant Website Design',
      titleAccent: 'Gold Coast',
      subtitle: '',
      breadcrumbs: [
        { label: 'Home', route: 'home' },
        { label: 'Services', route: 'services' },
        { label: 'Industries We Serve', route: 'service-industries' },
        { label: 'Restaurants & Hospitality' },
      ],
      iconSet: buildIconSet([
        Sparkles,
        Globe,
        Search,
        Smartphone,
        ShoppingBag,
        TrendingUp,
        Layers,
        ShieldCheck,
      ]),
    };
  }

  if (currentRoute === 'industries-retail') {
    return {
      eyebrow: 'INDUSTRY WEBSITE DESIGN | RETAIL & ECOMMERCE',
      badgeTag: 'Gold Coast & Australia-Wide',
      titlePrefix: 'Retail Website Design Gold Coast –',
      titleAccent: 'Custom Websites for Retail Businesses',
      subtitle: '',
      breadcrumbs: [
        { label: 'Home', route: 'home' },
        { label: 'Services', route: 'services' },
        { label: 'Industries We Serve', route: 'service-industries' },
        { label: 'Retail Businesses' },
      ],
      iconSet: buildIconSet([
        ShoppingBag,
        CreditCard,
        Globe,
        Search,
        Smartphone,
        TrendingUp,
        Layers,
        Sparkles,
      ]),
    };
  }

  if (currentRoute === 'industries-tourism') {
    return {
      eyebrow: 'INDUSTRY WEBSITE DESIGN | TOURISM & TRAVEL',
      badgeTag: 'Gold Coast & Australia-Wide',
      titlePrefix: 'Tourism Industry Website Design',
      titleAccent: 'Gold Coast',
      subtitle: '',
      breadcrumbs: [
        { label: 'Home', route: 'home' },
        { label: 'Services', route: 'services' },
        { label: 'Industries We Serve', route: 'service-industries' },
        { label: 'Tourism & Travel' },
      ],
      iconSet: buildIconSet([
        MapPin,
        Globe,
        Search,
        Smartphone,
        Sparkles,
        TrendingUp,
        Layers,
        ShieldCheck,
      ]),
    };
  }

  if (currentRoute === 'industries-tradies') {
    return {
      eyebrow: 'INDUSTRY WEBSITE DESIGN | TRADIES & HOME SERVICES',
      badgeTag: 'Gold Coast & Australia-Wide',
      titlePrefix: 'Tradies Website Design',
      titleAccent: 'Gold Coast',
      subtitle: '',
      breadcrumbs: [
        { label: 'Home', route: 'home' },
        { label: 'Services', route: 'services' },
        { label: 'Industries We Serve', route: 'service-industries' },
        { label: 'Tradies & Home Services' },
      ],
      iconSet: buildIconSet([
        Zap,
        Globe,
        Search,
        Smartphone,
        Layers,
        TrendingUp,
        ShieldCheck,
        Sparkles,
      ]),
    };
  }

  if (currentRoute === 'contact') {
    return {
      eyebrow: 'Direct Executive Channel',
      badgeTag: 'Fast Response · Gold Coast Team',
      titlePrefix: 'Start Your Next',
      titleAccent: 'Digital Project',
      subtitle:
        'Speak directly with our Carrara, Gold Coast team about websites, custom software, SEO, AI automation or ongoing support.',
      breadcrumbs: [
        { label: 'Home', route: 'home' },
        { label: 'Contact' },
      ],
      iconSet: buildIconSet([
        Phone,
        Globe,
        Sparkles,
        ShieldCheck,
        Zap,
        Layers,
        Code2,
        TrendingUp,
      ]),
    };
  }

  const subService = getSubServiceBySlug(currentRoute);
  const category = getServiceCategoryBySlug(
    subService ? subService.categorySlug : currentRoute
  );

  const categorySlug = subService
    ? subService.categorySlug
    : category?.slug || 'service-ai';

  let categoryIcons = defaultIcons;
  if (categorySlug === 'service-ai') {
    categoryIcons = buildIconSet([
      Bot,
      Cpu,
      Database,
      Sparkles,
      Zap,
      Layers,
      Code2,
      ShieldCheck,
    ]);
  } else if (categorySlug === 'service-software') {
    categoryIcons = buildIconSet([
      Code2,
      Database,
      Smartphone,
      Layers,
      Cpu,
      ShieldCheck,
      Zap,
      Globe,
    ]);
  } else if (categorySlug === 'service-marketing') {
    categoryIcons = buildIconSet([
      TrendingUp,
      Search,
      BarChart3,
      Globe,
      Sparkles,
      Zap,
      Layers,
      ShieldCheck,
    ]);
  } else if (categorySlug === 'service-ecommerce') {
    categoryIcons = buildIconSet([
      ShoppingBag,
      CreditCard,
      TrendingUp,
      Globe,
      Zap,
      Sparkles,
      Layers,
      ShieldCheck,
    ]);
  } else if (categorySlug === 'service-web') {
    categoryIcons = buildIconSet([
      Globe,
      Code2,
      Layers,
      Smartphone,
      Zap,
      Sparkles,
      Search,
      ShieldCheck,
    ]);
  } else if (categorySlug === 'service-support') {
    categoryIcons = buildIconSet([
      ShieldCheck,
      Database,
      Zap,
      Globe,
      Cpu,
      Layers,
      Code2,
      Sparkles,
    ]);
  }

  if (subService) {
    if (currentRoute === 'php-website-development') {
      return {
        eyebrow: subService.categoryName,
        badgeTag: 'Gold Coast & Australia-Wide',
        titlePrefix: 'PHP Website Development',
        titleAccent: 'Gold Coast',
        subtitle:
          'Custom PHP websites and web applications that are secure, fast and built around the way your business works.',
        breadcrumbs: [
          { label: 'Home', route: 'home' },
          { label: 'Services', route: 'services' },
          { label: subService.categoryName, route: subService.categorySlug },
          { label: subService.name },
        ],
        iconSet: categoryIcons,
      };
    }

    if (currentRoute === 'website-design') {
      return {
        eyebrow: subService.categoryName,
        badgeTag: 'Gold Coast & Australia-Wide',
        titlePrefix: 'Website Design',
        titleAccent: 'Gold Coast',
        subtitle:
          'Custom, mobile-first websites that rank on Google, show up in AI search and turn visitors into enquiries.',
        breadcrumbs: [
          { label: 'Home', route: 'home' },
          { label: 'Services', route: 'services' },
          { label: subService.categoryName, route: subService.categorySlug },
          { label: subService.name },
        ],
        iconSet: categoryIcons,
      };
    }

    if (currentRoute === 'website-development') {
      return {
        eyebrow: subService.categoryName,
        badgeTag: 'Gold Coast & Australia-Wide',
        titlePrefix: 'Website Development Gold Coast –',
        titleAccent: 'Custom Websites Built for Business Growth',
        subtitle:
          'Professional Website Development, Custom Programming and Scalable Digital Solutions',
        breadcrumbs: [
          { label: 'Home', route: 'home' },
          { label: 'Services', route: 'services' },
          { label: subService.categoryName, route: subService.categorySlug },
          { label: subService.name },
        ],
        iconSet: categoryIcons,
      };
    }

    if (currentRoute === 'website-redesign') {
      return {
        eyebrow: subService.categoryName,
        badgeTag: 'Gold Coast & Australia-Wide',
        titlePrefix: 'Website Redesign Gold Coast —',
        titleAccent: 'Turn More Visits Into Enquiries',
        subtitle:
          'Custom design, stronger SEO foundations and a better customer experience — built around your business.',
        breadcrumbs: [
          { label: 'Home', route: 'home' },
          { label: 'Services', route: 'services' },
          { label: subService.categoryName, route: subService.categorySlug },
          { label: subService.name },
        ],
        iconSet: categoryIcons,
      };
    }

    if (currentRoute === 'website-speed-optimisation') {
      return {
        eyebrow: subService.categoryName,
        badgeTag: 'Gold Coast & Australia-Wide',
        titlePrefix: 'Website Speed Optimisation',
        titleAccent: 'Gold Coast',
        subtitle:
          'Faster pages. Smoother browsing. An easier path to enquiry.',
        breadcrumbs: [
          { label: 'Home', route: 'home' },
          { label: 'Services', route: 'services' },
          { label: subService.categoryName, route: subService.categorySlug },
          { label: subService.name },
        ],
        iconSet: categoryIcons,
      };
    }

    if (currentRoute === 'wordpress-website-development') {
      return {
        eyebrow: subService.categoryName,
        badgeTag: 'Gold Coast & Australia-Wide',
        titlePrefix: 'WordPress Website Development',
        titleAccent: 'Gold Coast',
        subtitle:
          'Flexible WordPress websites that help your business attract enquiries and manage content with confidence.',
        breadcrumbs: [
          { label: 'Home', route: 'home' },
          { label: 'Services', route: 'services' },
          { label: subService.categoryName, route: subService.categorySlug },
          { label: subService.name },
        ],
        iconSet: categoryIcons,
      };
    }

    if (currentRoute === 'shopify-website-development') {
      return {
        eyebrow: 'Shopify E-commerce Architecture',
        badgeTag: 'Gold Coast & Australia-Wide',
        titlePrefix: 'Shopify Website Development',
        titleAccent: 'Gold Coast',
        subtitle: '',
        breadcrumbs: [
          { label: 'Home', route: 'home' },
          { label: 'Services', route: 'services' },
          { label: 'E-commerce', route: 'service-ecommerce' },
          { label: 'Shopify Website Development' },
        ],
        iconSet: categoryIcons,
      };
    }

    if (currentRoute === 'ecommerce-website-design') {
      return {
        eyebrow: 'E-commerce Architecture',
        badgeTag: 'Gold Coast & Australia-Wide',
        titlePrefix: 'E-commerce Website Design',
        titleAccent: 'Gold Coast',
        subtitle: '',
        breadcrumbs: [
          { label: 'Home', route: 'home' },
          { label: 'Services', route: 'services' },
          { label: 'E-commerce', route: 'service-ecommerce' },
          { label: 'E-commerce Website Design' },
        ],
        iconSet: categoryIcons,
      };
    }

    if (currentRoute === 'ai-agent-development') {
      return {
        eyebrow: subService.categoryName,
        badgeTag: 'Gold Coast & Australia-Wide',
        titlePrefix: 'AI Agent Development',
        titleAccent: 'Gold Coast',
        subtitle:
          'Custom AI agents that answer enquiries, book jobs, follow up leads and handle admin, built by a local Gold Coast team.',
        breadcrumbs: [
          { label: 'Home', route: 'home' },
          { label: 'Services', route: 'services' },
          { label: subService.categoryName, route: subService.categorySlug },
          { label: subService.name },
        ],
        iconSet: categoryIcons,
      };
    }

    if (currentRoute === 'ai-automation') {
      return {
        eyebrow: subService.categoryName,
        badgeTag: 'Gold Coast & Australia-Wide',
        titlePrefix: 'AI Automation',
        titleAccent: 'Gold Coast',
        subtitle:
          'Less repetitive work. Better-connected systems. More time for your business.',
        breadcrumbs: [
          { label: 'Home', route: 'home' },
          { label: 'Services', route: 'services' },
          { label: subService.categoryName, route: subService.categorySlug },
          { label: subService.name },
        ],
        iconSet: categoryIcons,
      };
    }

    if (currentRoute === 'ai-business-assistants') {
      return {
        eyebrow: subService.categoryName,
        badgeTag: 'Gold Coast & Australia-Wide',
        titlePrefix: 'AI Business Assistants',
        titleAccent: 'Gold Coast',
        subtitle:
          'Less repetitive admin. More time for your customers. AI assistants built around your business.',
        breadcrumbs: [
          { label: 'Home', route: 'home' },
          { label: 'Services', route: 'services' },
          { label: subService.categoryName, route: subService.categorySlug },
          { label: subService.name },
        ],
        iconSet: categoryIcons,
      };
    }

    if (currentRoute === 'ai-chatbot-development') {
      return {
        eyebrow: subService.categoryName,
        badgeTag: 'Gold Coast & Australia-Wide',
        titlePrefix: 'AI Chatbot Development',
        titleAccent: 'Gold Coast',
        subtitle:
          'Helpful answers. Better enquiries. A more responsive business.',
        breadcrumbs: [
          { label: 'Home', route: 'home' },
          { label: 'Services', route: 'services' },
          { label: subService.categoryName, route: subService.categorySlug },
          { label: subService.name },
        ],
        iconSet: categoryIcons,
      };
    }

    if (currentRoute === 'ai-solutions') {
      return {
        eyebrow: subService.categoryName,
        badgeTag: 'Gold Coast & Australia-Wide',
        titlePrefix: 'AI Solutions Gold Coast:',
        titleAccent:
          'Practical AI That Saves Time and Grows Your Business',
        subtitle:
          'AI chatbots, automation, AI agents and custom software – planned, built and supported by a Gold Coast digital agency working with local businesses since 2017.',
        breadcrumbs: [
          { label: 'Home', route: 'home' },
          { label: 'Services', route: 'services' },
          { label: subService.categoryName, route: subService.categorySlug },
          { label: subService.name },
        ],
        iconSet: categoryIcons,
      };
    }

    if (currentRoute === 'domain-management') {
      return {
        eyebrow: subService.categoryName,
        badgeTag: 'Gold Coast & Australia-Wide',
        titlePrefix: 'Domain Management Gold Coast',
        titleAccent: 'Businesses Can Trust',
        subtitle:
          'Registrations, renewals, DNS and transfers handled by a local Gold Coast team – so your website and email stay online and your domain stays in your name.',
        breadcrumbs: [
          { label: 'Home', route: 'home' },
          { label: 'Services', route: 'services' },
          { label: subService.categoryName, route: subService.categorySlug },
          { label: subService.name },
        ],
        iconSet: categoryIcons,
      };
    }

    if (currentRoute === 'website-hosting') {
      return {
        eyebrow: subService.categoryName,
        badgeTag: 'Gold Coast & Australia-Wide',
        titlePrefix: 'Website Hosting',
        titleAccent: 'Gold Coast',
        subtitle:
          'A stronger foundation for your website. Clear support for your business.',
        breadcrumbs: [
          { label: 'Home', route: 'home' },
          { label: 'Services', route: 'services' },
          { label: subService.categoryName, route: subService.categorySlug },
          { label: subService.name },
        ],
        iconSet: categoryIcons,
      };
    }

    if (currentRoute === 'website-maintenance') {
      return {
        eyebrow: subService.categoryName,
        badgeTag: 'Gold Coast & Australia-Wide',
        titlePrefix: 'Website Maintenance',
        titleAccent: 'Gold Coast',
        subtitle:
          'Keep your website updated, dependable and ready for your next customer.',
        breadcrumbs: [
          { label: 'Home', route: 'home' },
          { label: 'Services', route: 'services' },
          { label: subService.categoryName, route: subService.categorySlug },
          { label: subService.name },
        ],
        iconSet: categoryIcons,
      };
    }

    if (currentRoute === 'business-workflow-automation') {
      return {
        eyebrow: subService.categoryName,
        badgeTag: 'Gold Coast & Australia-Wide',
        titlePrefix: 'Business Workflow Automation',
        titleAccent: 'for Gold Coast Businesses',
        subtitle:
          'Less admin, fewer errors, faster follow-ups. We connect your systems and automate the repetitive work, so your team can spend its time on customers and growth.',
        breadcrumbs: [
          { label: 'Home', route: 'home' },
          { label: 'Services', route: 'services' },
          { label: subService.categoryName, route: subService.categorySlug },
          { label: subService.name },
        ],
        iconSet: categoryIcons,
      };
    }

    const { prefix, accent } = splitTitleForAccent(subService.name);
    return {
      eyebrow: subService.categoryName,
      badgeTag: 'Gold Coast & Australia-Wide',
      titlePrefix: prefix,
      titleAccent: accent,
      subtitle: subService.tagline,
      breadcrumbs: [
        { label: 'Home', route: 'home' },
        { label: 'Services', route: 'services' },
        { label: subService.categoryName, route: subService.categorySlug },
        { label: subService.name },
      ],
      iconSet: categoryIcons,
    };
  }

  if (category) {
    const { prefix, accent } = splitTitleForAccent(category.title);
    return {
      eyebrow: 'Specialised Digital Solutions',
      badgeTag: `${category.subServices.length} Services · Gold Coast`,
      titlePrefix: prefix,
      titleAccent: accent,
      subtitle: category.description,
      breadcrumbs: [
        { label: 'Home', route: 'home' },
        { label: 'Services', route: 'services' },
        { label: category.title },
      ],
      iconSet: categoryIcons,
    };
  }

  return {
    eyebrow: 'Chine Digital',
    badgeTag: 'Gold Coast, QLD',
    titlePrefix: 'Chine',
    titleAccent: 'Digital',
    subtitle: 'Websites, AI Automation, Custom Software & Digital Marketing.',
    breadcrumbs: [{ label: 'Home', route: 'home' }],
    iconSet: defaultIcons,
  };
}

export const PageBanner: React.FC<PageBannerProps> = ({
  currentRoute,
  onNavigate,
  onOpenEstimator,
  isDarkMode = true,
}) => {
  const {
    eyebrow,
    badgeTag,
    titlePrefix,
    titleAccent,
    subtitle,
    breadcrumbs,
    iconSet,
  } = getBannerConfig(currentRoute);

  const isPortfolioBanner = currentRoute === 'portfolio';
  const isCaseStudiesBanner = currentRoute === 'case-studies';
  const isCleaningIndustryBanner = currentRoute === 'industries-cleaning';
  const isFitnessIndustryBanner = currentRoute === 'industries-fitness';
  const isHealthcareIndustryBanner = currentRoute === 'industries-healthcare';
  const isRealEstateIndustryBanner = currentRoute === 'industries-real-estate';
  const isRemovalistIndustryBanner = currentRoute === 'industries-removalist';
  const isRestaurantIndustryBanner = currentRoute === 'industries-restaurant';
  const isRetailIndustryBanner = currentRoute === 'industries-retail';
  const isTourismIndustryBanner = currentRoute === 'industries-tourism';
  const isTradiesIndustryBanner = currentRoute === 'industries-tradies';
  const isTitleOnlyBanner =
    isPortfolioBanner ||
    isCaseStudiesBanner ||
    isRealEstateIndustryBanner ||
    isRestaurantIndustryBanner ||
    isRetailIndustryBanner ||
    isTourismIndustryBanner ||
    isTradiesIndustryBanner;
  const isIndustryBanner =
    currentRoute === 'service-industries' ||
    currentRoute.startsWith('industries-');
  const isDualColorH1Banner =
    isTitleOnlyBanner ||
    isIndustryBanner ||
    currentRoute === 'php-website-development' ||
    currentRoute === 'website-design' ||
    currentRoute === 'website-development' ||
    currentRoute === 'website-redesign' ||
    currentRoute === 'website-speed-optimisation' ||
    currentRoute === 'wordpress-website-development' ||
    currentRoute === 'shopify-website-development' ||
    currentRoute === 'ecommerce-website-design' ||
    currentRoute === 'ai-agent-development' ||
    currentRoute === 'ai-automation' ||
    currentRoute === 'ai-business-assistants' ||
    currentRoute === 'ai-chatbot-development' ||
    currentRoute === 'ai-solutions' ||
    currentRoute === 'domain-management' ||
    currentRoute === 'website-hosting' ||
    currentRoute === 'website-maintenance' ||
    currentRoute === 'business-workflow-automation';
  const isPhpBanner = currentRoute === 'php-website-development';
  const isWebsiteRedesignBanner = currentRoute === 'website-redesign';
  const isWebsiteSpeedBanner = currentRoute === 'website-speed-optimisation';
  const isWordpressBanner = currentRoute === 'wordpress-website-development';
  const isShopifyBanner = currentRoute === 'shopify-website-development';
  const isAiAgentBanner = currentRoute === 'ai-agent-development';
  const isAiAutomationBanner = currentRoute === 'ai-automation';
  const isAiAssistantsBanner = currentRoute === 'ai-business-assistants';
  const isAiChatbotBanner = currentRoute === 'ai-chatbot-development';
  const isAiSolutionsBanner = currentRoute === 'ai-solutions';
  const isDomainManagementBanner = currentRoute === 'domain-management';
  const isWebsiteHostingBanner = currentRoute === 'website-hosting';
  const isWebsiteMaintenanceBanner = currentRoute === 'website-maintenance';
  const isWorkflowAutomationBanner =
    currentRoute === 'business-workflow-automation';

  return (
    <section
      aria-label="Page title banner"
      className={`relative overflow-hidden border-b ${
        isDarkMode
          ? 'bg-transparent border-[#38BDF8]/20'
          : 'bg-transparent border-[#93C5FD]/45'
      }`}
    >
      {/* 1. Rich Brand-Matched Midnight-Cobalt & Electric Cyan Wash (solid top-to-bottom with no bottom fade) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background: isDarkMode
              ? 'linear-gradient(125deg, rgba(8, 22, 62, 0.92) 0%, rgba(8, 102, 255, 0.36) 35%, rgba(14, 165, 233, 0.24) 62%, rgba(9, 25, 72, 0.90) 100%)'
              : 'linear-gradient(125deg, rgba(219, 234, 254, 0.94) 0%, rgba(186, 230, 253, 0.85) 45%, rgba(224, 242, 254, 0.92) 100%)',
          }}
        />

        {/* Concentrated Brand Blue & Cyan Glow Blooms */}
        <div
          className="absolute inset-0"
          style={{
            background: isDarkMode
              ? 'radial-gradient(ellipse 65% 85% at 50% 20%, rgba(56, 189, 248, 0.22) 0%, rgba(8, 102, 255, 0.26) 38%, rgba(6, 10, 23, 0) 86%)'
              : 'radial-gradient(ellipse 65% 85% at 50% 20%, rgba(56, 189, 248, 0.28) 0%, rgba(37, 99, 235, 0.16) 44%, rgba(248, 250, 252, 0) 88%)',
          }}
        />

        <div
          className={`absolute -top-12 left-[14%] w-80 h-52 rounded-full blur-[100px] ${
            isDarkMode ? 'bg-[#0866FF]/35' : 'bg-[#38BDF8]/30'
          }`}
        />
        <div
          className={`absolute -top-10 right-[14%] w-80 h-52 rounded-full blur-[105px] ${
            isDarkMode ? 'bg-[#0EA5E9]/30' : 'bg-[#60A5FA]/28'
          }`}
        />
      </div>

      {/* 2. Faded Atmospheric Icon Constellation in Left & Right Flanks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          maskImage:
            'radial-gradient(ellipse 92% 85% at 50% 50%, rgba(0,0,0,0.3) 20%, rgba(0,0,0,0.95) 68%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 92% 85% at 50% 50%, rgba(0,0,0,0.3) 20%, rgba(0,0,0,0.95) 68%, rgba(0,0,0,0) 100%)',
        }}
      >
        <div className="relative max-w-[1240px] mx-auto h-full hidden sm:block">
          {iconSet.map(({ Icon, positionClass, sizeClass, colorClass, rotateClass }, idx) => (
            <div
              key={idx}
              className={`absolute ${positionClass} ${sizeClass} ${rotateClass} rounded-2xl flex items-center justify-center backdrop-blur-sm ${
                isDarkMode
                  ? 'bg-[#0D162C]/45 border border-[#38BDF8]/15 opacity-50 shadow-lg shadow-[#0866FF]/15'
                  : 'bg-white/65 border border-[#0866FF]/15 opacity-60 shadow-sm'
              }`}
            >
              <Icon className={`w-1/2 h-1/2 ${colorClass} opacity-75`} />
            </div>
          ))}
        </div>
      </div>

      {/* 3. Centered Compact Premium Stage */}
      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-7 sm:pt-9 sm:pb-8">
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center space-y-3">
          {/* Frosted Breadcrumb Capsule */}
          {breadcrumbs.length > 1 && (
            <nav
              aria-label="Breadcrumb"
              className={`inline-flex flex-wrap items-center justify-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] backdrop-blur-md border ${
                isDarkMode
                  ? 'bg-[#0D162C]/65 border-[#38BDF8]/25 text-[#8E9EB5]'
                  : 'bg-white/85 border-[#93C5FD]/60 text-slate-600 shadow-xs'
              }`}
            >
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <React.Fragment key={`${crumb.label}-${index}`}>
                    {index > 0 && (
                      <ChevronRight
                        aria-hidden="true"
                        className="w-3 h-3 shrink-0 opacity-55"
                      />
                    )}
                    {crumb.route && !isLast ? (
                      <button
                        type="button"
                        onClick={() => onNavigate(crumb.route as PageRoute)}
                        className="inline-flex items-center gap-1 hover:text-[#38BDF8] transition-colors cursor-pointer font-medium"
                      >
                        {index === 0 && <Home className="w-3 h-3 shrink-0" />}
                        <span>{crumb.label}</span>
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#38BDF8] font-semibold">
                        {index === 0 && <Home className="w-3 h-3 shrink-0" />}
                        <span>{crumb.label}</span>
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </nav>
          )}

          {/* Dual Context Pills (omitted on title-only Portfolio & Case Studies banners) */}
          {!isTitleOnlyBanner && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>{eyebrow}</span>
              </div>
              <div className="nexus-pill">
                <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>{badgeTag}</span>
              </div>
            </div>
          )}

          {/* Centered Heading & Optional Route Subtitle */}
          <div className="space-y-2.5 pt-0.5">
            {isDualColorH1Banner ? (
              <h1
                className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                <span className={isDarkMode ? 'text-white' : 'text-[#0F172A]'}>
                  {titlePrefix}{' '}
                </span>
                <span className={isDarkMode ? 'text-[#38BDF8]' : 'text-[#0866FF]'}>
                  {titleAccent}
                </span>
              </h1>
            ) : (
              <div
                className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-white font-['Outfit'] tracking-tight leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                {titlePrefix ? (
                  <>
                    <span>{titlePrefix} </span>
                    <span className="bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#0866FF] bg-clip-text text-transparent">
                      {titleAccent}
                    </span>
                  </>
                ) : (
                  <span className="bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#0866FF] bg-clip-text text-transparent">
                    {titleAccent}
                  </span>
                )}
              </div>
            )}

            <div className="nexus-title-line" />

            {Boolean(subtitle) &&
              (isPhpBanner ||
                currentRoute === 'website-design' ||
                isIndustryBanner ||
                isWebsiteRedesignBanner ||
                isWebsiteSpeedBanner ||
                isWordpressBanner ||
                isAiAgentBanner ||
                isAiAutomationBanner ||
                isAiAssistantsBanner ||
                isAiChatbotBanner ||
                isAiSolutionsBanner ||
                isDomainManagementBanner ||
                isWebsiteHostingBanner ||
                isWebsiteMaintenanceBanner ||
                isWorkflowAutomationBanner) && (
              <p
                className={`pt-2 text-sm sm:text-base lg:text-lg font-medium max-w-2xl mx-auto leading-relaxed ${
                  isDarkMode ? 'text-[#CBD5E1]' : 'text-slate-700'
                }`}
              >
                {subtitle}
              </p>
            )}

            {isPhpBanner && (
              <p
                className={`text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed ${
                  isDarkMode ? 'text-[#94A3B8]' : 'text-slate-600'
                }`}
              >
                Chine Digital: Your One-Stop Solutions for All Business Digital Needs.
              </p>
            )}

            {isWebsiteRedesignBanner && (
              <p
                className={`text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed ${
                  isDarkMode ? 'text-[#94A3B8]' : 'text-slate-600'
                }`}
              >
                Refresh your online presence with Chine Digital. We redesign
                websites to help customers understand your services, navigate
                with confidence and take the next step. Based on the Gold Coast,
                we support businesses locally and across Australia.
              </p>
            )}

            {isWebsiteSpeedBanner && (
              <p
                className={`text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed ${
                  isDarkMode ? 'text-[#94A3B8]' : 'text-slate-600'
                }`}
              >
                Help customers explore your website without unnecessary delays.
                Chine Digital improves website loading, responsiveness and
                stability for Gold Coast businesses, with support available
                Australia-wide.
              </p>
            )}

            {isAiAutomationBanner && (
              <div
                className={`space-y-2.5 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed ${
                  isDarkMode ? 'text-[#94A3B8]' : 'text-slate-600'
                }`}
              >
                <p>
                  Chine Digital helps Gold Coast businesses simplify everyday
                  operations with AI automation designed around their people,
                  processes and existing technology. From organising enquiries
                  to connecting customer records, we help turn repetitive tasks
                  into manageable workflows.
                </p>
                <p>
                  Based on the Gold Coast and serving businesses Australia-wide,
                  we combine AI automation with custom website development,
                  digital marketing and software expertise.
                </p>
              </div>
            )}

            {isAiAssistantsBanner && (
              <div
                className={`space-y-2.5 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed ${
                  isDarkMode ? 'text-[#94A3B8]' : 'text-slate-600'
                }`}
              >
                <p>
                  Chine Digital develops custom AI business assistants for Gold
                  Coast businesses that want to manage enquiries, organise
                  information and simplify everyday work. We connect AI
                  capabilities with your website, approved business content and
                  suitable software systems, creating practical tools that
                  support your team.
                </p>
                <p>
                  Based on the Gold Coast, Queensland, we support small and
                  medium-sized businesses locally and across Australia.
                </p>
              </div>
            )}

            {isAiChatbotBanner && (
              <div
                className={`space-y-2.5 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed ${
                  isDarkMode ? 'text-[#94A3B8]' : 'text-slate-600'
                }`}
              >
                <p>
                  Chine Digital develops custom AI chatbots that help customers
                  find information, ask questions and take the next step with
                  your business. Based on the Gold Coast and serving clients
                  Australia-wide, we bring website development, artificial
                  intelligence and business integration together to create chat
                  experiences built around your customers.
                </p>
                <p>
                  From answering common questions to collecting quote requests,
                  your chatbot should have a clear purpose and fit the way your
                  team works.
                </p>
              </div>
            )}

            {isWebsiteHostingBanner && (
              <div
                className={`space-y-2.5 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed ${
                  isDarkMode ? 'text-[#94A3B8]' : 'text-slate-600'
                }`}
              >
                <p>
                  Your website needs a hosting setup that suits how your
                  business works. Chine Digital helps Gold Coast businesses
                  explore website hosting, migration and ongoing care, with
                  practical guidance from a local digital agency.
                </p>
                <p>
                  Launching a new website or reviewing your current provider?
                  Talk to us about your platform, performance concerns and
                  support requirements.
                </p>
              </div>
            )}

            {isWebsiteMaintenanceBanner && (
              <p
                className={`text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed ${
                  isDarkMode ? 'text-[#94A3B8]' : 'text-slate-600'
                }`}
              >
                Your website supports enquiries, bookings and sales every day.
                Chine Digital provides website maintenance for Gold Coast
                businesses, with support tailored to your platform, priorities
                and business needs. From routine updates to troubleshooting, we
                help you look after the website your customers rely on.
              </p>
            )}
          </div>

          {/* Compact Action Pair (omitted on title-only Portfolio & Case Studies banners) */}
          {!isTitleOnlyBanner && (
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={
                isCleaningIndustryBanner ||
                isFitnessIndustryBanner ||
                isHealthcareIndustryBanner ||
                isRealEstateIndustryBanner ||
                isRemovalistIndustryBanner ||
                isRestaurantIndustryBanner ||
                isWebsiteRedesignBanner ||
                isWebsiteSpeedBanner ||
                isAiAutomationBanner ||
                isAiAssistantsBanner ||
                isAiChatbotBanner ||
                isAiSolutionsBanner ||
                isDomainManagementBanner ||
                isWebsiteHostingBanner ||
                isWebsiteMaintenanceBanner ||
                isWorkflowAutomationBanner
                  ? () => onNavigate('contact')
                  : onOpenEstimator
              }
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs font-semibold inline-flex items-center gap-2 transition-all duration-200 shadow-lg shadow-[#0866FF]/25 cursor-pointer whitespace-nowrap"
            >
              <span>
                {isCleaningIndustryBanner
                  ? 'Get a Website Design Quote'
                  : isRestaurantIndustryBanner
                    ? 'Get a Free Website Consultation'
                    : isHealthcareIndustryBanner
                      ? 'Request a Quote'
                      : isWebsiteRedesignBanner
                        ? 'Request a Website Redesign Quote'
                        : isWebsiteSpeedBanner
                          ? 'Request a Website Speed Assessment'
                          : isAiAutomationBanner
                            ? 'Discuss Your Automation Project'
                            : isAiAssistantsBanner
                              ? 'Discuss Your AI Assistant Project'
                              : isAiChatbotBanner
                                ? 'Discuss Your Chatbot Project'
                                : isWebsiteHostingBanner
                                  ? 'Request a Hosting Quote'
                                  : isWebsiteMaintenanceBanner
                                    ? 'Request a Maintenance Quote'
                                    : isFitnessIndustryBanner ||
                                        isRemovalistIndustryBanner ||
                                        isAiSolutionsBanner ||
                                        isDomainManagementBanner ||
                                        isWorkflowAutomationBanner
                                      ? 'Get a Quote'
                                      : 'Get a Free Quote'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {(isRealEstateIndustryBanner || isRemovalistIndustryBanner) && (
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className={`px-4 py-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 transition-all duration-200 backdrop-blur-md cursor-pointer whitespace-nowrap ${
                  isDarkMode
                    ? 'bg-[#0D162C]/70 border-[#38BDF8]/30 text-white hover:border-[#38BDF8] hover:bg-[#121E3C]'
                    : 'bg-white/90 border-[#CBD5E1] text-[#0F172A] hover:border-[#0866FF] shadow-xs'
                }`}
              >
                <span>
                  {isRemovalistIndustryBanner ? 'See our work' : 'See Our Work'}
                </span>
              </button>
            )}

            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
              className={`px-4 py-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 transition-all duration-200 backdrop-blur-md whitespace-nowrap ${
                isDarkMode
                  ? 'bg-[#0D162C]/70 border-[#38BDF8]/30 text-white hover:border-[#38BDF8] hover:bg-[#121E3C]'
                  : 'bg-white/90 border-[#CBD5E1] text-[#0F172A] hover:border-[#0866FF] shadow-xs'
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>
                {isRestaurantIndustryBanner
                  ? `Call: ${BRAND_INFO.phone}`
                  : isCleaningIndustryBanner ||
                      isFitnessIndustryBanner ||
                      isHealthcareIndustryBanner ||
                      isRealEstateIndustryBanner ||
                      isRemovalistIndustryBanner ||
                      isWebsiteRedesignBanner ||
                      isWebsiteSpeedBanner ||
                      isAiAutomationBanner ||
                      isAiAssistantsBanner ||
                      isAiChatbotBanner ||
                      isAiSolutionsBanner ||
                      isDomainManagementBanner ||
                      isWebsiteHostingBanner ||
                      isWebsiteMaintenanceBanner ||
                      isWorkflowAutomationBanner ||
                      isPhpBanner
                    ? `Call ${BRAND_INFO.phone}`
                    : BRAND_INFO.phone}
              </span>
            </a>

            {(isAiAutomationBanner || isAiAssistantsBanner) && (
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className={`px-4 py-2.5 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 transition-all duration-200 backdrop-blur-md whitespace-nowrap ${
                  isDarkMode
                    ? 'bg-[#0D162C]/70 border-[#38BDF8]/30 text-white hover:border-[#38BDF8] hover:bg-[#121E3C]'
                    : 'bg-white/90 border-[#CBD5E1] text-[#0F172A] hover:border-[#0866FF] shadow-xs'
                }`}
              >
                <Mail className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>
                  {isAiAssistantsBanner
                    ? 'Email Chine Digital'
                    : 'Email Our Team'}
                </span>
              </a>
            )}
          </div>
          )}
        </div>
      </div>
    </section>
  );
};
