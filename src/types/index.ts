export type CoreRoute =
  | 'home'
  | 'home2'
  | 'home3'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'case-studies'
  | 'reviews'
  | 'testimonials'
  | 'faqs'
  | 'privacy-policy'
  | 'refund-policy'
  | 'terms-and-conditions'
  | 'contact'
  | 'make-payment'
  | 'payment-success'
  | 'payment-failed';

export type ServiceCategoryRoute =
  | 'service-ai'
  | 'service-software'
  | 'service-marketing'
  | 'service-ecommerce'
  | 'service-web'
  | 'service-support'
  | 'service-industries';

export type SubServiceRoute =
  // 1. AI & Automation Solutions (6)
  | 'ai-agent-development'
  | 'ai-automation'
  | 'ai-business-assistants'
  | 'ai-chatbot-development'
  | 'ai-solutions'
  | 'business-workflow-automation'
  // 2. Software Development (7)
  | 'api-integration'
  | 'business-management-software'
  | 'crm-software-development'
  | 'custom-software-development'
  | 'mobile-app-development'
  | 'saas-development'
  | 'web-application-development'
  // 3. Digital Marketing (8)
  | 'ai-search-optimisation'
  | 'digital-marketing'
  | 'ecommerce-seo'
  | 'google-ads'
  | 'google-business-profile'
  | 'local-seo'
  | 'seo'
  | 'social-media-marketing'
  // 4. E-commerce (3)
  | 'custom-ecommerce-development'
  | 'ecommerce-website-design'
  | 'shopify-website-development'
  // 5. Website Design & Development (9)
  | 'landing-page-design'
  | 'php-website-development'
  | 'small-business-website-design'
  | 'ui-ux-design'
  | 'website-design'
  | 'website-development'
  | 'website-redesign'
  | 'website-speed-optimisation'
  | 'wordpress-website-development'
  // 6. Website Support & Maintenance (3)
  | 'domain-management'
  | 'website-hosting'
  | 'website-maintenance'
  // 7. Industries We Serve (10)
  | 'industries-cleaning'
  | 'industries-construction'
  | 'industries-fitness'
  | 'industries-healthcare'
  | 'industries-real-estate'
  | 'industries-removalist'
  | 'industries-restaurant'
  | 'industries-retail'
  | 'industries-tourism'
  | 'industries-tradies';

export type PageRoute = CoreRoute | ServiceCategoryRoute | SubServiceRoute;

export interface ServiceItem {
  id: string;
  slug: ServiceCategoryRoute;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  features: string[];
  deliverables: string[];
  technologies: string[];
  businessValue: string;
  category: string;
}

export interface SubServicePageData {
  slug: SubServiceRoute;
  name: string;
  h1: string;
  seoTitle: string;
  categorySlug: ServiceCategoryRoute;
  categoryName: string;
  tagline: string;
  intro: string;
  highlights: string[];
  deliverables: string[];
  image: string;
}

export interface ServiceMenuCategory {
  slug: ServiceCategoryRoute;
  title: string;
  shortLabel: string;
  description: string;
  image: string;
  subServices: SubServicePageData[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: 'Website Design' | 'E-commerce' | 'Digital Marketing' | 'AI & Software';
  websiteType?: 'Business Website' | 'Online Store' | 'Custom Website';
  location?: string;
  platform?: string;
  url?: string;
  tagline: string;
  description: string;
  metrics: { label: string; value: string }[];
  technologies: string[];
  deliverables: string[];
  challenge: string;
  solution: string;
  image: string;
}

export interface ContactFormData {
  fullName: string;
  businessEmail: string;
  phoneNumber: string;
  serviceRequired: string;
  projectBudget: string;
  projectDetails: string;
}
