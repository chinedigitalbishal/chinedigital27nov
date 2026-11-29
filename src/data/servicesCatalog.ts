import { ServiceMenuCategory, SubServicePageData, ServiceCategoryRoute, SubServiceRoute, PageRoute } from '../types';

export const SERVICE_MENU_TREE: ServiceMenuCategory[] = [
  {
    slug: 'service-ai',
    title: 'AI & Software Solutions',
    shortLabel: 'AI & Software',
    description: 'Practical AI agents, business assistants, custom chatbots, workflow automation, and bespoke software tailored for Gold Coast and Australian businesses.',
    image: '/src/assets/images/futuristic_ai_command_center_1794400719976.webp',
    subServices: [
      {
        slug: 'ai-agent-development',
        name: 'AI Agent Development',
        h1: 'AI Agent Development Gold Coast',
        seoTitle: 'AI Agent Development Gold Coast | Chine Digital',
        categorySlug: 'service-ai',
        categoryName: 'AI & Software Solutions',
        tagline: 'Custom AI agents that answer enquiries, book jobs, follow up leads and handle admin, built by a local Gold Coast team.',
        intro: 'Custom AI agent development on the Gold Coast. Chine Digital builds AI agents that handle enquiries, bookings, follow-ups and admin. Request a quote today.',
        highlights: [
          'Custom AI agents that take action inside your CRM and booking systems',
          'Multi-step reasoning for enquiry qualification, scheduling, and staff alerts',
          'Built with accuracy guardrails, audit trails, and human oversight'
        ],
        deliverables: [
          'Custom AI Agent Architecture & Workflow Blueprint',
          'CRM, Calendar & Internal Tool Integrations',
          'Testing, Monitoring & Safety Oversight Controls'
        ],
        image: '/src/assets/images/ai_agent_hero_command_1795172877160.webp'
      },
      {
        slug: 'ai-automation',
        name: 'AI Automation',
        h1: 'AI Automation Gold Coast',
        seoTitle: 'AI Automation Gold Coast | Business AI | Chine Digital',
        categorySlug: 'service-ai',
        categoryName: 'AI & Software Solutions',
        tagline: 'Less repetitive work. Better-connected systems. More time for your business.',
        intro: 'Simplify repetitive work with AI automation on the Gold Coast. Chine Digital connects your website, CRM and business systems. Discuss your project today.',
        highlights: [
          'Automated lead routing, follow-ups, and document processing',
          'Eliminates duplicate manual data entry across apps',
          'Designed around your existing processes and team workflows'
        ],
        deliverables: [
          'Process Audit & Automation Opportunity Roadmap',
          'Automated Data Pipelines & API Integrations',
          'Staff Handover & Ongoing Monitoring'
        ],
        image: '/src/assets/images/ai_automation_hero_workflows_1795173471296.webp'
      },
      {
        slug: 'ai-business-assistants',
        name: 'AI Business Assistants',
        h1: 'AI Business Assistants Gold Coast',
        seoTitle: 'AI Business Assistants Gold Coast | Chine Digital',
        categorySlug: 'service-ai',
        categoryName: 'AI & Software Solutions',
        tagline: 'Less repetitive admin. More time for your customers. AI assistants built around your business.',
        intro: 'Custom AI business assistants for Gold Coast businesses. Connect enquiries, admin and business systems with Chine Digital. Discuss your project today.',
        highlights: [
          'Trained securely on your approved policies, quotes, and product data',
          'Internal staff co-pilots for fast information retrieval',
          'Clear human-in-the-loop review and privacy controls'
        ],
        deliverables: [
          'Private Knowledge Base & Retrieval Setup',
          'Staff / Customer Assistant Interface',
          'Data Governance & Access Permission Rules'
        ],
        image: '/src/assets/images/ai_assist_hero_workspace_1795174773085.webp'
      },
      {
        slug: 'ai-chatbot-development',
        name: 'AI Chatbot Development',
        h1: 'AI Chatbot Development Gold Coast',
        seoTitle: 'AI Chatbot Development Gold Coast | Chine Digital',
        categorySlug: 'service-ai',
        categoryName: 'AI & Software Solutions',
        tagline: 'Helpful answers. Better enquiries. A more responsive business.',
        intro: 'Custom AI chatbot development on the Gold Coast. Help customers find answers, capture enquiries and connect business systems. Speak with Chine Digital.',
        highlights: [
          'Natural conversational responses trained on your services',
          'Direct quote request capture and calendar booking handoff',
          'Seamless integration with website, WhatsApp, and CRM'
        ],
        deliverables: [
          'Custom Conversational AI Widget',
          'Lead Capture & Instant Email/CRM Routing',
          'Prompt Engineering & Escalation Protocols'
        ],
        image: '/src/assets/images/ai_chatbot_hero_studio_1795176207441.webp'
      },
      {
        slug: 'ai-solutions',
        name: 'AI Solutions',
        h1: 'AI Solutions Gold Coast: Practical AI That Saves Time and Grows Your Business',
        seoTitle: 'AI Solutions Gold Coast | AI Automation | Chine Digital',
        categorySlug: 'service-ai',
        categoryName: 'AI & Software Solutions',
        tagline: 'AI chatbots, automation, AI agents and custom software – planned, built and supported by a Gold Coast digital agency working with local businesses since 2017.',
        intro: 'Practical AI solutions for Gold Coast businesses. Chine Digital builds AI chatbots, AI automation, AI agents and custom software. Get a quote today.',
        highlights: [
          'Tailored AI roadmaps focused on measurable operational ROI',
          'Custom software tools, portals, and intelligent integrations',
          'Practical implementation without unnecessary hype or lock-in'
        ],
        deliverables: [
          'AI Readiness & System Architecture Strategy',
          'Custom AI & Software Solution Delivery',
          'Long-Term Maintenance & Optimisation SLA'
        ],
        image: '/src/assets/images/ai_solutions_hero_suite_1795177752835.webp'
      },
      {
        slug: 'business-workflow-automation',
        name: 'Business Workflow Automation',
        h1: 'Business Workflow Automation for Gold Coast Businesses',
        seoTitle: 'Business Workflow Automation Gold Coast | Chine Digital',
        categorySlug: 'service-ai',
        categoryName: 'AI & Software Solutions',
        tagline: 'Less admin, fewer errors, faster follow-ups. We connect your systems and automate the repetitive work, so your team can spend its time on customers and growth.',
        intro: 'Business workflow automation for Gold Coast businesses. We automate enquiries, quotes, invoicing and reporting with AI and integrations. Request a quote.',
        highlights: [
          'Automated lead capture, quoting, job bookings, invoicing, and live reporting',
          'System integrations via APIs, Zapier, Make, Power Automate, or custom code',
          'Practical AI workflow automation built with human oversight and security'
        ],
        deliverables: [
          'Workflow Audit & Automation Strategy Map',
          'System Integrations, AI & Custom Workflow Builds',
          'Testing, Staff Training & Ongoing Monitoring'
        ],
        image: '/src/assets/images/workflow_hero_command_1795413630722.webp'
      }
    ]
  },
  {
    slug: 'service-software',
    title: 'Software Development',
    shortLabel: 'Software Dev',
    description: 'Custom software development, API integrations, CRM platforms, business management systems, SaaS products, web apps, and iOS & Android mobile apps.',
    image: '/src/assets/images/api_integration_hero_systems_1794897582496.webp',
    subServices: [
      {
        slug: 'api-integration',
        name: 'API Integration',
        h1: 'API Integration Gold Coast – Connect Your Business Systems',
        seoTitle: 'API Integration Gold Coast | Chine Digital',
        categorySlug: 'service-software',
        categoryName: 'Software Development',
        tagline: 'Connect Your Software. Automate Your Workflows. Simplify Your Business Operations.',
        intro: 'Professional API integration Gold Coast. Connect your CRM, website, accounting and business software with secure, custom integrations. Contact Chine Digital.',
        highlights: [
          'Custom CRM, accounting (Xero/MYOB), E-commerce, and booking system integrations',
          'Secure authentication, accurate data mapping, and monitored error handling',
          'Seamless bridges between websites, third-party APIs, AI automation, and custom software'
        ],
        deliverables: [
          'Technical Compatibility & API Architecture Assessment',
          'Custom API, Webhook & Synchronisation Pipelines',
          'Testing, Deployment & Ongoing Integration Support'
        ],
        image: '/src/assets/images/api_integration_hero_systems_1794897582496.webp'
      },
      {
        slug: 'business-management-software',
        name: 'Business Management Software',
        h1: 'Business Management Software Gold Coast Businesses Can Rely On',
        seoTitle: 'Business Management Software Gold Coast | Chine Digital',
        categorySlug: 'service-software',
        categoryName: 'Software Development',
        tagline: 'One connected system for your customers, jobs, staff, invoices and reports, designed and built locally by Chine Digital.',
        intro: 'Business management software Gold Coast businesses can rely on. Chine Digital builds custom CRM, job, booking and workflow systems. Get a quote today.',
        highlights: [
          'Replace fragmented spreadsheets with unified quoting, job tracking, and billing',
          'Role-based access permissions for management, office staff, and field teams',
          'Integrations with Xero, MYOB, Stripe, and internal databases'
        ],
        deliverables: [
          'Workflow Audit & System Specification',
          'Custom Business Management Web Platform',
          'Data Migration, Staff Training & Ongoing Support'
        ],
        image: '/src/assets/images/business_mgmt_hero_system_1794912658897.webp'
      },
      {
        slug: 'crm-software-development',
        name: 'CRM Software Development',
        h1: 'CRM Software Development Gold Coast',
        seoTitle: 'CRM Software Development Gold Coast | Chine Digital',
        categorySlug: 'service-software',
        categoryName: 'Software Development',
        tagline: 'Manage Customers, Automate Workflows and Grow Your Business with Purpose-Built CRM Software',
        intro: 'Custom CRM software development on the Gold Coast. Manage leads, customers, sales and workflows with tailored CRM solutions from Chine Digital.',
        highlights: [
          'Lead capture, qualification pipelines, and automated task reminders',
          'Custom client history, quote tracking, and reporting dashboards',
          'Clean integrations with website forms, email, and accounting tools'
        ],
        deliverables: [
          'Bespoke CRM Database & Pipeline Architecture',
          'Web Portal & Lead Automation Workflows',
          'User Onboarding & Full Code Ownership'
        ],
        image: '/src/assets/images/crm_hero_workspace_1794920655665.webp'
      },
      {
        slug: 'custom-software-development',
        name: 'Custom Software Development',
        h1: 'Custom Software Development Gold Coast',
        seoTitle: 'Custom Software Development Gold Coast – Chine Digital',
        categorySlug: 'service-software',
        categoryName: 'Software Development',
        tagline: 'Software built around how your business works, not the other way round.',
        intro: 'Custom software development on the Gold Coast: web apps, CRMs, portals, AI automation and API integrations built around how your business works. Get a quote.',
        highlights: [
          'Tailored software engineered around how your team actually operates',
          'Full-stack web, database, API, and cloud architecture built since 2017',
          'Maintainable codebases with zero recurring proprietary lock-in'
        ],
        deliverables: [
          'Technical Architecture & Scope Blueprint',
          'Custom Production Software Application',
          'QA Testing, Cloud Deployment & Documentation'
        ],
        image: '/src/assets/images/custom_ecom_code_craft_1794658363944.webp'
      },
      {
        slug: 'mobile-app-development',
        name: 'Mobile App Development',
        h1: 'Mobile App Development Gold Coast',
        seoTitle: 'Mobile App Development Gold Coast | Chine Digital',
        categorySlug: 'service-software',
        categoryName: 'Software Development',
        tagline: 'Mobile App Development Gold Coast – Custom iOS & Android Apps',
        intro: 'Custom mobile app development on the Gold Coast. Chine Digital designs iOS, Android and cross-platform apps for Australian businesses. Discuss your project.',
        highlights: [
          'Native iOS (Swift) and cross-platform React Native mobile engineering',
          'Secure authentication, push notifications, and offline sync capabilities',
          'API-connected with your website, CRM, and backend software'
        ],
        deliverables: [
          'Mobile UI/UX Prototypes & User Flows',
          'iOS & Android Application Builds',
          'App Store / Google Play Deployment & API Sync'
        ],
        image: '/src/assets/images/home_service_mobile_app_3d_1795612258427.webp'
      },
      {
        slug: 'saas-development',
        name: 'SaaS Development',
        h1: 'SaaS Development Gold Coast: Build, Launch and Grow Your Software Platform',
        seoTitle: 'SaaS Development Gold Coast | Cloud Software | Chine Digital',
        categorySlug: 'service-software',
        categoryName: 'Software Development',
        tagline: 'Local SaaS developers who plan, build, secure and market subscription software for Gold Coast businesses and startups across Australia.',
        intro: 'SaaS development on the Gold Coast by Chine Digital. We plan, build, secure and market custom SaaS platforms for startups and businesses. Get a free quote.',
        highlights: [
          'Multi-tenant user authentication, workspaces, and role permissions',
          'Automated recurring Stripe subscriptions, trials, and plan tiers',
          'Scalable API backend, analytics dashboards, and MVP-to-scale delivery'
        ],
        deliverables: [
          'Product Architecture & MVP Roadmap',
          'Multi-Tenant SaaS Web Application & Billing Engine',
          'Cloud Infrastructure, Security Hardening & Launch Support'
        ],
        image: '/src/assets/images/saas_platform_hero_1795069340003.webp'
      },
      {
        slug: 'web-application-development',
        name: 'Web Application Development',
        h1: 'Web Application Development Gold Coast',
        seoTitle: 'Web Application Development Gold Coast | Chine Digital',
        categorySlug: 'service-software',
        categoryName: 'Software Development',
        tagline: 'Custom Web Applications That Simplify Business, Improve Efficiency and Support Growth',
        intro: 'Custom web application development on the Gold Coast. Chine Digital builds secure, scalable business software, portals and dashboards. Discuss your project.',
        highlights: [
          'Fast, responsive browser applications accessible on desktop and mobile',
          'Custom client portals, interactive workflows, and real-time data dashboards',
          'High security, clean database modelling, and API integrations'
        ],
        deliverables: [
          'UX Architecture & Interactive Application UI',
          'Full-Stack Web Application & REST/GraphQL APIs',
          'Automated Testing, Deployment & Handover'
        ],
        image: '/src/assets/images/webapp_nexus_hero_1795084248148.webp'
      }
    ]
  },
  {
    slug: 'service-marketing',
    title: 'Digital Marketing',
    shortLabel: 'Digital Marketing',
    description: 'Measurable SEO, AEO & GEO AI search optimisation, Google Ads, Local SEO, Google Business Profile management, and Social Media Marketing.',
    image: '/src/assets/images/futuristic_marketing_cyber_sphere_1794400722691.webp',
    subServices: [
      {
        slug: 'ai-search-optimisation',
        name: 'AI Search Optimisation',
        h1: 'AI Search Optimisation Gold Coast',
        seoTitle: 'AI Search Optimisation Gold Coast (AEO & GEO) | Chine Digital',
        categorySlug: 'service-marketing',
        categoryName: 'Digital Marketing',
        tagline: 'AEO and GEO Services That Help Gold Coast Businesses Appear in AI Answers',
        intro: 'Answer Engine Optimisation (AEO) and Generative Engine Optimisation (GEO) structure your expertise for Google AI Overviews, ChatGPT, and Perplexity.',
        highlights: [
          'Structured Schema.org entity markup and machine-readable clarity',
          'Direct-answer content architecture built around buyer questions',
          'Consistent brand authority signals across search ecosystems'
        ],
        deliverables: [
          'AEO & GEO Content & Entity Audit',
          'Structured FAQ & Schema Implementation',
          'AI Search Discoverability Strategy'
        ],
        image: '/src/assets/images/sb_ai_search_bg_1795091993695.webp'
      },
      {
        slug: 'digital-marketing',
        name: 'Digital Marketing',
        h1: 'Digital Marketing Gold Coast Businesses Can Measure',
        seoTitle: 'Digital Marketing Gold Coast | Chine Digital',
        categorySlug: 'service-marketing',
        categoryName: 'Digital Marketing',
        tagline: 'Gold Coast Digital Marketing Agency for SEO, Google Ads and AI Search Visibility',
        intro: 'Data-driven multi-channel digital marketing designed around your target audience, qualified leads, and measurable revenue growth.',
        highlights: [
          'Coordinated SEO, Google Ads, social media, and conversion optimisation',
          'Transparent conversion tracking tied directly to enquiries and sales',
          'Strategy tailored to Gold Coast and Australian markets'
        ],
        deliverables: [
          'Full-Funnel Digital Marketing Strategy',
          'Campaign Setup & Conversion Tracking',
          'Monthly Performance & ROI Reporting'
        ],
        image: '/src/assets/images/digital_services_hero_studio_1794825793751.webp'
      },
      {
        slug: 'ecommerce-seo',
        name: 'E-commerce SEO',
        h1: 'E-commerce SEO Gold Coast That Helps Customers Find Your Products',
        seoTitle: 'E-commerce SEO Gold Coast | Chine Digital',
        categorySlug: 'service-marketing',
        categoryName: 'Digital Marketing',
        tagline: 'Make Your Online Store Easier to Shop and Better Prepared for Organic Growth',
        intro: 'Technical E-commerce SEO for Shopify, WooCommerce, and custom stores—optimising collection pages, product feeds, and buyer-intent search.',
        highlights: [
          'Category and product page keyword architecture',
          'Product Schema markup for rich Google Shopping & search snippets',
          'Internal linking, crawl optimisation, and Core Web Vitals speed'
        ],
        deliverables: [
          'Storefront Technical & Indexation Audit',
          'Collection & Product SEO Optimisation',
          'Product Rich Snippets & Feed Setup'
        ],
        image: '/src/assets/images/ecommerce_seo_funnel_1794572698153.webp'
      },
      {
        slug: 'google-ads',
        name: 'Google Ads',
        h1: 'Google Ads Gold Coast: Pay-Per-Click Management That Turns Clicks into Enquiries',
        seoTitle: 'Google Ads & Pay-Per-Click Gold Coast | Chine Digital',
        categorySlug: 'service-marketing',
        categoryName: 'Digital Marketing',
        tagline: 'Expert Google Ads and Pay-Per-Click Management for Gold Coast Businesses',
        intro: 'Precision-targeted Google Search, Shopping, and Performance Max campaigns focused on reducing wasted spend and increasing qualified leads.',
        highlights: [
          'Tightly segmented high-intent keyword targeting & negative keyword lists',
          'Dedicated conversion-focused landing page alignment',
          'Full call, form, and E-commerce purchase tracking'
        ],
        deliverables: [
          'Google Ads Account Architecture & Ad Copy',
          'Conversion Tracking & Tag Manager Setup',
          'Ongoing Bid & Budget Optimisation'
        ],
        image: '/src/assets/images/google_ads_ppc_hero_1794638109979.webp'
      },
      {
        slug: 'google-business-profile',
        name: 'Google Business Profile',
        h1: 'Google Business Profile Optimisation Gold Coast',
        seoTitle: 'Google Business Profile Optimisation Gold Coast | Chine Digital',
        categorySlug: 'service-marketing',
        categoryName: 'Digital Marketing',
        tagline: 'Make your business easier to find, easier to trust and easier to contact.',
        intro: 'Make your business stand out on Google Search and Google Maps with complete, accurate, and actively optimised Google Business Profiles.',
        highlights: [
          'Primary & secondary category optimisation and Gold Coast service areas',
          'Services, attributes, photo updates, and regular Google Posts',
          'Review generation workflows and Q&A management'
        ],
        deliverables: [
          'Full Google Business Profile Audit & Setup',
          'Local Citation Consistency Alignment',
          'Review Strategy & Monthly Profile Updates'
        ],
        image: '/src/assets/images/gbp_profile_hero_1794639795218.webp'
      },
      {
        slug: 'local-seo',
        name: 'Local SEO',
        h1: 'Local SEO Gold Coast: Get Found by Customers Near You',
        seoTitle: 'Local SEO Gold Coast | Chine Digital',
        categorySlug: 'service-marketing',
        categoryName: 'Digital Marketing',
        tagline: 'Local SEO Services That Help Gold Coast Businesses Win More Local Enquiries',
        intro: 'Dominate local search results across Southport, Broadbeach, Robina, Nerang, Burleigh Heads, and surrounding Gold Coast suburbs.',
        highlights: [
          'Suburb and service-area landing page architecture',
          'LocalBusiness Schema markup and local map pack signals',
          'Authentic local authority and directory citation building'
        ],
        deliverables: [
          'Gold Coast Local Search & Competitor Audit',
          'Location & Service Page SEO Optimisation',
          'Map Pack & Local Ranking Tracking'
        ],
        image: '/src/assets/images/local_seo_hero_photo_1794645550175.webp'
      },
      {
        slug: 'seo',
        name: 'SEO',
        h1: 'SEO Gold Coast – Help More Customers Find Your Business',
        seoTitle: 'SEO Gold Coast | Search Engine Optimisation | Chine Digital',
        categorySlug: 'service-marketing',
        categoryName: 'Digital Marketing',
        tagline: 'SEO Services for Gold Coast Businesses Ready to Grow',
        intro: 'Comprehensive technical SEO, on-page optimisation, and strategic content designed to bring consistent organic enquiries from Google.',
        highlights: [
          'Deep technical crawl, speed, and site architecture optimisation',
          'Commercial-intent keyword research and content roadmaps',
          'Clear reporting on organic visibility, traffic, and enquiries'
        ],
        deliverables: [
          'Technical SEO Audit & Remediation Plan',
          'On-Page Metadata & Content Optimisation',
          'Monthly Search Console & Ranking Insights'
        ],
        image: '/src/assets/images/seo_hero_strategy_1794655970121.webp'
      },
      {
        slug: 'social-media-marketing',
        name: 'Social Media Marketing',
        h1: 'Social Media Marketing Gold Coast',
        seoTitle: 'Social Media Marketing Gold Coast | Chine Digital',
        categorySlug: 'service-marketing',
        categoryName: 'Digital Marketing',
        tagline: 'Build local recognition. Start meaningful conversations. Turn interest into enquiries.',
        intro: 'Bring purpose to your social presence with Chine Digital. We help Gold Coast businesses connect with their audience through relevant content, considered advertising and a clear path from the first interaction to the next enquiry.',
        highlights: [
          'Targeted paid social lead generation & retargeting funnels',
          'Cohesive brand creative, copywriting, and content calendars',
          'Pixel tracking and audience segmentation'
        ],
        deliverables: [
          'Social Media Channel & Ad Strategy',
          'Creative Campaigns & Audience Targeting',
          'Engagement & Conversion Analytics'
        ],
        image: '/src/assets/images/social_media_hero_studio_1794656552146.webp'
      }
    ]
  },
  {
    slug: 'service-ecommerce',
    title: 'E-commerce',
    shortLabel: 'E-commerce',
    description: 'High-converting online stores engineered on Shopify, WooCommerce, and custom E-commerce platforms with seamless payments and inventory integrations.',
    image: '/src/assets/images/futuristic_ecommerce_metaverse_1794400722619.webp',
    subServices: [
      {
        slug: 'custom-ecommerce-development',
        name: 'Custom E-commerce Development',
        h1: 'Custom E-commerce Development on the Gold Coast',
        seoTitle: 'Custom E-commerce Development Gold Coast | Chine Digital',
        categorySlug: 'service-ecommerce',
        categoryName: 'E-commerce',
        tagline: 'Online stores built around the way your business sells, not squeezed into a template.',
        intro: 'Chine Digital provides custom E-commerce development on the Gold Coast for businesses that have outgrown off-the-shelf online stores, with custom product logic, wholesale portals, and ERP/CRM integrations.',
        highlights: [
          'Bespoke B2B/B2C portals, custom pricing rules, and subscription engines',
          'Seamless ERP, POS, accounting, and warehouse API integrations',
          'High-security payment processing and sub-second storefront speed'
        ],
        deliverables: [
          'Custom Storefront & Database Architecture',
          'Payment, Shipping & ERP API Integrations',
          'Admin Dashboard & Staff Onboarding'
        ],
        image: '/src/assets/images/custom_ecom_hero_architecture_1794658364091.webp'
      },
      {
        slug: 'ecommerce-website-design',
        name: 'E-commerce Website Design',
        h1: 'E-commerce Website Design Gold Coast',
        seoTitle: 'E-commerce Website Design Gold Coast | Chine Digital',
        categorySlug: 'service-ecommerce',
        categoryName: 'E-commerce',
        tagline: 'Online stores built to be found, trusted and chosen.',
        intro: 'Gold Coast E-commerce website design by Chine Digital. Shopify, WooCommerce and custom online stores built to rank, convert and grow. Request a quote today.',
        highlights: [
          'Mobile-first product discovery, filtering, and instant search UX',
          'Frictionless checkout funnels with Stripe, PayPal, Apple Pay & Afterpay',
          'Built-in E-commerce SEO foundations from day one'
        ],
        deliverables: [
          'Custom Responsive Online Store Design',
          'Product Catalogue & Category Setup',
          'Conversion Tracking & Abandoned Cart Flows'
        ],
        image: '/src/assets/images/ecommerce_platforms_hub_1794572698343.webp'
      },
      {
        slug: 'shopify-website-development',
        name: 'Shopify Website Development',
        h1: 'Shopify Website Development Gold Coast',
        seoTitle: 'Shopify Website Development Gold Coast | Chine Digital',
        categorySlug: 'service-ecommerce',
        categoryName: 'E-commerce',
        tagline: 'Turn your products into a professional online shopping experience, built around your brand and your customers.',
        intro: 'Shopify website development on the Gold Coast. Chine Digital builds, redesigns and migrates online stores with SEO foundations. Discuss your project today.',
        highlights: [
          'Custom Shopify themes tailored to your brand (no generic look)',
          'Platform migrations from WooCommerce, Magento, or Wix with SEO preservation',
          'Shipping zones, GST configuration, and automated fulfilment setup'
        ],
        deliverables: [
          'Custom Shopify Theme & Store Setup',
          'Payment & App Ecosystem Integration',
          'Store Management Training & Launch QA'
        ],
        image: '/src/assets/images/retail_3d_ecommerce_suite_1795588401894.webp'
      }
    ]
  },
  {
    slug: 'service-web',
    title: 'Website Design & Development',
    shortLabel: 'Web Design & Dev',
    description: 'Bespoke websites, custom web development, PHP systems, WordPress builds, UI/UX design, high-converting landing pages, redesigns, and Core Web Vitals speed optimisation.',
    image: '/src/assets/images/futuristic_web_development_matrix_1794400721762.webp',
    subServices: [
      {
        slug: 'php-website-development',
        name: 'PHP Website Development',
        h1: 'PHP Website Development Gold Coast',
        seoTitle: 'PHP Website Development Gold Coast | Chine Digital',
        categorySlug: 'service-web',
        categoryName: 'Website Design & Development',
        tagline: 'Custom PHP websites and web applications that are secure, fast and built around the way your business works.',
        intro: 'Custom PHP website development on the Gold Coast. Chine Digital builds secure, fast PHP websites, Laravel web apps and integrations. Call 0485 921 955.',
        highlights: [
          'Clean object-oriented PHP and Laravel application architecture',
          'Custom client portals, booking engines, and database integrations',
          'Security hardening, version upgrades, and automated testing'
        ],
        deliverables: [
          'Custom PHP / Laravel Application Codebase',
          'Database Schema & REST API Integration',
          'Full Source Ownership & Documentation'
        ],
        image: '/src/assets/images/php_development_hero_1795088094995.webp'
      },
      {
        slug: 'website-design',
        name: 'Website Design',
        h1: 'Website Design Gold Coast',
        seoTitle: 'Website Design Gold Coast | Custom Websites – Chine Digital',
        categorySlug: 'service-web',
        categoryName: 'Website Design & Development',
        tagline: 'Custom, mobile-first websites that rank on Google, show up in AI search and turn visitors into enquiries.',
        intro: 'Custom website design Gold Coast businesses can rely on. Fast, mobile-first, SEO-ready websites built to generate enquiries. Free quote: 0485 921 955.',
        highlights: [
          'Unique custom visual layouts tailored to your brand identity',
          'Conversion-oriented page structure across desktop, tablet, and mobile',
          'Built alongside strong technical SEO foundations'
        ],
        deliverables: [
          'Custom Responsive Website Design',
          'UI Components & Conversion Pathways',
          'Cross-Browser & Device QA Testing'
        ],
        image: '/src/assets/images/wd_goldcoast_hero_1795164200459.webp'
      },
      {
        slug: 'website-development',
        name: 'Website Development',
        h1: 'Website Development Gold Coast – Custom Websites Built for Business Growth',
        seoTitle: 'Website Development Gold Coast | Chine Digital',
        categorySlug: 'service-web',
        categoryName: 'Website Design & Development',
        tagline: 'Professional Website Development, Custom Programming and Scalable Digital Solutions',
        intro: 'Custom website development on the Gold Coast. PHP, WordPress, Shopify and WooCommerce solutions built for performance, SEO and business growth.',
        highlights: [
          'Clean, maintainable front-end and back-end engineering',
          'Custom integrations with CRMs, payment gateways, and third-party APIs',
          '100% Core Web Vitals performance and security best practices'
        ],
        deliverables: [
          'Full-Stack Production Web Application',
          'CMS / Admin Panel & API Integrations',
          'Deployment, Testing & Source Handover'
        ],
        image: '/src/assets/images/wdv_custom_code_hero_1795169807571.webp'
      },
      {
        slug: 'wordpress-website-development',
        name: 'WordPress Website Development',
        h1: 'WordPress Website Development Gold Coast',
        seoTitle: 'WordPress Website Development Gold Coast | Chine Digital',
        categorySlug: 'service-web',
        categoryName: 'Website Design & Development',
        tagline: 'Flexible WordPress websites that help your business attract enquiries and manage content with confidence.',
        intro: 'WordPress website development on the Gold Coast by Chine Digital. Custom business websites, WooCommerce and SEO foundations. Request a website quote.',
        highlights: [
          'Bespoke WordPress themes and Gutenberg/ACF flexible page builders',
          'Hardened security, fast loading speeds, and SEO-friendly structure',
          'Practical admin training so your team can update content effortlessly'
        ],
        deliverables: [
          'Custom WordPress Website & Admin Setup',
          'Security, Caching & Backup Configuration',
          'CMS Editor Training & Documentation'
        ],
        image: '/src/assets/images/wp_custom_hero_1795172354382.webp'
      },
      {
        slug: 'ui-ux-design',
        name: 'UI/UX Design',
        h1: 'UI/UX Design Gold Coast That Turns Visitors into Enquiries',
        seoTitle: 'UI/UX Design Gold Coast | Website & App UX | Chine Digital',
        categorySlug: 'service-web',
        categoryName: 'Website Design & Development',
        tagline: 'User-focused design for websites, web apps and mobile apps – planned, designed and built by one Gold Coast team since 2017.',
        intro: 'Gold Coast UI/UX design for websites, web apps and mobile apps. Clear, accessible, mobile-first experiences that turn visitors into enquiries. Get a quote.',
        highlights: [
          'User journey mapping, information architecture, and wireframing',
          'Accessible, high-contrast modern interface design systems',
          'Interactive prototypes validated before development begins'
        ],
        deliverables: [
          'UX Wireframes & User Flow Diagrams',
          'High-Fidelity UI Design System & Prototypes',
          'Developer-Ready Design Specifications'
        ],
        image: '/src/assets/images/uiux_design_hero_1795092863823.webp'
      },
      {
        slug: 'small-business-website-design',
        name: 'Small Business Website Design',
        h1: 'Small Business Website Design Gold Coast',
        seoTitle: 'Small Business Website Design Gold Coast | Chine Digital',
        categorySlug: 'service-web',
        categoryName: 'Website Design & Development',
        tagline: 'Custom websites that help Gold Coast businesses get found on Google, earn trust at first glance and turn visitors into enquiries.',
        intro: 'Custom small business website design on the Gold Coast. Fast, mobile-friendly, SEO-ready websites built to win local enquiries. Talk to Chine Digital today.',
        highlights: [
          'Clear service explanations and frictionless quote request pathways',
          'Mobile-first design engineered for local customers on the go',
          'Easy-to-update pages backed by reliable local support'
        ],
        deliverables: [
          'Custom Small Business Responsive Website',
          'Local On-Page SEO & Google Map Setup',
          'Contact Form Routing & SSL Security'
        ],
        image: '/src/assets/images/sb_webdesign_hero_1795092099857.webp'
      },
      {
        slug: 'website-redesign',
        name: 'Website Redesign',
        h1: 'Website Redesign Gold Coast — Turn More Visits Into Enquiries',
        seoTitle: 'Website Redesign Gold Coast | Chine Digital',
        categorySlug: 'service-web',
        categoryName: 'Website Design & Development',
        tagline: 'Custom design, stronger SEO foundations and a better customer experience — built around your business.',
        intro: 'Website redesign on the Gold Coast with custom design, SEO and business integrations. Talk to Chine Digital about improving your website and customer enquiries.',
        highlights: [
          'Careful URL mapping and 301 redirect protection to safeguard rankings',
          'Modern visual refresh, mobile usability fixes, and speed upgrades',
          'Clearer messaging and streamlined quote or booking funnels'
        ],
        deliverables: [
          'Existing Site & SEO Equity Audit',
          'Redesigned Responsive Website & Content Migration',
          '301 Redirect Map & Launch Verification'
        ],
        image: '/src/assets/images/wdr_redesign_hero_1795170928704.webp'
      },
      {
        slug: 'website-speed-optimisation',
        name: 'Website Speed Optimisation',
        h1: 'Website Speed Optimisation Gold Coast',
        seoTitle: 'Website Speed Optimisation Gold Coast | Chine Digital',
        categorySlug: 'service-web',
        categoryName: 'Website Design & Development',
        tagline: 'Faster pages. Smoother browsing. An easier path to enquiry.',
        intro: 'Improve website speed, mobile usability and Core Web Vitals with Chine Digital on the Gold Coast. Request a tailored website performance assessment today.',
        highlights: [
          'Core Web Vitals tuning (LCP, INP, CLS) for mobile and desktop',
          'Image compression, script minification, caching, and CDN configuration',
          'Database and server response bottleneck elimination'
        ],
        deliverables: [
          'Before & After Speed & Core Web Vitals Report',
          'Asset, Code & Caching Optimisation',
          'Server & Database Performance Tuning'
        ],
        image: '/src/assets/images/wsp_speed_hero_1795171818531.webp'
      },
      {
        slug: 'landing-page-design',
        name: 'Landing Page Design',
        h1: 'Landing Page Design Gold Coast',
        seoTitle: 'Landing Page Design Gold Coast | Chine Digital',
        categorySlug: 'service-web',
        categoryName: 'Website Design & Development',
        tagline: 'Give your next campaign a clear message, a focused destination and an easier path to enquiry.',
        intro: 'Chine Digital creates custom landing pages for Gold Coast businesses that want to turn interest into meaningful customer enquiries.',
        highlights: [
          'Focused messaging hierarchy and persuasive above-the-fold CTAs',
          'Ultra-fast load speeds (<0.8s) to boost Ad Quality Scores',
          'Integrated lead capture forms, click-to-call, and conversion pixels'
        ],
        deliverables: [
          'Custom Conversion-Focused Landing Page',
          'Mobile-Optimised Responsive Layout',
          'Analytics & Conversion Event Wiring'
        ],
        image: '/src/assets/images/lp_cinematic_hero_1795086238387.webp'
      }
    ]
  },
  {
    slug: 'service-support',
    title: 'Website Support & Maintenance',
    shortLabel: 'Support & Maintenance',
    description: 'Reliable domain management, high-speed Australian website hosting, and proactive 24/7 website maintenance and security monitoring.',
    image: '/src/assets/images/service_ai_software_1794386954554.webp',
    subServices: [
      {
        slug: 'domain-management',
        name: 'Domain Management',
        h1: 'Domain Management Gold Coast Businesses Can Trust',
        seoTitle: 'Domain Management Gold Coast – DNS & Renewals | Chine Digital',
        categorySlug: 'service-support',
        categoryName: 'Website Support & Maintenance',
        tagline: 'Registrations, renewals, DNS and transfers handled by a local Gold Coast team – so your website and email stay online and your domain stays in your name.',
        intro: 'Gold Coast domain management by Chine Digital: .com.au registration, renewals, DNS, transfers and email records handled for you. Request a quote today.',
        highlights: [
          'Domain registration, .com.au eligibility checks, renewals, and expiry tracking',
          'Clean DNS (A, CNAME, MX, TXT) and business email authentication (SPF, DKIM, DMARC)',
          'Domain transfers, ownership recovery, registrar locks, and 2FA security'
        ],
        deliverables: [
          'Domain & DNS Health Audit',
          'Managed DNS & Email Authentication Records',
          'Renewal Tracking & Ownership Protection'
        ],
        image: '/src/assets/images/domain_mgmt_hero_console_1795180791715.webp'
      },
      {
        slug: 'website-hosting',
        name: 'Website Hosting',
        h1: 'Website Hosting Gold Coast',
        seoTitle: 'Website Hosting Gold Coast | Chine Digital',
        categorySlug: 'service-support',
        categoryName: 'Website Support & Maintenance',
        tagline: 'A stronger foundation for your website. Clear support for your business.',
        intro: 'Website hosting on the Gold Coast by Chine Digital. Explore tailored hosting, migrations, security and ongoing care for Australian businesses. Request a quote.',
        highlights: [
          'Tailored hosting for small business, WordPress, E-commerce, and custom PHP websites',
          'Structured migration planning with backups, testing, and post-switch verification',
          'Clear separation of hosting, maintenance, domain management, and business email'
        ],
        deliverables: [
          'Hosting Suitability & Platform Review',
          'Planned Migration & Post-Switch Checks',
          'Documented SSL, Backup & Support Scope'
        ],
        image: '/src/assets/images/hosting_hero_infrastructure_1795409489998.webp'
      },
      {
        slug: 'website-maintenance',
        name: 'Website Maintenance',
        h1: 'Website Maintenance Gold Coast',
        seoTitle: 'Website Maintenance Gold Coast | Chine Digital',
        categorySlug: 'service-support',
        categoryName: 'Website Support & Maintenance',
        tagline: 'Keep your website updated, dependable and ready for your next customer.',
        intro: 'Website maintenance on the Gold Coast by Chine Digital. Software updates, backups, security checks and ongoing care for Australian websites. Request a quote.',
        highlights: [
          'Core software, theme, and plugin updates with staging checks where needed',
          'Backup and recovery reviews, security health checks, and functionality testing',
          'Support for WordPress, WooCommerce, Shopify, and custom PHP websites'
        ],
        deliverables: [
          'Website Review & Scoped Maintenance Plan',
          'Scheduled Updates, Backups & Health Checks',
          'Content Updates, Broken-Link Fixes & Reporting'
        ],
        image: '/src/assets/images/maint_hero_dashboard_1795411956997.webp'
      }
    ]
  },
  {
    slug: 'service-industries',
    title: 'Industries We Serve',
    shortLabel: 'Industries',
    description: 'Industries we service Gold Coast-wide: tradies, clinics, real estate, retail, tourism and more. Websites, SEO and AI built for your sector. Get a quote.',
    image: '/src/assets/images/industries_gc_hero_1795521629835.webp',
    subServices: [
      {
        slug: 'industries-cleaning',
        name: 'Cleaning Companies',
        h1: 'Cleaning Company Website Design Gold Coast – Professional Websites That Generate Enquiries',
        seoTitle: 'Cleaning Company Website Design Gold Coast | Chine Digital',
        categorySlug: 'service-industries',
        categoryName: 'Industries We Serve',
        tagline: 'Custom Cleaning Business Websites | Local SEO | AI Search Optimisation | Digital Marketing',
        intro: 'Cleaning company website design Gold Coast by Chine Digital. Mobile-friendly sites with local SEO, easy quotes and AI-ready content. Get in touch.',
        highlights: [
          'Dedicated service pages for residential, commercial, bond, and specialist cleaning',
          'Easy quote forms, online booking enquiries, and Gold Coast local SEO',
          'AI search optimisation (AEO & GEO) and automated follow-up workflows'
        ],
        deliverables: [
          'Custom Mobile-Friendly Cleaning Business Website',
          'Service & Suburb SEO Foundations',
          'Quote Forms, Google Business Profile & AI Search Setup'
        ],
        image: '/src/assets/images/cleaning_web_hero_1795437549770.webp'
      },
      {
        slug: 'industries-construction',
        name: 'Construction Companies',
        h1: 'Construction Company Website Design Gold Coast – Built to Win Your Next Project',
        seoTitle: 'Construction Company Website Design Gold Coast | Chine Digital',
        categorySlug: 'service-industries',
        categoryName: 'Industries We Serve',
        tagline: 'Custom, mobile-first websites for builders, contractors and construction companies. Show off your projects, prove your credentials and turn local searches into quote requests.',
        intro: 'Construction company website design Gold Coast: custom builder websites with project galleries, quote forms and local SEO. Talk to Chine Digital today.',
        highlights: [
          'High-impact project portfolios and completed build galleries',
          'Clear service structures for residential, commercial, and civil contractors',
          'Local Gold Coast SEO, trust credentials, and streamlined tender/quote enquiries'
        ],
        deliverables: [
          'Custom Construction & Builder Website',
          'Project Showcase Galleries & Quote Request Forms',
          'Local SEO & Mobile Performance Foundations'
        ],
        image: '/src/assets/images/construction_web_hero_1795507641424.webp'
      },
      {
        slug: 'industries-fitness',
        name: 'Fitness & Gyms',
        h1: 'Fitness Industry Website Design Gold Coast',
        seoTitle: 'Fitness Industry Website Design Gold Coast | Chine Digital',
        categorySlug: 'service-industries',
        categoryName: 'Industries We Serve',
        tagline: "Custom websites for gyms, studios and personal trainers. They're built to be found on Google and AI search, and to make booking a first session easy.",
        intro: 'Fitness industry website design on the Gold Coast for gyms, studios and personal trainers. Online bookings, local SEO and AI search. Get a quote today.',
        highlights: [
          'Class timetable displays, trial pass signups, and membership enquiries',
          'Fast mobile-first layouts built for people searching on the go',
          'Local SEO and AI search structure for Gold Coast gyms, studios, and PTs'
        ],
        deliverables: [
          'Custom Gym, Studio or Personal Trainer Website',
          'Booking & Membership Enquiry Pathways',
          'Local Gold Coast SEO & Google Business Profile Alignment'
        ],
        image: '/src/assets/images/fitness_web_hero_1795513925038.webp'
      },
      {
        slug: 'industries-healthcare',
        name: 'Healthcare & Medical',
        h1: 'Healthcare Website Design Gold Coast: Websites That Earn Patient Trust',
        seoTitle: 'Healthcare Website Design Gold Coast | Chine Digital',
        categorySlug: 'service-industries',
        categoryName: 'Industries We Serve',
        tagline: 'Secure, accessible and search-ready websites for GPs, dentists, specialists and allied health clinics, designed and built on the Gold Coast by Chine Digital.',
        intro: 'Healthcare website design on the Gold Coast for GPs, dentists, specialists and allied health. Secure, patient-friendly, SEO-ready sites. Call 0485 921 955.',
        highlights: [
          'Clear practitioner profiles, treatment information, and accessible navigation',
          'Seamless integration with patient booking portals and enquiry forms',
          'Calm, trustworthy visual design with strong local search visibility'
        ],
        deliverables: [
          'Patient-Focused Practice Website Design',
          'Online Appointment Portal & Form Integration',
          'Accessible UI, Local SEO & Structured Practice Data'
        ],
        image: '/src/assets/images/healthcare_web_hero_1795520956774.webp'
      },
      {
        slug: 'industries-real-estate',
        name: 'Real Estate',
        h1: 'Real Estate Website Design Gold Coast – Built to Bring In Appraisals',
        seoTitle: 'Real Estate Website Design Gold Coast | Chine Digital',
        categorySlug: 'service-industries',
        categoryName: 'Industries We Serve',
        tagline: 'Custom websites for Gold Coast real estate agencies, agents and property managers, with live listings, suburb pages, local SEO and appraisal forms built in from day one.',
        intro: 'Real estate website design on the Gold Coast for agencies, agents and property managers. CRM listing feeds, local SEO and lead capture. Get a free quote.',
        highlights: [
          'Property listing displays, suburb profiles, and appraisal request funnels',
          'CRM and listing portal feed integration for real-time updates',
          'Local SEO and AI search clarity for Gold Coast buyers, sellers, and landlords'
        ],
        deliverables: [
          'Custom Real Estate Agency or Agent Website',
          'Appraisal Capture Forms & CRM Listing Integration',
          'Suburb SEO Architecture & Mobile Usability'
        ],
        image: '/src/assets/images/realestate_web_hero_1795583244658.webp'
      },
      {
        slug: 'industries-removalist',
        name: 'Removalists',
        h1: 'Removalist Website Design Gold Coast',
        seoTitle: 'Removalist Website Design Gold Coast | Chine Digital',
        categorySlug: 'service-industries',
        categoryName: 'Industries We Serve',
        tagline: 'Websites that turn "removalists near me" searches into booked moves.',
        intro: 'Removalist website design on the Gold Coast by Chine Digital. Mobile-first sites with quote forms, local SEO and AI search visibility. Request a quote today.',
        highlights: [
          'Structured moving quote forms capturing pickup/drop-off suburbs and inventory',
          'Dedicated pages for local moves, interstate removals, office relocations, and packing',
          'Click-to-call mobile design and Gold Coast local SEO'
        ],
        deliverables: [
          'Custom Removalist & Moving Company Website',
          'Multi-Step Quote Forms & Service Area Pages',
          'Local SEO & AI Search Foundations'
        ],
        image: '/src/assets/images/removalist_web_hero_clean_1795585363949.webp'
      },
      {
        slug: 'industries-restaurant',
        name: 'Restaurants & Hospitality',
        h1: 'Restaurant Website Design Gold Coast',
        seoTitle: 'Restaurant Website Design Gold Coast | Chine Digital',
        categorySlug: 'service-industries',
        categoryName: 'Industries We Serve',
        tagline: 'Custom Restaurant & Café Websites Designed to Attract More Diners, Increase Bookings and Grow Your Business',
        intro: 'Custom restaurant website design on the Gold Coast. Mobile-friendly websites with menus, bookings, ordering, local SEO and AI search optimisation. Get a quote.',
        highlights: [
          'Easy-to-update digital menus, table booking links, and function enquiries',
          'Mouth-watering visual hierarchy designed for mobile diners searching nearby',
          'Local SEO and Google Business Profile alignment for hospitality venues'
        ],
        deliverables: [
          'Custom Restaurant, Cafe or Venue Website',
          'Menu Showcase, Table Booking & Function Enquiry Setup',
          'Local Hospitality SEO & Mobile Speed Tuning'
        ],
        image: '/src/assets/images/restaurant_web_hero_3d_1795586458895.webp'
      },
      {
        slug: 'industries-retail',
        name: 'Retail Businesses',
        h1: 'Retail Website Design Gold Coast – Custom Websites for Retail Businesses',
        seoTitle: 'Retail Website Design Gold Coast | Chine Digital',
        categorySlug: 'service-industries',
        categoryName: 'Industries We Serve',
        tagline: 'Professional retail websites designed to attract shoppers, build trust and support business growth.',
        intro: 'Custom retail website design on the Gold Coast. Shopify, WooCommerce, SEO-ready online stores and professional retail websites. Contact Chine Digital.',
        highlights: [
          'Shopify, WooCommerce, and custom E-commerce storefronts for retail brands',
          'Smooth category browsing, secure Australian checkout, and POS sync',
          'Product SEO, mobile shopping speed, and conversion-focused layouts'
        ],
        deliverables: [
          'Custom Retail & E-commerce Storefront',
          'Product Catalogue, Shipping & Payment Gateway Setup',
          'E-commerce SEO & Omnichannel Integrations'
        ],
        image: '/src/assets/images/retail_web_hero_3d_1795588399135.webp'
      },
      {
        slug: 'industries-tourism',
        name: 'Tourism & Travel',
        h1: 'Tourism Industry Website Design Gold Coast',
        seoTitle: 'Tourism Industry Website Design Gold Coast | Chine Digital',
        categorySlug: 'service-industries',
        categoryName: 'Industries We Serve',
        tagline: 'Custom tourism websites designed to inspire travellers, increase enquiries and simplify online bookings.',
        intro: 'Tourism industry website design on the Gold Coast for tour operators, experiences and accommodation providers. Mobile-ready sites with online bookings and SEO.',
        highlights: [
          'Visual experience pages built to showcase Gold Coast tours, stays, and attractions',
          'Direct online booking integrations to reduce third-party commission reliance',
          'Fast mobile performance and search visibility for visiting travellers'
        ],
        deliverables: [
          'Custom Tourism, Tour or Accommodation Website',
          'Direct Booking & Itinerary Enquiry Integrations',
          'Travel SEO, AI Search & Mobile Optimisation'
        ],
        image: '/src/assets/images/tourism_web_hero_3d_1795593966446.webp'
      },
      {
        slug: 'industries-tradies',
        name: 'Tradies & Home Services',
        h1: 'Tradies Website Design Gold Coast',
        seoTitle: 'Tradies Website Design Gold Coast | Chine Digital',
        categorySlug: 'service-industries',
        categoryName: 'Industries We Serve',
        tagline: 'Professional, mobile-friendly websites that help tradies attract more customers and generate quality enquiries.',
        intro: 'Custom tradies website design on the Gold Coast. Fast, mobile-friendly websites with SEO, quote forms and lead-focused features. Enquire with Chine Digital.',
        highlights: [
          'Built for plumbers, electricians, builders, carpenters, landscapers, and local trades',
          'Instant click-to-call buttons, fast quote forms, and real project galleries',
          'Gold Coast suburb SEO and Google Business Profile alignment'
        ],
        deliverables: [
          'Custom Mobile-First Trade Business Website',
          'Individual Trade Service Pages & Quote Forms',
          'Gold Coast Local SEO & Speed Optimisation'
        ],
        image: '/src/assets/images/tradies_web_hero_3d_1795594761139.webp'
      }
    ]
  }
];

