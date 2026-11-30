import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Layers,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { BRAND_INFO } from '../data/brandInfo';
import { SERVICES_DATA } from '../data/servicesData';
import {
  getServiceCategoryBySlug,
  getSubServiceBySlug,
} from '../data/servicesCatalog';
import { PageRoute } from '../types';

const DigitalMarketingPage = React.lazy(() => import('./DigitalMarketingPage').then((m) => ({ default: m.DigitalMarketingPage })));
const EcommerceSeoPage = React.lazy(() => import('./EcommerceSeoPage').then((m) => ({ default: m.EcommerceSeoPage })));
const GoogleAdsPage = React.lazy(() => import('./GoogleAdsPage').then((m) => ({ default: m.GoogleAdsPage })));
const GoogleBusinessProfilePage = React.lazy(() => import('./GoogleBusinessProfilePage').then((m) => ({ default: m.GoogleBusinessProfilePage })));
const LocalSeoPage = React.lazy(() => import('./LocalSeoPage').then((m) => ({ default: m.LocalSeoPage })));
const SeoPage = React.lazy(() => import('./SeoPage').then((m) => ({ default: m.SeoPage })));
const SocialMediaMarketingPage = React.lazy(() => import('./SocialMediaMarketingPage').then((m) => ({ default: m.SocialMediaMarketingPage })));
const CustomEcommerceDevelopmentPage = React.lazy(() => import('./CustomEcommerceDevelopmentPage').then((m) => ({ default: m.CustomEcommerceDevelopmentPage })));
const ShopifyWebsiteDevelopmentPage = React.lazy(() => import('./ShopifyWebsiteDevelopmentPage').then((m) => ({ default: m.ShopifyWebsiteDevelopmentPage })));
const EcommerceWebsiteDesignPage = React.lazy(() => import('./EcommerceWebsiteDesignPage').then((m) => ({ default: m.EcommerceWebsiteDesignPage })));
const LandingPageDesignPage = React.lazy(() => import('./LandingPageDesignPage').then((m) => ({ default: m.LandingPageDesignPage })));
const ApiIntegrationPage = React.lazy(() => import('./ApiIntegrationPage').then((m) => ({ default: m.ApiIntegrationPage })));
const BusinessManagementSoftwarePage = React.lazy(() => import('./BusinessManagementSoftwarePage').then((m) => ({ default: m.BusinessManagementSoftwarePage })));
const CrmSoftwareDevelopmentPage = React.lazy(() => import('./CrmSoftwareDevelopmentPage').then((m) => ({ default: m.CrmSoftwareDevelopmentPage })));
const CustomSoftwareDevelopmentPage = React.lazy(() => import('./CustomSoftwareDevelopmentPage').then((m) => ({ default: m.CustomSoftwareDevelopmentPage })));
const MobileAppDevelopmentPage = React.lazy(() => import('./MobileAppDevelopmentPage').then((m) => ({ default: m.MobileAppDevelopmentPage })));
const SaasDevelopmentPage = React.lazy(() => import('./SaasDevelopmentPage').then((m) => ({ default: m.SaasDevelopmentPage })));
const WebApplicationDevelopmentPage = React.lazy(() => import('./WebApplicationDevelopmentPage').then((m) => ({ default: m.WebApplicationDevelopmentPage })));
const PhpWebsiteDevelopmentPage = React.lazy(() => import('./PhpWebsiteDevelopmentPage').then((m) => ({ default: m.PhpWebsiteDevelopmentPage })));
const SmallBusinessWebsiteDesignPage = React.lazy(() => import('./SmallBusinessWebsiteDesignPage').then((m) => ({ default: m.SmallBusinessWebsiteDesignPage })));
const UiUxDesignPage = React.lazy(() => import('./UiUxDesignPage').then((m) => ({ default: m.UiUxDesignPage })));
const WebsiteDesignPage = React.lazy(() => import('./WebsiteDesignPage').then((m) => ({ default: m.WebsiteDesignPage })));
const WebsiteDevelopmentPage = React.lazy(() => import('./WebsiteDevelopmentPage').then((m) => ({ default: m.WebsiteDevelopmentPage })));
const WebsiteRedesignPage = React.lazy(() => import('./WebsiteRedesignPage').then((m) => ({ default: m.WebsiteRedesignPage })));
const WebsiteSpeedOptimisationPage = React.lazy(() => import('./WebsiteSpeedOptimisationPage').then((m) => ({ default: m.WebsiteSpeedOptimisationPage })));
const WordpressWebsiteDevelopmentPage = React.lazy(() => import('./WordpressWebsiteDevelopmentPage').then((m) => ({ default: m.WordpressWebsiteDevelopmentPage })));
const AiAgentDevelopmentPage = React.lazy(() => import('./AiAgentDevelopmentPage').then((m) => ({ default: m.AiAgentDevelopmentPage })));
const AiAutomationPage = React.lazy(() => import('./AiAutomationPage').then((m) => ({ default: m.AiAutomationPage })));
const AiBusinessAssistantsPage = React.lazy(() => import('./AiBusinessAssistantsPage').then((m) => ({ default: m.AiBusinessAssistantsPage })));
const AiChatbotDevelopmentPage = React.lazy(() => import('./AiChatbotDevelopmentPage').then((m) => ({ default: m.AiChatbotDevelopmentPage })));
const AiSolutionsPage = React.lazy(() => import('./AiSolutionsPage').then((m) => ({ default: m.AiSolutionsPage })));
const DomainManagementPage = React.lazy(() => import('./DomainManagementPage').then((m) => ({ default: m.DomainManagementPage })));
const WebsiteHostingPage = React.lazy(() => import('./WebsiteHostingPage').then((m) => ({ default: m.WebsiteHostingPage })));
const WebsiteMaintenancePage = React.lazy(() => import('./WebsiteMaintenancePage').then((m) => ({ default: m.WebsiteMaintenancePage })));
const BusinessWorkflowAutomationPage = React.lazy(() => import('./BusinessWorkflowAutomationPage').then((m) => ({ default: m.BusinessWorkflowAutomationPage })));
const CleaningIndustryWebsiteDesignPage = React.lazy(() => import('./CleaningIndustryWebsiteDesignPage').then((m) => ({ default: m.CleaningIndustryWebsiteDesignPage })));
const ConstructionIndustryWebsiteDesignPage = React.lazy(() => import('./ConstructionIndustryWebsiteDesignPage').then((m) => ({ default: m.ConstructionIndustryWebsiteDesignPage })));
const FitnessIndustryWebsiteDesignPage = React.lazy(() => import('./FitnessIndustryWebsiteDesignPage').then((m) => ({ default: m.FitnessIndustryWebsiteDesignPage })));
const HealthcareIndustryWebsiteDesignPage = React.lazy(() => import('./HealthcareIndustryWebsiteDesignPage').then((m) => ({ default: m.HealthcareIndustryWebsiteDesignPage })));
const IndustriesWeServicePage = React.lazy(() => import('./IndustriesWeServicePage').then((m) => ({ default: m.IndustriesWeServicePage })));
const RealEstateIndustryWebsiteDesignPage = React.lazy(() => import('./RealEstateIndustryWebsiteDesignPage').then((m) => ({ default: m.RealEstateIndustryWebsiteDesignPage })));
const RemovalistIndustryWebsiteDesignPage = React.lazy(() => import('./RemovalistIndustryWebsiteDesignPage').then((m) => ({ default: m.RemovalistIndustryWebsiteDesignPage })));
const RestaurantIndustryWebsiteDesignPage = React.lazy(() => import('./RestaurantIndustryWebsiteDesignPage').then((m) => ({ default: m.RestaurantIndustryWebsiteDesignPage })));
const RetailIndustryWebsiteDesignPage = React.lazy(() => import('./RetailIndustryWebsiteDesignPage').then((m) => ({ default: m.RetailIndustryWebsiteDesignPage })));
const TourismIndustryWebsiteDesignPage = React.lazy(() => import('./TourismIndustryWebsiteDesignPage').then((m) => ({ default: m.TourismIndustryWebsiteDesignPage })));
const TradiesIndustryWebsiteDesignPage = React.lazy(() => import('./TradiesIndustryWebsiteDesignPage').then((m) => ({ default: m.TradiesIndustryWebsiteDesignPage })));

