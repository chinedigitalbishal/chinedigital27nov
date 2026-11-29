import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Building2,
  ChevronRight,
  Compass,
  Dumbbell,
  ExternalLink,
  Globe,
  Hammer,
  HardHat,
  HeartPulse,
  Home,
  KeyRound,
  Mail,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Sparkles,
  Truck,
  UtensilsCrossed,
} from 'lucide-react';
import { PageRoute } from '../types';
import industriesHeroImg from '../assets/images/industries-we-service-gc-hero.webp';
import industriesSkylineImg from '../assets/images/industries-we-service-gc-skyline.webp';
import industriesBackdropImg from '../assets/images/healthcare-industry-website-design-seo-backdrop.webp';
import industriesTeamImg from '../assets/images/industries-we-service-agency-team.webp';

interface IndustriesWeServicePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx and WebsiteDesignPage.tsx
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';
const JOBS_SKILLS_AU_URL = 'https://www.jobsandskills.gov.au/';
const GC_ECONOMIC_STRATEGY_URL =
  'https://www.goldcoast.qld.gov.au/Business-economy/Economic-development';
const GOOGLE_AI_SEARCH_URL =
  'https://developers.google.com/search/docs/appearance/ai-features';
const QBCC_ADVERTISING_URL =
  'https://www.qbcc.qld.gov.au/running-business/advertising-your-business';
const AHPRA_ADVERTISING_URL =
  'https://www.ahpra.gov.au/Resources/Advertising-hub.aspx';

