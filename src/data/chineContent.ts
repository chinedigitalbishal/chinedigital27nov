import { ServiceItem, PortfolioProject, PageRoute } from '../types';
import portfolioGoldCoastCctvImg from '../assets/images/chine-digital-portfolio-goldcoastcctvsec.webp';
import portfolioSolarcellImg from '../assets/images/chine-digital-portfolio-solarcell.webp';
import portfolioGoldCoast2PacImg from '../assets/images/chine-digital-portfolio-goldcoast2pac.webp';
import portfolioThePuppyPopImg from '../assets/images/chine-digital-portfolio-thepuppypop.webp';
import portfolioClPoolsImg from '../assets/images/chine-digital-portfolio-clpools.webp';
import portfolioAbundantHotWaterImg from '../assets/images/chine-digital-portfolio-abundanthotwater.webp';
import portfolioSsHouseWashingImg from '../assets/images/chine-digital-portfolio-sshousewashing.webp';
import portfolioUnifyCleaningImg from '../assets/images/chine-digital-portfolio-unifycleaning.webp';
import portfolioDestinConstructionsImg from '../assets/images/chine-digital-portfolio-destinconstructions.webp';
import portfolioDougsFencingImg from '../assets/images/chine-digital-portfolio-dougsfencing.webp';
import portfolioAllSideRoofingImg from '../assets/images/chine-digital-portfolio-allsideroofing.webp';
import portfolioMichaelRowellImg from '../assets/images/chine-digital-portfolio-michaelrowell.webp';
import portfolioRightFitnessImg from '../assets/images/chine-digital-portfolio-rightfitness.webp';
import portfolioCarScratchPerthImg from '../assets/images/chine-digital-portfolio-carscratchperth.webp';
import portfolioSmMechanicalImg from '../assets/images/chine-digital-portfolio-smmechanical.webp';

export const BRAND_INFO = {
  name: 'CHINE DIGITAL',
  tagline: 'A house of global digital needs',
  taglineSecondary: 'Your One-Stop Solutions for All Business Digital Needs',
  founded: '2017',
  email: 'admin@chinedigital.com.au',
  emailSecondary: 'chinedigitalbishal@gmail.com',
  phone: '0485 921 955',
  phoneDisplay: '0485 921 955',
  contactNotice: 'CONTACT US DAILY',
  location: '1 Mitchell Ct, Carrara QLD 4211',
  hq: '1 Mitchell Ct, Carrara QLD 4211',
  hours: 'Mon – Sun: Daily Support & Consultations (0485 921 955)',
  primaryKeyword: 'Digital Agency Gold Coast',
  supportingKeywords: [
    'Chine Digital',
    'Gold Coast digital agency',
    'web design Gold Coast',
    'AI automation Gold Coast',
    'digital marketing Gold Coast'
  ],
  seoTitleAbout: 'About Chine Digital | Digital Agency Gold Coast',
  seoDescriptionAbout: 'Meet Chine Digital, your Gold Coast digital agency for custom websites, SEO, AI automation and software development. Serving businesses Australia-wide.',
  director: {
    name: 'Nilamani Saikia (Neil)',
    role: 'Director, Chine Digital'
  },
  youtubeChannelUrl: 'https://www.youtube.com/@chinedigital',
  googleReviewUrl: 'https://maps.google.com/?q=Chine+Digital+Gold+Coast',
  metrics: {
    happyCustomers: '3k+',
    projectsDone: '3k+',
    resultsGuaranteed: '100%',
    facebookRating: '5 Star Rating on Facebook',
    googleReviews: '8+ Reviews on Google'
  },
  vision: 'To empower businesses with purpose-driven web design, cutting-edge mobile apps, and custom software solutions that set the standard in your industry.',
  mission: 'To deliver tailored, results-oriented digital platforms that position your business as an industry leader, maximizing ROI and user conversions.'
};

export const PARTNERS_LIST = [
  'Gold Coast Tech Hub',
  'Queensland Commerce Network',
  'Stripe Partner Network',
  'Google Cloud & Workspace',
  'Shopify Partner Ecosystem',
  'AWS Cloud Infrastructure'
];

export const SERVICE_CATEGORIES = [
  {
    categoryTitle: 'Web & Digital Presence',
    description: 'Custom, high-performing websites and web applications built for speed, SEO ranking, and conversion.',
    services: [
      { name: 'Web Application Design and Development', highlight: 'Bespoke, scalable interactive web apps' },
      { name: 'E-commerce Website', highlight: 'High-converting online store & checkout' },
      { name: 'Dynamic Website', highlight: 'Data-driven, CMS-powered custom portals' },
      { name: 'Static Website', highlight: 'Lightning-fast, ultra-secure modern web pages' },
      { name: 'Website Designing', highlight: 'UI/UX design focused on increasing conversion' }
    ]
  },
  {
    categoryTitle: 'Digital Marketing & Growth',
    description: 'Data-driven campaigns, technical SEO, and conversion-focused marketing to attract and convert high-value clients.',
    services: [
      { name: 'Pay Per Click (PPC)', highlight: 'Precision advertising & high-ROI Google Ads' },
      { name: 'SEO (Search Engine Optimization)', highlight: 'Technical & content SEO to rank #1' },
      { name: 'Social Media Marketing', highlight: 'Engaging brand presence & paid social funnels' },
      { name: 'Affiliate Marketing', highlight: 'Scalable partner & referral distribution channels' },
      { name: 'Digital Transformation Consulting', highlight: 'Strategic technology roadmaps for legacy businesses' }
    ]
  },
  {
    categoryTitle: 'Custom Software & Enterprise Systems',
    description: 'Tailored software solutions built to automate operations, streamline sales, and manage end-to-end business workflows.',
    services: [
      { name: 'Custom Software Development', highlight: 'Bespoke software tailored to your workflows' },
      { name: 'Billing & Management', highlight: 'Automated invoicing, subscriptions & accounting sync' },
      { name: 'School Management', highlight: 'Student, attendance, curriculum & fee portals' },
      { name: 'Restaurant Management', highlight: 'POS, kitchen display, table & delivery order systems' },
      { name: 'System Integration Service', highlight: 'Connect CRM, ERP, payments, and external APIs' }
    ]
  }
];

