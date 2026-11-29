import React from 'react';
import {
  Bot,
  Cloud,
  Globe,
  ShoppingBag,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import { PageRoute } from '../types';

import webDesignWorkImg from '../assets/images/service_work_web_design_1795758137795.webp';
import aiAutomationWorkImg from '../assets/images/service_work_ai_automation_1795758139469.webp';
import ecommerceWorkImg from '../assets/images/service_work_ecommerce_1795758141035.webp';
import softwareAppsWorkImg from '../assets/images/service_work_software_apps_1795758141407.webp';
import seoMarketingWorkImg from '../assets/images/service_work_seo_marketing_1795758142652.webp';
import cloudHostingWorkImg from '../assets/images/service_work_cloud_hosting_1795758151060.webp';

export interface CoreServiceCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: React.ComponentType<{ className?: string }>;
  route: PageRoute;
  highlights: string[];
}

export const CORE_SERVICES_6: CoreServiceCard[] = [
  {
    id: 'web-design',
    title: 'Web Design & Custom Development',
    subtitle: 'Conversion-Focused Web Architecture',
    description:
      'High-speed responsive websites built on WordPress, React, PHP, and Laravel—engineered around Core Web Vitals, accessibility, and clear customer enquiry paths.',
    image: webDesignWorkImg,
    imageAlt:
      'Desktop monitor, laptop, and tablet displaying a live responsive website build alongside source code',
    icon: Globe,
    route: 'website-design',
    highlights: ['Mobile-First UI/UX', 'Technical SEO Built-In', 'Fast Cloud Delivery'],
  },
  {
    id: 'ai-automation',
    title: 'AI Solutions & Workflow Automation',
    subtitle: 'Practical Intelligent Systems',
    description:
      'Custom AI chatbots, booking agents, and automated CRM workflows that capture enquiries 24/7 and eliminate repetitive administrative bottlenecks.',
    image: aiAutomationWorkImg,
    imageAlt:
      'Dual displays running an automated CRM workflow node pipeline and live customer booking dashboard',
    icon: Bot,
    route: 'ai-solutions',
    highlights: ['AI Enquiry Agents', 'CRM & API Sync', 'Human-in-the-Loop Controls'],
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Storefronts',
    subtitle: 'Shopify, WooCommerce & Custom',
    description:
      'Frictionless online stores with clean product discovery, Stripe and PayPal integrations, inventory synchronization, and mobile-first checkout UX.',
    image: ecommerceWorkImg,
    imageAlt:
      'Online retail storefront on laptop paired with mobile order confirmation, contactless payment terminal, and packed shipping parcels',
    icon: ShoppingBag,
    route: 'custom-ecommerce-development',
    highlights: ['Multi-Gateway Checkout', 'Inventory & Shipping Sync', 'E-commerce SEO'],
  },
  {
    id: 'software-apps',
    title: 'Custom Software & Mobile Apps',
    subtitle: 'Business Portals, SaaS & iOS/Android',
    description:
      'Tailored CRM systems, management portals, SaaS platforms, and cross-platform mobile apps engineered around how your team actually operates.',
    image: softwareAppsWorkImg,
    imageAlt:
      'Custom CRM web portal on laptop synced with iOS and Android companion apps and live database tables',
    icon: Smartphone,
    route: 'custom-software-development',
    highlights: ['Role-Based Portals', 'REST & Webhook APIs', 'Full Code Ownership'],
  },
  {
    id: 'seo-marketing',
    title: 'SEO, Local Search & Google Ads',
    subtitle: 'Measurable Digital Acquisition',
    description:
      'Technical SEO, Gold Coast local search optimisation, Google Business Profile tuning, and targeted PPC campaigns structured around qualified enquiries.',
    image: seoMarketingWorkImg,
    imageAlt:
      'Search analytics monitor displaying organic traffic growth, local map rankings, and keyword performance reports',
    icon: TrendingUp,
    route: 'seo',
    highlights: ['Local & AI Search Readiness', 'Google Ads Management', 'Conversion Tracking'],
  },
  {
    id: 'cloud-hosting',
    title: 'Managed Hosting, Domains & Care',
    subtitle: 'Always-On Security & Reliability',
    description:
      'Australian-focused website hosting, .com.au domain management, automated backups, security patching, and direct Gold Coast technical support.',
    image: cloudHostingWorkImg,
    imageAlt:
      'Enterprise data center server racks with structured fiber cabling and live uptime and firewall diagnostics',
    icon: Cloud,
    route: 'website-hosting',
    highlights: ['Automated Backups', 'SSL & Security Hardening', 'Direct Daily Support'],
  },
];

export {
  webDesignWorkImg,
  aiAutomationWorkImg,
  ecommerceWorkImg,
  softwareAppsWorkImg,
  seoMarketingWorkImg,
  cloudHostingWorkImg,
};
