import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FuturisticBackground } from './components/FuturisticBackground';
import { HomePage } from './pages/HomePage';
import { PageRoute, PortfolioProject } from './types';
import type { VerifiedPaymentReceipt } from './services/paypalClient';
import {
  ALL_SERVICE_CATEGORY_ROUTES,
  ALL_SUB_SERVICE_ROUTES,
  getServiceCategoryBySlug,
  getSubServiceBySlug,
} from './data/servicesCatalog';

const loadPageBanner = () => import('./components/PageBanner').then((m) => ({ default: m.PageBanner }));
const loadGoogleReviewsSection = () =>
  import('./components/GoogleReviewsSection').then((m) => ({ default: m.GoogleReviewsSection }));
const loadHome2Page = () => import('./pages/Home2Page').then((m) => ({ default: m.Home2Page }));
const loadHome3Page = () => import('./pages/Home3Page').then((m) => ({ default: m.Home3Page }));
const loadAboutPage = () => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }));
const loadServicesPage = () => import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }));
const loadServiceDetailPage = () => import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }));
const loadPhpWebsiteDevelopmentPage = () => import('./pages/PhpWebsiteDevelopmentPage').then((m) => ({ default: m.PhpWebsiteDevelopmentPage }));
const loadPortfolioPage = () => import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage }));
const loadCaseStudiesPage = () => import('./pages/CaseStudiesPage').then((m) => ({ default: m.CaseStudiesPage }));
const loadReviewsTestimonialsPage = () => import('./pages/ReviewsTestimonialsPage').then((m) => ({ default: m.ReviewsTestimonialsPage }));
const loadFaqsPage = () => import('./pages/FaqsPage').then((m) => ({ default: m.FaqsPage }));
const loadPrivacyPolicyPage = () => import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }));
const loadRefundPolicyPage = () => import('./pages/RefundPolicyPage').then((m) => ({ default: m.RefundPolicyPage }));
const loadTermsAndConditionsPage = () => import('./pages/TermsAndConditionsPage').then((m) => ({ default: m.TermsAndConditionsPage }));
const loadContactPage = () => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }));
const loadMakePaymentPage = () => import('./pages/MakePaymentPage').then((m) => ({ default: m.MakePaymentPage }));
const loadPaymentSuccessPage = () => import('./pages/PaymentSuccessPage').then((m) => ({ default: m.PaymentSuccessPage }));
const loadPaymentFailedPage = () => import('./pages/PaymentFailedPage').then((m) => ({ default: m.PaymentFailedPage }));

const PageBanner = React.lazy(loadPageBanner);
const GoogleReviewsSection = React.lazy(loadGoogleReviewsSection);
const ProjectEstimatorModal = React.lazy(() => import('./components/ProjectEstimatorModal').then((m) => ({ default: m.ProjectEstimatorModal })));
const ProjectDetailModal = React.lazy(() => import('./components/ProjectDetailModal').then((m) => ({ default: m.ProjectDetailModal })));
const LegalAndSitemapModals = React.lazy(() => import('./components/LegalAndSitemapModals').then((m) => ({ default: m.LegalAndSitemapModals })));

const Home2Page = React.lazy(loadHome2Page);
const Home3Page = React.lazy(loadHome3Page);
const AboutPage = React.lazy(loadAboutPage);
const ServicesPage = React.lazy(loadServicesPage);
const ServiceDetailPage = React.lazy(loadServiceDetailPage);
const PhpWebsiteDevelopmentPage = React.lazy(loadPhpWebsiteDevelopmentPage);
const PortfolioPage = React.lazy(loadPortfolioPage);
const CaseStudiesPage = React.lazy(loadCaseStudiesPage);
const ReviewsTestimonialsPage = React.lazy(loadReviewsTestimonialsPage);
const FaqsPage = React.lazy(loadFaqsPage);
const PrivacyPolicyPage = React.lazy(loadPrivacyPolicyPage);
const RefundPolicyPage = React.lazy(loadRefundPolicyPage);
const TermsAndConditionsPage = React.lazy(loadTermsAndConditionsPage);
const ContactPage = React.lazy(loadContactPage);
const MakePaymentPage = React.lazy(loadMakePaymentPage);
const PaymentSuccessPage = React.lazy(loadPaymentSuccessPage);
const PaymentFailedPage = React.lazy(loadPaymentFailedPage);

const VALID_ROUTES: string[] = [
  'home',
  'home2',
  'home3',
  'about',
  'services',
  'portfolio',
  'case-studies',
  'reviews',
  'testimonials',
  'faqs',
  'privacy-policy',
  'refund-policy',
  'terms-and-conditions',
  'contact',
  'make-payment',
  'payment-success',
  'payment-failed',
  ...ALL_SERVICE_CATEGORY_ROUTES,
  ...ALL_SUB_SERVICE_ROUTES,
];