export interface DetailedServiceCatalogItem {
  id: string;
  name: string;
  category: 'Web Platform' | 'Digital Marketing' | 'Custom Software';
  desc: string;
  badge: string;
  route: PageRoute;
}

export const ALL_15_SERVICES: DetailedServiceCatalogItem[] = [
  {
    id: 'web-app-dev',
    name: 'Web Application Design and Development',
    category: 'Web Platform',
    desc: 'Bespoke full-stack web applications engineered with modern frameworks, high security, and seamless API integrations.',
    badge: 'Core Service',
    route: 'service-web'
  },
  {
    id: 'ecommerce-web',
    name: 'E-commerce Website',
    category: 'Web Platform',
    desc: 'High-converting online storefronts with frictionless checkout, payment gateway integrations, and inventory synchronization.',
    badge: 'High Conversion',
    route: 'service-ecommerce'
  },
  {
    id: 'dynamic-web',
    name: 'Dynamic Website',
    category: 'Web Platform',
    desc: 'Database-driven custom websites with interactive portals, user management, and dynamic content feeds.',
    badge: 'Database Driven',
    route: 'service-web'
  },
  {
    id: 'static-web',
    name: 'Static Website',
    category: 'Web Platform',
    desc: 'Lightning-fast, ultra-secure static websites optimized for zero server overhead and maximum Core Web Vitals.',
    badge: 'Ultra Fast',
    route: 'service-web'
  },
  {
    id: 'website-designing',
    name: 'Website Designing',
    category: 'Web Platform',
    desc: 'Creative UI/UX design crafted with brand ethos, user psychology, and conversion-focused responsive layouts.',
    badge: 'Bespoke UI/UX',
    route: 'service-web'
  },
  {
    id: 'digital-transformation',
    name: 'Digital Transformation Consulting',
    category: 'Digital Marketing',
    desc: 'Strategic technology audits and cloud migration roadmaps to modernize legacy business operations.',
    badge: 'Enterprise Advisory',
    route: 'service-ai'
  },
  {
    id: 'pay-per-click',
    name: 'Pay Per Click',
    category: 'Digital Marketing',
    desc: 'High-ROI Google Ads, search & display campaigns targeted strictly to profitable prospective customers.',
    badge: 'Direct Response',
    route: 'service-marketing'
  },
  {
    id: 'seo',
    name: 'SEO',
    category: 'Digital Marketing',
    desc: 'Technical SEO, on-page optimization, backlink architecture, and keyword clustering to dominate search rankings.',
    badge: 'Organic Search #1',
    route: 'service-marketing'
  },
  {
    id: 'social-media-marketing',
    name: 'Social Media Marketing',
    category: 'Digital Marketing',
    desc: 'Engaging brand storytelling, community management, and paid retargeting funnels across social channels.',
    badge: 'Brand Growth',
    route: 'service-marketing'
  },
  {
    id: 'affiliate-marketing',
    name: 'Affiliate Marketing',
    category: 'Digital Marketing',
    desc: 'Scalable partner and affiliate program architectures designed to expand your digital distribution reach.',
    badge: 'Performance Channel',
    route: 'service-marketing'
  },
  {
    id: 'custom-software-dev',
    name: 'Custom Software Development',
    category: 'Custom Software',
    desc: 'Tailored enterprise software applications built from the ground up to solve complex operational challenges.',
    badge: 'Full Stack',
    route: 'service-ai'
  },
  {
    id: 'billing-management',
    name: 'Billing & Management',
    category: 'Custom Software',
    desc: 'Automated recurring invoicing, payment reconciliation, and subscription management systems.',
    badge: 'Automation',
    route: 'service-ai'
  },
  {
    id: 'school-management',
    name: 'School Management',
    category: 'Custom Software',
    desc: 'Comprehensive educational administration portals for student enrollment, attendance, grades, and fees.',
    badge: 'Specialized Solution',
    route: 'service-ai'
  },
  {
    id: 'restaurant-management',
    name: 'Restaurant Management',
    category: 'Custom Software',
    desc: 'Cloud POS systems, digital table ordering, kitchen display workflows, and live inventory tracking.',
    badge: 'Hospitality Tech',
    route: 'service-ai'
  },
  {
    id: 'system-integration-service',
    name: 'System Integration Service',
    category: 'Custom Software',
    desc: 'Connecting disparate legacy software, third-party APIs, CRM platforms, and databases into a unified ecosystem.',
    badge: 'API & Middleware',
    route: 'service-ai'
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'web-app-dev',
    slug: 'service-web',
    category: 'Web Platform',
    title: 'Web Application Design and Development',
    shortDesc: 'Bespoke, high-performing web applications engineered with cross-device compatibility, lightning speeds, and conversion-focused UX.',
    fullDesc: 'At Chine Digital, based in Gold Coast, QLD, we specialize in creating custom web applications and websites that don’t just look great but also drive real results. Built with cutting-edge frameworks, robust databases, and SEO foundations, our web platforms turn visitors into paying customers.',
    image: '/src/assets/images/services-web-development-matrix.webp',
    features: [
      'Web Application Design and Development',
      'E-commerce Websites with streamlined checkout',
      'Dynamic & Static Website Architectures',
      'UI/UX Website Designing for Maximum Conversions',
      'Cross-Device Compatibility across Desktops, Tablets & Mobile',
      'Built-in Technical SEO Foundation for High Rankings'
    ],
    deliverables: [
      'Complete Custom-Built Responsive Web Platform',
      'High-Conversion UI/UX Wireframes & Prototypes',
      'Full Source Code Equity & Ownership',
      'SEO Architecture & Core Web Vitals Optimization',
      'Continuous Ongoing Support & Maintenance'
    ],
    technologies: ['React Js', 'TypeScript', 'JavaScript', 'PHP', 'Laravel', 'PostgreSQL', 'Tailwind CSS'],
    businessValue: 'Maximize your ROI, streamline your sales process, and rank higher on Google search results.'
  },
  {
    id: 'custom-software',
    slug: 'service-ai',
    category: 'Custom Software',
    title: 'Custom Software Development & Management Systems',
    shortDesc: 'Purpose-built business platforms, Billing & Management, School Management, Restaurant Management, and System Integration.',
    fullDesc: 'We develop custom software solutions tailored to meet your unique goals. Whether you require bespoke ERP tools, automated billing, school administration software, or restaurant POS/table management systems, we integrate all your tools into a seamless operational platform.',
    image: '/src/assets/images/services-ai-command-center.webp',
    features: [
      'Custom Software Development tailored to your business',
      'Billing & Management Platforms with automated invoicing',
      'School Management Systems with multi-role access',
      'Restaurant Management Systems with POS & order tracking',
      'System Integration Services connecting legacy software & modern APIs',
      'Cloud & DevOps automation for 24/7 reliability'
    ],
    deliverables: [
      'Full Stack Software Solution & Database Schema',
      'Role-Based Access Control (Admin, Staff, Customer)',
      'Automated Billing & Reporting Modules',
      'Comprehensive Admin Guides & Staff Training',
      'Cloud Deployment & Secure Backup Systems'
    ],
    technologies: ['Python', 'PHP', 'Laravel', 'Java', 'C++', 'PostgreSQL', 'Cloud & DevOps'],
    businessValue: 'Automate repetitive workflows, push boundaries, and save hundreds of operational hours monthly.'
  },
  {
    id: 'software-development',
    slug: 'service-software',
    category: 'Software Development',
    title: 'Software Development Gold Coast',
    shortDesc: 'Custom software, CRM platforms, business management systems, SaaS products, web applications, API integrations, and iOS & Android mobile apps.',
    fullDesc: 'We design and engineer custom software tailored around how your business operates—connecting CRM platforms, billing and management systems, customer portals, API integrations, SaaS products, and iOS & Android mobile apps.',
    image: '/src/assets/images/api-integration-hero-systems.webp',
    features: [
      'API Integration connecting CRM, accounting, E-commerce & ops tools',
      'Business Management & Custom CRM Software Development',
      'Custom Software & Interactive Web Application Engineering',
      'SaaS Platform & Recurring Subscription Architecture',
      'iOS & Android Mobile App Development',
      'Role-Based Access, Security Hardening & Cloud Scalability'
    ],
    deliverables: [
      'System Architecture & Technical Scope Blueprint',
      'Full-Stack Custom Application & Database Schema',
      'Third-Party API, Payment & Webhook Integrations',
      'QA Testing, Staff Onboarding & Full Code Ownership',
      'Cloud Deployment & Ongoing Maintenance Options'
    ],
    technologies: ['React Js', 'TypeScript', 'PHP', 'Laravel', 'Python', 'PostgreSQL', 'Swift', 'React Native'],
    businessValue: 'Eliminate manual data entry, unify disconnected business tools, and scale on software built around your operations.'
  },
  {
    id: 'digital-marketing-seo',
    slug: 'service-marketing',
    category: 'Digital Marketing',
    title: 'Digital Marketing, SEO & Pay Per Click (PPC)',
    shortDesc: 'Strategic marketing tailored to your most profitable customers: SEO, PPC Google Ads, Social Media Marketing, and Affiliate channels.',
    fullDesc: 'Every website we design is backed by an exceptional marketing approach. We analyze competitors and industry trends to create targeted acquisition funnels, drive organic search rankings, and deploy high-ROI paid media campaigns that generate revenue quickly.',
    image: '/src/assets/images/services-marketing-cyber-sphere.webp',
    features: [
      'Pay Per Click (PPC) Campaign Architecture',
      'High-Impact SEO (Search Engine Optimization)',
      'Social Media Marketing & Brand Building',
      'Affiliate Marketing Funnels & Partnership Networks',
      'Digital Transformation Consulting for Legacy Companies',
      'Compelling, Results-Driven Copywriting'
    ],
    deliverables: [
      'Target Audience & Competitive Search Audit',
      'High-Intent Keyword & Content Strategy',
      'PPC Ad Sets, Landing Pages & Tracking Pixels',
      'Bi-Weekly ROI & Lead Conversion Dashboards',
      'Continuous Campaign Optimization'
    ],
    technologies: ['Google Analytics 4', 'Google Ads', 'Search Console', 'Meta Ads', 'Tag Manager', 'HubSpot'],
    businessValue: 'Put your business in front of the right audience and convert traffic into loyal, profitable customers.'
  },
  {
    id: 'ecommerce-solutions',
    slug: 'service-ecommerce',
    category: 'E-commerce',
    title: 'E-commerce Website Development',
    shortDesc: 'Streamlined online stores built with cutting-edge e-commerce capabilities to accelerate sales and maximize transaction values.',
    fullDesc: 'We build websites with cutting-edge e-commerce capabilities to streamline your sales process and generate revenue quickly. By prioritizing an optimized user experience, we ensure your customers enjoy seamless navigation, making it easier for them to take action.',
    image: '/src/assets/images/services-ecommerce-metaverse.webp',
    features: [
      'Frictionless Checkout & Multi-Payment Gateways',
      'Product Catalog Management with Instant Search',
      'Mobile-First E-commerce UX',
      'Automated Order Notifications & Shipping Sync',
      'Customer Accounts, Wishlists & Re-orders',
      'ERP & Inventory Management Integrations'
    ],
    deliverables: [
      'Fully Branded Responsive Online Store',
      'Payment Gateway Integration (Stripe, PayPal, Afterpay)',
      'Product Data Import & Category Optimization',
      'Customer Conversion Tracking & Abandoned Cart Recovery',
      'Staff Training & Store Management Handover'
    ],
    technologies: ['React Js', 'PHP', 'Laravel', 'PostgreSQL', 'Stripe', 'JavaScript'],
    businessValue: 'Boost online conversions, reduce cart abandonment, and generate revenue 24/7.'
  },
  {
    id: 'support-maintenance',
    slug: 'service-support',
    category: 'Continuous Support',
    title: 'Website Support, Maintenance & Optimization',
    shortDesc: 'Dedicated in-house team offering 24/7 reliability, daily contact assistance, performance optimization, and regular security updates.',
    fullDesc: 'A website is like an employee that works for your business 24/7. Our dedicated team of web developers and digital marketers based in Gold Coast ensures your digital platform continues to operate smoothly, load fast, and stay safe against cyber threats.',
    image: '/src/assets/images/custom-software-development-hero.webp',
    features: [
      'Daily Contact Line: 0485 921 955',
      'Proactive Security & Dependency Updates',
      'Automated Daily Offsite Backups',
      'Speed & Core Web Vitals Auditing',
      'Content Updates & Feature Enhancements',
      '100% Customer Satisfaction Guarantee'
    ],
    deliverables: [
      'Monthly Performance & Security Audits',
      'Priority Technical Assistance Response',
      'Regular Framework & Plugin Security Patches',
      'Emergency Recovery & Zero Downtime Protocol'
    ],
    technologies: ['Cloud & DevOps', 'Automated Monitoring', 'PostgreSQL', 'Git', 'CDN Optimization'],
    businessValue: 'Keep your digital asset working around the clock without technical headaches.'
  }
];

