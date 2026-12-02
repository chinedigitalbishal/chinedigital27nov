import { ServiceItem } from '../types';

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