function resolveRouteAlias(rawSlugInput: string): string {
  const categorySegments: Record<string, string> = {
    'ai-software-solutions': 'service-ai',
    'software-development': 'service-software',
    'digital-marketing': 'service-marketing',
    ecommerce: 'service-ecommerce',
    'website-design-development': 'service-web',
    'website-support-maintenance': 'service-support',
  };

  let rawSlug = rawSlugInput
    .toLowerCase()
    .replace(/^\/+|\/+$/g, '')
    .replace(
      /^(?:services|service|service-web)(?:\/(?:ai-software-solutions|software-development|digital-marketing|ecommerce|website-design-development|website-support-maintenance))?\//,
      ''
    )
    .trim();

  if (categorySegments[rawSlug]) return categorySegments[rawSlug];
  if (
    rawSlug === 'php-website-development' ||
    rawSlug === 'php-website-developmen' ||
    rawSlug === 'php-website-development-gold-coast' ||
    rawSlug === 'php-web-development' ||
    rawSlug === 'php-development' ||
    rawSlug === 'php'
  ) {
    return 'php-website-development';
  }
  if (
    rawSlug === 'make-payment' ||
    rawSlug === 'payment' ||
    rawSlug === 'pay' ||
    rawSlug === 'pay-online' ||
    rawSlug === 'checkout'
  ) {
    return 'make-payment';
  }
  if (rawSlug === 'payment-success') return 'payment-success';
  if (
    rawSlug === 'payment-failed' ||
    rawSlug === 'payment-cancelled' ||
    rawSlug === 'payment-cancel'
  ) {
    return 'payment-failed';
  }
  if (rawSlug === 'faq' || rawSlug === 'faqs') return 'faqs';
  if (rawSlug === 'privacy' || rawSlug === 'privacy-policy') return 'privacy-policy';
  if (rawSlug === 'refund' || rawSlug === 'refund-policy') return 'refund-policy';
  if (
    rawSlug === 'terms' ||
    rawSlug === 'terms-and-conditions' ||
    rawSlug === 't-c' ||
    rawSlug === 'tc'
  ) {
    return 'terms-and-conditions';
  }
  if (
    rawSlug === 'reviews' ||
    rawSlug === 'review' ||
    rawSlug === 'google-reviews' ||
    rawSlug === 'client-reviews'
  ) {
    return 'reviews';
  }
  if (
    rawSlug === 'testimonials' ||
    rawSlug === 'testimonial' ||
    rawSlug === 'video-testimonials' ||
    rawSlug === 'client-testimonials'
  ) {
    return 'testimonials';
  }
  if (rawSlug === 'google-ads-gold-coast') return 'google-ads';
  if (rawSlug === 'digital-services-gold-coast') return 'services';
  if (rawSlug === 'custom-software-development-gold-coast') {
    return 'custom-software-development';
  }
  if (rawSlug === 'business-management-software-gold-coast') {
    return 'business-management-software';
  }
  if (rawSlug === 'crm-software-development-gold-coast') {
    return 'crm-software-development';
  }
  if (rawSlug === 'mobile-app-development-gold-coast') {
    return 'mobile-app-development';
  }
  if (rawSlug === 'saas-development-gold-coast') {
    return 'saas-development';
  }
  if (rawSlug === 'web-application-development-gold-coast') {
    return 'web-application-development';
  }
  if (rawSlug === 'small-business-website-design-gold-coast') {
    return 'small-business-website-design';
  }
  if (rawSlug === 'ui-ux-design-gold-coast') {
    return 'ui-ux-design';
  }
  if (rawSlug === 'website-design-gold-coast') {
    return 'website-design';
  }
  if (rawSlug === 'website-development-gold-coast') {
    return 'website-development';
  }
  if (rawSlug === 'website-redesign-gold-coast') {
    return 'website-redesign';
  }
  if (rawSlug === 'website-speed-optimisation-gold-coast') {
    return 'website-speed-optimisation';
  }
  if (rawSlug === 'wordpress-website-development-gold-coast') {
    return 'wordpress-website-development';
  }
  if (
    rawSlug === 'shopify-website-development' ||
    rawSlug === 'shopify-website-development-gold-coast'
  ) {
    return 'shopify-website-development';
  }
  if (
    rawSlug === 'ecommerce-website-design' ||
    rawSlug === 'ecommerce-website-design-gold-coast'
  ) {
    return 'ecommerce-website-design';
  }
  if (rawSlug === 'ai-agent-development-gold-coast') {
    return 'ai-agent-development';
  }
  if (rawSlug === 'ai-automation-gold-coast') {
    return 'ai-automation';
  }
  if (rawSlug === 'ai-business-assistants-gold-coast') {
    return 'ai-business-assistants';
  }
  if (rawSlug === 'ai-chatbot-development-gold-coast') {
    return 'ai-chatbot-development';
  }
  if (rawSlug === 'ai-solutions-gold-coast') {
    return 'ai-solutions';
  }
  if (rawSlug === 'domain-management-gold-coast') {
    return 'domain-management';
  }
  if (rawSlug === 'website-hosting-gold-coast') {
    return 'website-hosting';
  }
  if (rawSlug === 'website-maintenance-gold-coast') {
    return 'website-maintenance';
  }
  if (rawSlug === 'business-workflow-automation-gold-coast') {
    return 'business-workflow-automation';
  }
  if (
    rawSlug === 'industries' ||
    rawSlug === 'industries-we-serve' ||
    rawSlug === 'industries-we-service' ||
    rawSlug === 'industries-we-service-gold-coast'
  ) {
    return 'service-industries';
  }
  if (
    rawSlug === 'industries/cleaning' ||
    rawSlug === 'industries-cleaning' ||
    rawSlug === 'cleaning-company-website-design' ||
    rawSlug === 'cleaning-company-website-design-gold-coast'
  ) {
    return 'industries-cleaning';
  }
  if (
    rawSlug === 'industries/construction' ||
    rawSlug === 'industries-construction' ||
    rawSlug === 'construction-company-website-design' ||
    rawSlug === 'construction-company-website-design-gold-coast'
  ) {
    return 'industries-construction';
  }
  if (
    rawSlug === 'industries/fitness' ||
    rawSlug === 'industries-fitness' ||
    rawSlug === 'fitness-industry-website-design' ||
    rawSlug === 'fitness-industry-website-design-gold-coast'
  ) {
    return 'industries-fitness';
  }
  if (
    rawSlug === 'industries/healthcare' ||
    rawSlug === 'industries-healthcare' ||
    rawSlug === 'healthcare-website-design' ||
    rawSlug === 'healthcare-website-design-gold-coast'
  ) {
    return 'industries-healthcare';
  }
  if (
    rawSlug === 'industries/real-estate' ||
    rawSlug === 'industries-real-estate' ||
    rawSlug === 'real-estate-website-design' ||
    rawSlug === 'real-estate-website-design-gold-coast'
  ) {
    return 'industries-real-estate';
  }
  if (
    rawSlug === 'industries/removalist' ||
    rawSlug === 'industries/removalists' ||
    rawSlug === 'industries-removalist' ||
    rawSlug === 'removalist-website-design' ||
    rawSlug === 'removalist-website-design-gold-coast'
  ) {
    return 'industries-removalist';
  }
  if (
    rawSlug === 'industries/restaurants' ||
    rawSlug === 'industries/restaurant' ||
    rawSlug === 'industries-restaurant' ||
    rawSlug === 'industries-restaurants' ||
    rawSlug === 'restaurant-website-design' ||
    rawSlug === 'restaurant-website-design-gold-coast'
  ) {
    return 'industries-restaurant';
  }
  if (
    rawSlug === 'industries/retail' ||
    rawSlug === 'industries-retail' ||
    rawSlug === 'retail-website-design' ||
    rawSlug === 'retail-website-design-gold-coast'
  ) {
    return 'industries-retail';
  }
  if (
    rawSlug === 'industries/tourism' ||
    rawSlug === 'industries-tourism' ||
    rawSlug === 'tourism-website-design' ||
    rawSlug === 'tourism-industry-website-design' ||
    rawSlug === 'tourism-industry-website-design-gold-coast'
  ) {
    return 'industries-tourism';
  }
  if (
    rawSlug === 'industries/tradies' ||
    rawSlug === 'industries-tradies' ||
    rawSlug === 'tradies-website-design' ||
    rawSlug === 'tradie-website-design' ||
    rawSlug === 'tradies-website-design-gold-coast'
  ) {
    return 'industries-tradies';
  }
  if (rawSlug.startsWith('industries/')) {
    const industrySlug = `industries-${rawSlug.replace('industries/', '')}`;
    if (VALID_ROUTES.includes(industrySlug)) return industrySlug;
  }
  return rawSlug;
}