export const IndustriesWeServicePage: React.FC<
  IndustriesWeServicePageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [skylineImgFailed, setSkylineImgFailed] = useState(false);
  const [teamImgFailed, setTeamImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const scriptId = 'industries-we-service-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': 'https://chinedigital.com.au/industries/#webpage',
          url: 'https://chinedigital.com.au/industries/',
          name: 'Industries We Service Gold Coast | Chine Digital',
          description:
            'Industries we service Gold Coast-wide: tradies, clinics, real estate, retail, tourism and more. Websites, SEO and AI built for your sector. Get a quote.',
          isPartOf: {
            '@type': 'WebSite',
            name: 'Chine Digital',
            url: 'https://chinedigital.com.au/',
          },
        },
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/industries/#service',
          name: 'Industries We Service Gold Coast',
          alternateName: [
            'Industries We Service Gold Coast',
            'Industry Website Design Gold Coast',
            'Gold Coast Business Websites by Industry',
          ],
          serviceType: 'Industry-Specific Website Design, Local SEO & AI Automation',
          url: 'https://chinedigital.com.au/industries/',
          description:
            'Industries we service Gold Coast-wide: tradies, clinics, real estate, retail, tourism and more. Websites, SEO and AI built for your sector. Get a quote.',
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
          areaServed: ['Gold Coast', 'Queensland', 'Australia'],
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
              name: 'Services',
              item: 'https://chinedigital.com.au/services/',
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'Industries We Service on the Gold Coast',
              item: 'https://chinedigital.com.au/industries/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What industries does Chine Digital work with on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We work with tradies, construction companies, cleaning businesses, healthcare clinics, restaurants and cafés, real estate agencies, retailers and E-commerce stores, gyms and fitness studios, tourism operators and removalists. We also help professional services firms, manufacturers, startups and other small to medium businesses across the Gold Coast and Australia.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you only work with Gold Coast businesses?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. The Gold Coast is our home base and main focus, but we also work with businesses across Australia. We plan your local SEO around the areas you actually serve, whether that is a handful of Gold Coast suburbs or several states.',
              },
            },
            {
              '@type': 'Question',
              name: 'Why does my website need to be industry-specific?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Because customers in each industry search, compare and decide differently. An industry-specific website uses the words your customers search for, answers the questions they ask before buying and includes the features they expect, such as online booking for clinics or instant quotes for removalists. That helps you rank and turns more visitors into enquiries.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you help my business appear in Google AI Overviews?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, we optimise for it, although no agency can guarantee placement. Google says AI features rely on the same foundations as regular search: indexable pages, helpful, people-first content, internal links and a good page experience. We build those foundations, add clear answer-style content and structured data, and strengthen your Google Business Profile so your business is easier to find and cite.',
              },
            },
            {
              '@type': 'Question',
              name: "My industry isn't listed. Can you still help?",
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. The industries on this page are the ones we focus on most, not a limit. Our process starts with your customers and your goals, so it works for most service and product businesses. Contact us and tell us about your industry.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you offer SEO and marketing after the website launches?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We offer ongoing SEO, local SEO, Google Business Profile optimisation, pay-per-click advertising, social media marketing, website maintenance and hosting. You can start with a website and add SEO or marketing once it is live.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you add AI chatbots or automation to my existing website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'In most cases, yes. We can add AI chatbots, AI business assistants and workflow automation to existing websites and connect them to your CRM, booking or quoting tools. Common uses include answering FAQs after hours, qualifying enquiries and sending follow-ups automatically.',
              },
            },
            {
              '@type': 'Question',
              name: 'How much does an industry-specific website cost?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'It depends on the number of pages, features such as online booking or E-commerce, integrations and the level of SEO you need. A small business website costs far less than a custom web application. Request a quote and we will give you a clear price based on your requirements.',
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

  const industryCards: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    exploreLabel: string;
    route: PageRoute;
    featured?: boolean;
    content: React.ReactNode;
  }[] = [
    {
      number: '01',
      icon: Hammer,
      title: 'Websites and SEO for Tradies',
      exploreLabel: 'Explore tradie websites',
      route: 'industries-tradies',
      featured: true,
      content: (
        <>
          When someone needs a plumber, electrician or roofer, they usually call the first business that looks local and trustworthy. We build fast, mobile-first tradie websites with click-to-call buttons, clear service areas and simple quote forms. Builders and trade contractors licensed by the{' '}
          <a
            href={QBCC_ADVERTISING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>QBCC</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>{' '}
          must show their licensed name and licence number in advertising, including websites, so we place those details where customers expect them.{' '}
          <button
            type="button"
            onClick={() => onNavigate('local-seo')}
            className={inlineLinkClass}
          >
            Local SEO
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-business-profile')}
            className={inlineLinkClass}
          >
            Google Business Profile optimisation
          </button>{' '}
          help you appear in map results.
        </>
      ),
    },
    {
      number: '02',
      icon: HardHat,
      title: 'Construction and Building Company Websites',
      exploreLabel: 'Explore construction websites',
      route: 'industries-construction',
      featured: true,
      content: (
        <>
          Builders and construction firms are judged on past projects and capability. We create project galleries, capability statements and service pages that help homeowners, developers and commercial clients shortlist you. For growing firms, we build{' '}
          <button
            type="button"
            onClick={() => onNavigate('web-application-development')}
            className={inlineLinkClass}
          >
            web applications
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-management-software')}
            className={inlineLinkClass}
          >
            business management software
          </button>{' '}
          for quoting, scheduling and job tracking.
        </>
      ),
    },
    {
      number: '03',
      icon: Sparkles,
      title: 'Cleaning Business Websites',
      exploreLabel: 'Explore cleaning websites',
      route: 'industries-cleaning',
      content: (
        <>
          Cleaning customers often compare several quotes before they book. We build cleaning websites with clear service pages, suburb service-area pages and quote forms that collect the details you need up front. Targeted{' '}
          <button
            type="button"
            onClick={() => onNavigate('landing-page-design')}
            className={inlineLinkClass}
          >
            landing page design
          </button>{' '}
          supports campaigns for end-of-lease, office and carpet cleaning, while{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-workflow-automation')}
            className={inlineLinkClass}
          >
            business workflow automation
          </button>{' '}
          can send quote follow-ups and booking reminders for you.
        </>
      ),
    },
    {
      number: '04',
      icon: HeartPulse,
      title: 'Healthcare and Clinic Websites',
      exploreLabel: 'Explore healthcare websites',
      route: 'industries-healthcare',
      content: (
        <>
          Patients want reassurance before they book: who they will see, what the service involves, and when you are available. We design clear, accessible clinic websites with practitioner profiles, thoughtful{' '}
          <button
            type="button"
            onClick={() => onNavigate('ui-ux-design')}
            className={inlineLinkClass}
          >
            UI/UX design
          </button>{' '}
          and online booking connected to your practice software through{' '}
          <button
            type="button"
            onClick={() => onNavigate('api-integration')}
            className={inlineLinkClass}
          >
            API integration
          </button>
          . Health websites must also follow{' '}
          <a
            href={AHPRA_ADVERTISING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>Ahpra&apos;s advertising rules</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>
          . For example, the National Law does not allow testimonials about the clinical aspects of a regulated health service, so we plan content and reviews with that in mind.
        </>
      ),
    },
    {
      number: '05',
      icon: UtensilsCrossed,
      title: 'Restaurant and Café Websites',
      exploreLabel: 'Explore restaurant websites',
      route: 'industries-restaurant',
      content: (
        <>
          Diners decide quickly, usually on their phone. We put your menu, opening hours, location and booking or ordering options up front. Menus are built as real web text rather than PDFs or images, so search engines and AI tools can read them.{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-speed-optimisation')}
            className={inlineLinkClass}
          >
            Website speed optimisation
          </button>{' '}
          keeps pages fast on mobile data, and{' '}
          <button
            type="button"
            onClick={() => onNavigate('social-media-marketing')}
            className={inlineLinkClass}
          >
            social media marketing
          </button>{' '}
          keeps you visible between visits.
        </>
      ),
    },
    {
      number: '06',
      icon: KeyRound,
      title: 'Real Estate Agency Websites',
      exploreLabel: 'Explore real estate websites',
      route: 'industries-real-estate',
      content: (
        <>
          Real estate is one of the most competitive local search markets. We build agency websites with property listings, suburb profile pages, appraisal request forms and agent profiles that build trust with sellers and landlords. When your team needs more than a website, our{' '}
          <button
            type="button"
            onClick={() => onNavigate('crm-software-development')}
            className={inlineLinkClass}
          >
            CRM software development
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-software-development')}
            className={inlineLinkClass}
          >
            custom software development
          </button>{' '}
          services bring leads, listings and follow-ups into one place.
        </>
      ),
    },
    {
      number: '07',
      icon: ShoppingBag,
      title: 'Retail and E-commerce Websites',
      exploreLabel: 'Explore retail websites',
      route: 'industries-retail',
      content: (
        <>
          Gold Coast retailers compete with national chains and online marketplaces. We build online stores on Shopify, WooCommerce or custom platforms, with fast product pages, clear delivery and returns information, and a simple checkout. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-website-design')}
            className={inlineLinkClass}
          >
            E-commerce website design
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('shopify-website-development')}
            className={inlineLinkClass}
          >
            Shopify website development
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-ecommerce-development')}
            className={inlineLinkClass}
          >
            custom E-commerce development
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-seo')}
            className={inlineLinkClass}
          >
            E-commerce SEO
          </button>{' '}
          services help your products get found and bought.
        </>
      ),
    },
    {
      number: '08',
      icon: Dumbbell,
      title: 'Gym and Fitness Studio Websites',
      exploreLabel: 'Explore fitness websites',
      route: 'industries-fitness',
      content: (
        <>
          Gyms, personal trainers, and yoga and pilates studios need websites that turn interest into a first visit. We build class timetables, trial and membership sign-ups, and booking integrations that work smoothly on mobile. For studios ready to grow, we develop{' '}
          <button
            type="button"
            onClick={() => onNavigate('mobile-app-development')}
            className={inlineLinkClass}
          >
            mobile apps
          </button>{' '}
          and manage{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-ads')}
            className={inlineLinkClass}
          >
            pay-per-click campaigns
          </button>{' '}
          for launches and promotions.
        </>
      ),
    },
    {
      number: '09',
      icon: Compass,
      title: 'Tourism and Hospitality Websites',
      exploreLabel: 'Explore tourism websites',
      route: 'industries-tourism',
      content: (
        <>
          Visitors plan Gold Coast trips online, often from interstate or overseas. We build tour, attraction and accommodation websites with strong imagery, clear itineraries and direct booking options, so you rely less on third-party booking platforms. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('digital-marketing')}
            className={inlineLinkClass}
          >
            digital marketing
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-redesign')}
            className={inlineLinkClass}
          >
            website redesign
          </button>{' '}
          services help established operators lift enquiries and direct bookings.
        </>
      ),
    },
    {
      number: '10',
      icon: Truck,
      title: 'Removalist Websites',
      exploreLabel: 'Explore removalist websites',
      route: 'industries-removalist',
      content: (
        <>
          People book removalists around a fixed moving date, so speed and clarity win the job. We build removalist websites with instant quote forms, room-count questions and service pages for local, interstate and office moves.{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-automation')}
            className={inlineLinkClass}
          >
            AI automation
          </button>{' '}
          can answer common questions and follow up quotes after hours, and our{' '}
          <button
            type="button"
            onClick={() => onNavigate('small-business-website-design')}
            className={inlineLinkClass}
          >
            small business website design
          </button>{' '}
          keeps costs sensible for owner-operators.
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
      title: 'Understand your customers.',
      desc: 'We learn how your customers search, what they compare and what stops them from enquiring.',
    },
    {
      step: '02',
      title: 'Plan structure and keywords.',
      desc: 'We map your services, locations and common questions into a site structure that Google and AI tools can follow.',
    },
    {
      step: '03',
      title: 'Design and build.',
      desc: (
        <>
          We build with{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className={inlineLinkClass}
          >
            WordPress
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('php-website-development')}
            className={inlineLinkClass}
          >
            PHP
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('shopify-website-development')}
            className={inlineLinkClass}
          >
            Shopify
          </button>{' '}
          or a fully custom stack, depending on what your business needs. Learn more about our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-development')}
            className={inlineLinkClass}
          >
            website development
          </button>
          .
        </>
      ),
    },
    {
      step: '04',
      title: 'Optimise for search and AI.',
      desc: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('seo')}
            className={inlineLinkClass}
          >
            On-page SEO
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('local-seo')}
            className={inlineLinkClass}
          >
            local SEO
          </button>
          , structured data and answer-ready content help you appear in Google, AI Overviews, ChatGPT and other AI search tools.
        </>
      ),
    },
    {
      step: '05',
      title: 'Automate and integrate.',
      desc: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('ai-solutions')}
            className={inlineLinkClass}
          >
            AI solutions
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-agent-development')}
            className={inlineLinkClass}
          >
            AI agents
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-business-assistants')}
            className={inlineLinkClass}
          >
            AI business assistants
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-chatbot-development')}
            className={inlineLinkClass}
          >
            AI chatbots
          </button>{' '}
          take repetitive tasks off your team.
        </>
      ),
    },
    {
      step: '06',
      title: 'Support and improve.',
      desc: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            Website maintenance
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
          </button>{' '}
          keep your site secure, fast and up to date.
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
      title: 'Local and established.',
      desc: 'We have been based on the Gold Coast since 2017 and understand how local customers search and buy.',
    },
    {
      num: '02',
      title: 'One team, many skills.',
      desc: (
        <>
          Web design, development,{' '}
          <button
            type="button"
            onClick={() => onNavigate('seo')}
            className={inlineLinkClass}
          >
            SEO
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('digital-marketing')}
            className={inlineLinkClass}
          >
            digital marketing
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-automation')}
            className={inlineLinkClass}
          >
            AI automation
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-website-design')}
            className={inlineLinkClass}
          >
            E-commerce
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('saas-development')}
            className={inlineLinkClass}
          >
            SaaS development
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('mobile-app-development')}
            className={inlineLinkClass}
          >
            mobile apps
          </button>{' '}
          come from one team, so nothing gets lost between suppliers.
        </>
      ),
    },
    {
      num: '03',
      title: 'Custom, not cookie-cutter.',
      desc: 'We hand-code with PHP, HTML, CSS and JavaScript where it matters, and use WordPress or Shopify when they are the better fit.',
    },
    {
      num: '04',
      title: 'Built for Google and AI search.',
      desc: 'SEO, AEO and GEO are planned from the first wireframe, not added after launch.',
    },
    {
      num: '05',
      title: 'Focused on enquiries.',
      desc: 'Every page has a clear next step, so visitors know how to call, book or request a quote.',
    },
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'What industries does Chine Digital work with on the Gold Coast?',
      a: 'We work with tradies, construction companies, cleaning businesses, healthcare clinics, restaurants and cafés, real estate agencies, retailers and E-commerce stores, gyms and fitness studios, tourism operators and removalists. We also help professional services firms, manufacturers, startups and other small to medium businesses across the Gold Coast and Australia.',
    },
    {
      q: 'Do you only work with Gold Coast businesses?',
      a: 'No. The Gold Coast is our home base and main focus, but we also work with businesses across Australia. We plan your local SEO around the areas you actually serve, whether that is a handful of Gold Coast suburbs or several states.',
    },
    {
      q: 'Why does my website need to be industry-specific?',
      a: 'Because customers in each industry search, compare and decide differently. An industry-specific website uses the words your customers search for, answers the questions they ask before buying and includes the features they expect, such as online booking for clinics or instant quotes for removalists. That helps you rank and turns more visitors into enquiries.',
    },
    {
      q: 'Can you help my business appear in Google AI Overviews?',
      a: 'Yes, we optimise for it, although no agency can guarantee placement. Google says AI features rely on the same foundations as regular search: indexable pages, helpful, people-first content, internal links and a good page experience. We build those foundations, add clear answer-style content and structured data, and strengthen your Google Business Profile so your business is easier to find and cite.',
    },
    {
      q: "My industry isn't listed. Can you still help?",
      a: (
        <>
          Yes. The industries on this page are the ones we focus on most, not a limit. Our process starts with your customers and your goals, so it works for most service and product businesses.{' '}
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={inlineLinkClass}
          >
            Contact us
          </button>{' '}
          and tell us about your industry.
        </>
      ),
    },
    {
      q: 'Do you offer SEO and marketing after the website launches?',
      a: 'Yes. We offer ongoing SEO, local SEO, Google Business Profile optimisation, pay-per-click advertising, social media marketing, website maintenance and hosting. You can start with a website and add SEO or marketing once it is live.',
    },
    {
      q: 'Can you add AI chatbots or automation to my existing website?',
      a: 'In most cases, yes. We can add AI chatbots, AI business assistants and workflow automation to existing websites and connect them to your CRM, booking or quoting tools. Common uses include answering FAQs after hours, qualifying enquiries and sending follow-ups automatically.',
    },
    {
      q: 'How much does an industry-specific website cost?',
      a: (
        <>
          It depends on the number of pages, features such as online booking or E-commerce, integrations and the level of SEO you need. A small business website costs far less than a custom web application.{' '}
          <button
            type="button"
            onClick={onOpenEstimator}
            className={inlineLinkClass}
          >
            Request a quote
          </button>{' '}
          and we will give you a clear price based on your requirements.
        </>
      ),
    },
  ];

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. DIRECT H1 HERO CONTENT SECTION (NO BANNER)
      ===================================================================== */}
      <section className="sb-photo-band relative pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden bg-[#050814] border-b border-[#38BDF8]/20">
        <img
          src={industriesBackdropImg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/82 via-[#050814]/72 to-[#060A17]"
        />

        <div className={`${SITE_CONTAINER} relative z-10 space-y-6`}>
          {/* Quiet Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-[#94A3B8]"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1 hover:text-[#38BDF8] transition-colors cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 shrink-0" />
              <span>Home</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="hover:text-[#38BDF8] transition-colors cursor-pointer"
            >
              Services
            </button>
            <ChevronRight className="w-3.5 h-3.5 opacity-60 shrink-0" />
            <span className="text-[#38BDF8] font-medium">
              Industries We Service
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-5">
              <h1
                className="text-3xl sm:text-4xl lg:text-[3rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Industries We Service </span>
                <span className="text-[#38BDF8]">on the Gold Coast</span>
              </h1>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Chine Digital is a Gold Coast web design and digital technology agency, established in 2017, that builds websites, SEO, AI automation and custom software. The industries we service Gold Coast-wide include tradies, construction companies, cleaners, healthcare clinics, restaurants, real estate agencies, retailers, fitness studios, tourism operators and removalists. Our main focus is the Gold Coast, and we work with businesses Australia-wide.
              </p>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Below you&apos;ll find what each industry needs from its website and marketing, and how we build for it. If your industry isn&apos;t listed, we can still help. Learn more{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className={inlineLinkClass}
                >
                  about our team
                </button>
                .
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
                  className="px-5 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call 0485 921 955</span>
                </a>
              </div>
            </div>

            {/* Right Visual Column — Multi-Industry Showcase */}
            <div className="lg:col-span-6">
              <div className="php-float relative rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C]/80 p-2.5 shadow-[0_24px_70px_-18px_rgba(8,102,255,0.45)]">
                {!heroImgFailed ? (
                  <img
                    src={industriesHeroImg}
                    alt="Industries We Service Gold Coast — custom multi-sector websites on desktop and mobile"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center border border-white/10">
                    <Globe className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WHY YOUR INDUSTRY SHOULD SHAPE YOUR WEBSITE
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!skylineImgFailed ? (
                  <img
                    src={industriesSkylineImg}
                    alt="Gold Coast Queensland coastline and commercial business skyline at golden hour"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setSkylineImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Building2 className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Why Your Industry Should </span>
                <span className="text-[#38BDF8]">Shape Your Website</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                A template treats every business the same. Your customers don&apos;t. They search with different words, compare different things and decide at different speeds. A homeowner with a burst pipe wants a phone number in seconds. A patient wants to know who they will see and when. A shopper wants price, delivery and returns before adding to cart.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                The Gold Coast economy is broad, and every sector is competitive online. According to{' '}
                <a
                  href={JOBS_SKILLS_AU_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>Jobs and Skills Australia</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>
                , the five largest employing industries in the Gold Coast region in August 2025 were health care and social assistance, construction, retail trade, professional, scientific and technical services, and accommodation and food services. The{' '}
                <a
                  href={GC_ECONOMIC_STRATEGY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>City of Gold Coast Economic Strategy</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>{' '}
                describes a city that has grown from tourism and construction into health, film, IT, marine, manufacturing and sport.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Goal-focused{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-design')}
                  className={inlineLinkClass}
                >
                  website design
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('seo')}
                  className={inlineLinkClass}
                >
                  SEO
                </button>{' '}
                start with your industry, your customers and your service area.{' '}
                <a
                  href={GOOGLE_AI_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>Google&apos;s guidance on AI features</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>{' '}
                such as AI Overviews confirms the same foundations still apply: crawlable pages, clear internal links, a good page experience and genuinely useful content. We also structure your content so AI search tools can understand and cite it, known as answer engine optimisation (AEO) and generative engine optimisation (GEO). See our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-search-optimisation')}
                  className={inlineLinkClass}
                >
                  AI search optimisation
                </button>{' '}
                service for details.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. INDUSTRIES WE SERVICE GOLD COAST-WIDE (10 SECTORS + CUSTOM CARD)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Industries We Service </span>
              <span className="text-[#38BDF8]">Gold Coast-Wide</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Here&apos;s how we tailor web design, SEO and automation to the industries we work with most.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {industryCards.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.number}
                  className={`${
                    card.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden`}
                >
                  {card.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                    />
                  )}
                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8]">
                    {card.number}
                  </span>

                  <div className="space-y-4">
                    <div
                      className={
                        card.featured
                          ? 'nexus-icon-box nexus-icon-box-active'
                          : 'nexus-icon-box'
                      }
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>

                    {/* Single solid color subheading only */}
                    <h3 className="text-xl font-bold text-white leading-snug pr-8">
                      {card.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                      {card.content}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => onNavigate(card.route)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#38BDF8] hover:text-[#18C8FF] transition-colors cursor-pointer group"
                    >
                      <span>{card.exploreLabel}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 11th Full-Width Custom Industry Callout — Single solid color H3 */}
          <div className="mt-6 nexus-card-active rounded-3xl p-7 sm:p-10 border border-[#38BDF8]/35 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
            />
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-4xl">
                <div className="nexus-icon-box nexus-icon-box-active">
                  <MessageSquare className="w-5 h-5 text-white" />
                </div>
                {/* Single solid color subheading only */}
                <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                  Don&apos;t See Your Industry?
                </h3>
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  We also build for businesses outside these sectors, including professional services, manufacturers and startups. Every project starts with the same questions: who your customers are, what they search for and what makes them choose you.
                </p>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Contact us to talk about your industry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. HOW WE TAILOR OUR SERVICES TO YOUR INDUSTRY (6-STAGE TIMELINE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">How We Tailor Our Services </span>
              <span className="text-[#38BDF8]">to Your Industry</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Every project follows the same six steps, shaped around your sector.
            </p>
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
          5. WHY GOLD COAST BUSINESSES CHOOSE CHINE DIGITAL
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                  <span className="text-white">
                    Why Gold Coast Businesses{' '}
                  </span>
                  <span className="text-[#38BDF8]">Choose Chine Digital</span>
                </h2>
                <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
              </div>

              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!teamImgFailed ? (
                  <img
                    src={industriesTeamImg}
                    alt="Chine Digital Gold Coast web design and SEO strategists planning an industry website"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setTeamImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Globe className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                See examples of our work in our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('case-studies')}
                  className={inlineLinkClass}
                >
                  case studies
                </button>
                , or read practical tips on our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className={inlineLinkClass}
                >
                  blog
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
          6. READY TO GROW YOUR GOLD COAST BUSINESS ONLINE? (CONVERSION BAND)
      ===================================================================== */}
      <section className="py-12 sm:py-16 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="sb-photo-band relative rounded-3xl overflow-hidden border border-[#38BDF8]/40 p-8 sm:p-12 lg:p-16 bg-[#050814]">
            <img
              src={industriesBackdropImg}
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
                <span className="text-white">Ready to Grow Your </span>
                <span className="text-[#38BDF8]">
                  Gold Coast Business Online?
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-3xl mx-auto">
                Tell us about your industry, your customers and your goals. We&apos;ll recommend the website, SEO and automation that suit your business, and give you a clear, written quote. We work with businesses across the Gold Coast and Australia-wide.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="tel:0485921955"
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/85 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call 0485 921 955</span>
                </a>

                <a
                  href="mailto:admin@chinedigital.com.au"
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/85 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 text-[#38BDF8]" />
                  <span>Email admin@chinedigital.com.au</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. FREQUENTLY ASKED QUESTIONS - THE INDUSTRIES WE SERVICE
      ===================================================================== */}
      <section
        id="industries-faqs"
        className="pt-12 sm:pt-16 pb-4 border-t border-white/10"
      >
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  Frequently Asked Questions -{' '}
                </span>
                <span className="text-[#38BDF8]">
                  the Industries We Service
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
              <p className="text-sm text-[#A8B3C7] leading-relaxed pt-2">
                Have another question? Visit our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className={inlineLinkClass}
                >
                  FAQs page
                </button>
                .
              </p>
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `industries-faq-panel-${idx}`;
                const buttonId = `industries-faq-btn-${idx}`;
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
    </div>
  );
};