export const WORKING_PROCESS = [
  {
    step: '01',
    title: 'Consultation Strategy Development',
    keyFocus: 'Understanding Your Vision',
    points: [
      'We initiate the process with an in-depth consultation to understand your business goals, brand identity, and target audience.',
      'Analyze competitors and industry trends to identify growth opportunities.',
      'Collaboratively define clear, actionable goals and KPIs for your website or digital marketing campaigns.',
      'Develop a customized strategy tailored to achieving measurable results.'
    ]
  },
  {
    step: '02',
    title: 'Planning & Design',
    keyFocus: 'Crafting the User Experience',
    points: [
      'Create intuitive site architecture, sitemaps, and user flow diagrams.',
      'Design modern, engaging UI/UX mockups aligning with your brand ethos.',
      'Focus on user psychology, conversion paths, and seamless cross-device layouts.',
      'Gather feedback and iterate until 100% client satisfaction is reached.'
    ]
  },
  {
    step: '03',
    title: 'Development & Implementation',
    keyFocus: 'Precision Full-Stack Engineering',
    points: [
      'Build fully functional, responsive websites using cutting-edge technologies.',
      'Integrate e-commerce engines, custom software modules, and payment gateways.',
      'Ensure strict cross-browser compatibility and rapid sub-second page loads.',
      'Implement SEO-friendly semantic markup and structured metadata.'
    ]
  },
  {
    step: '04',
    title: 'Testing & Quality Assurance',
    keyFocus: 'Rigorous Verification',
    points: [
      'Perform rigorous testing across desktops, tablets, and mobile devices.',
      'Conduct speed benchmarking, broken link checks, and security audits.',
      'Test contact forms, checkout flows, and database connections end-to-end.',
      'Verify accessibility and UX clarity before going live.'
    ]
  },
  {
    step: '05',
    title: 'Launch & Continuous Optimization',
    keyFocus: 'Growth & Ongoing Support',
    points: [
      'Deploy the completed solution to secure high-performance cloud hosting.',
      'Submit XML sitemaps to Google and activate analytics tracking.',
      'Provide ongoing support, maintenance, and marketing performance monitoring.',
      'Ensure your website continues to drive leads and convert visitors 24/7.'
    ]
  }
];

