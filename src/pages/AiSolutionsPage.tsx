import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Briefcase,
  Code2,
  Cpu,
  ExternalLink,
  Mail,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { PageRoute } from '../types';
import { BRAND_INFO } from '../data/chineContent';
import heroSuiteImg from '../assets/images/ai_solutions_hero_suite_1795177752835.webp';
import gcEcosystemImg from '../assets/images/ai_solutions_gc_ecosystem_1795177830794.webp';
import privacyShieldImg from '../assets/images/ai_solutions_privacy_shield_1795177760818.webp';
import seoBackdropImg from '../assets/images/wd_seo_ai_backdrop_1795164200286.webp';
import goldCoastBgImg from '../assets/images/sb_goldcoast_studio_bg_1795092015111.webp';

interface AiSolutionsPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx (max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8)
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';

export const AiSolutionsPage: React.FC<AiSolutionsPageProps> = ({
  onNavigate,
  onOpenEstimator,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [ecosystemImgFailed, setEcosystemImgFailed] = useState(false);
  const [privacyImgFailed, setPrivacyImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inject Schema.org JSON-LD (Service, BreadcrumbList, FAQPage) for AI Solutions Gold Coast
  useEffect(() => {
    const scriptId = 'ai-solutions-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/ai-solutions-gold-coast/#service',
          name: 'AI Solutions Gold Coast',
          alternateName: [
            'ai solutions gold coast',
            'Custom AI Solutions Gold Coast',
            'AI Automation Gold Coast',
            'AI Chatbots and AI Agents Gold Coast',
          ],
          serviceType: 'Custom AI Solutions, Automation & Software Development',
          url: 'https://chinedigital.com.au/ai-solutions-gold-coast/',
          description:
            'Practical AI solutions for Gold Coast businesses. Chine Digital builds AI chatbots, AI automation, AI agents and custom software. Get a quote today.',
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
            'Coomera',
            'Helensvale',
            'Southport',
            'Surfers Paradise',
            'Robina',
            'Burleigh Heads',
            'Coolangatta',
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
              name: 'AI Solutions Gold Coast',
              item: 'https://chinedigital.com.au/ai-solutions-gold-coast/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What AI solutions does Chine Digital offer on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We build AI chatbots, AI automation and workflow automation, AI agents, AI business assistants and custom AI-powered software, web apps and mobile apps. We also provide AI search optimisation to help businesses appear in AI-generated answers.',
              },
            },
            {
              '@type': 'Question',
              name: 'How much do AI solutions cost for a small business?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Cost depends on scope. A single chatbot or automation is usually a smaller investment than a custom AI application. After a short discovery chat, we provide a clear quote so you know exactly what's included.",
              },
            },
            {
              '@type': 'Question',
              name: 'How long does it take to set up an AI solution?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'It depends on complexity and the systems involved. Simple chatbots and automations are generally quicker to deliver than custom software. We confirm the timeline in your quote before work begins.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do I need technical knowledge to use AI in my business?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "No. We handle the planning, build and setup, then show your team how to use the solution day to day. You'll also have ongoing support from our team.",
              },
            },
            {
              '@type': 'Question',
              name: 'Will AI replace my staff?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Our solutions are designed to take repetitive tasks off your team's plate, not replace people. Staff stay in control of decisions, customer relationships and anything that needs a human touch.",
              },
            },
            {
              '@type': 'Question',
              name: 'Is my business and customer data safe?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We build with privacy in mind, limit access to what each tool needs and keep humans involved in sensitive decisions. Our approach follows Australian privacy guidance from the OAIC.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can AI connect with my existing website, CRM or software?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'In most cases, yes. We use APIs and integrations to connect AI with your website, CRM, booking system, email and other business tools.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you only work with Gold Coast businesses?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No. The Gold Coast is our home base, but we deliver AI solutions for businesses Australia-wide.',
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

  const aiServices: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    featured?: boolean;
    content: React.ReactNode;
  }[] = [
    {
      number: '01',
      icon: MessageSquare,
      title: 'AI Chatbot Development',
      featured: true,
      content: (
        <>
          A well-built chatbot answers questions, captures lead details and
          books appointments on your website around the clock. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-chatbot-development')}
            className={inlineLinkClass}
          >
            AI chatbot development
          </button>{' '}
          service trains each chatbot on your own services, pricing approach and
          policies, so answers stay accurate and on-brand. When a question needs
          a person, the chatbot hands the conversation to your team.
        </>
      ),
    },
    {
      number: '02',
      icon: Workflow,
      title: 'AI Automation and Workflow Automation',
      featured: true,
      content: (
        <>
          Repetitive admin is often the easiest place to start. With{' '}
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
          , we connect your forms, email, CRM, calendar and accounting tools so
          routine tasks run on their own – sending quotes, following up leads,
          updating records and sending reminders.
        </>
      ),
    },
    {
      number: '03',
      icon: Bot,
      title: 'AI Agent Development',
      content: (
        <>
          AI agents go a step further than chatbots. They can carry out
          multi-step tasks, such as researching an enquiry, checking
          availability and preparing a draft response for approval. Through our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-agent-development')}
            className={inlineLinkClass}
          >
            AI agent development
          </button>{' '}
          service, we build agents with clear limits and human sign-off on
          anything that matters.
        </>
      ),
    },
    {
      number: '04',
      icon: Briefcase,
      title: 'AI Business Assistants',
      content: (
        <>
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-business-assistants')}
            className={inlineLinkClass}
          >
            AI business assistants
          </button>{' '}
          give your team a secure way to search internal documents, summarise
          information and draft emails or reports using your own business
          knowledge.
        </>
      ),
    },
    {
      number: '05',
      icon: Code2,
      title: 'Custom AI Software and Integrations',
      content: (
        <>
          When off-the-shelf tools don&apos;t fit, we build them. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-software-development')}
            className={inlineLinkClass}
          >
            custom software development
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('web-application-development')}
            className={inlineLinkClass}
          >
            web application development
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('mobile-app-development')}
            className={inlineLinkClass}
          >
            mobile app development
          </button>{' '}
          teams can build AI features directly into your platforms. We also
          handle{' '}
          <button
            type="button"
            onClick={() => onNavigate('api-integration')}
            className={inlineLinkClass}
          >
            API integration
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('crm-software-development')}
            className={inlineLinkClass}
          >
            CRM software development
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
            onClick={() => onNavigate('saas-development')}
            className={inlineLinkClass}
          >
            SaaS development
          </button>
          .
        </>
      ),
    },
    {
      number: '06',
      icon: Search,
      title: 'AI Search Optimisation (AEO and GEO)',
      content: (
        <>
          Customers now ask Google, ChatGPT and other AI tools for
          recommendations. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-search-optimisation')}
            className={inlineLinkClass}
          >
            AI search optimisation
          </button>{' '}
          service – covering answer engine optimisation (AEO) and generative
          engine optimisation (GEO) – works alongside{' '}
          <button
            type="button"
            onClick={() => onNavigate('seo')}
            className={inlineLinkClass}
          >
            SEO Gold Coast
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('local-seo')}
            className={inlineLinkClass}
          >
            local SEO
          </button>{' '}
          to help your business be found and cited in AI-generated answers.
        </>
      ),
    },
  ];

  const industryRows: { industry: string; uses: string }[] = [
    {
      industry: 'Tradies',
      uses: 'Capture after-hours enquiries, qualify jobs and send quote follow-ups automatically',
    },
    {
      industry: 'Construction',
      uses: 'Summarise documents, track tender enquiries and automate project updates',
    },
    {
      industry: 'Cleaning',
      uses: 'Instant quote requests, booking confirmations and recurring service reminders',
    },
    {
      industry: 'Healthcare',
      uses: 'Appointment enquiries and admin support, with strict privacy controls',
    },
    {
      industry: 'Restaurants',
      uses: 'Answer menu and booking questions, and manage function enquiries',
    },
    {
      industry: 'Real estate',
      uses: 'Respond to property enquiries quickly and route leads to the right agent',
    },
    {
      industry: 'Retail',
      uses: 'Product recommendations, order updates and stock-related customer questions',
    },
    {
      industry: 'Fitness',
      uses: 'Membership enquiries, class bookings and member re-engagement',
    },
    {
      industry: 'Tourism',
      uses: 'Booking questions from visitors at any hour, plus itinerary and FAQ assistants',
    },
    {
      industry: 'Removalists',
      uses: 'Collect move details, generate quote requests and confirm bookings',
    },
  ];

  const whyChinePoints: {
    num: string;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      num: '01',
      title: 'Web and AI under one roof.',
      desc: (
        <>
          We&apos;ve designed and developed websites since 2017, so your AI
          tools are built into your site properly, not bolted on. Learn more
          about our{' '}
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
        </>
      ),
    },
    {
      num: '02',
      title: 'Local and easy to reach.',
      desc: (
        <>
          We&apos;re based on the Gold Coast, so you can talk to the people
          building your solution. Read more{' '}
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className={inlineLinkClass}
          >
            about us
          </button>
          .
        </>
      ),
    },
    {
      num: '03',
      title: 'Practical before impressive.',
      desc: "We recommend the simplest option that solves your problem, and we tell you when AI isn't the right fit.",
    },
    {
      num: '04',
      title: 'Built to grow with you.',
      desc: 'Start with one chatbot or automation, then expand as you see results.',
    },
    {
      num: '05',
      title: 'Ongoing support.',
      desc: (
        <>
          We can look after updates and improvements through our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            website maintenance
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-hosting')}
            className={inlineLinkClass}
          >
            website hosting
          </button>{' '}
          services.
        </>
      ),
    },
  ];

  const implementationSteps: {
    step: string;
    title: string;
    desc: string;
  }[] = [
    {
      step: '01',
      title: 'Discovery.',
      desc: 'We learn how your business runs and where time or leads are being lost.',
    },
    {
      step: '02',
      title: 'Plan and quote.',
      desc: "We recommend a solution, explain what it will and won't do, and provide a clear quote.",
    },
    {
      step: '03',
      title: 'Build and integrate.',
      desc: 'We build the solution and connect it to your website, CRM and existing tools.',
    },
    {
      step: '04',
      title: 'Test with your team.',
      desc: 'Your staff test it with real scenarios before anything goes live.',
    },
    {
      step: '05',
      title: 'Launch and improve.',
      desc: 'We monitor performance after launch and refine the solution over time.',
    },
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'What AI solutions does Chine Digital offer on the Gold Coast?',
      a: 'We build AI chatbots, AI automation and workflow automation, AI agents, AI business assistants and custom AI-powered software, web apps and mobile apps. We also provide AI search optimisation to help businesses appear in AI-generated answers.',
    },
    {
      q: 'How much do AI solutions cost for a small business?',
      a: (
        <>
          Cost depends on scope. A single chatbot or automation is usually a
          smaller investment than a custom AI application. After a short
          discovery chat, we provide a clear quote so you know exactly
          what&apos;s included.{' '}
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={inlineLinkClass}
          >
            Request a quote
          </button>
          .
        </>
      ),
    },
    {
      q: 'How long does it take to set up an AI solution?',
      a: 'It depends on complexity and the systems involved. Simple chatbots and automations are generally quicker to deliver than custom software. We confirm the timeline in your quote before work begins.',
    },
    {
      q: 'Do I need technical knowledge to use AI in my business?',
      a: "No. We handle the planning, build and setup, then show your team how to use the solution day to day. You'll also have ongoing support from our team.",
    },
    {
      q: 'Will AI replace my staff?',
      a: "Our solutions are designed to take repetitive tasks off your team's plate, not replace people. Staff stay in control of decisions, customer relationships and anything that needs a human touch.",
    },
    {
      q: 'Is my business and customer data safe?',
      a: 'We build with privacy in mind, limit access to what each tool needs and keep humans involved in sensitive decisions. Our approach follows Australian privacy guidance from the OAIC.',
    },
    {
      q: 'Can AI connect with my existing website, CRM or software?',
      a: 'In most cases, yes. We use APIs and integrations to connect AI with your website, CRM, booking system, email and other business tools.',
    },
    {
      q: 'Do you only work with Gold Coast businesses?',
      a: (
        <>
          No. The Gold Coast is our home base, but we deliver AI solutions for
          businesses Australia-wide. See our{' '}
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={inlineLinkClass}
          >
            FAQs page
          </button>{' '}
          for more answers.
        </>
      ),
    },
  ];

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. HERO FEATURE BAND WITH BACKDROP IMAGE & DUAL-COLOR SOLID H2
      ===================================================================== */}
      <section className="sb-photo-band relative pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden bg-[#050814]">
        <img
          src={seoBackdropImg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/82 via-[#050814]/72 to-[#060A17]"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12]">
                <span className="text-white">Custom AI Solutions for </span>
                <span className="text-[#38BDF8]">
                  Gold Coast Small and Medium Businesses
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Chine Digital provides AI solutions for Gold Coast businesses,
                including AI chatbots, AI automation, AI agents, AI business
                assistants and custom AI-powered software. We&apos;re a Gold
                Coast web design and digital technology agency established in
                2017, and we help small and medium-sized businesses use
                artificial intelligence to respond to enquiries faster, cut
                repetitive admin and get more value from the systems they
                already use.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                We don&apos;t sell AI for the sake of it. We start with the
                problem that&apos;s costing you time or customers, then
                recommend the simplest solution that fixes it – whether
                that&apos;s a chatbot on your website, an automated follow-up
                for new leads or a custom application built around your
                workflow. Every solution is built to connect with your website,
                CRM and everyday tools, and we stay on hand to support it after
                launch.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call {BRAND_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Right Visual Column — Bespoke Generated Hero Image */}
            <div className="lg:col-span-6">
              <div className="php-float relative rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C]/80 p-2.5 shadow-[0_24px_70px_-18px_rgba(8,102,255,0.45)]">
                {!heroImgFailed ? (
                  <img
                    src={heroSuiteImg}
                    alt="AI Solutions Gold Coast executive platform showing AI chatbots, workflow automation, AI agents and CRM sync"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center border border-white/10">
                    <Cpu className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WHAT ARE AI SOLUTIONS FOR BUSINESS?
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!ecosystemImgFailed ? (
                  <img
                    src={gcEcosystemImg}
                    alt="Gold Coast digital agency specialists reviewing connected Website UX, AI Chatbots, Local SEO and Custom Software"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setEcosystemImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Sparkles className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">What Are AI Solutions </span>
                <span className="text-[#38BDF8]">for Business?</span>
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                AI solutions are software tools that use artificial intelligence
                to handle work that normally takes up staff time, answering
                common questions, sorting and routing enquiries, pulling details
                out of documents, drafting replies or deciding the next step in
                a process. For most small businesses, the right AI solution
                isn&apos;t a large transformation project. It&apos;s one
                well-chosen tool, connected to your website, inbox or CRM, that
                removes a bottleneck and frees your team for higher-value work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. OUR AI SERVICES ON THE GOLD COAST (CENTERED 6-CARD GRID)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Our AI Services </span>
              <span className="text-[#38BDF8]">on the Gold Coast</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Every project starts with your goals, not the technology.
              Here&apos;s how we help Gold Coast businesses put AI to work. For
              an overview of our wider capability, see our{' '}
              <button
                type="button"
                onClick={() => onNavigate('service-ai')}
                className={inlineLinkClass}
              >
                AI solutions page
              </button>
              .
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiServices.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.number}
                  className={`${
                    service.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-7 sm:p-8 flex flex-col items-center justify-start text-center gap-5 relative overflow-hidden`}
                >
                  {service.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                    />
                  )}

                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8]">
                    {service.number}
                  </span>

                  <div className="flex flex-col items-center space-y-4">
                    <div
                      className={
                        service.featured
                          ? 'nexus-icon-box nexus-icon-box-active'
                          : 'nexus-icon-box'
                      }
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {service.title}
                    </h3>

                    <p className="text-sm text-[#A8B3C7] leading-relaxed">
                      {service.content}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. HOW GOLD COAST BUSINESSES CAN USE AI (FULL-BLEED BACKDROP + TABLE)
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={seoBackdropImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/88 via-[#050814]/80 to-[#050814]/92"
        />

        <div className={`${SITE_CONTAINER} relative z-10 space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">How Gold Coast Businesses </span>
              <span className="text-[#38BDF8]">Can Use AI</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              AI works best when it&apos;s matched to the way your industry
              actually operates. These are practical starting points we discuss
              with business owners. Explore all the{' '}
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className={inlineLinkClass}
              >
                industries we work with
              </button>
              .
            </p>
          </div>

          <div className="max-w-5xl mx-auto nexus-card rounded-3xl border border-[#38BDF8]/30 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[560px]">
                <thead>
                  <tr className="bg-[#081228] border-b border-white/10">
                    <th className="py-4 px-6 sm:px-8 text-xs font-bold uppercase tracking-wider text-[#38BDF8] w-1/3">
                      Industry
                    </th>
                    <th className="py-4 px-6 sm:px-8 text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                      Practical AI uses
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm sm:text-base">
                  {industryRows.map((row) => (
                    <tr
                      key={row.industry}
                      className="hover:bg-white/[0.03] transition-colors"
                    >
                      <td className="py-4 px-6 sm:px-8 font-bold text-white whitespace-nowrap">
                        {row.industry}
                      </td>
                      <td className="py-4 px-6 sm:px-8 text-[#CBD5E1] leading-relaxed">
                        {row.uses}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. WHY GOLD COAST BUSINESSES CHOOSE CHINE DIGITAL FOR AI
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Why Gold Coast Businesses </span>
                <span className="text-[#38BDF8]">
                  Choose Chine Digital for AI
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="divide-y divide-white/10 border-y border-white/10">
                {whyChinePoints.map((pt) => (
                  <div
                    key={pt.num}
                    className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                  >
                    <div className="sm:col-span-2 font-mono text-sm font-semibold text-[#38BDF8]">
                      {pt.num}
                    </div>
                    <div className="sm:col-span-10 space-y-1.5">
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

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                See examples of our work in our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className={inlineLinkClass}
                >
                  portfolio and case studies
                </button>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. OUR AI IMPLEMENTATION PROCESS (CENTERED 5-STAGE TIMELINE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Our AI </span>
              <span className="text-[#38BDF8]">Implementation Process</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] bg-[#38BDF8]/40"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
              {implementationSteps.map((stage) => (
                <div
                  key={stage.step}
                  className="relative nexus-card rounded-2xl p-6 flex flex-col items-center text-center gap-4"
                >
                  <div className="relative z-10 w-10 h-10 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] text-white font-mono text-xs font-bold flex items-center justify-center shadow-md shadow-[#0866FF]/30">
                    {stage.step}
                  </div>
                  <div className="space-y-2">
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
          7. RESPONSIBLE, PRIVACY-FIRST AI
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Responsible, </span>
                <span className="text-[#38BDF8]">Privacy-First AI</span>
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Trust matters, especially when AI handles customer information.
                We design solutions with human oversight, clear access controls
                and careful handling of personal data. Our approach follows the{' '}
                <a
                  href="https://www.industry.gov.au/publications/guidance-for-ai-adoption"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>
                    National AI Centre&apos;s Guidance for AI Adoption
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>{' '}
                and the{' '}
                <a
                  href="https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>
                    OAIC&apos;s guidance on privacy and commercially available
                    AI products
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>
                , which recommends against entering personal or sensitive
                information into publicly available AI tools.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!privacyImgFailed ? (
                  <img
                    src={privacyShieldImg}
                    alt="Privacy-First AI Governance console displaying access permissions, human sign-off checkpoints and Australian data boundaries"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setPrivacyImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <ShieldCheck className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. AI THAT WORKS WITH YOUR WEBSITE AND MARKETING
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={seoBackdropImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/88 via-[#050814]/78 to-[#050814]/92"
        />

        <div className={`${SITE_CONTAINER} relative z-10 space-y-8`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">AI That Works With Your </span>
              <span className="text-[#38BDF8]">Website and Marketing</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="max-w-5xl mx-auto space-y-6">
            <div className="nexus-card rounded-3xl p-7 sm:p-10 border border-white/10 text-center">
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                AI delivers more when it&apos;s connected to a fast, well-built
                website and a steady flow of leads. We combine AI with{' '}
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
                  onClick={() => onNavigate('google-business-profile')}
                  className={inlineLinkClass}
                >
                  Google Business Profile optimisation
                </button>
                ,{' '}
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
                  onClick={() => onNavigate('landing-page-design')}
                  className={inlineLinkClass}
                >
                  landing page design
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-speed-optimisation')}
                  className={inlineLinkClass}
                >
                  website speed optimisation
                </button>
                . Online stores can add AI to{' '}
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
                or{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('wordpress-website-development')}
                  className={inlineLinkClass}
                >
                  WordPress website development
                </button>{' '}
                projects.
              </p>
            </div>

            <div className="nexus-card-active rounded-2xl p-6 sm:p-8 border border-[#38BDF8]/40 text-center">
              <p className="text-sm sm:text-base text-white leading-relaxed">
                Google has confirmed that AI Overviews and AI Mode rely on the
                same foundations as standard search, with no special
                optimisation required. Strong content, solid technical SEO and a
                well-structured site remain the path to AI search visibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. SERVING THE GOLD COAST AND BUSINESSES ACROSS AUSTRALIA
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={goldCoastBgImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/88 via-[#050814]/78 to-[#050814]/92"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="nexus-card rounded-3xl p-8 sm:p-12 lg:p-14 border border-[#38BDF8]/30 text-center max-w-5xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Serving the Gold Coast and </span>
              <span className="text-[#38BDF8]">
                Businesses Across Australia
              </span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-4xl mx-auto">
              We&apos;re based on the Gold Coast and help businesses right
              across the region, whether you&apos;re in Coomera, Helensvale,
              Southport, Surfers Paradise, Robina, Burleigh Heads or
              Coolangatta. Because most AI projects are delivered online, we
              also support businesses Australia-wide. For smaller operators, our{' '}
              <button
                type="button"
                onClick={() => onNavigate('small-business-website-design')}
                className={inlineLinkClass}
              >
                small business website design
              </button>{' '}
              service is a good place to pair a new site with AI from day one.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. AI SOLUTIONS GOLD COAST – FREQUENTLY ASKED QUESTIONS
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">AI Solutions Gold Coast – </span>
                <span className="text-[#38BDF8]">
                  Frequently Asked Questions
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `aisol-faq-panel-${idx}`;
                const buttonId = `aisol-faq-btn-${idx}`;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'nexus-card-active border-[#38BDF8]/55'
                        : 'nexus-card border-white/10'
                    }`}
                  >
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
          11. READY TO PUT AI TO WORK IN YOUR GOLD COAST BUSINESS? (FINAL CTA)
      ===================================================================== */}
      <section className="pt-8 pb-4">
        <div className={SITE_CONTAINER}>
          <div className="sb-photo-band relative rounded-3xl overflow-hidden border border-[#38BDF8]/40 p-8 sm:p-12 lg:p-16 bg-[#050814]">
            <img
              src={seoBackdropImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/82 via-[#060A17]/80 to-[#050814]/92"
            />

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                <span className="text-white">Ready to Put AI to Work </span>
                <span className="text-[#38BDF8]">
                  in Your Gold Coast Business?
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Tell us where your business is losing time or missing enquiries,
                and we&apos;ll show you how AI can help. You&apos;ll get honest
                advice, a clear plan and a quote with no obligation.
              </p>

              <p className="text-sm sm:text-base text-white font-medium flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
                <a
                  href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call: {BRAND_INFO.phone}</span>
                </a>
                <span className="text-[#38BDF8]/60">·</span>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#38BDF8]" />
                  <span>Email: {BRAND_INFO.email}</span>
                </a>
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Contact Us</span>
                </button>
              </div>

              <p className="text-xs sm:text-sm text-[#A8B3C7] pt-2">
                Want to learn more first? Browse practical guides on our{' '}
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
          </div>
        </div>
      </section>
    </div>
  );
};