function getRoutePath(route: PageRoute): string {
  if (route === 'home') return '/';
  if (route === 'home2') return '/home2';
  if (route === 'home3') return '/home3';
  if (route === 'website-design') return '/website-design-gold-coast/';
  if (route === 'website-development') {
    return '/website-development-gold-coast/';
  }
  if (route === 'wordpress-website-development') {
    return '/wordpress-website-development-gold-coast/';
  }
  if (route === 'shopify-website-development') {
    return '/shopify-website-development/';
  }
  if (route === 'ecommerce-website-design') {
    return '/ecommerce-website-design-gold-coast/';
  }
  if (route === 'small-business-website-design') {
    return '/small-business-website-design-gold-coast/';
  }
  if (route === 'ai-solutions') {
    return '/ai-solutions-gold-coast/';
  }
  if (route === 'business-workflow-automation') {
    return '/business-workflow-automation-gold-coast/';
  }
  if (route === 'case-studies') {
    return '/case-studies/';
  }
  if (route === 'reviews') {
    return '/reviews/';
  }
  if (route === 'testimonials') {
    return '/testimonials/';
  }
  if (route === 'faqs') {
    return '/faqs/';
  }
  if (route === 'privacy-policy') {
    return '/privacy-policy/';
  }
  if (route === 'refund-policy') {
    return '/refund-policy/';
  }
  if (route === 'terms-and-conditions') {
    return '/terms-and-conditions/';
  }
  if (route === 'service-industries') {
    return '/industries/';
  }
  if (route === 'industries-restaurant') {
    return '/industries/restaurants/';
  }
  if (route.startsWith('industries-')) {
    return `/industries/${route.replace('industries-', '')}/`;
  }
  return `/${route}`;
}

function getInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const rawHash = window.location.hash
    .replace('#/', '')
    .replace('#', '')
    .replace(/\/+$/, '');
  const rawPath = window.location.pathname
    .replace(/^\/+/, '')
    .replace(/\/+$/, '');
  const candidate = resolveRouteAlias(rawPath || rawHash);
  if (candidate && VALID_ROUTES.includes(candidate)) {
    return candidate as PageRoute;
  }
  return 'home';
}