export const ALL_SUB_SERVICES: SubServicePageData[] = SERVICE_MENU_TREE.flatMap(
  (category) => category.subServices
);

export function getServiceCategoryBySlug(slug: string): ServiceMenuCategory | undefined {
  return SERVICE_MENU_TREE.find((c) => c.slug === slug);
}

export function getSubServiceBySlug(slug: string): SubServicePageData | undefined {
  return ALL_SUB_SERVICES.find((s) => s.slug === slug);
}

export const ALL_SERVICE_CATEGORY_ROUTES: ServiceCategoryRoute[] = SERVICE_MENU_TREE.map((c) => c.slug);
export const ALL_SUB_SERVICE_ROUTES: SubServiceRoute[] = ALL_SUB_SERVICES.map((s) => s.slug);

export const CATEGORY_URL_SEGMENTS: Record<ServiceCategoryRoute, string> = {
  'service-ai': 'ai-software-solutions',
  'service-software': 'software-development',
  'service-marketing': 'digital-marketing',
  'service-ecommerce': 'ecommerce',
  'service-web': 'website-design-development',
  'service-support': 'website-support-maintenance',
  'service-industries': 'industries',
};

const SEGMENT_TO_CATEGORY: Record<string, ServiceCategoryRoute> = {
  'ai-software-solutions': 'service-ai',
  'service-ai': 'service-ai',
  'software-development': 'service-software',
  'service-software': 'service-software',
  'digital-marketing': 'service-marketing',
  'service-marketing': 'service-marketing',
  'ecommerce': 'service-ecommerce',
  'service-ecommerce': 'service-ecommerce',
  'website-design-development': 'service-web',
  'service-web': 'service-web',
  'website-support-maintenance': 'service-support',
  'service-support': 'service-support',
  'industries': 'service-industries',
  'service-industries': 'service-industries',
};