interface ServiceDetailPageProps {
  slug: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  slug,
  onNavigate,
  onOpenEstimator,
}) => {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 py-20">
          <div className="w-8 h-8 rounded-full border-2 border-[#1677FF]/30 border-t-[#00D4FF] animate-spin" />
        </div>
      }
    >
      {(() => {
  if (slug === 'digital-marketing') {
    return (
      <DigitalMarketingPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'ecommerce-seo') {
    return (
      <EcommerceSeoPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'google-ads') {
    return (
      <GoogleAdsPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'google-business-profile') {
    return (
      <GoogleBusinessProfilePage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'local-seo') {
    return (
      <LocalSeoPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'seo') {
    return (
      <SeoPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'social-media-marketing') {
    return (
      <SocialMediaMarketingPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'custom-ecommerce-development') {
    return (
      <CustomEcommerceDevelopmentPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'shopify-website-development') {
    return (
      <ShopifyWebsiteDevelopmentPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'ecommerce-website-design') {
    return (
      <EcommerceWebsiteDesignPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'landing-page-design') {
    return (
      <LandingPageDesignPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'api-integration') {
    return (
      <ApiIntegrationPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'business-management-software') {
    return (
      <BusinessManagementSoftwarePage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'crm-software-development') {
    return (
      <CrmSoftwareDevelopmentPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'custom-software-development') {
    return (
      <CustomSoftwareDevelopmentPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'mobile-app-development') {
    return (
      <MobileAppDevelopmentPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'saas-development') {
    return (
      <SaasDevelopmentPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'web-application-development') {
    return (
      <WebApplicationDevelopmentPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'php-website-development') {
    return (
      <PhpWebsiteDevelopmentPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'small-business-website-design') {
    return (
      <SmallBusinessWebsiteDesignPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'ui-ux-design') {
    return (
      <UiUxDesignPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'website-design') {
    return (
      <WebsiteDesignPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'website-development') {
    return (
      <WebsiteDevelopmentPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'website-redesign') {
    return (
      <WebsiteRedesignPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'website-speed-optimisation') {
    return (
      <WebsiteSpeedOptimisationPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'wordpress-website-development') {
    return (
      <WordpressWebsiteDevelopmentPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'ai-agent-development') {
    return (
      <AiAgentDevelopmentPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'ai-automation') {
    return (
      <AiAutomationPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'ai-business-assistants') {
    return (
      <AiBusinessAssistantsPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'ai-chatbot-development') {
    return (
      <AiChatbotDevelopmentPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'ai-solutions') {
    return (
      <AiSolutionsPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'domain-management') {
    return (
      <DomainManagementPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'website-hosting') {
    return (
      <WebsiteHostingPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'website-maintenance') {
    return (
      <WebsiteMaintenancePage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'business-workflow-automation') {
    return (
      <BusinessWorkflowAutomationPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'industries-cleaning') {
    return (
      <CleaningIndustryWebsiteDesignPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'industries-construction') {
    return (
      <ConstructionIndustryWebsiteDesignPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'industries-fitness') {
    return (
      <FitnessIndustryWebsiteDesignPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'industries-healthcare') {
    return (
      <HealthcareIndustryWebsiteDesignPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'service-industries') {
    return (
      <IndustriesWeServicePage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'industries-real-estate') {
    return (
      <RealEstateIndustryWebsiteDesignPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'industries-removalist') {
    return (
      <RemovalistIndustryWebsiteDesignPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'industries-restaurant') {
    return (
      <RestaurantIndustryWebsiteDesignPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'industries-retail') {
    return (
      <RetailIndustryWebsiteDesignPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'industries-tourism') {
    return (
      <TourismIndustryWebsiteDesignPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  if (slug === 'industries-tradies') {
    return (
      <TradiesIndustryWebsiteDesignPage
        onNavigate={onNavigate}
        onOpenEstimator={onOpenEstimator}
      />
    );
  }

  const subService = getSubServiceBySlug(slug);
  const categoryObj = getServiceCategoryBySlug(
    subService ? subService.categorySlug : slug
  );

  // =========================================================================
  // RENDER INDIVIDUAL SUB-SERVICE PAGE
  // =========================================================================
  if (subService && categoryObj) {
    const siblingServices = categoryObj.subServices.filter(
      (s) => s.slug !== subService.slug
    );

    return (
      <div className="pt-6 pb-16 relative z-10 space-y-12 sm:space-y-16">
        {/* HERO */}
        <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>{subService.categoryName} · Gold Coast &amp; Australia-Wide</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
                {subService.h1}
              </h1>

              <div className="text-lg sm:text-xl font-semibold text-[#38BDF8] font-['Outfit'] leading-snug">
                {subService.tagline}
              </div>

              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed max-w-2xl">
                {subService.intro}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/25"
                >
                  <span>Request a Quote for {subService.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                  className="px-5 py-3 rounded-xl bg-[#0D162C] border border-[#1E3A8A] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 hover:border-[#38BDF8]"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call {BRAND_INFO.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/40 bg-[#0D162C] p-2.5 nexus-card-active space-y-2.5">
                <img
                  src={subService.image}
                  alt={`${subService.name} — Chine Digital Gold Coast`}
                  referrerPolicy="no-referrer"
                  className="w-full h-56 sm:h-64 lg:h-[275px] object-cover rounded-2xl"
                />
                <div className="px-3 py-1.5 flex items-center justify-between text-xs text-[#8E9EB5]">
                  <span className="font-semibold text-white font-['Outfit']">
                    {subService.name}
                  </span>
                  <span className="text-[#38BDF8] font-mono">Since 2017</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Scope & Deliverables */}
        <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="nexus-icon-box shrink-0">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white font-['Outfit']">
                    How {subService.name} Helps Your Business
                  </h2>
                  <p className="text-xs text-[#8E9EB5]">
                    Tailored for Gold Coast and Australian businesses
                  </p>
                </div>
              </div>

              <ul className="space-y-3">
                {subService.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#8E9EB5]">
                    <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="nexus-icon-box shrink-0">
                  <Layers className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white font-['Outfit']">
                    What Is Included
                  </h2>
                  <p className="text-xs text-[#8E9EB5]">
                    Clear project scope and practical deliverables
                  </p>
                </div>
              </div>

              <ul className="space-y-3">
                {subService.deliverables.map((d, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#8E9EB5]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Overview Card */}
        <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
              <FileText className="w-4 h-4" />
              <span>Service Overview · {subService.name}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">
              Why Choose Chine Digital for {subService.name}?
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed max-w-4xl">
              Based on the Gold Coast, Queensland, Chine Digital combines creative design, clean development, SEO, and practical automation to deliver {subService.name.toLowerCase()} built around your business objectives. We start by understanding how your business operates, then plan a clear, transparent scope with measurable commercial outcomes.
            </p>
          </div>
        </section>

        {/* Related Sibling Services */}
        {siblingServices.length > 0 && (
          <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                  More in {categoryObj.title}
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit']">
                  Related {categoryObj.shortLabel} Services
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(categoryObj.slug)}
                className="text-xs font-semibold text-[#38BDF8] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>View All in {categoryObj.title}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {siblingServices.map((sib) => (
                <button
                  key={sib.slug}
                  type="button"
                  onClick={() => onNavigate(sib.slug)}
                  className="p-4 rounded-2xl bg-[#0D162C]/80 border border-white/10 hover:border-[#38BDF8]/55 text-left transition-colors cursor-pointer group flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-white group-hover:text-[#38BDF8] truncate font-['Outfit']">
                      {sib.name}
                    </div>
                    <div className="text-[11px] text-[#8E9EB5] line-clamp-1 mt-0.5">
                      {sib.tagline}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Next Step CTA */}
        <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="nexus-card p-8 sm:p-12 lg:p-16 rounded-3xl border border-[#38BDF8]/40 text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit']">
              Ready to Discuss {subService.name}?
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] max-w-xl mx-auto">
              Call <strong className="text-white">{BRAND_INFO.phone}</strong>, email <strong className="text-[#38BDF8] font-mono">{BRAND_INFO.email}</strong>, or request a tailored quote today.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-6 py-3 rounded-xl bg-[#060A17] hover:bg-[#121E3C] border border-[#1E3A8A] text-white text-xs sm:text-sm font-semibold cursor-pointer"
              >
                Launch Scope Calculator
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // RENDER CATEGORY HUB PAGE
  // =========================================================================
  const service = SERVICES_DATA.find((s) => s.slug === slug) || SERVICES_DATA[0];
  const matchedCategory = getServiceCategoryBySlug(slug);

  return (
    <div className="pt-6 pb-16 relative z-10 space-y-12 sm:space-y-16">
      {/* OVERVIEW HERO */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>CHINE DIGITAL · {(matchedCategory?.title || service.category).toUpperCase()}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              {matchedCategory ? matchedCategory.title : service.title}
            </h1>

            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              {matchedCategory ? matchedCategory.description : service.fullDesc}
            </p>

            <div className="p-4 rounded-2xl bg-[#0D162C]/80 border border-white/10 space-y-1">
              <div className="text-[11px] uppercase tracking-wider text-[#38BDF8] font-bold">
                Core Commercial Value
              </div>
              <div className="text-xs sm:text-sm text-white">
                {service.businessValue}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Discuss {matchedCategory ? matchedCategory.title : service.title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-5 py-3 rounded-xl bg-[#0D162C] border border-[#1E3A8A] text-white text-xs sm:text-sm font-semibold cursor-pointer hover:border-[#38BDF8]"
              >
                Configure &amp; Estimate Cost
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/40 bg-[#0D162C] p-2.5 nexus-card-active space-y-2.5">
              <img
                src={matchedCategory ? matchedCategory.image : service.image}
                alt={`${matchedCategory ? matchedCategory.title : service.title} Overview`}
                referrerPolicy="no-referrer"
                className="w-full h-56 sm:h-64 lg:h-[275px] object-cover rounded-2xl"
              />
              <div className="px-3 py-1.5 flex items-center justify-between text-xs text-[#8E9EB5]">
                <span className="font-semibold text-white font-['Outfit']">
                  {matchedCategory ? matchedCategory.title : service.title}
                </span>
                <span className="text-[#38BDF8] font-mono">Since 2017</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-Services Included in Category */}
      {matchedCategory && (
        <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <div className="nexus-pill">
              <Layers className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>{matchedCategory.subServices.length} Specialized Pages</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit']">
              {matchedCategory.title} Services
            </h2>
            <div className="nexus-title-line" />
            <p className="text-xs sm:text-sm text-[#8E9EB5]">
              Select any specialized service below to explore deliverables, workflows, and Gold Coast solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchedCategory.subServices.map((sub) => (
              <div
                key={sub.slug}
                role="button"
                tabIndex={0}
                onClick={() => onNavigate(sub.slug)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate(sub.slug);
                  }
                }}
                className="nexus-card p-6 sm:p-7 rounded-3xl flex flex-col justify-between space-y-4 cursor-pointer group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
                      {matchedCategory.shortLabel}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#38BDF8]" />
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-[#38BDF8] transition-colors font-['Outfit']">
                    {sub.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                    {sub.intro}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 text-xs text-[#38BDF8] font-semibold flex items-center gap-1">
                  <span>Explore {sub.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Technical Features & Core Deliverables */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="nexus-icon-box shrink-0">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white font-['Outfit']">
                  Architectural Features
                </h2>
                <p className="text-xs text-[#8E9EB5]">Engineered for high performance and stability</p>
              </div>
            </div>

            <ul className="space-y-3">
              {service.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#8E9EB5]">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="nexus-icon-box shrink-0">
                <Layers className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white font-['Outfit']">
                  Contracted Deliverables
                </h2>
                <p className="text-xs text-[#8E9EB5]">Tangible assets handed over upon completion</p>
              </div>
            </div>

            <ul className="space-y-3">
              {service.deliverables.map((d, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#8E9EB5]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-white font-['Outfit']">
            Recommended Technology Stack &amp; Tooling
          </h3>
          <div className="flex flex-wrap gap-2">
            {service.technologies.map((t, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-xl bg-[#060A17]/70 border border-white/10 text-xs text-[#38BDF8] font-medium"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="pt-1 text-xs text-[#8E9EB5] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#38BDF8] shrink-0" />
            <span>Full source code equity transferred. No recurring proprietary framework lock-ins.</span>
          </div>
        </div>
      </section>

      {/* Next Step CTA */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-8 sm:p-12 lg:p-16 rounded-3xl border border-[#38BDF8]/40 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit']">
            Ready to get started with {matchedCategory ? matchedCategory.title : service.title}?
          </h2>
          <p className="text-xs sm:text-sm text-[#8E9EB5] max-w-lg mx-auto">
            Call <strong className="text-white">{BRAND_INFO.phone}</strong> or email <strong className="text-[#38BDF8] font-mono">{BRAND_INFO.email}</strong> for a clear project scope.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Request Detailed Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="px-5 py-3 rounded-xl bg-[#060A17] hover:bg-[#121E3C] border border-[#1E3A8A] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
            >
              <Mail className="w-4 h-4 text-[#38BDF8]" />
              <span>{BRAND_INFO.email}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
      })()}
    </React.Suspense>
  );
};