// Kick off chunk preload in parallel before first React render for secondary routes
if (typeof window !== 'undefined') {
  const initial = getInitialRoute();
  if (initial === 'home2') {
    void loadHome2Page();
  } else if (initial === 'home3') {
    void loadHome3Page();
  } else if (initial !== 'home') {
    if (
      initial !== 'case-studies' &&
      initial !== 'reviews' &&
      initial !== 'testimonials' &&
      initial !== 'service-industries' &&
      initial !== 'faqs' &&
      initial !== 'privacy-policy' &&
      initial !== 'refund-policy' &&
      initial !== 'terms-and-conditions' &&
      initial !== 'make-payment' &&
      initial !== 'payment-success' &&
      initial !== 'payment-failed'
    ) {
      void loadPageBanner();
    }
    if (initial === 'about') void loadAboutPage();
    else if (initial === 'services') void loadServicesPage();
    else if (initial === 'portfolio') void loadPortfolioPage();
    else if (initial === 'case-studies') void loadCaseStudiesPage();
    else if (initial === 'reviews' || initial === 'testimonials') void loadReviewsTestimonialsPage();
    else if (initial === 'faqs') void loadFaqsPage();
    else if (initial === 'privacy-policy') void loadPrivacyPolicyPage();
    else if (initial === 'refund-policy') void loadRefundPolicyPage();
    else if (initial === 'terms-and-conditions') void loadTermsAndConditionsPage();
    else if (initial === 'contact') void loadContactPage();
    else if (initial === 'make-payment') void loadMakePaymentPage();
    else if (initial === 'payment-success') void loadPaymentSuccessPage();
    else if (initial === 'payment-failed') void loadPaymentFailedPage();
    else if (initial === 'php-website-development') {
      void loadPhpWebsiteDevelopmentPage();
    } else {
      void loadServiceDetailPage();
    }
  }
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(getInitialRoute);
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | 'sitemap' | null>(null);
  const [contactInitialService, setContactInitialService] = useState('Website Design & Development');
  const [verifiedReceipt, setVerifiedReceipt] = useState<VerifiedPaymentReceipt | null>(null);
  const [paymentFailureInfo, setPaymentFailureInfo] = useState<{
    reason: string;
    code?: string;
    reference?: string;
  } | null>(null);
  const isDarkMode = true;

  // Ensure dark theme is always active
  useEffect(() => {
    document.body.classList.remove('light-theme');
  }, []);

  // Sync clean path-based URLs (no #) while preserving query strings (e.g. PayPal return token & ref)
  useEffect(() => {
    const handleLocationChange = () => {
      const targetRoute = getInitialRoute();
      setCurrentRoute(targetRoute);
      const cleanPath = getRoutePath(targetRoute);
      if (window.location.hash || window.location.pathname !== cleanPath) {
        window.history.replaceState({}, '', `${cleanPath}${window.location.search}`);
      }
    };

    const cleanPath = getRoutePath(currentRoute);
    if (window.location.hash || window.location.pathname !== cleanPath) {
      window.history.replaceState({}, '', `${cleanPath}${window.location.search}`);
    }

    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  // Sync <title> and <meta name="description"> whenever currentRoute changes (including direct hash loads)
  useEffect(() => {
    const subPage = getSubServiceBySlug(currentRoute);
    const catPage = getServiceCategoryBySlug(currentRoute);

    const staticTitles: Record<string, string> = {
      home: 'CHINE DIGITAL – A House of Global Digital Needs | AI, Software & Web Solutions',
      home2: 'CHINE DIGITAL – A House of Global Digital Needs | AI, Software & Web Solutions',
      home3: 'CHINE DIGITAL – A House of Global Digital Needs | AI, Software & Web Solutions',
      about: 'About Chine Digital | Digital Agency Gold Coast',
      services: 'Digital Services Gold Coast | Chine Digital',
      portfolio: 'Web Design Portfolio Gold Coast | Chine Digital',
      'case-studies':
        'Web Design & Digital Marketing Case Studies | Chine Digital',
      reviews:
        'Verified 5-Star Google Client Reviews | Chine Digital Gold Coast',
      testimonials:
        'Our Testimonials – Watch Our Satisfied Client Testimonials | Chine Digital',
      faqs: 'Gold Coast Digital Agency FAQs: Web, SEO & AI | Chine Digital',
      'privacy-policy': 'Privacy Policy | Chine Digital',
      'refund-policy': 'Refund Policy | Chine Digital',
      'terms-and-conditions': 'Terms and Conditions | Chine Digital',
      'industries-cleaning':
        'Cleaning Company Website Design Gold Coast | Chine Digital',
      contact: 'Contact Us & Project Estimation | CHINE DIGITAL',
      'make-payment': 'Make a Secure Online Payment | Chine Digital',
      'payment-success': 'Payment Successful | Chine Digital',
      'payment-failed': 'Payment Could Not Be Completed | Chine Digital',
    };

    if (subPage) {
      document.title = subPage.seoTitle;
    } else if (currentRoute === 'service-industries') {
      document.title = 'Industries We Service Gold Coast | Chine Digital';
    } else if (catPage) {
      document.title = `${catPage.title} Gold Coast | CHINE DIGITAL`;
    } else {
      document.title = staticTitles[currentRoute] || staticTitles.home;
    }

    const metaDescriptionTag = document.querySelector('meta[name="description"]');
    if (metaDescriptionTag) {
      if (currentRoute === 'about') {
        metaDescriptionTag.setAttribute(
          'content',
          'Meet Chine Digital, your Gold Coast digital agency for custom websites, SEO, AI automation and software development. Serving businesses Australia-wide.'
        );
      } else if (currentRoute === 'portfolio') {
        metaDescriptionTag.setAttribute(
          'content',
          'Explore Chine Digital’s web design portfolio. View business websites, online stores and custom website projects for Gold Coast and Australian businesses.'
        );
      } else if (currentRoute === 'case-studies') {
        metaDescriptionTag.setAttribute(
          'content',
          "Explore Chine Digital's web design and digital marketing projects across the Gold Coast, Brisbane, Perth and Geelong. See our work for Australian businesses."
        );
      } else if (currentRoute === 'reviews') {
        metaDescriptionTag.setAttribute(
          'content',
          'Read verified 5-star Google client reviews for Chine Digital from Australian business owners across roofing, solar, painting, and digital marketing.'
        );
      } else if (currentRoute === 'testimonials') {
        metaDescriptionTag.setAttribute(
          'content',
          'Watch real client video testimonials on YouTube and read verified 5-star Google reviews for Chine Digital across Australia.'
        );
      } else if (currentRoute === 'faqs') {
        metaDescriptionTag.setAttribute(
          'content',
          'Gold Coast digital agency FAQs answered: website costs, timelines, SEO, AI Overviews, eCommerce and automation. Chine Digital, est. 2017. Request a quote.'
        );
      } else if (currentRoute === 'privacy-policy') {
        metaDescriptionTag.setAttribute(
          'content',
          'Privacy Policy for CHINE DIGITAL accessible via www.chinedigital.com.au.'
        );
      } else if (currentRoute === 'refund-policy') {
        metaDescriptionTag.setAttribute(
          'content',
          'Refund Policy for Chine Digital outlining cancellation and refund terms for services and orders.'
        );
      } else if (currentRoute === 'terms-and-conditions') {
        metaDescriptionTag.setAttribute(
          'content',
          'Terms and Conditions governing use of www.chinedigital.com.au and Chine Digital services.'
        );
      } else if (currentRoute === 'industries-cleaning') {
        metaDescriptionTag.setAttribute(
          'content',
          'Cleaning company website design Gold Coast by Chine Digital. Mobile-friendly sites with local SEO, easy quotes and AI-ready content. Get in touch.'
        );
      } else if (currentRoute === 'industries-construction') {
        metaDescriptionTag.setAttribute(
          'content',
          'Construction company website design Gold Coast: custom builder websites with project galleries, quote forms and local SEO. Talk to Chine Digital today.'
        );
      } else if (currentRoute === 'industries-fitness') {
        metaDescriptionTag.setAttribute(
          'content',
          'Fitness industry website design on the Gold Coast for gyms, studios and personal trainers. Online bookings, local SEO and AI search. Get a quote today.'
        );
      } else if (currentRoute === 'service-industries') {
        metaDescriptionTag.setAttribute(
          'content',
          'Industries we service Gold Coast-wide: tradies, clinics, real estate, retail, tourism and more. Websites, SEO and AI built for your sector. Get a quote.'
        );
      } else if (currentRoute === 'industries-healthcare') {
        metaDescriptionTag.setAttribute(
          'content',
          'Healthcare website design on the Gold Coast for GPs, dentists, specialists and allied health. Secure, patient-friendly, SEO-ready sites. Call 0485 921 955.'
        );
      } else if (currentRoute === 'industries-real-estate') {
        metaDescriptionTag.setAttribute(
          'content',
          'Real estate website design on the Gold Coast for agencies, agents and property managers. CRM listing feeds, local SEO and lead capture. Get a free quote.'
        );
      } else if (currentRoute === 'industries-removalist') {
        metaDescriptionTag.setAttribute(
          'content',
          'Removalist website design on the Gold Coast by Chine Digital. Mobile-first sites with quote forms, local SEO and AI search visibility. Request a quote today.'
        );
      } else if (currentRoute === 'industries-restaurant') {
        metaDescriptionTag.setAttribute(
          'content',
          'Custom restaurant website design on the Gold Coast. Mobile-friendly websites with menus, bookings, ordering, local SEO and AI search optimisation. Get a quote.'
        );
      } else if (currentRoute === 'industries-retail') {
        metaDescriptionTag.setAttribute(
          'content',
          'Custom retail website design on the Gold Coast. Shopify, WooCommerce, SEO-ready online stores and professional retail websites. Contact Chine Digital.'
        );
      } else if (currentRoute === 'industries-tourism') {
        metaDescriptionTag.setAttribute(
          'content',
          'Tourism industry website design on the Gold Coast for tour operators, experiences and accommodation providers. Mobile-ready sites with online bookings and SEO.'
        );
      } else if (currentRoute === 'industries-tradies') {
        metaDescriptionTag.setAttribute(
          'content',
          'Custom tradies website design on the Gold Coast. Fast, mobile-friendly websites with SEO, quote forms and lead-focused features. Enquire with Chine Digital.'
        );
      } else if (currentRoute === 'ecommerce-seo') {
        metaDescriptionTag.setAttribute(
          'content',
          'Grow your online store with E-commerce SEO on the Gold Coast. Chine Digital helps Shopify, WooCommerce and custom stores attract shoppers. Get a quote.'
        );
      } else if (currentRoute === 'google-ads') {
        metaDescriptionTag.setAttribute(
          'content',
          'Gold Coast Google Ads management by Chine Digital. Local pay-per-click campaigns, conversion tracking and landing pages built to win enquiries. Get a quote.'
        );
      } else if (currentRoute === 'google-business-profile') {
        metaDescriptionTag.setAttribute(
          'content',
          'Google Business Profile optimisation on the Gold Coast by Chine Digital. Make your business easier to find, trust and contact on Google Search and Maps.'
        );
      } else if (currentRoute === 'local-seo') {
        metaDescriptionTag.setAttribute(
          'content',
          'Local SEO on the Gold Coast by Chine Digital. Show up in Google Maps, local search results and AI Overviews when Gold Coast customers are ready to call, book or buy.'
        );
      } else if (currentRoute === 'seo') {
        metaDescriptionTag.setAttribute(
          'content',
          'SEO Gold Coast by Chine Digital. Local SEO, stronger websites and AI search optimisation built around your business goals. Request an SEO quote today.'
        );
      } else if (currentRoute === 'social-media-marketing') {
        metaDescriptionTag.setAttribute(
          'content',
          'Grow your local presence with social media marketing on the Gold Coast. Chine Digital connects content, paid campaigns and websites. Discuss your goals today.'
        );
      } else if (currentRoute === 'custom-ecommerce-development') {
        metaDescriptionTag.setAttribute(
          'content',
          'Custom E-commerce development on the Gold Coast. Chine Digital builds fast, secure online stores with the integrations, SEO and features your business needs.'
        );
      } else if (currentRoute === 'services') {
        metaDescriptionTag.setAttribute(
          'content',
          'Chine Digital provides digital services on the Gold Coast: custom web design, SEO, AI search optimisation, E-commerce, AI automation and apps. Call 0485 921 955.'
        );
      } else if (currentRoute === 'landing-page-design') {
        metaDescriptionTag.setAttribute(
          'content',
          'Custom landing page design for Gold Coast businesses. Clear messaging, mobile-friendly layouts and focused enquiry paths. Request a quote from Chine Digital.'
        );
      } else if (currentRoute === 'api-integration') {
        metaDescriptionTag.setAttribute(
          'content',
          'Professional API integration Gold Coast. Connect your CRM, website, accounting and business software with secure, custom integrations. Contact Chine Digital.'
        );
      } else if (currentRoute === 'business-management-software') {
        metaDescriptionTag.setAttribute(
          'content',
          'Business management software Gold Coast businesses can rely on. Chine Digital builds custom CRM, job, booking and workflow systems. Get a quote today.'
        );
      } else if (currentRoute === 'crm-software-development') {
        metaDescriptionTag.setAttribute(
          'content',
          'Custom CRM software development on the Gold Coast. Manage leads, customers, sales and workflows with tailored CRM solutions from Chine Digital.'
        );
      } else if (currentRoute === 'custom-software-development') {
        metaDescriptionTag.setAttribute(
          'content',
          'Custom software development on the Gold Coast: web apps, CRMs, portals, AI automation and API integrations built around how your business works. Get a quote.'
        );
      } else if (currentRoute === 'mobile-app-development') {
        metaDescriptionTag.setAttribute(
          'content',
          'Custom mobile app development on the Gold Coast. Chine Digital designs iOS, Android and cross-platform apps for Australian businesses. Discuss your project.'
        );
      } else if (currentRoute === 'saas-development') {
        metaDescriptionTag.setAttribute(
          'content',
          'SaaS development on the Gold Coast by Chine Digital. We plan, build, secure and market custom SaaS platforms for startups and businesses. Get a free quote.'
        );
      } else if (currentRoute === 'web-application-development') {
        metaDescriptionTag.setAttribute(
          'content',
          'Custom web application development on the Gold Coast. Chine Digital builds secure, scalable business software, portals and dashboards. Discuss your project.'
        );
      } else if (currentRoute === 'php-website-development') {
        metaDescriptionTag.setAttribute(
          'content',
          'Custom PHP website development on the Gold Coast. Chine Digital builds secure, fast PHP websites, Laravel web apps and integrations. Call 0485 921 955.'
        );
      } else if (currentRoute === 'small-business-website-design') {
        metaDescriptionTag.setAttribute(
          'content',
          'Custom small business website design on the Gold Coast. Fast, mobile-friendly, SEO-ready websites built to win local enquiries. Talk to Chine Digital today.'
        );
      } else if (currentRoute === 'ui-ux-design') {
        metaDescriptionTag.setAttribute(
          'content',
          'Gold Coast UI/UX design for websites, web apps and mobile apps. Clear, accessible, mobile-first experiences that turn visitors into enquiries. Get a quote.'
        );
      } else if (currentRoute === 'website-design') {
        metaDescriptionTag.setAttribute(
          'content',
          'Custom website design Gold Coast businesses can rely on. Fast, mobile-first, SEO-ready websites built to generate enquiries. Free quote: 0485 921 955.'
        );
      } else if (currentRoute === 'website-development') {
        metaDescriptionTag.setAttribute(
          'content',
          'Custom website development on the Gold Coast. PHP, WordPress, Shopify and WooCommerce solutions built for performance, SEO and business growth.'
        );
      } else if (currentRoute === 'website-redesign') {
        metaDescriptionTag.setAttribute(
          'content',
          'Website redesign on the Gold Coast with custom design, SEO and business integrations. Talk to Chine Digital about improving your website and customer enquiries.'
        );
      } else if (currentRoute === 'website-speed-optimisation') {
        metaDescriptionTag.setAttribute(
          'content',
          'Improve website speed, mobile usability and Core Web Vitals with Chine Digital on the Gold Coast. Request a tailored website performance assessment today.'
        );
      } else if (currentRoute === 'wordpress-website-development') {
        metaDescriptionTag.setAttribute(
          'content',
          'WordPress website development on the Gold Coast by Chine Digital. Custom business websites, WooCommerce and SEO foundations. Request a website quote.'
        );
      } else if (currentRoute === 'shopify-website-development') {
        metaDescriptionTag.setAttribute(
          'content',
          'Shopify website development on the Gold Coast. Chine Digital builds, redesigns and migrates online stores with SEO foundations. Discuss your project today.'
        );
      } else if (currentRoute === 'ecommerce-website-design') {
        metaDescriptionTag.setAttribute(
          'content',
          'Gold Coast E-commerce website design by Chine Digital. Shopify, WooCommerce and custom online stores built to rank, convert and grow. Request a quote today.'
        );
      } else if (currentRoute === 'ai-agent-development') {
        metaDescriptionTag.setAttribute(
          'content',
          'Custom AI agent development on the Gold Coast. Chine Digital builds AI agents that handle enquiries, bookings, follow-ups and admin. Request a quote today.'
        );
      } else if (currentRoute === 'ai-automation') {
        metaDescriptionTag.setAttribute(
          'content',
          'Simplify repetitive work with AI automation on the Gold Coast. Chine Digital connects your website, CRM and business systems. Discuss your project today.'
        );
      } else if (currentRoute === 'ai-business-assistants') {
        metaDescriptionTag.setAttribute(
          'content',
          'Custom AI business assistants for Gold Coast businesses. Connect enquiries, admin and business systems with Chine Digital. Discuss your project today.'
        );
      } else if (currentRoute === 'ai-chatbot-development') {
        metaDescriptionTag.setAttribute(
          'content',
          'Custom AI chatbot development on the Gold Coast. Help customers find answers, capture enquiries and connect business systems. Speak with Chine Digital.'
        );
      } else if (currentRoute === 'ai-solutions') {
        metaDescriptionTag.setAttribute(
          'content',
          'Practical AI solutions for Gold Coast businesses. Chine Digital builds AI chatbots, AI automation, AI agents and custom software. Get a quote today.'
        );
      } else if (currentRoute === 'domain-management') {
        metaDescriptionTag.setAttribute(
          'content',
          'Gold Coast domain management by Chine Digital: .com.au registration, renewals, DNS, transfers and email records handled for you. Request a quote today.'
        );
      } else if (currentRoute === 'website-hosting') {
        metaDescriptionTag.setAttribute(
          'content',
          'Website hosting on the Gold Coast by Chine Digital. Explore tailored hosting, migrations, security and ongoing care for Australian businesses. Request a quote.'
        );
      } else if (currentRoute === 'website-maintenance') {
        metaDescriptionTag.setAttribute(
          'content',
          'Website maintenance on the Gold Coast by Chine Digital. Software updates, backups, security checks and ongoing care for Australian websites. Request a quote.'
        );
      } else if (currentRoute === 'business-workflow-automation') {
        metaDescriptionTag.setAttribute(
          'content',
          'Business workflow automation for Gold Coast businesses. We automate enquiries, quotes, invoicing and reporting with AI and integrations. Request a quote.'
        );
      } else if (subPage) {
        metaDescriptionTag.setAttribute('content', subPage.intro);
      } else if (catPage) {
        metaDescriptionTag.setAttribute('content', catPage.description);
      } else {
        metaDescriptionTag.setAttribute(
          'content',
          'CHINE DIGITAL builds the future of your business with intelligent AI solutions, enterprise software, high-performing websites, and digital marketing since 2017.'
        );
      }
    }

    const resolvedTitle = document.title;
    const resolvedDescription =
      metaDescriptionTag?.getAttribute('content') || '';

    const metaKeywordsTag = document.querySelector('meta[name="keywords"]');
    if (metaKeywordsTag) {
      if (currentRoute === 'website-design') {
        metaKeywordsTag.setAttribute(
          'content',
          'Website Design Gold Coast, web design Gold Coast, Gold Coast web designer, website development Gold Coast, custom website design, small business website design Gold Coast'
        );
      } else if (currentRoute === 'website-development') {
        metaKeywordsTag.setAttribute(
          'content',
          'Website Development Gold Coast, custom website development Gold Coast, PHP website development, WordPress website development, Shopify development, WooCommerce development, web application development Gold Coast'
        );
      } else if (currentRoute === 'website-redesign') {
        metaKeywordsTag.setAttribute(
          'content',
          'Website Redesign Gold Coast, website redesign Gold Coast, website refresh Gold Coast, SEO website migration, E-commerce website redesign, custom website redesign Gold Coast'
        );
      } else if (currentRoute === 'website-speed-optimisation') {
        metaKeywordsTag.setAttribute(
          'content',
          'website speed optimisation Gold Coast, Core Web Vitals Gold Coast, PageSpeed optimisation, website performance optimisation Gold Coast, WordPress speed optimisation, mobile usability Gold Coast'
        );
      } else if (currentRoute === 'wordpress-website-development') {
        metaKeywordsTag.setAttribute(
          'content',
          'WordPress Website Development Gold Coast, custom WordPress websites Gold Coast, WooCommerce development Gold Coast, WordPress redesign Gold Coast, WordPress developer Gold Coast'
        );
      } else if (currentRoute === 'shopify-website-development') {
        metaKeywordsTag.setAttribute(
          'content',
          'Shopify website development Gold Coast, Shopify website development, Shopify store design Gold Coast, Shopify developer Gold Coast, Shopify migration, Shopify SEO Gold Coast'
        );
      } else if (currentRoute === 'ecommerce-website-design') {
        metaKeywordsTag.setAttribute(
          'content',
          'ecommerce website design Gold Coast, ecommerce web design Gold Coast, online store design Gold Coast, Shopify web design Gold Coast, WooCommerce website Gold Coast'
        );
      } else if (currentRoute === 'ai-agent-development') {
        metaKeywordsTag.setAttribute(
          'content',
          'ai agent development gold coast, custom AI agents Gold Coast, AI agent developers Australia, business AI automation Gold Coast, AI booking agent, AI lead qualification agent'
        );
      } else if (currentRoute === 'ai-automation') {
        metaKeywordsTag.setAttribute(
          'content',
          'AI automation Gold Coast, business AI automation Gold Coast, business workflow automation Gold Coast, AI chatbots Gold Coast, CRM integration Gold Coast, AI assistants Australia'
        );
      } else if (currentRoute === 'ai-business-assistants') {
        metaKeywordsTag.setAttribute(
          'content',
          'AI business assistants Gold Coast, custom AI assistant development Gold Coast, internal AI assistants Australia, business AI software Gold Coast, AI enquiry assistant, Gold Coast AI development'
        );
      } else if (currentRoute === 'ai-chatbot-development') {
        metaKeywordsTag.setAttribute(
          'content',
          'AI chatbot development Gold Coast, AI chatbot development Gold, custom AI chatbots Gold Coast, website chatbot development Gold Coast, E-commerce chatbot solutions Australia, CRM chatbot integration'
        );
      } else if (currentRoute === 'ai-solutions') {
        metaKeywordsTag.setAttribute(
          'content',
          'ai solutions gold coast, AI automation Gold Coast, AI chatbots Gold Coast, AI agent development Gold Coast, AI business assistants Gold Coast, custom AI software Gold Coast'
        );
      } else if (currentRoute === 'domain-management') {
        metaKeywordsTag.setAttribute(
          'content',
          'domain management Gold Coast, .com.au domain registration Gold Coast, DNS management Gold Coast, domain renewals Australia, SPF DKIM DMARC setup, domain transfer Gold Coast'
        );
      } else if (currentRoute === 'website-hosting') {
        metaKeywordsTag.setAttribute(
          'content',
          'Website Hosting Gold Coast, Gold Coast website hosting, WordPress website hosting Gold Coast, small business website hosting Australia, E-commerce hosting Gold Coast, website hosting migration'
        );
      } else if (currentRoute === 'website-maintenance') {
        metaKeywordsTag.setAttribute(
          'content',
          'Website Maintenance Gold Coast, WordPress website maintenance Gold Coast, WooCommerce website support, Shopify website maintenance, PHP website maintenance, ongoing website care Australia'
        );
      } else if (currentRoute === 'business-workflow-automation') {
        metaKeywordsTag.setAttribute(
          'content',
          'business workflow automation Gold Coast, workflow automation Gold Coast, AI automation Gold Coast, system integration Gold Coast, business process automation Australia, API integration Gold Coast'
        );
      } else if (currentRoute === 'small-business-website-design') {
        metaKeywordsTag.setAttribute(
          'content',
          'Small Business Website Design Gold Coast, small business web design Gold Coast, Gold Coast web designer, affordable website design Gold Coast, website design for small business Australia, local SEO Gold Coast, AI search optimisation'
        );
      } else if (currentRoute === 'ui-ux-design') {
        metaKeywordsTag.setAttribute(
          'content',
          'UI/UX design Gold Coast, UX design Gold Coast, UI design Gold Coast, website UX design, app UI design, user experience design Queensland, UX audit'
        );
      } else if (currentRoute === 'php-website-development') {
        metaKeywordsTag.setAttribute(
          'content',
          'php website development Gold Coast, custom PHP developer Gold Coast, Laravel development Gold Coast, PHP web application development'
        );
      } else if (currentRoute === 'portfolio') {
        metaKeywordsTag.setAttribute(
          'content',
          'Web Design Portfolio Gold Coast, Gold Coast web design examples, Australian business websites, E-commerce website portfolio Gold Coast, WordPress website portfolio, Chine Digital portfolio'
        );
      } else if (currentRoute === 'case-studies') {
        metaKeywordsTag.setAttribute(
          'content',
          'web design case studies Gold Coast, digital marketing case studies Australia, web design portfolio Gold Coast, website development projects, Gold Coast digital agency projects'
        );
      } else if (currentRoute === 'reviews' || currentRoute === 'testimonials') {
        metaKeywordsTag.setAttribute(
          'content',
          'Chine Digital reviews, Chine Digital Google reviews, Chine Digital testimonials, Gold Coast web design reviews, SEO agency testimonials Australia'
        );
      } else if (currentRoute === 'industries-cleaning') {
        metaKeywordsTag.setAttribute(
          'content',
          'cleaning company website design gold coast, cleaning business website design Gold Coast, residential cleaning website design, commercial cleaning website design, bond cleaning website design Gold Coast, local SEO for cleaning companies'
        );
      } else if (currentRoute === 'industries-construction') {
        metaKeywordsTag.setAttribute(
          'content',
          'construction company website design gold coast, builder website design Gold Coast, construction website development Gold Coast, custom home builder websites, renovation builder website design, local SEO for builders Gold Coast'
        );
      } else if (currentRoute === 'industries-fitness') {
        metaKeywordsTag.setAttribute(
          'content',
          'fitness industry website design gold coast, gym website design Gold Coast, Pilates studio website design Gold Coast, personal trainer website design Gold Coast, fitness studio local SEO Gold Coast, gym booking website design'
        );
      } else if (currentRoute === 'service-industries') {
        metaKeywordsTag.setAttribute(
          'content',
          'Industries We Service Gold Coast, industry website design Gold Coast, Gold Coast web design by industry, tradie website design, healthcare website design, real estate website design, local SEO Gold Coast'
        );
      } else if (currentRoute === 'industries-healthcare') {
        metaKeywordsTag.setAttribute(
          'content',
          'healthcare website design gold coast, medical website design Gold Coast, dental website design Gold Coast, allied health website design Gold Coast, GP clinic website design, Ahpra compliant website design Australia'
        );
      } else if (currentRoute === 'industries-real-estate') {
        metaKeywordsTag.setAttribute(
          'content',
          'real estate website design gold coast, real estate agency website design Gold Coast, property management website design, REAXML website integration, real estate SEO Gold Coast, appraisal lead capture websites'
        );
      } else if (currentRoute === 'industries-removalist') {
        metaKeywordsTag.setAttribute(
          'content',
          'removalist website design gold coast, moving company website design Gold Coast, furniture removalist websites, local SEO for removalists Gold Coast, removalist quote form website, AI search optimisation for movers'
        );
      } else if (currentRoute === 'industries-restaurant') {
        metaKeywordsTag.setAttribute(
          'content',
          'restaurant website design Gold Coast, café website design Gold Coast, hospitality website design Gold Coast, restaurant online bookings website, restaurant SEO Gold Coast, AI search optimisation for restaurants'
        );
      } else if (currentRoute === 'industries-retail') {
        metaKeywordsTag.setAttribute(
          'content',
          'retail website design gold coast, Shopify website design Gold Coast, WooCommerce retail websites, E-commerce website design Gold Coast, retail SEO Gold Coast, AI search optimisation for retailers'
        );
      } else if (currentRoute === 'industries-tourism') {
        metaKeywordsTag.setAttribute(
          'content',
          'tourism industry website design Gold Coast, tourism website design Gold Coast, tour operator website design Gold Coast, accommodation website design Gold Coast, tourism SEO Gold Coast, AI search optimisation for tourism'
        );
      } else if (currentRoute === 'industries-tradies') {
        metaKeywordsTag.setAttribute(
          'content',
          'tradies website design gold coast, tradie website design Gold Coast, plumber website design Gold Coast, electrician website design Gold Coast, builder website design Gold Coast, local SEO for tradies Gold Coast'
        );
      } else if (currentRoute === 'faqs') {
        metaKeywordsTag.setAttribute(
          'content',
          'Gold Coast digital agency FAQs, Chine Digital FAQs, Gold Coast web design FAQs, SEO Gold Coast FAQs, AI search optimisation FAQs, eCommerce website FAQs, AI automation FAQs'
        );
      } else {
        metaKeywordsTag.setAttribute(
          'content',
          'Digital Agency Gold Coast, Chine Digital, Gold Coast digital agency, web design Gold Coast, AI automation Gold Coast, digital marketing Gold Coast, custom software development, E-commerce solutions, website maintenance, digital transformation'
        );
      }
    }

    let resolvedCanonical = 'https://chinedigital.com.au/';
    if (currentRoute === 'php-website-development') {
      resolvedCanonical = 'https://chinedigital.com.au/php-website-development/';
    } else if (currentRoute === 'small-business-website-design') {
      resolvedCanonical =
        'https://chinedigital.com.au/small-business-website-design-gold-coast/';
    } else if (currentRoute === 'ui-ux-design') {
      resolvedCanonical = 'https://chinedigital.com.au/ui-ux-design/';
    } else if (currentRoute === 'website-design') {
      resolvedCanonical =
        'https://chinedigital.com.au/website-design-gold-coast/';
    } else if (currentRoute === 'website-development') {
      resolvedCanonical =
        'https://chinedigital.com.au/website-development-gold-coast/';
    } else if (currentRoute === 'wordpress-website-development') {
      resolvedCanonical =
        'https://chinedigital.com.au/wordpress-website-development-gold-coast/';
    } else if (currentRoute === 'shopify-website-development') {
      resolvedCanonical =
        'https://chinedigital.com.au/shopify-website-development/';
    } else if (currentRoute === 'ecommerce-website-design') {
      resolvedCanonical =
        'https://chinedigital.com.au/ecommerce-website-design-gold-coast/';
    } else if (currentRoute === 'ai-solutions') {
      resolvedCanonical =
        'https://chinedigital.com.au/ai-solutions-gold-coast/';
    } else if (currentRoute === 'business-workflow-automation') {
      resolvedCanonical =
        'https://chinedigital.com.au/business-workflow-automation-gold-coast/';
    } else if (currentRoute === 'service-industries') {
      resolvedCanonical = 'https://chinedigital.com.au/industries/';
    } else if (currentRoute === 'industries-restaurant') {
      resolvedCanonical =
        'https://chinedigital.com.au/industries/restaurants/';
    } else if (currentRoute.startsWith('industries-')) {
      resolvedCanonical = `https://chinedigital.com.au/industries/${currentRoute.replace('industries-', '')}/`;
    } else if (currentRoute !== 'home') {
      resolvedCanonical = `https://chinedigital.com.au/${currentRoute}/`;
    }

    const canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalTag) {
      canonicalTag.setAttribute('href', resolvedCanonical);
    }

    const upsertMeta = (
      attr: 'property' | 'name',
      key: string,
      value: string
    ) => {
      let tag = document.querySelector(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', value);
    };

    const resolvedOgDescription =
      currentRoute === 'case-studies'
        ? 'Six selected client projects across the Gold Coast and Australia. Explore websites, digital marketing and AI-assisted marketing work.'
        : resolvedDescription;

    upsertMeta('property', 'og:title', resolvedTitle);
    upsertMeta('property', 'og:description', resolvedOgDescription);
    upsertMeta('property', 'og:url', resolvedCanonical);
    upsertMeta('name', 'twitter:title', resolvedTitle);
    upsertMeta('name', 'twitter:description', resolvedOgDescription);
  }, [currentRoute]);

  const handleNavigate = (route: PageRoute) => {
    const targetPath = getRoutePath(route);
    setCurrentRoute(route);
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactForSimilar = (projectTitle: string) => {
    setContactInitialService(projectTitle);
    handleNavigate('contact');
  };

  const handlePaymentSuccess = (receipt: VerifiedPaymentReceipt) => {
    setVerifiedReceipt(receipt);
    setPaymentFailureInfo(null);
    setCurrentRoute('payment-success');
    const nextPath = `/payment-success?ref=${encodeURIComponent(receipt.paymentReference)}`;
    window.history.pushState({}, '', nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaymentFailed = (info: { reason: string; code?: string; reference?: string }) => {
    setPaymentFailureInfo(info);
    setCurrentRoute('payment-failed');
    window.history.pushState({}, '', '/payment-failed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isServiceDetailView =
    currentRoute.startsWith('service-') ||
    (ALL_SUB_SERVICE_ROUTES as string[]).includes(currentRoute);

  return (
    <div
      id="page"
      className={`min-h-screen flex flex-col selection:bg-[#1677FF] selection:text-white relative transition-colors duration-300 w-full max-w-full ${isDarkMode ? 'bg-[#070B14] text-white' : 'bg-[#F8FAFC] text-[#0F172A]'
        }`}
    >
      <div id="inner-body" className="min-h-screen flex flex-col w-full max-w-full relative">
        {/* Dynamic Animated Futuristic Background */}
        <FuturisticBackground isDarkMode={isDarkMode} />

        {/* Top Sticky Header */}
        <Header
          currentRoute={currentRoute}
          onNavigate={handleNavigate}
          onOpenEstimator={() => setIsEstimatorOpen(true)}
          isDarkMode={isDarkMode}
        />

        {/* Main Page Content */}
        <main id="content" className="flex-1 w-full max-w-full relative z-10">
          {currentRoute !== 'home' &&
            currentRoute !== 'home2' &&
            currentRoute !== 'home3' &&
            currentRoute !== 'case-studies' &&
            currentRoute !== 'reviews' &&
            currentRoute !== 'testimonials' &&
            currentRoute !== 'service-industries' &&
            currentRoute !== 'faqs' &&
            currentRoute !== 'privacy-policy' &&
            currentRoute !== 'refund-policy' &&
            currentRoute !== 'terms-and-conditions' &&
            currentRoute !== 'make-payment' &&
            currentRoute !== 'payment-success' &&
            currentRoute !== 'payment-failed' && (
              <React.Suspense fallback={<div className="h-44 sm:h-52 border-b border-white/10 bg-[#070B14]" />}>
                <PageBanner
                  currentRoute={currentRoute}
                  onNavigate={handleNavigate}
                  onOpenEstimator={() => setIsEstimatorOpen(true)}
                  isDarkMode={isDarkMode}
                />
              </React.Suspense>
            )}
          {currentRoute === 'home' && (
            <HomePage
              onNavigate={handleNavigate}
              onOpenEstimator={() => setIsEstimatorOpen(true)}
              onSelectProject={setSelectedProject}
            />
          )}
          <React.Suspense fallback={<div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 py-20"><div className="w-8 h-8 rounded-full border-2 border-[#1677FF]/30 border-t-[#00D4FF] animate-spin" /></div>}>
            {currentRoute === 'home2' && (
              <Home2Page
                onNavigate={handleNavigate}
                onOpenEstimator={() => setIsEstimatorOpen(true)}
                onSelectProject={setSelectedProject}
              />
            )}

            {currentRoute === 'home3' && (
              <Home3Page
                onNavigate={handleNavigate}
                onOpenEstimator={() => setIsEstimatorOpen(true)}
                onSelectProject={setSelectedProject}
              />
            )}

            {currentRoute === 'about' && (
              <AboutPage
                onNavigate={handleNavigate}
                onOpenEstimator={() => setIsEstimatorOpen(true)}
              />
            )}

            {currentRoute === 'services' && (
              <ServicesPage
                onNavigate={handleNavigate}
                onOpenEstimator={() => setIsEstimatorOpen(true)}
              />
            )}

            {currentRoute === 'php-website-development' && (
              <PhpWebsiteDevelopmentPage
                onNavigate={handleNavigate}
                onOpenEstimator={() => setIsEstimatorOpen(true)}
              />
            )}

            {isServiceDetailView && currentRoute !== 'php-website-development' && (
              <ServiceDetailPage
                slug={currentRoute}
                onNavigate={handleNavigate}
                onOpenEstimator={() => setIsEstimatorOpen(true)}
              />
            )}

            {currentRoute === 'portfolio' && (
              <PortfolioPage
                onSelectProject={setSelectedProject}
                onNavigate={handleNavigate}
                onOpenEstimator={() => setIsEstimatorOpen(true)}
              />
            )}

            {currentRoute === 'case-studies' && (
              <CaseStudiesPage
                onNavigate={handleNavigate}
                onOpenEstimator={() => setIsEstimatorOpen(true)}
              />
            )}

            {(currentRoute === 'reviews' || currentRoute === 'testimonials') && (
              <ReviewsTestimonialsPage
                initialFocus={currentRoute === 'testimonials' ? 'testimonials' : 'reviews'}
                onNavigate={handleNavigate}
                onOpenEstimator={() => setIsEstimatorOpen(true)}
              />
            )}

            {currentRoute === 'faqs' && (
              <FaqsPage
                onNavigate={handleNavigate}
                onOpenEstimator={() => setIsEstimatorOpen(true)}
              />
            )}

            {currentRoute === 'privacy-policy' && (
              <PrivacyPolicyPage onNavigate={handleNavigate} />
            )}

            {currentRoute === 'refund-policy' && (
              <RefundPolicyPage onNavigate={handleNavigate} />
            )}

            {currentRoute === 'terms-and-conditions' && (
              <TermsAndConditionsPage onNavigate={handleNavigate} />
            )}

            {currentRoute === 'contact' && (
              <ContactPage initialService={contactInitialService} />
            )}

            {currentRoute === 'make-payment' && (
              <MakePaymentPage
                onNavigate={handleNavigate}
                onPaymentSuccess={handlePaymentSuccess}
                onPaymentFailed={handlePaymentFailed}
              />
            )}

            {currentRoute === 'payment-success' && (
              <PaymentSuccessPage
                initialReceipt={verifiedReceipt}
                onNavigate={handleNavigate}
              />
            )}

            {currentRoute === 'payment-failed' && (
              <PaymentFailedPage
                failureInfo={paymentFailureInfo}
                onNavigate={handleNavigate}
              />
            )}
          </React.Suspense>

          {currentRoute !== 'home' &&
            currentRoute !== 'home2' &&
            currentRoute !== 'home3' &&
            currentRoute !== 'reviews' &&
            currentRoute !== 'testimonials' && (
              <React.Suspense fallback={null}>
                <GoogleReviewsSection onNavigate={handleNavigate} />
              </React.Suspense>
            )}
        </main>

        {/* Executive Footer */}
        <Footer
          onNavigate={handleNavigate}
          onOpenPrivacy={() => handleNavigate('privacy-policy')}
          onOpenTerms={() => handleNavigate('terms-and-conditions')}
          onOpenSitemap={() => setLegalModalType('sitemap')}
          onOpenEstimator={() => setIsEstimatorOpen(true)}
          isDarkMode={isDarkMode}
        />

        {/* Interactive Modals */}
        <React.Suspense fallback={null}>
          {isEstimatorOpen && (
            <ProjectEstimatorModal
              isOpen={isEstimatorOpen}
              onClose={() => setIsEstimatorOpen(false)}
            />
          )}

          {selectedProject && (
            <ProjectDetailModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
              onContactForSimilar={handleContactForSimilar}
            />
          )}

          {legalModalType && (
            <LegalAndSitemapModals
              type={legalModalType}
              onClose={() => setLegalModalType(null)}
              onNavigate={handleNavigate}
            />
          )}
        </React.Suspense>
      </div>
    </div>
  );
}
