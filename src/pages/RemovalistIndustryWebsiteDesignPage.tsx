import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Box,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Cpu,
  ExternalLink,
  Layers,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
  Truck,
  Workflow,
} from 'lucide-react';
import { PageRoute } from '../types';
import removalistHeroImg from '../assets/images/removalist-industry-website-design-web-hero-clean.webp';
import removalistCrewImg from '../assets/images/removalist-industry-website-design-goldcoast-crew.webp';
import removalistBackdropImg from '../assets/images/removalist-industry-website-design-seo-backdrop.webp';
import removalistPackingImg from '../assets/images/removalist-industry-website-design-packing-service.webp';

interface RemovalistIndustryWebsiteDesignPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx and WebsiteDesignPage.tsx
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';

const QLD_REMOVALIST_ADVICE_URL =
  'https://www.qld.gov.au/law/your-rights/consumer-rights-complaints-and-scams/buying-products-and-services/buying-services/using-a-removalist';
const ACCC_REVIEWS_URL =
  'https://www.accc.gov.au/business/advertising-and-promotions/online-product-reviews';
const GOOGLE_GBP_GUIDELINES_URL =
  'https://support.google.com/business/answer/3038177';
const SCHEMA_MOVING_COMPANY_URL = 'https://schema.org/MovingCompany';
const GOOGLE_AI_SEARCH_URL =
  'https://developers.google.com/search/docs/appearance/ai-features';
const GOOGLE_HELPFUL_CONTENT_URL =
  'https://developers.google.com/search/docs/fundamentals/creating-helpful-content';