export const CLIENT_REVIEWS = [
  {
    quote: 'Chine Digital transformed our online presence completely. Our new e-commerce website is fast, easy to navigate, and our sales have skyrocketed since launch.',
    client: 'Gold Coast Retail Partner',
    rating: 5,
    source: 'Google Review'
  },
  {
    quote: 'The team at Chine Digital took the time to understand our business goals. Their custom management software saved our administrative staff hours of manual work every week.',
    client: 'Queensland Education Institute',
    rating: 5,
    source: 'Facebook Review'
  },
  {
    quote: 'Professional, responsive, and truly results-oriented. The SEO and website design work they delivered positioned us right at the top of local search rankings.',
    client: 'Hospitality & Restaurant Group',
    rating: 5,
    source: 'Google Review'
  }
];

export const TECHNOLOGIES_BY_CATEGORY = [
  {
    name: 'Web Platform',
    items: ['PHP', 'JavaScript', 'Typescript', 'React Js', 'Laraval', 'HTML5/Tailwind', 'Static & Dynamic Web Architecture']
  },
  {
    name: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Cloud SQL']
  },
  {
    name: 'Cloud & DevOps',
    items: ['Google Cloud', 'AWS', 'Docker', 'CI/CD Pipelines', 'G318 Architecture', 'Automated Backups']
  },
  {
    name: 'Mobile Apps',
    items: ['Swift', 'React Native', 'Cross-Platform Mobile Apps', 'iOS & Android Systems']
  },
  {
    name: 'Other Frameworks',
    items: ['Python', 'Java', 'Ruby', 'C++', 'G318', 'Go', 'Node.js']
  },
  {
    name: 'SEO & Marketing',
    items: ['Technical SEO', 'Pay Per Click (PPC)', 'Social Media Marketing', 'Affiliate Marketing', 'Conversion Tracking']
  }
];

