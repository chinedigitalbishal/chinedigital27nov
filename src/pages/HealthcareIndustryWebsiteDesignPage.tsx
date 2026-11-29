import React, { useEffect, useState } from 'react';
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
  Bot,
  CalendarCheck,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  HeartPulse,
  LayoutTemplate,
  Lock,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Stethoscope,
  TrendingUp,
  Workflow,
  Zap,
} from 'lucide-react';
import { PageRoute } from '../types';
import healthcareWebHeroImg from '../assets/images/healthcare-industry-website-design-web-hero.webp';
import healthcareClinicImg from '../assets/images/healthcare-industry-website-design-clinic-interior.webp';
import healthcareBackdropImg from '../assets/images/healthcare-industry-website-design-seo-backdrop.webp';
import healthcareConsultImg from '../assets/images/healthcare-industry-website-design-consult-team.webp';

interface HealthcareIndustryWebsiteDesignPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx and WebsiteDesignPage.tsx
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';
const GOOGLE_HELPFUL_CONTENT_URL =
  'https://developers.google.com/search/docs/fundamentals/creating-helpful-content';
const OAIC_HEALTH_PRIVACY_URL =
  'https://www.oaic.gov.au/privacy/your-privacy-rights/health-information';
const WCAG_22_URL = 'https://www.w3.org/TR/WCAG22/';
const AHPRA_ADVERTISING_HUB_URL =
  'https://www.ahpra.gov.au/Resources/Advertising-hub.aspx';
const AHPRA_TESTIMONIAL_URL =
  'https://www.ahpra.gov.au/Resources/Advertising-hub/Resources-for-advertisers/Testimonial-tool.aspx';
const GOOGLE_AI_SEARCH_URL =
  'https://developers.google.com/search/docs/appearance/ai-features';
const TGA_ADVERTISING_URL =
  'https://www.tga.gov.au/how-we-regulate/advertising';