export const RemovalistIndustryWebsiteDesignPage: React.FC<
  RemovalistIndustryWebsiteDesignPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [crewImgFailed, setCrewImgFailed] = useState(false);
  const [packingImgFailed, setPackingImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const scriptId = 'removalist-website-design-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id':
            'https://chinedigital.com.au/industries/removalist/#service',
          name: 'Removalist Website Design Gold Coast',
          alternateName: [
            'removalist website design gold coast',
            'moving company website design Gold Coast',
            'furniture removalist website design',
            'local SEO for removalists Gold Coast',
          ],
          serviceType:
            'Removalist Website Design, Quote Forms, Local SEO & AI Search Visibility',
          url: 'https://chinedigital.com.au/industries/removalist/',
          description:
            'Removalist website design on the Gold Coast by Chine Digital. Mobile-first sites with quote forms, local SEO and AI search visibility. Request a quote today.',
          provider: {
            '@type': 'LocalBusiness',
            name: 'Chine Digital',
            url: 'https://chinedigital.com.au/',
            telephone: '+61485921955',
            email: 'admin@chinedigital.com.au',
            foundingDate: '2017',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Carrara',
              addressRegion: 'QLD',
              addressCountry: 'AU',
            },
          },
          areaServed: [
            'Gold Coast',
            'Southport',
            'Robina',
            'Burleigh Heads',
            'Coomera',
            'Helensvale',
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
              name: 'Removalist Website Design Gold Coast',
              item: 'https://chinedigital.com.au/industries/removalist/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How much does a removalist website cost on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The cost depends on the number of pages, how detailed your quote form is, any integrations, and whether you need extras like an online shop or custom booking features. After a short discovery chat, we give you a written quote so you know the investment before any work starts.',
              },
            },
            {
              '@type': 'Question',
              name: 'How long does it take to build a removalist website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The timeline depends on the scope. A site with core service and location pages is quicker to deliver than one with custom quoting, booking or software integrations. Your quote includes a project timeline, and we keep you updated at each stage.',
              },
            },
            {
              '@type': 'Question',
              name: 'What pages should a removalist website have?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A strong removalist website usually includes a home page, separate pages for each service (local moves, interstate removals, office relocations, furniture removals, packing and storage), pages for your main service areas, an about page, reviews, FAQs and a dedicated quote page. This structure helps customers find what they need and helps Google understand exactly what you offer and where.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you help my removals business appear in Google AI Overviews?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, we can build the foundations that give your business the best chance of appearing. Google says there are no special requirements for its AI features, so we focus on helpful, original content, clear page structure, accurate structured data and an up-to-date Google Business Profile. No agency can honestly guarantee placement in AI Overviews.',
              },
            },
            {
              '@type': 'Question',
              name: 'Should I show AFRA accreditation on my website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "If your business is an accredited AFRA member, yes. It's one of the things the Queensland Government suggests customers check before choosing a removalist. Only display badges, licences and insurance details you can back up, because claims on your website must not mislead customers.",
              },
            },
            {
              '@type': 'Question',
              name: 'Can customers get an instant quote on my website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We can build a detailed quote request form, or an online price estimator if your pricing follows clear rules such as hourly rates by truck size. For complex or interstate moves, most removalists still review the details before confirming a final price, and the form can be set up to support that.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you redesign my existing removalist website without losing rankings?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We plan redirects, keep proven URLs where possible and carry over content that already ranks, so your search visibility is protected during a website redesign.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will I be able to update the website myself?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Yes. On WordPress you can update text, photos, prices and service pages yourself. If you'd rather focus on moving jobs, our website maintenance service can handle updates for you.",
              },
            },
            {
              '@type': 'Question',
              name: 'Do you only work with removalists on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "No. We're based on the Gold Coast and focus on local businesses, but we design websites and run SEO for removalists across Australia.",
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

  const coreFeatures: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    featured?: boolean;
    content: React.ReactNode;
  }[] = [
    {
      number: '01',
      icon: ClipboardCheck,
      title: 'Quote forms that capture the details you need',
      featured: true,
      content:
        'A basic "contact us" form often leads to phone tag before you can price a job. We build multi-step quote forms that ask for the move date, pickup and delivery suburbs, property type and size, stairs or lift access, bulky or fragile items such as pianos and pool tables, and whether packing or storage is needed. Customers can also list or photograph key items, so you see the size of the job before you call back. Every enquiry goes straight to your inbox or CRM.',
    },
    {
      number: '02',
      icon: Truck,
      title: 'Clear service pages for every type of move',
      featured: true,
      content:
        "We create separate, well-structured pages for local house moves, interstate removals, office and commercial relocations, furniture removals, packing services and storage. Each page explains what's included, who it suits and what to expect on moving day. That includes the details Queensland Fair Trading tells customers to confirm, such as whether pricing is based on time or volume and whether packing and unpacking are included.",
    },
    {
      number: '03',
      icon: ShieldCheck,
      title: 'Trust signals customers look for',
      content: (
        <>
          Genuine reviews, insurance information, your ABN, real photos of your crew and trucks, and AFRA accreditation if you hold it all help a customer feel confident handing over their belongings. We display reviews in line with the{' '}
          <a
            href={ACCC_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>ACCC&apos;s guidance on online reviews</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>
          , which requires reviews to be genuine and not misleading. Honest trust signals protect your reputation as well as your rankings.
        </>
      ),
    },
    {
      number: '04',
      icon: Smartphone,
      title: 'Mobile-first design that loads fast',
      content: (
        <>
          Customers often search for movers on their phone while juggling a lease end or settlement date. We design mobile-first layouts with click-to-call buttons, a sticky &quot;Get a Quote&quot; button and simple navigation. Through{' '}
          <button
            type="button"
            onClick={() => onNavigate('ui-ux-design')}
            className={inlineLinkClass}
          >
            UI/UX design
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-speed-optimisation')}
            className={inlineLinkClass}
          >
            website speed optimisation
          </button>
          , your pages load quickly and are easy to use on any screen.
        </>
      ),
    },
    {
      number: '05',
      icon: Layers,
      title: 'The right platform for your business',
      content: (
        <>
          Most removalists want a site they can update themselves, so we often build on WordPress through our{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className={inlineLinkClass}
          >
            WordPress website development
          </button>{' '}
          service. If you need advanced quoting, pricing rules or booking logic, our{' '}
          <button
            type="button"
            onClick={() => onNavigate('php-website-development')}
            className={inlineLinkClass}
          >
            PHP website development
          </button>{' '}
          team can build a custom solution. Running Google Ads? We design dedicated{' '}
          <button
            type="button"
            onClick={() => onNavigate('landing-page-design')}
            className={inlineLinkClass}
          >
            landing pages
          </button>{' '}
          that turn paid clicks into quote requests.
        </>
      ),
    },
    {
      number: '06',
      icon: ShoppingBag,
      title: 'Online shop for boxes and packing supplies (optional)',
      content: (
        <>
          Many removalists also sell moving boxes, tape and packing materials. We can add an online shop through our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-website-design')}
            className={inlineLinkClass}
          >
            E-commerce website design
          </button>{' '}
          service, using WooCommerce or{' '}
          <button
            type="button"
            onClick={() => onNavigate('shopify-website-development')}
            className={inlineLinkClass}
          >
            Shopify website development
          </button>
          , so customers can order supplies before moving day.
        </>
      ),
    },
  ];

  const localSeoItems: {
    icon: React.ComponentType<{ className?: string }>;
    label: string;
    content: React.ReactNode;
  }[] = [
    {
      icon: MapPin,
      label: 'Google Business Profile optimisation',
      content: (
        <>
          <strong className="text-white">
            Google Business Profile optimisation:
          </strong>{' '}
          accurate categories, service areas, hours, services and photos through our{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-business-profile')}
            className={inlineLinkClass}
          >
            Google Business Profile optimisation
          </button>{' '}
          service, following{' '}
          <a
            href={GOOGLE_GBP_GUIDELINES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>Google&apos;s guidelines for representing your business</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>
          .
        </>
      ),
    },
    {
      icon: Truck,
      label: 'Service-area content written for people',
      content: (
        <>
          <strong className="text-white">
            Service-area content written for people:
          </strong>{' '}
          useful pages for the areas you actually service, such as Southport, Robina, Burleigh Heads, Coomera, Helensvale, Nerang and Coolangatta, rather than copy-and-paste suburb pages.
        </>
      ),
    },
    {
      icon: Code2,
      label: 'Structured data',
      content: (
        <>
          <strong className="text-white">Structured data:</strong> LocalBusiness structured data (including the{' '}
          <a
            href={SCHEMA_MOVING_COMPANY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>MovingCompany</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>{' '}
          type) so search engines can read your business details, service area and opening hours.
        </>
      ),
    },
    {
      icon: CheckCircle2,
      label: 'Consistent business details',
      content: (
        <>
          <strong className="text-white">Consistent business details:</strong>{' '}
          the same business name, address and phone number across your website, Google Business Profile and directories.
        </>
      ),
    },
    {
      icon: Search,
      label: 'Technical and on-page SEO',
      content: (
        <>
          <strong className="text-white">Technical and on-page SEO:</strong>{' '}
          keyword research, page titles, internal linking, site structure and indexing, backed by our wider{' '}
          <button
            type="button"
            onClick={() => onNavigate('seo')}
            className={inlineLinkClass}
          >
            SEO Gold Coast
          </button>{' '}
          services.
        </>
      ),
    },
  ];

  const aiSearchFoundations: string[] = [
    'Answering real customer questions clearly, in plain Australian English',
    "Publishing original content from your own experience, such as how you quote, what's included and how you protect furniture, rather than rewritten competitor copy",
    'Clear page structure with descriptive headings, so key answers are easy to find',
    'Keeping your website, Google Business Profile and directory listings consistent',
    "Using structured data that matches what's visible on the page",
  ];

  const automationTools: {
    icon: React.ComponentType<{ className?: string }>;
    content: React.ReactNode;
  }[] = [
    {
      icon: Bot,
      content: (
        <>
          AI chatbots that answer common questions after hours and collect quote details, through our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-chatbot-development')}
            className={inlineLinkClass}
          >
            AI chatbot development
          </button>{' '}
          service
        </>
      ),
    },
    {
      icon: Workflow,
      content: (
        <>
          Automated follow-ups, reminders and booking confirmations with{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-automation')}
            className={inlineLinkClass}
          >
            AI automation
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-workflow-automation')}
            className={inlineLinkClass}
          >
            business workflow automation
          </button>
        </>
      ),
    },
    {
      icon: Cpu,
      content: (
        <>
          CRM and job management systems to track leads, bookings, crews and invoices with{' '}
          <button
            type="button"
            onClick={() => onNavigate('crm-software-development')}
            className={inlineLinkClass}
          >
            CRM software development
          </button>{' '}
          or{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-management-software')}
            className={inlineLinkClass}
          >
            business management software
          </button>
        </>
      ),
    },
    {
      icon: Code2,
      content: (
        <>
          Integrations that connect your website to booking, accounting or payment tools through{' '}
          <button
            type="button"
            onClick={() => onNavigate('api-integration')}
            className={inlineLinkClass}
          >
            API integration
          </button>
        </>
      ),
    },
    {
      icon: Smartphone,
      content: (
        <>
          Mobile apps for crews or customers, such as digital job sheets and photo inventories, through our{' '}
          <button
            type="button"
            onClick={() => onNavigate('mobile-app-development')}
            className={inlineLinkClass}
          >
            mobile app development
          </button>{' '}
          team
        </>
      ),
    },
  ];

  const processSteps: {
    step: string;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      step: '01',
      title: 'Discovery',
      desc: 'We learn about your services, service areas, ideal jobs, competitors and how enquiries reach you now.',
    },
    {
      step: '02',
      title: 'Planning and wireframes',
      desc: 'We map the sitemap, page structure and quote form flow.',
    },
    {
      step: '03',
      title: 'Design and development',
      desc: 'We design and build a custom, mobile-first website on WordPress or PHP.',
    },
    {
      step: '04',
      title: 'Content and SEO setup',
      desc: 'We prepare service and location content, metadata, structured data and Google Search Console, and align your Google Business Profile.',
    },
    {
      step: '05',
      title: 'Testing and launch',
      desc: 'We check forms, speed, mobile layouts and enquiry tracking before go-live.',
    },
    {
      step: '06',
      title: 'Support and growth',
      desc: (
        <>
          We look after{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            website maintenance
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-hosting')}
            className={inlineLinkClass}
          >
            website hosting
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('domain-management')}
            className={inlineLinkClass}
          >
            domain management
          </button>
          , with ongoing SEO and{' '}
          <button
            type="button"
            onClick={() => onNavigate('digital-marketing')}
            className={inlineLinkClass}
          >
            digital marketing
          </button>{' '}
          when you&apos;re ready to grow, including{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-ads')}
            className={inlineLinkClass}
          >
            pay-per-click advertising
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('social-media-marketing')}
            className={inlineLinkClass}
          >
            social media marketing
          </button>
          .
        </>
      ),
    },
  ];

  const whyChoosePoints: {
    num: string;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      num: '01',
      title: 'Local and established',
      desc: "We've been based on the Gold Coast, in Carrara, since 2017 and understand how local customers search for services.",
    },
    {
      num: '02',
      title: 'One team for everything digital',
      desc: 'Custom web design and development, SEO, AEO, GEO, digital marketing, AI automation, E-commerce, software and mobile app development under one roof.',
    },
    {
      num: '03',
      title: 'Custom, not cookie-cutter',
      desc: 'Every removalist website is designed around your services, service areas and the jobs you want to win.',
    },
    {
      num: '04',
      title: 'People-first content',
      desc: (
        <>
          We write content that follows{' '}
          <a
            href={GOOGLE_HELPFUL_CONTENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>Google&apos;s guidance on helpful, reliable information</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>
          , so your site is built to last through algorithm updates.
        </>
      ),
    },
    {
      num: '05',
      title: 'Plain-English communication',
      desc: 'Clear quotes, clear timelines and a local team you can talk to.',
    },
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'How much does a removalist website cost on the Gold Coast?',
      a: 'The cost depends on the number of pages, how detailed your quote form is, any integrations, and whether you need extras like an online shop or custom booking features. After a short discovery chat, we give you a written quote so you know the investment before any work starts.',
    },
    {
      q: 'How long does it take to build a removalist website?',
      a: 'The timeline depends on the scope. A site with core service and location pages is quicker to deliver than one with custom quoting, booking or software integrations. Your quote includes a project timeline, and we keep you updated at each stage.',
    },
    {
      q: 'What pages should a removalist website have?',
      a: 'A strong removalist website usually includes a home page, separate pages for each service (local moves, interstate removals, office relocations, furniture removals, packing and storage), pages for your main service areas, an about page, reviews, FAQs and a dedicated quote page. This structure helps customers find what they need and helps Google understand exactly what you offer and where.',
    },
    {
      q: 'Can you help my removals business appear in Google AI Overviews?',
      a: 'Yes, we can build the foundations that give your business the best chance of appearing. Google says there are no special requirements for its AI features, so we focus on helpful, original content, clear page structure, accurate structured data and an up-to-date Google Business Profile. No agency can honestly guarantee placement in AI Overviews.',
    },
    {
      q: 'Should I show AFRA accreditation on my website?',
      a: "If your business is an accredited AFRA member, yes. It's one of the things the Queensland Government suggests customers check before choosing a removalist. Only display badges, licences and insurance details you can back up, because claims on your website must not mislead customers.",
    },
    {
      q: 'Can customers get an instant quote on my website?',
      a: 'We can build a detailed quote request form, or an online price estimator if your pricing follows clear rules such as hourly rates by truck size. For complex or interstate moves, most removalists still review the details before confirming a final price, and the form can be set up to support that.',
    },
    {
      q: 'Can you redesign my existing removalist website without losing rankings?',
      a: (
        <>
          Yes. We plan redirects, keep proven URLs where possible and carry over content that already ranks, so your search visibility is protected during a{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-redesign')}
            className={inlineLinkClass}
          >
            website redesign
          </button>
          .
        </>
      ),
    },
    {
      q: 'Will I be able to update the website myself?',
      a: (
        <>
          Yes. On WordPress you can update text, photos, prices and service pages yourself. If you&apos;d rather focus on moving jobs, our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            website maintenance
          </button>{' '}
          service can handle updates for you.
        </>
      ),
    },
    {
      q: 'Do you only work with removalists on the Gold Coast?',
      a: "No. We're based on the Gold Coast and focus on local businesses, but we design websites and run SEO for removalists across Australia.",
    },
  ];

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. HERO SHOWCASE DIRECTLY BELOW PAGE BANNER (DUAL-COLOR SOLID H2)
      ===================================================================== */}
      <section className="sb-photo-band relative pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden bg-[#050814]">
        <img
          src={removalistBackdropImg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/82 via-[#050814]/72 to-[#060A17]"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight leading-[1.12]">
                <span className="text-white">
                  Custom Websites, Local SEO and AI Search Visibility{' '}
                </span>
                <span className="text-[#38BDF8]">
                  for Gold Coast Removalists and Moving Companies
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Chine Digital has designed and built websites for Gold Coast businesses since 2017. We create fast, mobile-first removalist websites with detailed quote forms, clear service pages and the trust signals people check before they book.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="tel:0485921955"
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call 0485 921 955</span>
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="px-2 py-2 text-sm font-semibold text-[#38BDF8] hover:text-[#18C8FF] inline-flex items-center gap-1.5 underline decoration-[#38BDF8]/40 hover:decoration-[#18C8FF] underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>See our work</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Visual Column — Bespoke Removalist Web Showcase */}
            <div className="lg:col-span-6">
              <div className="php-float relative rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C]/80 p-2.5 shadow-[0_24px_70px_-18px_rgba(8,102,255,0.45)]">
                {!heroImgFailed ? (
                  <img
                    src={removalistHeroImg}
                    alt="Removalist Website Design Gold Coast showcased on desktop and mobile with moving quote calculator"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center border border-white/10">
                    <Truck className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. A REMOVALIST WEBSITE BUILT AROUND HOW PEOPLE CHOOSE A MOVER
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!crewImgFailed ? (
                  <img
                    src={removalistCrewImg}
                    alt="Gold Coast removalist crew carefully loading wrapped furniture into a modern moving truck"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setCrewImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Truck className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  A Removalist Website Built Around{' '}
                </span>
                <span className="text-[#38BDF8]">
                  How People Choose a Mover
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Most people don&apos;t book the first removalist they find. They compare a few, check reviews and look for signs the business is reliable. The{' '}
                <a
                  href={QLD_REMOVALIST_ADVICE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>
                    Queensland Government&apos;s advice on using a removalist
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>{' '}
                tells consumers to compare quotes, read reviews and check whether a removalist is a member of the Australian Furniture Removers Association (AFRA). Your website is where most of that checking happens.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                At Chine Digital, we design removalist websites that answer those questions quickly and clearly: what you move, which areas you service, how your pricing works, what&apos;s included and how to get a quote. When customers find that information easily on their phone, they&apos;re more likely to send an enquiry instead of heading back to Google.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Whether you run a single truck covering the northern Gold Coast or a fleet handling local, interstate and commercial moves, we build your site around the jobs you want more of.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. WHAT WE BUILD INTO EVERY REMOVALIST WEBSITE (6-CARD GRID)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">What We Build Into </span>
              <span className="text-[#38BDF8]">Every Removalist Website</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.number}
                  className={`${
                    feature.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-7 sm:p-8 flex flex-col gap-5 relative overflow-hidden`}
                >
                  {feature.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                    />
                  )}
                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8]">
                    {feature.number}
                  </span>

                  <div
                    className={
                      feature.featured
                        ? 'nexus-icon-box nexus-icon-box-active'
                        : 'nexus-icon-box'
                    }
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  {/* Single solid color subheading only */}
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug pr-8">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-[#A8B3C7] leading-relaxed">
                    {feature.content}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="nexus-card-active rounded-3xl p-6 sm:p-8 border border-[#38BDF8]/35 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Already have a website that isn&apos;t bringing in quotes? Our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-redesign')}
                  className={inlineLinkClass}
                >
                  website redesign
                </button>{' '}
                service can modernise it without losing the search visibility you&apos;ve built.
              </p>
              <p className="text-sm font-semibold text-white">
                Talk to us about your removalist website
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenEstimator}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-lg shadow-[#0866FF]/25 transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. LOCAL SEO THAT PUTS YOUR REMOVALS BUSINESS ON THE GOLD COAST MAP
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={removalistBackdropImg}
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

        <div className={`${SITE_CONTAINER} relative z-10 space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">
                Local SEO That Puts Your Removals Business{' '}
              </span>
              <span className="text-[#38BDF8]">on the Gold Coast Map</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              When someone searches &quot;removalists Gold Coast&quot; or &quot;movers near me&quot;, Google shows local Map results alongside the regular listings. Local SEO helps your business appear in both. As part of our{' '}
              <button
                type="button"
                onClick={() => onNavigate('local-seo')}
                className={inlineLinkClass}
              >
                local SEO Gold Coast
              </button>{' '}
              service for removalists, we cover:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {localSeoItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="nexus-card rounded-3xl p-6 flex flex-col gap-4 border-t-2 border-t-[#38BDF8]"
                >
                  <div className="flex items-center justify-between">
                    <div className="nexus-icon-box nexus-icon-box-active">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#38BDF8]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {item.content}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. GETTING YOUR REMOVALS BUSINESS SEEN IN GOOGLE AI OVERVIEWS AND AI SEARCH
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">
                Getting Your Removals Business Seen in{' '}
              </span>
              <span className="text-[#38BDF8]">
                Google AI Overviews and AI Search
              </span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Customers increasingly ask AI tools questions such as &quot;What should I check before booking a removalist?&quot; or &quot;How do removalists charge for an interstate move?&quot;. Google has said there are no special requirements or shortcuts for appearing in its AI features. In its{' '}
              <a
                href={GOOGLE_AI_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={extLinkClass}
              >
                <span>
                  guide to optimising for generative AI features in Google Search
                </span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
              </a>
              , it points to the same foundations: original, helpful content, a crawlable and well-structured site, and up-to-date Business Profile information.
            </p>
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              That&apos;s the basis of our answer engine optimisation (AEO) and generative engine optimisation (GEO) work through our{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-search-optimisation')}
                className={inlineLinkClass}
              >
                AI search optimisation
              </button>{' '}
              service. For removalists, it means:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {aiSearchFoundations.map((point, idx) => (
              <div
                key={idx}
                className="nexus-card rounded-3xl p-6 flex flex-col gap-4 relative overflow-hidden"
              >
                <div className="flex items-center justify-between">
                  <div className="nexus-icon-box">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#38BDF8]">
                    0{idx + 1}
                  </span>
                </div>
                <p className="text-sm text-[#A8B3C7] leading-relaxed">
                  {point}
                </p>
              </div>
            ))}
          </div>

          <div className="nexus-card-active rounded-2xl p-6 sm:p-8 border border-[#38BDF8]/35 text-center max-w-4xl mx-auto">
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              No agency can guarantee a place in AI Overviews or the top of Google. These foundations give your business the strongest chance of being found, cited and chosen.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. SMART AUTOMATION AND SOFTWARE FOR REMOVALISTS
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">
                Smart Automation and Software{' '}
              </span>
              <span className="text-[#38BDF8]">for Removalists</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              A great website is the start. We also build tools that save your office time and help you respond to enquiries faster:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {automationTools.map((tool, idx) => {
              const Icon = tool.icon;
              const colSpanClass =
                idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
              return (
                <div
                  key={idx}
                  className={`${colSpanClass} nexus-card rounded-3xl p-7 flex items-start gap-5 relative overflow-hidden`}
                >
                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8]">
                    0{idx + 1}
                  </span>
                  <div className="nexus-icon-box shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed pr-8">
                    {tool.content}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="nexus-card rounded-2xl p-6 sm:p-7 border border-[#38BDF8]/30 text-center max-w-4xl mx-auto">
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              See our full range of{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-solutions')}
                className={inlineLinkClass}
              >
                AI solutions
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('custom-software-development')}
                className={inlineLinkClass}
              >
                custom software development
              </button>{' '}
              services.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. OUR REMOVALIST WEBSITE DESIGN PROCESS (6-STAGE TIMELINE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Our Removalist Website </span>
              <span className="text-[#38BDF8]">Design Process</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] bg-[#38BDF8]/40"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
              {processSteps.map((stage) => (
                <div
                  key={stage.step}
                  className="relative nexus-card rounded-2xl p-6 flex flex-col items-center text-center gap-4"
                >
                  <div className="relative z-10 w-10 h-10 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] text-white font-mono text-xs font-bold flex items-center justify-center shadow-md shadow-[#0866FF]/30">
                    {stage.step}
                  </div>
                  <div className="space-y-2">
                    {/* Single solid color subheading only */}
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      {stage.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A8B3C7] leading-relaxed">
                      {stage.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. WHY GOLD COAST REMOVALISTS WORK WITH CHINE DIGITAL
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                  <span className="text-white">
                    Why Gold Coast Removalists{' '}
                  </span>
                  <span className="text-[#38BDF8]">
                    Work With Chine Digital
                  </span>
                </h2>
                <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
              </div>

              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!packingImgFailed ? (
                  <img
                    src={removalistPackingImg}
                    alt="Neatly packed moving boxes and furniture protection blankets inside a sunlit Gold Coast home"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setPackingImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Box className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Learn more{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className={inlineLinkClass}
                >
                  about us
                </button>
                , browse our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className={inlineLinkClass}
                >
                  portfolio
                </button>{' '}
                or read our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('case-studies')}
                  className={inlineLinkClass}
                >
                  case studies
                </button>
                .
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
                  <div className="sm:col-span-10 space-y-1.5">
                    {/* Single solid color subheading only */}
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {pt.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                      {pt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. REMOVALIST WEBSITE DESIGN FOR BUSINESSES ACROSS AUSTRALIA
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="nexus-card rounded-3xl p-8 sm:p-12 border border-[#38BDF8]/30 max-w-5xl mx-auto text-center space-y-5">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">
                Removalist Website Design for{' '}
              </span>
              <span className="text-[#38BDF8]">
                Businesses Across Australia
              </span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              The Gold Coast is home, but we design and build removalist websites for businesses across Australia, working with you by phone, email and video call. We also create websites for other service businesses through our{' '}
              <button
                type="button"
                onClick={() => onNavigate('service-industries')}
                className={inlineLinkClass}
              >
                industry solutions
              </button>
              , including{' '}
              <button
                type="button"
                onClick={() => onNavigate('industries-tradies')}
                className={inlineLinkClass}
              >
                tradies
              </button>
              ,{' '}
              <button
                type="button"
                onClick={() => onNavigate('industries-cleaning')}
                className={inlineLinkClass}
              >
                cleaning businesses
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('industries-construction')}
                className={inlineLinkClass}
              >
                construction companies
              </button>
              . If you&apos;re a small operator just starting out, see our{' '}
              <button
                type="button"
                onClick={() => onNavigate('small-business-website-design')}
                className={inlineLinkClass}
              >
                small business website design Gold Coast
              </button>{' '}
              service, or explore our main{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-design')}
                className={inlineLinkClass}
              >
                website design Gold Coast
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-development')}
                className={inlineLinkClass}
              >
                website development Gold Coast
              </button>{' '}
              services.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. REMOVALIST WEBSITE DESIGN FAQS (INTERACTIVE ACCORDION)
      ===================================================================== */}
      <section
        id="removalist-faqs"
        className="py-16 sm:py-20 border-t border-white/10"
      >
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Removalist Website Design </span>
                <span className="text-[#38BDF8]">FAQs</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                More questions? Visit our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className={inlineLinkClass}
                >
                  FAQs page
                </button>{' '}
                or read the latest tips on our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('case-studies')}
                  className={inlineLinkClass}
                >
                  blog
                </button>
                .
              </p>
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `removalist-faq-panel-${idx}`;
                const buttonId = `removalist-faq-btn-${idx}`;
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
                        <div className="pt-4">{faq.a}</div>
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
          11. READY FOR A WEBSITE THAT BOOKS MORE MOVES?
      ===================================================================== */}
      <section className="pt-8 pb-4">
        <div className={SITE_CONTAINER}>
          <div className="sb-photo-band relative rounded-3xl overflow-hidden border border-[#38BDF8]/40 p-8 sm:p-12 lg:p-16 bg-[#050814]">
            <img
              src={removalistBackdropImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-40"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/82 via-[#060A17]/80 to-[#050814]/92"
            />

            <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                <span className="text-white">Ready for a Website </span>
                <span className="text-[#38BDF8]">That Books More Moves?</span>
              </h2>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-3xl mx-auto">
                Tell us about your removals business, your service areas and the jobs you want more of. We&apos;ll recommend the right mix of website design, SEO and automation to help you win more quote requests on the Gold Coast and beyond.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Get a Quote</span>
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

              <div className="pt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-[#CBD5E1]">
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
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