export function getRoutePath(route: PageRoute): string {
  if (route === 'home') return '/';
  if (route === 'service-industries') return '/industries/';
  if (route === 'industries-restaurant') return '/industries/restaurants/';
  if (route.startsWith('industries-')) {
    return `/industries/${route.replace('industries-', '')}/`;
  }

  const sub = getSubServiceBySlug(route);
  if (sub) {
    const parentSegment = CATEGORY_URL_SEGMENTS[sub.categorySlug];
    return `/services/${parentSegment}/${sub.slug}`;
  }

  const cat = getServiceCategoryBySlug(route);
  if (cat) {
    return `/services/${CATEGORY_URL_SEGMENTS[cat.slug]}`;
  }

  return `/${route}`;
}

export function resolveRouteFromUrl(pathname: string, hash: string): PageRoute | null {
  const cleanHash = hash.replace(/^#\/?/, '').replace(/\/+$/, '');
  const cleanPath = pathname.replace(/^\/+|\/+$/g, '');
  const raw = cleanPath || cleanHash;

  if (!raw) return 'home';

  const aliasMap: Record<string, PageRoute> = {
    'google-ads-gold-coast': 'google-ads',
    'digital-services-gold-coast': 'services',
    'custom-software-development-gold-coast': 'custom-software-development',
    'business-management-software-gold-coast': 'business-management-software',
    'crm-software-development-gold-coast': 'crm-software-development',
    'mobile-app-development-gold-coast': 'mobile-app-development',
  };

  if (aliasMap[raw]) return aliasMap[raw];

  const segments = raw.split('/').filter(Boolean);

  // Full hierarchical paths: /services/<category-segment> or /services/<category-segment>/<sub-service>
  if (segments[0] === 'services') {
    if (segments.length === 1) return 'services';
    if (segments.length === 2) {
      const catSlug = SEGMENT_TO_CATEGORY[segments[1]];
      if (catSlug) return catSlug;
      if (ALL_SUB_SERVICE_ROUTES.includes(segments[1] as SubServiceRoute)) {
        return segments[1] as SubServiceRoute;
      }
      if (aliasMap[segments[1]]) return aliasMap[segments[1]];
    }
    if (segments.length >= 3) {
      const lastSeg = aliasMap[segments[segments.length - 1]] || segments[segments.length - 1];
      if (ALL_SUB_SERVICE_ROUTES.includes(lastSeg as SubServiceRoute)) {
        return lastSeg as SubServiceRoute;
      }
    }
  }

  // Flat legacy or direct slug fallback (e.g. /seo, /service-ai, /about)
  const coreRoutes: PageRoute[] = ['home', 'about', 'services', 'portfolio', 'contact'];
  if (coreRoutes.includes(raw as PageRoute)) return raw as PageRoute;
  if (ALL_SERVICE_CATEGORY_ROUTES.includes(raw as ServiceCategoryRoute)) return raw as ServiceCategoryRoute;
  if (ALL_SUB_SERVICE_ROUTES.includes(raw as SubServiceRoute)) return raw as SubServiceRoute;
  if (SEGMENT_TO_CATEGORY[raw]) return SEGMENT_TO_CATEGORY[raw];

  return null;
}