export const HealthcareIndustryWebsiteDesignPage: React.FC<
  HealthcareIndustryWebsiteDesignPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [clinicImgFailed, setClinicImgFailed] = useState(false);
  const [consultImgFailed, setConsultImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    const scriptId = 'healthcare-website-design-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/industries/healthcare/#service',
          name: 'Healthcare Website Design Gold Coast',
          alternateName: [
            'healthcare website design gold coast',
            'medical website design Gold Coast',
            'dental website design Gold Coast',
            'allied health website design Gold Coast',
          ],
          serviceType: 'Healthcare Website Design & Local SEO',
          url: 'https://chinedigital.com.au/industries/healthcare/',
          description:
            'Healthcare website design on the Gold Coast for GPs, dentists, specialists and allied health. Secure, patient-friendly, SEO-ready sites. Call 0485 921 955.',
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
            'Broadbeach',
            'Surfers Paradise',
            'Coomera',
            'Helensvale',
            'Nerang',
            'Varsity Lakes',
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
              name: 'Healthcare Website Design Gold Coast',
              item: 'https://chinedigital.com.au/industries/healthcare/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How much does healthcare website design cost on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "The cost depends on the number of pages, practitioners and locations, plus features such as online booking, integrations, patient portals or E-commerce. A single-practitioner site needs far less work than a multi-location clinic. We provide a clear written quote after a short discovery chat, so you know what's included. Request a quote.",
              },
            },
            {
              '@type': 'Question',
              name: 'How long does it take to build a medical practice website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Timeframes depend mainly on the size of the site, the integrations you need and how quickly content and approvals come through. Content is usually the biggest variable, so we help you plan it early and set out a realistic timeline before work begins.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can patients book appointments through my website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We can add online booking by embedding or integrating your existing booking or practice management system, where the provider allows it. Booking buttons sit prominently on every page, so patients can book from their phone in a few taps.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I show patient reviews or testimonials on my clinic website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Take care. Ahpra prohibits testimonials about the clinical aspects of a regulated health service in advertising, and your website counts as advertising. We design healthcare websites without testimonial sections and highlight trust signals such as qualifications and practice information instead. Ahpra's testimonial guidance explains the rules in detail.",
              },
            },
            {
              '@type': 'Question',
              name: 'How do you protect patient privacy on a healthcare website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We collect only the information you genuinely need, secure the whole site with HTTPS, keep forms simple and link clearly to your privacy policy. Health information is sensitive information under Australian privacy law, so we avoid sending clinical details through standard contact forms unless a secure system is in place.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will my healthcare website appear in Google AI Overviews?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No agency can guarantee placement in AI Overviews or AI Mode. Google says these features rely on its core ranking systems, so the fundamentals matter: original, helpful content, technical quality, a complete Google Business Profile and clear signals of expertise and trust. We build every healthcare website on those foundations.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is the website accessible for older patients and people with disabilities?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, accessibility is part of our design process. We follow WCAG 2.2 guidance on colour contrast, text size, keyboard navigation, form labels and image descriptions, so more patients can find information and book without barriers.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you redesign my practice website without losing Google rankings?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. We audit your current pages, keep or improve content that already ranks, and map every old URL to its new home with 301 redirects. After launch, we check Google Search Console for crawl errors so your visibility carries over to the new site.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you only work with healthcare providers on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "No. We're a Gold Coast agency and local practices are our main focus, but we design and build healthcare websites for providers across Australia, working together by phone, email and online meetings.",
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

  const fourPriorities = [
    {
      title: 'Trust:',
      desc: 'real practitioner profiles, qualifications, clear contact details and honest service descriptions.',
    },
    {
      title: 'Clarity:',
      desc: 'plain-English pages that explain what you treat, who you see and what to expect at the first appointment.',
    },
    {
      title: 'Compliance:',
      desc: 'content and features planned with Ahpra advertising rules and Australian privacy law in mind.',
    },
    {
      title: 'Conversion:',
      desc: "fast pages, visible phone numbers and simple online booking, so enquiries don't slip away.",
    },
  ];

  const healthcareProviders = [
    'GP clinics and medical centres',
    'Dental and orthodontic practices',
    'Physiotherapy, chiropractic and osteopathy clinics',
    'Psychology, counselling and mental health services',
    'Medical specialists and day surgeries',
    'Allied health and NDIS providers, from podiatry to speech pathology',
    'Pharmacies, radiology and pathology collection centres',
    'Health, wellness and aesthetic clinics',
  ];

  const includedFeatures: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    featured?: boolean;
    colSpanClass: string;
    content: React.ReactNode;
  }[] = [
    {
      number: '01',
      icon: LayoutTemplate,
      title: 'Patient-Focused UX and UI Design',
      featured: true,
      colSpanClass: 'lg:col-span-3',
      content: (
        <>
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ui-ux-design')}
            className={inlineLinkClass}
          >
            UI/UX design
          </button>{' '}
          process maps the path patients actually take: finding a service, checking a practitioner, confirming fees or location, then booking. Navigation stays simple, buttons are easy to tap on a phone, and key details such as hours, parking and after-hours options are never more than a click away.
        </>
      ),
    },
    {
      number: '02',
      icon: Code2,
      title: 'Custom Website Development',
      featured: true,
      colSpanClass: 'lg:col-span-3',
      content: (
        <>
          Every site is built around your practice rather than squeezed into a generic template. We use{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className={inlineLinkClass}
          >
            WordPress website development
          </button>{' '}
          when your team wants easy content updates, and{' '}
          <button
            type="button"
            onClick={() => onNavigate('php-website-development')}
            className={inlineLinkClass}
          >
            PHP website development
          </button>{' '}
          for more complex portals and custom features. Learn more about our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-development')}
            className={inlineLinkClass}
          >
            website development on the Gold Coast
          </button>
          .
        </>
      ),
    },
    {
      number: '03',
      icon: CalendarCheck,
      title: 'Online Booking and Practice System Integrations',
      colSpanClass: 'lg:col-span-2',
      content: (
        <>
          We connect your website to your existing online booking or practice management platform through embeds or{' '}
          <button
            type="button"
            onClick={() => onNavigate('api-integration')}
            className={inlineLinkClass}
          >
            API integration
          </button>
          , where your provider supports it. Patients can book in a few taps, and your front desk spends less time on the phone.
        </>
      ),
    },
    {
      number: '04',
      icon: Lock,
      title: 'Secure Forms and Privacy by Design',
      colSpanClass: 'lg:col-span-2',
      content: (
        <>
          Under the Privacy Act, health information is sensitive information and carries stricter handling rules. We keep contact and intake forms lean, collect only what you need, run the whole site over HTTPS and make your privacy policy easy to find. The{' '}
          <a
            href={OAIC_HEALTH_PRIVACY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>OAIC&apos;s guide to health privacy</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>{' '}
          is a useful reference for your practice team.
        </>
      ),
    },
    {
      number: '05',
      icon: Accessibility,
      title: 'Accessible Design for Every Patient',
      colSpanClass: 'lg:col-span-2',
      content: (
        <>
          Many patients visiting a health website are older, unwell or using assistive technology. We use the{' '}
          <a
            href={WCAG_22_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>Web Content Accessibility Guidelines (WCAG) 2.2</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>{' '}
          as our design benchmark, with readable type, strong colour contrast, keyboard-friendly navigation and descriptive image text.
        </>
      ),
    },
    {
      number: '06',
      icon: Zap,
      title: 'Fast, Mobile-First Performance',
      colSpanClass: 'lg:col-span-3',
      content: (
        <>
          Patients often search on their phones, sometimes while they&apos;re in pain or in a hurry. Lightweight code, compressed images and{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-speed-optimisation')}
            className={inlineLinkClass}
          >
            website speed optimisation
          </button>{' '}
          keep pages quick to load on any device.
        </>
      ),
    },
    {
      number: '07',
      icon: Server,
      title: 'Hosting, Maintenance and Ongoing Support',
      colSpanClass: 'lg:col-span-3',
      content: (
        <>
          We can look after secure{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-hosting')}
            className={inlineLinkClass}
          >
            website hosting
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('domain-management')}
            className={inlineLinkClass}
          >
            domain management
          </button>{' '}
          and ongoing{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            website maintenance
          </button>
          , so your site stays updated, backed up and secure while you focus on patient care.
        </>
      ),
    },
  ];

  const seoPillars: {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    featured?: boolean;
    content: React.ReactNode;
  }[] = [
    {
      icon: MapPin,
      title: 'Local SEO for Gold Coast Clinics',
      content: (
        <>
          Most patients search close to home, with phrases like &quot;physio Robina&quot; or &quot;dentist near me&quot;. We structure service and location content, optimise your{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-business-profile')}
            className={inlineLinkClass}
          >
            Google Business Profile
          </button>{' '}
          and strengthen your{' '}
          <button
            type="button"
            onClick={() => onNavigate('local-seo')}
            className={inlineLinkClass}
          >
            local SEO
          </button>{' '}
          so your practice can appear in Google Maps and local results.
        </>
      ),
    },
    {
      icon: Sparkles,
      title: 'AI Search Optimisation for AI Overviews and AI Mode',
      featured: true,
      content: (
        <>
          <a
            href={GOOGLE_AI_SEARCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>Google&apos;s guidance on generative AI features in Search</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>{' '}
          says standard SEO best practice still applies and that original, useful content is the biggest long-term factor. We put that into practice with direct answers to common patient questions, clear headings, structured data, practitioner profiles that show real expertise, and fast, crawlable pages. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-search-optimisation')}
            className={inlineLinkClass}
          >
            AI search optimisation
          </button>{' '}
          service extends this to answer engine optimisation (AEO) and generative engine optimisation (GEO) across Google AI Overviews, AI Mode and assistants such as ChatGPT.
        </>
      ),
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing Built for Healthcare',
      content: (
        <>
          When you&apos;re ready to grow faster, we can add{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-ads')}
            className={inlineLinkClass}
          >
            pay-per-click advertising
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('social-media-marketing')}
            className={inlineLinkClass}
          >
            social media marketing
          </button>{' '}
          and broader{' '}
          <button
            type="button"
            onClick={() => onNavigate('digital-marketing')}
            className={inlineLinkClass}
          >
            digital marketing
          </button>
          , supported by{' '}
          <button
            type="button"
            onClick={() => onNavigate('landing-page-design')}
            className={inlineLinkClass}
          >
            landing page design
          </button>{' '}
          that turns clicks into bookings. Every campaign is planned with health advertising rules in mind.
        </>
      ),
    },
  ];

  const automationTools: {
    icon: React.ComponentType<{ className?: string }>;
    content: React.ReactNode;
  }[] = [
    {
      icon: Bot,
      content: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('ai-chatbot-development')}
            className={inlineLinkClass}
          >
            AI chatbots
          </button>{' '}
          that answer admin questions about hours, location, fees and booking steps, never clinical advice
        </>
      ),
    },
    {
      icon: Workflow,
      content: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('business-workflow-automation')}
            className={inlineLinkClass}
          >
            Business workflow automation
          </button>{' '}
          for enquiry routing, reminders and follow-ups
        </>
      ),
    },
    {
      icon: Sparkles,
      content: (
        <>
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
            onClick={() => onNavigate('ai-agent-development')}
            className={inlineLinkClass}
          >
            AI agents
          </button>{' '}
          that handle repetitive internal tasks
        </>
      ),
    },
    {
      icon: Cpu,
      content: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('crm-software-development')}
            className={inlineLinkClass}
          >
            CRM software
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-management-software')}
            className={inlineLinkClass}
          >
            business management software
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-software-development')}
            className={inlineLinkClass}
          >
            custom software
          </button>{' '}
          shaped around how your clinic runs
        </>
      ),
    },
    {
      icon: Smartphone,
      content: (
        <>
          Patient-facing{' '}
          <button
            type="button"
            onClick={() => onNavigate('mobile-app-development')}
            className={inlineLinkClass}
          >
            mobile apps
          </button>
          ,{' '}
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
            onClick={() => onNavigate('saas-development')}
            className={inlineLinkClass}
          >
            SaaS platforms
          </button>{' '}
          for health businesses with bigger plans
        </>
      ),
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Discovery:',
      desc: 'we learn about your practice, patients, services, competitors and goals.',
    },
    {
      step: '02',
      title: 'Structure and content plan:',
      desc: 'we map pages for each service, practitioner and location, plus the questions patients ask most.',
    },
    {
      step: '03',
      title: 'Design:',
      desc: 'you review mobile and desktop designs before the build begins.',
    },
    {
      step: '04',
      title: 'Development:',
      desc: 'we build the site, connect booking and forms, and set up on-page SEO and structured data.',
    },
    {
      step: '05',
      title: 'Pre-launch checks:',
      desc: 'we test speed, accessibility, forms, privacy notices and advertising-sensitive wording.',
    },
    {
      step: '06',
      title: 'Launch and support:',
      desc: 'we go live, connect Google Search Console and stay on hand for maintenance and growth.',
    },
  ];

  const whyChoosePoints = [
    {
      num: '01',
      title: 'Local and established:',
      desc: 'a Gold Coast digital agency working with local businesses since 2017.',
    },
    {
      num: '02',
      title: 'One team, end to end:',
      desc: 'design, development, SEO, AI and software under one roof, so nothing gets lost between suppliers.',
    },
    {
      num: '03',
      title: 'Custom, not cookie-cutter:',
      desc: 'every site is built around your services, patients and brand.',
    },
    {
      num: '04',
      title: 'Built for how people search now:',
      desc: 'structured for Google, local search and AI-generated answers.',
    },
    {
      num: '05',
      title: 'Straight talk:',
      desc: 'clear quotes, plain-English updates and honest advice.',
    },
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'How much does healthcare website design cost on the Gold Coast?',
      a: (
        <>
          The cost depends on the number of pages, practitioners and locations, plus features such as online booking, integrations, patient portals or E-commerce. A single-practitioner site needs far less work than a multi-location clinic. We provide a clear written quote after a short discovery chat, so you know what&apos;s included.{' '}
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={inlineLinkClass}
          >
            Request a quote.
          </button>
        </>
      ),
    },
    {
      q: 'How long does it take to build a medical practice website?',
      a: 'Timeframes depend mainly on the size of the site, the integrations you need and how quickly content and approvals come through. Content is usually the biggest variable, so we help you plan it early and set out a realistic timeline before work begins.',
    },
    {
      q: 'Can patients book appointments through my website?',
      a: 'Yes. We can add online booking by embedding or integrating your existing booking or practice management system, where the provider allows it. Booking buttons sit prominently on every page, so patients can book from their phone in a few taps.',
    },
    {
      q: 'Can I show patient reviews or testimonials on my clinic website?',
      a: (
        <>
          Take care. Ahpra prohibits testimonials about the clinical aspects of a regulated health service in advertising, and your website counts as advertising. We design healthcare websites without testimonial sections and highlight trust signals such as qualifications and practice information instead.{' '}
          <a
            href={AHPRA_TESTIMONIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>Ahpra&apos;s testimonial guidance</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>{' '}
          explains the rules in detail.
        </>
      ),
    },
    {
      q: 'How do you protect patient privacy on a healthcare website?',
      a: 'We collect only the information you genuinely need, secure the whole site with HTTPS, keep forms simple and link clearly to your privacy policy. Health information is sensitive information under Australian privacy law, so we avoid sending clinical details through standard contact forms unless a secure system is in place.',
    },
    {
      q: 'Will my healthcare website appear in Google AI Overviews?',
      a: 'No agency can guarantee placement in AI Overviews or AI Mode. Google says these features rely on its core ranking systems, so the fundamentals matter: original, helpful content, technical quality, a complete Google Business Profile and clear signals of expertise and trust. We build every healthcare website on those foundations.',
    },
    {
      q: 'Is the website accessible for older patients and people with disabilities?',
      a: 'Yes, accessibility is part of our design process. We follow WCAG 2.2 guidance on colour contrast, text size, keyboard navigation, form labels and image descriptions, so more patients can find information and book without barriers.',
    },
    {
      q: 'Can you redesign my practice website without losing Google rankings?',
      a: 'Yes. We audit your current pages, keep or improve content that already ranks, and map every old URL to its new home with 301 redirects. After launch, we check Google Search Console for crawl errors so your visibility carries over to the new site.',
    },
    {
      q: 'Do you only work with healthcare providers on the Gold Coast?',
      a: "No. We're a Gold Coast agency and local practices are our main focus, but we design and build healthcare websites for providers across Australia, working together by phone, email and online meetings.",
    },
  ];

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. HERO SHOWCASE DIRECTLY BELOW PAGE BANNER (DUAL-COLOR SOLID H2)
      ===================================================================== */}
      <section className="sb-photo-band relative pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden bg-[#050814]">
        <img
          src={healthcareBackdropImg}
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
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-[1.12]">
                <span className="text-white">
                  Medical, Dental and Allied Health Website Design{' '}
                </span>
                <span className="text-[#38BDF8]">
                  for Gold Coast Practices
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Chine Digital provides healthcare website design on the Gold Coast for medical centres, dental practices, specialists and allied health providers. We design and build custom websites that help patients find you on Google, understand your services in plain English and book with confidence. Privacy, accessibility and Ahpra advertising rules are part of the brief from day one, not an afterthought.
              </p>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Your website is often the first place a patient checks before they pick up the phone. If it loads slowly, hides your booking button or reads like a template, people simply move to the next clinic in the search results. Since 2017 we&apos;ve helped Gold Coast businesses build a professional online presence, and we bring the same mix of custom web design, development, SEO and AI expertise to every health practice we work with.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Request a Quote</span>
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

            {/* Right Visual Column — Bespoke Healthcare Web Showcase */}
            <div className="lg:col-span-6">
              <div className="php-float relative rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C]/80 p-2.5 shadow-[0_24px_70px_-18px_rgba(8,102,255,0.45)]">
                {!heroImgFailed ? (
                  <img
                    src={healthcareWebHeroImg}
                    alt="Healthcare Website Design Gold Coast displayed on desktop and mobile with practitioner profiles and online booking"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center border border-white/10">
                    <Stethoscope className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WHY HEALTHCARE WEBSITES NEED A DIFFERENT APPROACH
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!clinicImgFailed ? (
                  <img
                    src={healthcareClinicImg}
                    alt="Calm modern Gold Coast medical and dental clinic reception interior"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setClinicImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <HeartPulse className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  Why Healthcare Websites Need{' '}
                </span>
                <span className="text-[#38BDF8]">a Different Approach</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                A clinic website is more than a digital brochure. Google gives extra weight to trustworthy content on topics that affect people&apos;s health, and its guidance on{' '}
                <a
                  href={GOOGLE_HELPFUL_CONTENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>creating helpful, reliable, people-first content</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>{' '}
                says trust matters most. Patients make the same judgement within seconds of landing on your site.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                That&apos;s why we plan every healthcare website around four priorities:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {fourPriorities.map((item, idx) => (
              <article
                key={item.title}
                className="nexus-card rounded-3xl p-6 sm:p-7 space-y-3 relative overflow-hidden"
              >
                <span className="font-mono text-xs font-semibold text-[#38BDF8]">
                  0{idx + 1}
                </span>
                {/* Single solid color subheading only */}
                <h3 className="text-lg font-bold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A8B3C7] leading-relaxed">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. HEALTHCARE PROVIDERS WE DESIGN WEBSITES FOR
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Healthcare Providers We </span>
              <span className="text-[#38BDF8]">Design Websites For</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              We design websites for independent practitioners, growing clinics and multi-location health organisations, including:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {healthcareProviders.map((provider) => (
              <div
                key={provider}
                className="nexus-card rounded-2xl p-5 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                <span className="text-sm text-[#CBD5E1] font-medium leading-snug">
                  {provider}
                </span>
              </div>
            ))}
          </div>

          <div className="nexus-card rounded-2xl p-6 sm:p-7 border border-[#38BDF8]/30 text-center max-w-4xl mx-auto">
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Running a solo practice or opening a new clinic? Our approach to{' '}
              <button
                type="button"
                onClick={() => onNavigate('small-business-website-design')}
                className={inlineLinkClass}
              >
                small business website design
              </button>{' '}
              suits smaller teams too. You can also explore our{' '}
              <button
                type="button"
                onClick={() => onNavigate('service-industries')}
                className={inlineLinkClass}
              >
                industry website solutions
              </button>{' '}
              or see how we{' '}
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className={inlineLinkClass}
              >
                support healthcare businesses beyond the website
              </button>
              .
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. WHAT'S INCLUDED IN OUR HEALTHCARE WEBSITE DESIGN SERVICE (7-CARD BENTO)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">What&apos;s Included in Our </span>
              <span className="text-[#38BDF8]">
                Healthcare Website Design Service
              </span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {includedFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.number}
                  className={`${feature.colSpanClass} ${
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
        </div>
      </section>

      {/* =====================================================================
          5. DESIGNED WITH AHPRA ADVERTISING RULES IN MIND
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="nexus-card-active rounded-3xl p-8 sm:p-10 lg:p-12 border border-[#38BDF8]/35 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
            />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="nexus-icon-box nexus-icon-box-active">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                  <span className="text-white">Designed with </span>
                  <span className="text-[#38BDF8]">
                    Ahpra Advertising Rules in Mind
                  </span>
                </h2>
                <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
              </div>

              <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Your practice website counts as advertising under the Health Practitioner Regulation National Law, so the same rules apply to it as to a print ad or social post. Advertising for a regulated health service must not be false or misleading, must not create an unreasonable expectation of beneficial treatment and must not use testimonials about clinical aspects of care.
                </p>
                <p>
                  We build these rules into your site&apos;s structure: no patient testimonial sliders, careful wording on treatment pages, accurate practitioner titles and claims you can stand behind. Cosmetic and aesthetic services carry additional guidelines, which we factor into page planning. Before launch, we flag anything that needs a second look so you can check it against the{' '}
                  <a
                    href={AHPRA_ADVERTISING_HUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={extLinkClass}
                  >
                    <span>Ahpra advertising hub</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                  </a>
                  . We&apos;re web specialists, not lawyers, so final compliance decisions rest with your practice and its advisers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. HEALTHCARE SEO, AEO AND GEO: BE FOUND ON GOOGLE AND IN AI ANSWERS
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={healthcareBackdropImg}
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

        <div className={`${SITE_CONTAINER} relative z-10 space-y-12`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Healthcare SEO, AEO and GEO: </span>
              <span className="text-[#38BDF8]">
                Be Found on Google and in AI Answers
              </span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              A great website only helps if patients can find it. Every healthcare website we build is SEO-ready at launch, and our{' '}
              <button
                type="button"
                onClick={() => onNavigate('seo')}
                className={inlineLinkClass}
              >
                SEO services on the Gold Coast
              </button>{' '}
              can keep it climbing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {seoPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className={`${
                    pillar.featured
                      ? 'nexus-card-active border-[#38BDF8]/40'
                      : 'nexus-card border-white/10'
                  } rounded-3xl p-7 sm:p-8 border flex flex-col gap-5 relative overflow-hidden`}
                >
                  {pillar.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                    />
                  )}
                  <div className="nexus-icon-box nexus-icon-box-active">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  {/* Single solid color subheading only */}
                  <h3 className="text-xl font-bold text-white leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                    {pillar.content}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. AI AND AUTOMATION FOR BUSY PRACTICES
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">AI and Automation </span>
              <span className="text-[#38BDF8]">for Busy Practices</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Front-desk teams field the same questions every day. We build practical tools that give that time back:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {automationTools.map((tool, idx) => {
              const Icon = tool.icon;
              const colSpan = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
              return (
                <div
                  key={idx}
                  className={`${colSpan} nexus-card rounded-3xl p-6 sm:p-7 flex items-start gap-4`}
                >
                  <div className="nexus-icon-box shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                    {tool.content}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="nexus-card rounded-2xl p-6 sm:p-7 border border-[#38BDF8]/30 text-center max-w-4xl mx-auto">
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Every tool is designed so health information is collected only when genuinely needed and kept properly protected. Explore our wider{' '}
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
                onClick={() => onNavigate('ai-automation')}
                className={inlineLinkClass}
              >
                AI automation
              </button>{' '}
              services.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. ALREADY HAVE A WEBSITE? WE CAN REDESIGN IT
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Already Have a Website? </span>
              <span className="text-[#38BDF8]">We Can Redesign It</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <div className="nexus-card rounded-3xl p-7 sm:p-9 flex items-start gap-5">
              <div className="nexus-icon-box nexus-icon-box-active shrink-0">
                <RefreshCw className="w-5 h-5 text-white" />
              </div>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Dated design, slow pages and broken booking links all cost you enquiries. Our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-redesign')}
                  className={inlineLinkClass}
                >
                  website redesign
                </button>{' '}
                service refreshes your look and structure while protecting existing rankings through careful URL mapping and redirects.
              </p>
            </div>

            <div className="nexus-card rounded-3xl p-7 sm:p-9 flex items-start gap-5">
              <div className="nexus-icon-box shrink-0">
                <ShoppingBag className="w-5 h-5 text-white" />
              </div>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Selling products such as orthotics, skincare or rehab equipment online? We also offer{' '}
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
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('custom-ecommerce-development')}
                  className={inlineLinkClass}
                >
                  custom E-commerce development
                </button>
                , backed by{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ecommerce-seo')}
                  className={inlineLinkClass}
                >
                  E-commerce SEO
                </button>
                . Product pages are planned with the{' '}
                <a
                  href={TGA_ADVERTISING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>TGA&apos;s rules for advertising therapeutic goods</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>{' '}
                in mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. OUR HEALTHCARE WEBSITE DESIGN PROCESS (6-STAGE TIMELINE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Our Healthcare Website </span>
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
          10. WHY GOLD COAST PRACTICES CHOOSE CHINE DIGITAL
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                  <span className="text-white">Why Gold Coast Practices </span>
                  <span className="text-[#38BDF8]">Choose Chine Digital</span>
                </h2>
                <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
              </div>

              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!consultImgFailed ? (
                  <img
                    src={healthcareConsultImg}
                    alt="Gold Coast healthcare practitioner consulting with a patient in a bright modern clinic"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setConsultImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Stethoscope className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Browse our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className={inlineLinkClass}
                >
                  portfolio
                </button>
                , read our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('case-studies')}
                  className={inlineLinkClass}
                >
                  case studies
                </button>{' '}
                or learn more{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className={inlineLinkClass}
                >
                  about us
                </button>
                .
              </p>

              <p className="text-sm text-[#A8B3C7] leading-relaxed">
                We work with practices across the Gold Coast, including Southport, Robina, Burleigh Heads, Broadbeach, Surfers Paradise, Coomera, Helensvale, Nerang, Varsity Lakes and Coolangatta, and with healthcare providers Australia-wide.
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
          11. HEALTHCARE WEBSITE DESIGN FAQS (INTERACTIVE ACCORDION)
      ===================================================================== */}
      <section
        id="healthcare-faqs"
        className="py-16 sm:py-20 border-t border-white/10"
      >
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Healthcare Website Design </span>
                <span className="text-[#38BDF8]">FAQs</span>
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
                </button>{' '}
                or read practical tips on our{' '}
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
                const panelId = `healthcare-faq-panel-${idx}`;
                const buttonId = `healthcare-faq-btn-${idx}`;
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
          12. TALK TO A GOLD COAST HEALTHCARE WEBSITE DESIGNER (FINAL CTA)
      ===================================================================== */}
      <section className="pt-8 pb-4">
        <div className={SITE_CONTAINER}>
          <div className="sb-photo-band relative rounded-3xl overflow-hidden border border-[#38BDF8]/40 p-8 sm:p-12 lg:p-16 bg-[#050814]">
            <img
              src={healthcareBackdropImg}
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
                <span className="text-white">Talk to a Gold Coast </span>
                <span className="text-[#38BDF8]">
                  Healthcare Website Designer
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-3xl mx-auto">
                Ready for a website that patients trust and Google understands? Tell us about your practice, and we&apos;ll recommend the right approach for your services, patients and budget.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto pt-2 text-left">
                <a
                  href="tel:0485921955"
                  className="p-4 rounded-2xl bg-[#0D162C]/80 border border-white/10 hover:border-[#38BDF8]/50 flex items-center gap-3 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Phone
                    </div>
                    <div className="text-sm font-semibold text-white">
                      0485 921 955
                    </div>
                  </div>
                </a>

                <a
                  href="mailto:admin@chinedigital.com.au"
                  className="p-4 rounded-2xl bg-[#0D162C]/80 border border-white/10 hover:border-[#38BDF8]/50 flex items-center gap-3 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-wider text-[#94A3B8]">
                      Email
                    </div>
                    <div className="text-sm font-semibold text-white truncate">
                      admin@chinedigital.com.au
                    </div>
                  </div>
                </a>
              </div>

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
                  <span>Contact Us</span>
                  <ArrowUpRight className="w-4 h-4 text-[#38BDF8]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