export const PRIMARY_TECH_BADGES = [
  'PHP',
  'JavaScript',
  'PostgreSQL',
  'Swift',
  'Typescript',
  'Python',
  'G318',
  'Java',
  'Ruby',
  'C++',
  'React Js',
  'Laraval'
];

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Focus on Quality First & On-Time Delivery',
    desc: 'We prioritize exceptional build quality and ensure your digital platform launches on time to seize market opportunities without delays.'
  },
  {
    number: '02',
    title: 'Gold Coast, QLD Expertise with Global Reach',
    desc: 'Based in Gold Coast, Queensland, we combine close, authentic client relationships with international digital technology capabilities.'
  },
  {
    number: '03',
    title: 'Conversion-Focused & High-ROI Web Design',
    desc: 'We don’t just build pretty websites; we design strategic sales engines that convert visitors into paying clients 24/7.'
  },
  {
    number: '04',
    title: 'Dedicated In-House Multidisciplinary Team',
    desc: 'Skilled web designers, experienced full-stack developers, digital marketing strategists, and UI/UX specialists under one roof.'
  },
  {
    number: '05',
    title: 'Built-in SEO & Cross-Device Compatibility',
    desc: 'Primed to rank highly on search engines from day one, with flawless responsiveness across desktop, tablet, and mobile screens.'
  },
  {
    number: '06',
    title: 'Daily Direct Support: 0485 921 955',
    desc: 'Speak directly with our team daily. We provide continuous support, emergency triage, and long-term business advisory.'
  }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'gold-coast-cctv-security',
    title: 'Gold Coast CCTV Security',
    category: 'Website Design',
    websiteType: 'Business Website',
    location: 'Gold Coast, QLD',
    platform: 'WordPress',
    url: 'https://goldcoastcctvsecurity.com.au',
    tagline: 'Tailored residential and commercial CCTV and smart security camera installations on the Gold Coast',
    description:
      'A crisp, modern WordPress website for Gold Coast CCTV Security showcasing residential and commercial camera installations, repairs, upgrades and direct booking enquiries.',
    metrics: [
      { label: 'Location', value: 'Gold Coast' },
      { label: 'Platform', value: 'WordPress' },
      { label: 'Website Type', value: 'Business Site' },
    ],
    technologies: ['WordPress', 'Custom UI/UX', 'Responsive Layout', 'Local SEO', 'Booking CTA'],
    deliverables: [
      'Custom Responsive WordPress Website',
      'Residential & Commercial Security Service Pages',
      'Direct Phone & Book Now Conversion Pathways',
      'Gold Coast Local SEO Foundations',
    ],
    challenge:
      'Present tailored residential and commercial CCTV solutions with clarity and technical credibility so property owners can book an assessment immediately.',
    solution:
      'Designed a clean, high-contrast layout with clear service navigation, direct contact bar and straightforward call and service discovery buttons.',
    image: portfolioGoldCoastCctvImg,
  },
  {
    id: 'the-puppy-pop',
    title: 'The Puppy Pop',
    category: 'E-commerce',
    websiteType: 'Online Store',
    location: 'Australia-Wide',
    platform: 'Custom Web App',
    url: 'https://thepuppypop.com.au',
    tagline: 'Australian online pet store offering dog comfort bundles, toys, accessories and training resources',
    description:
      'A vibrant E-commerce web application built for The Puppy Pop, featuring structured product merchandising, promotional bundle cards, clear Australia Post delivery details and smooth shopping paths.',
    metrics: [
      { label: 'Reach', value: 'Australia-Wide' },
      { label: 'Platform', value: 'Web App' },
      { label: 'Website Type', value: 'Online Store' },
    ],
    technologies: ['E-commerce Web App', 'Responsive Storefront', 'Product Merchandising', 'Checkout UX', 'SEO Foundations'],
    deliverables: [
      'Custom Online Storefront & Category Architecture',
      'Promotional Bundle & Product Card Layouts',
      'Mobile-First Browsing, Search & Cart Experience',
      'Australia-Wide Shipping & Policy Presentation',
    ],
    challenge:
      'Create an approachable, energetic online pet store where Australian dog owners can browse bundles, accessories and training resources without friction on mobile or desktop.',
    solution:
      'Built an E-commerce web application with high-visibility bundle promotions, intuitive category navigation, trust messaging around Australian delivery and clean calls to shop.',
    image: portfolioThePuppyPopImg,
  },
  {
    id: 'abundant-hot-water',
    title: 'Abundant Hot Water',
    category: 'Website Design',
    websiteType: 'Custom Website',
    location: 'Sydney, NSW',
    platform: 'Custom PHP / HTML',
    url: 'https://abundanthotwater.com.au',
    tagline: 'Custom PHP and HTML website for Sydney hot water repair, sales and installation specialists since 1998',
    description:
      'A fast, custom-coded PHP and HTML website for Abundant Hot Water in Sydney, highlighting same-day hot water service, heat pump installations and immediate quote requests.',
    metrics: [
      { label: 'Location', value: 'Sydney, NSW' },
      { label: 'Platform', value: 'PHP / HTML' },
      { label: 'Website Type', value: 'Custom Site' },
    ],
    technologies: ['PHP', 'HTML5', 'CSS3', 'JavaScript', 'Technical SEO'],
    deliverables: [
      'Custom PHP & HTML Website Development',
      'Fast-Loading Service & Product Pages',
      'High-Visibility Phone & Free Quote Actions',
      'Mobile-Ready Emergency Enquiry Flow',
    ],
    challenge:
      'Customers needing urgent hot water repairs or replacements require instant page loads, clear service details and unmistakable contact options on their phones.',
    solution:
      'Engineered a lightweight custom PHP/HTML website structured around clear trust credentials, product visuals, same-day service cues and prominent click-to-call and quote buttons.',
    image: portfolioAbundantHotWaterImg,
  },
  {
    id: 'solarcell-gold-coast',
    title: 'Solarcell',
    category: 'Website Design',
    websiteType: 'Business Website',
    location: 'Gold Coast & Brisbane, QLD',
    platform: 'WordPress',
    url: 'https://solarcell.au',
    tagline: 'Solar panel repairs, inverter servicing and EV charger installations across the Gold Coast and Brisbane',
    description:
      'A clear, service-focused WordPress website for Solarcell presenting solar repairs, inverter servicing, EV charger installations and fast quote requests across the Gold Coast and Brisbane.',
    metrics: [
      { label: 'Location', value: 'Gold Coast' },
      { label: 'Platform', value: 'WordPress' },
      { label: 'Website Type', value: 'Business Site' },
    ],
    technologies: ['WordPress', 'Custom UI/UX', 'Responsive Layout', 'Local SEO', 'Quote Forms'],
    deliverables: [
      'Custom Responsive WordPress Website',
      'Service Pages & Local Gold Coast SEO Structure',
      'Above-the-Fold Free Quote Enquiry Form',
      'Mobile-Friendly Navigation & Speed Setup',
    ],
    challenge:
      'Homeowners experiencing solar inverter faults or panel issues needed a clear, trustworthy website to identify repair services quickly and request a technician on mobile.',
    solution:
      'Designed a clean, high-contrast WordPress website with prominent Gold Coast solar repair messaging, an instant above-the-fold quote form and direct phone triggers.',
    image: portfolioSolarcellImg,
  },
  {
    id: 'gold-coast-2pac-painting',
    title: 'Gold Coast 2PAC Painting',
    category: 'Website Design',
    websiteType: 'Business Website',
    location: 'Nerang, Gold Coast, QLD',
    platform: 'WordPress',
    url: 'https://goldcoast2pacpainting.com.au',
    tagline: 'Automotive, motorcycle and industrial 2PAC spray painting specialists on the Gold Coast',
    description:
      'A bold, visual business website for Gold Coast 2PAC Painting in Nerang, showcasing custom car resprays, motorcycle painting, Cerakote and vapour blasting services with direct enquiry pathways.',
    metrics: [
      { label: 'Location', value: 'Nerang, QLD' },
      { label: 'Platform', value: 'WordPress' },
      { label: 'Website Type', value: 'Business Site' },
    ],
    technologies: ['WordPress', 'Brand Visual Design', 'Mobile Optimisation', 'Local SEO', 'Enquiry Forms'],
    deliverables: [
      'Custom Business Website Design & Build',
      'Dedicated Cerakote, Vapour Blasting & Spray Painting Pages',
      'Clear Contact & Quote Request Calls to Action',
      'On-Page Local SEO Foundations',
    ],
    challenge:
      'The Nerang spray painting studio needed a strong visual website that reflects its craftsmanship across automotive, motorcycle and specialist coatings while making enquiries effortless.',
    solution:
      'Delivered a high-impact dark and yellow brand presentation with full-width workshop photography, structured service sections and direct contact triggers across desktop and mobile.',
    image: portfolioGoldCoast2PacImg,
  },
  {
    id: 'cl-pools-brisbane',
    title: 'CL Pools',
    category: 'Website Design',
    websiteType: 'Business Website',
    location: 'Brisbane, QLD',
    platform: 'WordPress',
    url: 'https://clpools.com.au',
    tagline: 'Custom concrete swimming pool builder website designed around architectural imagery and enquiries',
    description:
      'A clean, visually led WordPress website for CL Pools in Brisbane, highlighting custom concrete swimming pool builds, pool renovations and construction processes with clear consultation pathways.',
    metrics: [
      { label: 'Location', value: 'Brisbane, QLD' },
      { label: 'Platform', value: 'WordPress' },
      { label: 'Website Type', value: 'Business Site' },
    ],
    technologies: ['WordPress', 'Visual Portfolio Layout', 'Responsive Design', 'Local SEO', 'Lead Capture'],
    deliverables: [
      'Bespoke WordPress Website Layout',
      'Pool Types, Renovations & Process Showcase',
      'Prominent Header & Hero Enquiry Actions',
      'Cross-Device Responsive Implementation',
    ],
    challenge:
      'Present high-end custom concrete pool builds with clarity and visual appeal so Brisbane homeowners feel confident booking a design consultation.',
    solution:
      'Paired full-bleed backyard pool photography with crisp navigation, clear service steps and accessible call and booking actions above the fold.',
    image: portfolioClPoolsImg,
  },
  {
    id: 'unify-cleaning-services',
    title: 'UNIFY Cleaning Services',
    category: 'Website Design',
    websiteType: 'Business Website',
    location: 'Melbourne & Australia-Wide',
    platform: 'WordPress',
    url: 'https://unifycleaningservices.com.au',
    tagline: 'Commercial, carpet and residential cleaning website built for clarity and fast quote requests',
    description:
      'A modern WordPress business website for UNIFY Cleaning Services, presenting commercial, carpet and residential cleaning services across Melbourne with an above-the-fold quick quote form.',
    metrics: [
      { label: 'Location', value: 'Melbourne, VIC' },
      { label: 'Platform', value: 'WordPress' },
      { label: 'Website Type', value: 'Business Site' },
    ],
    technologies: ['WordPress', 'Service Architecture', 'Responsive UI', 'Local SEO', 'Booking Forms'],
    deliverables: [
      'Custom WordPress Business Website',
      'Structured Commercial, Carpet & Residential Pages',
      'Quick Quote Hero Form & Direct Call Controls',
      'Mobile & Desktop Usability Optimisation',
    ],
    challenge:
      'Organise multiple cleaning categories—commercial, carpet and residential—into a clear website that helps both business managers and homeowners enquire quickly.',
    solution:
      'Designed a high-trust layout pairing clear value propositions, accreditation highlights and an interactive quote form right inside the hero.',
    image: portfolioUnifyCleaningImg,
  },
  {
    id: 'ss-house-washing-sydney',
    title: 'S&S House Washing Sydney',
    category: 'Website Design',
    websiteType: 'Business Website',
    location: 'Sydney, NSW',
    platform: 'WordPress',
    url: 'https://sshousewashing.com.au',
    tagline: 'Owner-operated soft house washing and high-pressure cleaning website for Sydney homes since 1996',
    description:
      'A direct, conversion-focused WordPress website for S&S House Washing in Sydney, showcasing soft washing, pressure cleaning and local owner-operator trust credentials.',
    metrics: [
      { label: 'Location', value: 'Sydney, NSW' },
      { label: 'Platform', value: 'WordPress' },
      { label: 'Website Type', value: 'Business Site' },
    ],
    technologies: ['WordPress', 'Local SEO', 'Responsive Layout', 'Quote Funnel', 'Brand Typography'],
    deliverables: [
      'Custom Local Trade Business Website',
      'Soft Washing & Pressure Cleaning Service Pages',
      'Direct Phone, Book Now & Free Quote Triggers',
      'Mobile-Friendly Sydney Suburb SEO Setup',
    ],
    challenge:
      'Highlight genuine owner-operator reliability and decades of local experience so Sydney homeowners feel confident requesting a quote.',
    solution:
      'Combined authentic team photography with crisp red-and-charcoal hierarchy, clear trust highlights and immediate call and quote actions.',
    image: portfolioSsHouseWashingImg,
  },
  {
    id: 'destin-constructions',
    title: 'Destin Constructions',
    category: 'Website Design',
    websiteType: 'Custom Website',
    location: 'Melbourne, VIC',
    platform: 'WordPress',
    url: 'https://destinconstructions.com.au',
    tagline: 'Custom home builders, extensions and residential renovations website serving Melbourne since 1991',
    description:
      'A refined WordPress website for Destin Constructions in Melbourne, showcasing decades of residential building expertise across custom homes, extensions and renovations.',
    metrics: [
      { label: 'Location', value: 'Melbourne, VIC' },
      { label: 'Platform', value: 'WordPress' },
      { label: 'Website Type', value: 'Custom Site' },
    ],
    technologies: ['WordPress', 'Custom Design', 'Project Galleries', 'Responsive Layout', 'SEO Foundations'],
    deliverables: [
      'Custom Residential Builder Website',
      'Services & Project Showcase Structure',
      'Clear Consultation & Contact Pathways',
      'Search-Friendly Content Hierarchy',
    ],
    challenge:
      'Reflect over three decades of custom home building quality in a calm, credible digital presentation that appeals to Melbourne homeowners planning major builds or renovations.',
    solution:
      'Created an architectural, photography-led WordPress website with clear service sections, readable typography and straightforward enquiry paths.',
    image: portfolioDestinConstructionsImg,
  },
  {
    id: 'dougs-fencing-geelong',
    title: "Doug's Fencing",
    category: 'Website Design',
    websiteType: 'Custom Website',
    location: 'Geelong, VIC',
    platform: 'Custom PHP / HTML',
    url: 'https://dougsfencing.com.au',
    tagline: 'Timber, picket and commercial fencing contractor website built for Geelong enquiries',
    description:
      'A clean custom PHP and HTML website for Doug’s Fencing in Geelong, showcasing completed timber fencing work alongside a prominent free quote form and direct phone booking.',
    metrics: [
      { label: 'Location', value: 'Geelong, VIC' },
      { label: 'Platform', value: 'PHP / HTML' },
      { label: 'Website Type', value: 'Custom Site' },
    ],
    technologies: ['PHP', 'HTML5', 'CSS3', 'JavaScript', 'Local SEO'],
    deliverables: [
      'Custom PHP & HTML Local Service Website',
      'Project Gallery & Timber Fencing Service Pages',
      'Hero Free Quote Capture Form',
      'Fast Loading & Cross-Device Responsiveness',
    ],
    challenge:
      'Give Geelong homeowners and builders a fast, practical website where they can see real local fencing workmanship and request a quote within seconds.',
    solution:
      'Built a custom PHP/HTML layout featuring local project photography, key service guarantees and an immediate side-by-side quote form.',
    image: portfolioDougsFencingImg,
  },
  {
    id: 'all-side-roofing',
    title: 'All-Side Roofing',
    category: 'Website Design',
    websiteType: 'Business Website',
    location: 'Adelaide, SA',
    platform: 'WordPress',
    url: 'https://allsideroofing.com.au',
    tagline: 'Adelaide roof restoration, repairs and roof painting website built for fast local enquiries',
    description:
      'A structured WordPress website for All-Side Roofing in Adelaide, presenting roof restorations, roof repairs, roof painting and booking options with clear visual hierarchy.',
    metrics: [
      { label: 'Location', value: 'Adelaide, SA' },
      { label: 'Platform', value: 'WordPress' },
      { label: 'Website Type', value: 'Business Site' },
    ],
    technologies: ['WordPress', 'Local SEO', 'Responsive Design', 'Booking Actions', 'Service Architecture'],
    deliverables: [
      'Custom Roofing Business Website',
      'Roof Restoration, Repair & Painting Service Pages',
      'Header Review Signals & Direct Call/Quote Buttons',
      'Mobile-Friendly Contact Flow',
    ],
    challenge:
      'Help Adelaide homeowners quickly compare roof restoration and repair services and connect with a trusted local roofer.',
    solution:
      'Designed a clean, high-trust homepage with structured service menus, customer review cues and prominent Call Now and Get a Quote actions.',
    image: portfolioAllSideRoofingImg,
  },
  {
    id: 'michael-rowell-architect',
    title: 'Michael Rowell Architect',
    category: 'Website Design',
    websiteType: 'Custom Website',
    location: 'Ararat, VIC',
    platform: 'WordPress',
    url: 'https://michaelrowellarchitect.com.au',
    tagline: 'Domestic, commercial, heritage and disability access architecture studio website',
    description:
      'A clean, editorial WordPress website for Michael Rowell Architect, presenting domestic, commercial, heritage and disability access architectural services with understated clarity.',
    metrics: [
      { label: 'Location', value: 'Ararat, VIC' },
      { label: 'Platform', value: 'WordPress' },
      { label: 'Website Type', value: 'Custom Site' },
    ],
    technologies: ['WordPress', 'Editorial UI/UX', 'Accessible Typography', 'Responsive Design', 'SEO Setup'],
    deliverables: [
      'Bespoke Architectural Practice Website',
      'Clear Presentation of Specialist Design Disciplines',
      'Accessible Navigation & Readable Content Layout',
      'Direct Studio Enquiry Pathways',
    ],
    challenge:
      'Present diverse architectural capabilities—including heritage work and disability access design—in a clear, dignified and accessible layout.',
    solution:
      'Developed an uncluttered WordPress site featuring crisp architectural imagery, structured navigation and accessible typography across desktop, tablet and mobile devices.',
    image: portfolioMichaelRowellImg,
  },
  {
    id: 'right-fitness',
    title: 'Right Fitness',
    category: 'E-commerce',
    websiteType: 'Online Store',
    location: 'Cannington, Perth, WA',
    platform: 'WordPress',
    url: 'https://rightfitness.com.au',
    tagline: 'Commercial and residential fitness equipment sales, servicing and mobile repairs in Perth',
    description:
      'A high-contrast WordPress website for Right Fitness in Perth, combining gym equipment sales with mobile servicing and treadmill repair enquiries for commercial facilities and home users.',
    metrics: [
      { label: 'Location', value: 'Perth, WA' },
      { label: 'Platform', value: 'WordPress' },
      { label: 'Website Type', value: 'Online Store' },
    ],
    technologies: ['WordPress', 'Product Catalogue', 'Service Enquiry Flows', 'Responsive UI', 'Local SEO'],
    deliverables: [
      'Custom Fitness Sales & Service Website',
      'Used Gym Equipment Catalogue & Repair Request Flows',
      'Clear Brand Colour Hierarchy & Navigation',
      'Mobile-Friendly Service Booking Experience',
    ],
    challenge:
      'Unite two distinct customer journeys—buying fitness equipment and booking repairs or servicing—within one intuitive website.',
    solution:
      'Structured the homepage and navigation around clear sales, online ordering, warranty highlights and repair enquiry pathways.',
    image: portfolioRightFitnessImg,
  },
  {
    id: 'car-scratch-repairs-perth',
    title: 'Car Scratch Repairs Perth',
    category: 'Website Design',
    websiteType: 'Business Website',
    location: 'Perth, WA',
    platform: 'WordPress',
    url: 'https://carscratchrepairsperth.com.au',
    tagline: 'Automotive paint touch-up, bumper scuff and scratch repair website with online quoting flow',
    description:
      'A clean, service-focused WordPress website for Car Scratch Repairs Perth featuring an easy step-by-step online quoting process, gallery and direct contact options.',
    metrics: [
      { label: 'Location', value: 'Perth, WA' },
      { label: 'Platform', value: 'WordPress' },
      { label: 'Website Type', value: 'Business Site' },
    ],
    technologies: ['WordPress', 'Online Quote Flow', 'Gallery Showcase', 'Responsive UI', 'Local SEO'],
    deliverables: [
      'Custom Automotive Repair Business Website',
      'Step-by-Step Online Quoting System Overview',
      'Before & After Work Gallery',
      'Direct Phone & Free Quote Callouts',
    ],
    challenge:
      'Make it effortless for vehicle owners to understand how to submit photos for an accurate scratch or bumper repair quote online.',
    solution:
      'Structured the site around high-resolution automotive imagery and a visual step-by-step online quoting journey right below the hero.',
    image: portfolioCarScratchPerthImg,
  },
  {
    id: 'sm-mechanical',
    title: 'SM Mechanical',
    category: 'Website Design',
    websiteType: 'Business Website',
    location: 'Mandurah, WA',
    platform: 'WordPress',
    url: 'https://smmechanical.au',
    tagline: 'European vehicle servicing, diagnostics, pre-purchase inspections and mechanical repairs',
    description:
      'A sleek automotive workshop website for SM Mechanical in Mandurah, presenting European vehicle servicing, logbook maintenance and pre-purchase car inspections with direct booking.',
    metrics: [
      { label: 'Location', value: 'Mandurah, WA' },
      { label: 'Platform', value: 'WordPress' },
      { label: 'Website Type', value: 'Business Site' },
    ],
    technologies: ['WordPress', 'Automotive UI', 'Booking Pathways', 'Responsive Layout', 'Local SEO'],
    deliverables: [
      'Custom Automotive Workshop Website',
      'Dedicated European Service & Pre-Purchase Inspection Pages',
      'Header Book Now & Direct Contact Integration',
      'Mobile-Optimised Service Discovery',
    ],
    challenge:
      'Position an independent European vehicle mechanic as a credible dealership alternative with clear service information and simple booking.',
    solution:
      'Delivered a sharp red-and-black automotive brand design showcasing workshop facilities, specialist services and immediate booking controls.',
    image: portfolioSmMechanicalImg,
  },
];

export const FAQS = [
  {
    q: 'Where is Chine Digital located and who do you serve?',
    a: 'Chine Digital is proudly based in the heart of Gold Coast, QLD, Australia. We partner with ambitious local businesses across Queensland as well as enterprises globally.'
  },
  {
    q: 'How can I contact Chine Digital for a new project?',
    a: 'You can contact us daily directly by calling 0485 921 955 or by emailing chinedigitalbishal@gmail.com. We are ready to help you get your business online today!'
  },
  {
    q: 'What makes Chine Digital different from other web agencies?',
    a: 'We combine creative design with technical precision and strategic marketing. With 3k+ happy customers and 3k+ projects completed since 2017, we guarantee 100% results backed by a 5-star rating on Facebook and positive Google reviews.'
  },
  {
    q: 'What technologies does Chine Digital use?',
    a: 'We use modern, scalable technologies across Web Platforms, Databases, Cloud & DevOps, and Mobile Apps—including React Js, JavaScript, TypeScript, PHP, Laravel, PostgreSQL, Swift, Python, Java, C++, and advanced SEO frameworks.'
  },
  {
    q: 'Do you build custom software like School, Restaurant, or Billing Management?',
    a: 'Yes! We specialize in custom software development, including Billing & Management platforms, School Management systems, Restaurant Management systems, and seamless System Integration Services.'
  }
];
