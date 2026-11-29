import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FileText,
  HeartPulse,
  Home,
  Mail,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Utensils,
  Wrench,
} from 'lucide-react';
import { PageRoute } from '../types';
import agentHeroImg from '../assets/images/ai-agent-development-hero-command.webp';
import gcOperationsImg from '../assets/images/ai-agent-development-gc-operations.webp';
import securitySystemsImg from '../assets/images/ai-agent-development-security-systems.webp';
import techBackdropImg from '../assets/images/website-development-tech-backdrop.webp';
import goldCoastBgImg from '../assets/images/small-business-website-design-goldcoast-studio-bg.webp';

interface AiAgentDevelopmentPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx (max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8)
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';

export const AiAgentDevelopmentPage: React.FC<AiAgentDevelopmentPageProps> = ({
  onNavigate,
  onOpenEstimator,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [opsImgFailed, setOpsImgFailed] = useState(false);
  const [secImgFailed, setSecImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inject Schema.org JSON-LD (Service, BreadcrumbList, FAQPage) for AI Agent Development Gold Coast
  useEffect(() => {
    const scriptId = 'ai-agent-development-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/ai-agent-development/#service',
          name: 'AI Agent Development Gold Coast',
          alternateName: [
            'ai agent development gold coast',
            'Custom AI Agent Developers Gold Coast',
            'AI Booking and Scheduling Agents Gold Coast',
            'AI Lead Qualification Agents Australia',
            'Business AI Agents Gold Coast',
          ],
          serviceType: 'Custom AI Agent Development & Business Integrations',
          url: 'https://chinedigital.com.au/ai-agent-development/',
          description:
            'Custom AI agent development on the Gold Coast. Chine Digital builds AI agents that handle enquiries, bookings, follow-ups and admin. Request a quote today.',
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
            'Surfers Paradise',
            'Broadbeach',
            'Robina',
            'Burleigh Heads',
            'Varsity Lakes',
            'Nerang',
            'Helensvale',
            'Coomera',
            'Coolangatta',
            'Brisbane',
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
              name: 'AI Agent Development Gold Coast',
              item: 'https://chinedigital.com.au/ai-agent-development/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What does an AI agent development company do?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'An AI agent development company designs, builds and connects AI software that completes tasks for your business. At Chine Digital, that covers scoping the task, building the agent, integrating it with your systems, testing it and supporting it after launch.',
              },
            },
            {
              '@type': 'Question',
              name: 'How is an AI agent different from a chatbot?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A chatbot answers questions. An AI agent can also take action, such as booking an appointment, updating your CRM or sending a follow-up, using rules and approvals you set.',
              },
            },
            {
              '@type': 'Question',
              name: 'How much does AI agent development cost on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Cost depends on what the agent needs to do, how many systems it connects to and how much ongoing support you want. We give you a clear written quote after a discovery chat, before any development begins.',
              },
            },
            {
              '@type': 'Question',
              name: 'How long does it take to build an AI agent?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Timeframes depend on scope. A focused agent connected to one or two tools is quicker to deliver than one spanning several systems. We'll give you a realistic timeline in your quote.",
              },
            },
            {
              '@type': 'Question',
              name: 'Will an AI agent replace my staff?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The aim is to take repetitive work off your team, not replace them. Agents handle routine tasks and hand anything complex or sensitive to a person.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is my business and customer data safe?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We limit each agent to the data and systems it needs, build in human approval for important actions, and consider your privacy obligations from the start of every project.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can an AI agent work with my existing website and software?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Usually, yes. We connect agents to websites, CRMs, email, calendars, E-commerce platforms and business software through APIs. If a connection doesn't exist, we can build one.",
              },
            },
            {
              '@type': 'Question',
              name: 'Do you only work with Gold Coast businesses?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "No. We're based on the Gold Coast and focus on local businesses, but we build AI agents for clients in Brisbane and across Australia.",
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
    'text-[#38BDF8] hover:text-[#18C8FF] underline decoration-[#38BDF8]/40 hover:decoration-[#18C8FF] underline-offset-4 font-semibold inline-flex items-baseline gap-1 transition-colors';

  const comparisonRows = [
    {
      dimension: 'What it does',
      ruleBased: 'Follows fixed if-this-then-that steps',
      chatbot: 'Answers questions in conversation',
      agent: 'Plans and completes multi-step tasks',
    },
    {
      dimension: 'Handles unexpected requests',
      ruleBased: 'No',
      chatbot: 'Partly',
      agent: 'Yes, within its guardrails',
    },
    {
      dimension: 'Takes action in your systems',
      ruleBased: 'Yes, pre-set actions only',
      chatbot: 'Rarely',
      agent: 'Yes, through approved integrations',
    },
    {
      dimension: 'Best for',
      ruleBased: 'Repetitive, predictable tasks',
      chatbot: 'FAQs and simple support',
      agent: 'Enquiries, bookings, admin and workflows that need judgement',
    },
  ];

  const agentServices: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    titleWhite: string;
    titleAccent: string;
    featured?: boolean;
    content: React.ReactNode;
  }[] = [
    {
      number: '01',
      icon: MessageSquare,
      titleWhite: 'Enquiry and ',
      titleAccent: 'Lead Qualification Agents',
      featured: true,
      content:
        'Respond instantly to website, email and form enquiries. The agent asks qualifying questions, collects job details and photos, and routes hot leads to the right person.',
    },
    {
      number: '02',
      icon: Calendar,
      titleWhite: 'Booking and ',
      titleAccent: 'Scheduling Agents',
      featured: true,
      content:
        'Check availability, offer suitable times, confirm appointments and send reminders. Useful for clinics, trades, fitness studios, tours and service businesses.',
    },
    {
      number: '03',
      icon: Send,
      titleWhite: 'Sales Follow-Up ',
      titleAccent: 'Agents',
      content:
        'Follow up quotes and enquiries that would otherwise go cold, using your tone and your rules for when to hand over to a human.',
    },
    {
      number: '04',
      icon: ClipboardList,
      titleWhite: 'Admin and ',
      titleAccent: 'Operations Agents',
      content: (
        <>
          Sort incoming emails, draft replies, update records, prepare reports
          and keep tasks moving between your tools. These agents work behind the
          scenes as digital team members, alongside our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-business-assistants')}
            className={inlineLinkClass}
          >
            AI business assistants
          </button>
          .
        </>
      ),
    },
    {
      number: '05',
      icon: FileText,
      titleWhite: 'Document and ',
      titleAccent: 'Data Processing Agents',
      content:
        'Read invoices, forms, job sheets and PDFs, extract the important details and enter them into the right system for your team to check.',
    },
    {
      number: '06',
      icon: ShoppingBag,
      titleWhite: 'E-commerce and ',
      titleAccent: 'Customer Service Agents',
      content:
        'Answer product questions, check order status and support customers on Shopify and WooCommerce stores, handing complex issues to your team.',
    },
  ];

  const buildSteps: {
    step: string;
    titleWhite: string;
    titleAccent: string;
    desc: React.ReactNode;
  }[] = [
    {
      step: '01',
      titleWhite: 'Discovery',
      titleAccent: '.',
      desc: 'We learn how your business runs, map the task you want to hand over and confirm an AI agent is the right fit.',
    },
    {
      step: '02',
      titleWhite: 'Design and ',
      titleAccent: 'guardrails.',
      desc: "We define what the agent can and can't do, which systems it uses, and which actions need human approval.",
    },
    {
      step: '03',
      titleWhite: 'Build and ',
      titleAccent: 'integrate.',
      desc: (
        <>
          Our developers build the agent and connect it to your website, CRM,
          inbox or other tools through secure{' '}
          <button
            type="button"
            onClick={() => onNavigate('api-integration')}
            className={inlineLinkClass}
          >
            API integration
          </button>
          .
        </>
      ),
    },
    {
      step: '04',
      titleWhite: 'Test with ',
      titleAccent: 'real scenarios.',
      desc: 'We test the agent against your real enquiries and edge cases before it talks to a single customer.',
    },
    {
      step: '05',
      titleWhite: 'Launch and ',
      titleAccent: 'train.',
      desc: 'We go live, show your team how to oversee the agent and set up clear handover points.',
    },
    {
      step: '06',
      titleWhite: 'Monitor and ',
      titleAccent: 'improve.',
      desc: 'We review results, refine responses and add capabilities as your needs grow.',
    },
  ];

  const connectedSystems: React.ReactNode[] = [
    <React.Fragment key="sys-web">
      Your website, contact forms and live chat, including{' '}
      <button
        type="button"
        onClick={() => onNavigate('wordpress-website-development')}
        className={inlineLinkClass}
      >
        WordPress
      </button>{' '}
      and custom{' '}
      <button
        type="button"
        onClick={() => onNavigate('php-website-development')}
        className={inlineLinkClass}
      >
        PHP websites
      </button>
    </React.Fragment>,
    <React.Fragment key="sys-crm">
      CRMs and sales pipelines, or a{' '}
      <button
        type="button"
        onClick={() => onNavigate('crm-software-development')}
        className={inlineLinkClass}
      >
        custom CRM
      </button>{' '}
      we build for you
    </React.Fragment>,
    'Email, calendars and booking platforms',
    <React.Fragment key="sys-ecom">
      E-commerce platforms such as{' '}
      <button
        type="button"
        onClick={() => onNavigate('shopify-website-development')}
        className={inlineLinkClass}
      >
        Shopify
      </button>{' '}
      and WooCommerce
    </React.Fragment>,
    'Job management, quoting and accounting software',
    <React.Fragment key="sys-internal">
      Internal tools,{' '}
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
      </button>
    </React.Fragment>,
  ];

  const responsibleAiPillars: {
    titleWhite: string;
    titleAccent: string;
    desc: React.ReactNode;
  }[] = [
    {
      titleWhite: 'Human ',
      titleAccent: 'control:',
      desc: 'You decide which actions run automatically and which need approval.',
    },
    {
      titleWhite: 'Clear ',
      titleAccent: 'limits:',
      desc: 'Agents only access the systems and data they need for their task.',
    },
    {
      titleWhite: 'Transparency',
      titleAccent: ':',
      desc: "Customers can be told when they're speaking with AI, with an easy path to a person.",
    },
    {
      titleWhite: 'Privacy in ',
      titleAccent: 'mind:',
      desc: (
        <>
          We consider your obligations when an agent handles personal
          information, in line with the{' '}
          <a
            href="https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products"
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>OAIC&apos;s guidance on privacy and AI products</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>
          .
        </>
      ),
    },
    {
      titleWhite: 'Ongoing ',
      titleAccent: 'testing:',
      desc: 'Agents are monitored and reviewed after launch, not set and forgotten.',
    },
  ];

  const industries: {
    icon: React.ComponentType<{ className?: string }>;
    titleWhite: string;
    titleAccent: string;
    desc: string;
  }[] = [
    {
      icon: Wrench,
      titleWhite: 'Tradies and ',
      titleAccent: 'construction:',
      desc: 'capture job details, qualify leads and book site visits.',
    },
    {
      icon: Briefcase,
      titleWhite: 'Cleaning and ',
      titleAccent: 'removalist businesses:',
      desc: 'gather inventory or property details and prepare quotes faster.',
    },
    {
      icon: HeartPulse,
      titleWhite: 'Healthcare and ',
      titleAccent: 'fitness:',
      desc: 'manage bookings, reminders and common questions.',
    },
    {
      icon: Home,
      titleWhite: 'Real ',
      titleAccent: 'estate:',
      desc: 'respond to property enquiries and book inspections.',
    },
    {
      icon: Utensils,
      titleWhite: 'Tourism and ',
      titleAccent: 'restaurants:',
      desc: 'answer visitor questions and handle reservations around the clock.',
    },
    {
      icon: Building2,
      titleWhite: 'Retail',
      titleAccent: ':',
      desc: 'support online shoppers and keep orders moving.',
    },
  ];

  const whyChinePoints: {
    num: string;
    titleWhite: string;
    titleAccent: string;
    desc: React.ReactNode;
  }[] = [
    {
      num: '01',
      titleWhite: 'Local Gold Coast team ',
      titleAccent: 'since 2017.',
      desc: (
        <>
          We&apos;re a Gold Coast-based digital agency you can talk to directly.{' '}
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className={inlineLinkClass}
          >
            Learn more about us
          </button>
          .
        </>
      ),
    },
    {
      num: '02',
      titleWhite: 'Web, software and AI ',
      titleAccent: 'under one roof.',
      desc: 'Because we also build websites, apps and custom software, your agent fits properly into your existing systems.',
    },
    {
      num: '03',
      titleWhite: 'Custom, not ',
      titleAccent: 'cookie-cutter.',
      desc: 'Every agent is designed around your workflows, your tone and your customers.',
    },
    {
      num: '04',
      titleWhite: 'Plain-English ',
      titleAccent: 'advice.',
      desc: "We explain options, costs and limits clearly, and we'll tell you if AI isn't the right answer.",
    },
    {
      num: '05',
      titleWhite: 'Ongoing ',
      titleAccent: 'support.',
      desc: 'We stay involved after launch to monitor, maintain and improve your agent.',
    },
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'What does an AI agent development company do?',
      a: 'An AI agent development company designs, builds and connects AI software that completes tasks for your business. At Chine Digital, that covers scoping the task, building the agent, integrating it with your systems, testing it and supporting it after launch.',
    },
    {
      q: 'How is an AI agent different from a chatbot?',
      a: 'A chatbot answers questions. An AI agent can also take action, such as booking an appointment, updating your CRM or sending a follow-up, using rules and approvals you set.',
    },
    {
      q: 'How much does AI agent development cost on the Gold Coast?',
      a: (
        <>
          Cost depends on what the agent needs to do, how many systems it
          connects to and how much ongoing support you want. We give you a clear
          written quote after a discovery chat, before any development begins.{' '}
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
      q: 'How long does it take to build an AI agent?',
      a: "Timeframes depend on scope. A focused agent connected to one or two tools is quicker to deliver than one spanning several systems. We'll give you a realistic timeline in your quote.",
    },
    {
      q: 'Will an AI agent replace my staff?',
      a: 'The aim is to take repetitive work off your team, not replace them. Agents handle routine tasks and hand anything complex or sensitive to a person.',
    },
    {
      q: 'Is my business and customer data safe?',
      a: 'We limit each agent to the data and systems it needs, build in human approval for important actions, and consider your privacy obligations from the start of every project.',
    },
    {
      q: 'Can an AI agent work with my existing website and software?',
      a: "Usually, yes. We connect agents to websites, CRMs, email, calendars, E-commerce platforms and business software through APIs. If a connection doesn't exist, we can build one.",
    },
    {
      q: 'Do you only work with Gold Coast businesses?',
      a: (
        <>
          No. We&apos;re based on the Gold Coast and focus on local businesses,
          but we build AI agents for clients in Brisbane and across Australia.
          More answers are on our{' '}
          <a
            href="https://chinedigital.com.au/faqs/"
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>FAQs page</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>
          .
        </>
      ),
    },
  ];

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. CUSTOM AI AGENT DEVELOPERS + WHAT IS AN AI AGENT? + COMPARISON TABLE
      ===================================================================== */}
      <section className="sb-photo-band relative pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden bg-[#050814]">
        <img
          src={techBackdropImg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/82 via-[#050814]/70 to-[#060A17]"
        />

        <div className={`${SITE_CONTAINER} relative z-10 space-y-14`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <h2
                className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight leading-[1.14]"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">
                  Custom AI Agent Developers for{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Gold Coast and Australian Businesses
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed">
                Chine Digital designs and builds custom AI agents that take real
                action inside your business. Not just a chatbot that answers
                questions, but software that works with your website, CRM, inbox
                and booking system to complete tasks, with your team kept in
                control.
              </p>

              <div className="pt-2 space-y-3">
                <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                  <span className="text-white">What Is an </span>
                  <span className="text-[#38BDF8]">AI Agent?</span>
                </h3>

                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                  An AI agent is software that uses artificial intelligence to
                  understand a goal, decide on the next step and act on it
                  across your business systems. Where a standard chatbot only
                  replies to messages, an AI agent can check a calendar, update
                  a CRM record, draft a quote or send a follow-up email, within
                  rules you set.
                </p>

                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                  For a Gold Coast business, that might mean an agent that
                  answers a website enquiry at 10pm, asks the right qualifying
                  questions, books the job into an open slot and alerts your
                  team in the morning. The work gets done even when nobody is at
                  the desk.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-center">
              <div className="php-float w-full rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C]/80 p-2.5 shadow-[0_24px_70px_-18px_rgba(8,102,255,0.45)]">
                {!heroImgFailed ? (
                  <img
                    src={agentHeroImg}
                    alt="AI Business Agent Dashboard handling customer enquiries, job scheduling, and CRM updates"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full min-h-[260px] lg:min-h-[430px] aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex flex-col items-center justify-center gap-3 border border-white/10">
                    <Bot className="w-12 h-12 text-[#38BDF8]" />
                    <span className="text-sm font-semibold text-white">
                      AI Agent Development Gold Coast
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Comparison Table: AI agents, chatbots and automation compared */}
          <div className="nexus-card rounded-3xl p-6 sm:p-9 lg:p-10 border border-[#38BDF8]/30 space-y-6">
            <h3
              className="text-2xl sm:text-3xl font-bold text-center"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">AI agents, chatbots and </span>
              <span className="text-[#38BDF8]">automation compared</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-white/15">
                    <th className="py-3.5 px-4 text-xs sm:text-sm font-semibold text-[#94A3B8]">
                      &nbsp;
                    </th>
                    <th className="py-3.5 px-4 text-xs sm:text-sm font-bold text-white">
                      Rule-based automation
                    </th>
                    <th className="py-3.5 px-4 text-xs sm:text-sm font-bold text-white">
                      AI chatbot
                    </th>
                    <th className="py-3.5 px-4 text-xs sm:text-sm font-bold text-[#38BDF8] bg-[#0866FF]/10 rounded-t-xl">
                      AI agent
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-xs sm:text-sm">
                  {comparisonRows.map((row) => (
                    <tr key={row.dimension}>
                      <th
                        scope="row"
                        className="py-4 px-4 font-semibold text-white whitespace-nowrap"
                      >
                        {row.dimension}
                      </th>
                      <td className="py-4 px-4 text-[#A8B3C7]">
                        {row.ruleBased}
                      </td>
                      <td className="py-4 px-4 text-[#A8B3C7]">
                        {row.chatbot}
                      </td>
                      <td className="py-4 px-4 text-[#E2E8F0] font-medium bg-[#0866FF]/10">
                        {row.agent}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-sm sm:text-base text-[#CBD5E1] text-center max-w-4xl mx-auto leading-relaxed pt-2">
              Many projects combine all three. We&apos;ll recommend the simplest
              option that solves the problem, whether that&apos;s an agent, an{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-chatbot-development')}
                className={inlineLinkClass}
              >
                AI chatbot
              </button>{' '}
              or straightforward{' '}
              <button
                type="button"
                onClick={() => onNavigate('business-workflow-automation')}
                className={inlineLinkClass}
              >
                business workflow automation
              </button>
              .
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WHY GOLD COAST BUSINESSES ARE TURNING TO AI AGENTS
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 order-2 lg:order-1 flex items-center">
              <div className="hologram-frame w-full bg-[#0D162C]/80 p-2.5">
                {!opsImgFailed ? (
                  <img
                    src={gcOperationsImg}
                    alt="Gold Coast AI lead qualification and booking agent pipeline review"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setOpsImgFailed(true)}
                    className="w-full h-full min-h-[260px] lg:min-h-[390px] aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex flex-col items-center justify-center gap-3">
                    <Sparkles className="w-12 h-12 text-[#38BDF8]" />
                    <span className="text-sm font-semibold text-white">
                      Gold Coast AI Operations
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center space-y-5">
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Why Gold Coast Businesses Are </span>
                <span className="text-[#38BDF8]">Turning to AI Agents</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed">
                The Gold Coast economy runs on service businesses: tradies,
                tourism operators, clinics, real estate agencies, gyms, cafes
                and retailers. Most run with lean teams, and customers expect
                fast answers at any hour, including weekends and holidays.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                An AI agent helps close that gap. It can respond to enquiries
                the moment they arrive, capture the details your team needs and
                move routine admin forward without extra headcount. Your people
                spend less time on repetitive tasks and more time on the work
                customers pay for.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                As a local agency, we understand how Gold Coast businesses
                operate, from seasonal tourism peaks to the busy trade and
                construction sector. We build agents around how your business
                actually works, not around a generic template.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. OUR AI AGENT DEVELOPMENT SERVICES (CENTERED 6-CARD GRID)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">Our AI Agent </span>
              <span className="text-[#38BDF8]">Development Services</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Every agent we build is custom-designed for one business and its
              processes. Common types include:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agentServices.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.number}
                  className={`${
                    service.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-7 sm:p-8 flex flex-col items-center text-center gap-4 relative overflow-hidden`}
                >
                  {service.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                    />
                  )}

                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold tabular-nums text-[#38BDF8]">
                    {service.number}
                  </span>

                  <div
                    className={
                      service.featured
                        ? 'nexus-icon-box nexus-icon-box-active'
                        : 'nexus-icon-box'
                    }
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>

                  <h3
                    className="text-lg sm:text-xl font-bold leading-snug"
                    style={{ textWrap: 'balance' }}
                  >
                    <span className="text-white">{service.titleWhite}</span>
                    <span className="text-[#38BDF8]">
                      {service.titleAccent}
                    </span>
                  </h3>

                  <p className="text-sm text-[#A8B3C7] leading-relaxed">
                    {service.content}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="nexus-card rounded-3xl p-6 sm:p-8 border border-[#38BDF8]/30 text-center max-w-4xl mx-auto">
            <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
              Looking at the bigger picture first? Our{' '}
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
              services help you decide where AI will make the most difference.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. HOW WE BUILD YOUR AI AGENT (CENTERED 6-STAGE PROCESS)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">How We Build </span>
              <span className="text-[#38BDF8]">Your AI Agent</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              We follow a clear, practical process so you know what is being
              built, why, and what it will cost before development starts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {buildSteps.map((stage) => (
              <article
                key={stage.step}
                className="nexus-card rounded-3xl p-7 flex flex-col items-center text-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] text-white font-mono text-xs font-bold tabular-nums flex items-center justify-center shadow-md shadow-[#0866FF]/30">
                  {stage.step}
                </div>

                <h3
                  className="text-lg sm:text-xl font-bold leading-snug"
                  style={{ textWrap: 'balance' }}
                >
                  <span className="text-white">{stage.titleWhite}</span>
                  <span className="text-[#38BDF8]">{stage.titleAccent}</span>
                </h3>

                <p className="text-sm text-[#A8B3C7] leading-relaxed">
                  {stage.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. SYSTEMS YOUR AI AGENT CAN WORK WITH & RESPONSIBLE, SECURE AI
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={techBackdropImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/88 via-[#050814]/78 to-[#050814]/92"
        />

        <div className={`${SITE_CONTAINER} relative z-10 space-y-14`}>
          {/* Systems Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Systems Your AI Agent </span>
                <span className="text-[#38BDF8]">Can Work With</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed">
                An agent is only as useful as the tools it can reach. We connect
                agents to the software Gold Coast businesses already use,
                including:
              </p>

              <ul className="space-y-3">
                {connectedSystems.map((sys, idx) => (
                  <li
                    key={idx}
                    className="p-3.5 rounded-2xl bg-[#060A17]/75 border border-white/10 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" />
                    <span className="text-sm text-[#CBD5E1] leading-relaxed">
                      {sys}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed pt-1">
                Where an off-the-shelf connector doesn&apos;t exist, our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('custom-software-development')}
                  className={inlineLinkClass}
                >
                  custom software development
                </button>{' '}
                team can build one.
              </p>
            </div>

            <div className="lg:col-span-6 flex items-center">
              <div className="hologram-frame w-full bg-[#0D162C]/80 p-2.5">
                {!secImgFailed ? (
                  <img
                    src={securitySystemsImg}
                    alt="Enterprise API integration architecture connecting website, CRM, booking calendar and AI governance guardrails"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setSecImgFailed(true)}
                    className="w-full h-full min-h-[260px] lg:min-h-[420px] aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex flex-col items-center justify-center gap-3">
                    <ShieldCheck className="w-12 h-12 text-[#38BDF8]" />
                    <span className="text-sm font-semibold text-white">
                      Secure System Integrations
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Responsible, Secure AI for Australian Businesses */}
          <div className="nexus-card rounded-3xl p-7 sm:p-10 lg:p-12 border border-[#38BDF8]/30 space-y-8">
            <div className="text-center max-w-4xl mx-auto space-y-4">
              <div className="nexus-icon-box nexus-icon-box-active mx-auto">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Responsible, Secure AI for </span>
                <span className="text-[#38BDF8]">Australian Businesses</span>
              </h2>
              <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                AI agents handle customer conversations and business data, so
                they need to be built carefully. We design every agent with:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {responsibleAiPillars.map((pillar) => (
                <div
                  key={pillar.titleWhite}
                  className="p-5 rounded-2xl bg-[#060A17]/80 border border-white/10 flex flex-col items-center text-center space-y-2.5"
                >
                  <h3 className="text-base font-bold leading-snug">
                    <span className="text-white">{pillar.titleWhite}</span>
                    <span className="text-[#38BDF8]">{pillar.titleAccent}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-sm sm:text-base text-[#A8B3C7] text-center max-w-4xl mx-auto leading-relaxed pt-3 border-t border-white/10">
              This approach reflects the six practices in the{' '}
              <a
                href="https://www.industry.gov.au/publications/guidance-for-ai-adoption"
                target="_blank"
                rel="noopener noreferrer"
                className={extLinkClass}
              >
                <span>Australian Government&apos;s Guidance for AI Adoption</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
              </a>
              , including deciding who is accountable, testing and monitoring,
              and maintaining human control.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. AI AGENTS FOR GOLD COAST INDUSTRIES (CENTERED 6-CARD GRID)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">AI Agents for </span>
              <span className="text-[#38BDF8]">Gold Coast Industries</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              We build agents for the industries that drive the local economy:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind) => {
              const Icon = ind.icon;
              return (
                <article
                  key={ind.titleWhite}
                  className="nexus-card rounded-3xl p-7 flex flex-col items-center text-center gap-4"
                >
                  <div className="nexus-icon-box nexus-icon-box-active">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold leading-snug">
                    <span className="text-white">{ind.titleWhite}</span>
                    <span className="text-[#38BDF8]">{ind.titleAccent}</span>
                  </h3>
                  <p className="text-sm text-[#A8B3C7] leading-relaxed">
                    {ind.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. WHY CHOOSE CHINE DIGITAL FOR AI AGENT DEVELOPMENT?
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Why Choose Chine Digital for </span>
                <span className="text-[#38BDF8]">AI Agent Development?</span>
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
                    <div className="sm:col-span-2 font-mono text-sm font-semibold tabular-nums text-[#38BDF8]">
                      {pt.num}
                    </div>
                    <div className="sm:col-span-10 space-y-1.5">
                      <h3 className="text-lg sm:text-xl font-bold leading-snug">
                        <span className="text-white">{pt.titleWhite}</span>
                        <span className="text-[#38BDF8]">{pt.titleAccent}</span>
                      </h3>
                      <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                        {pt.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="nexus-card rounded-3xl p-6 sm:p-7">
                <p className="text-sm sm:text-base text-[#E2E8F0] font-medium leading-relaxed">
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
        </div>
      </section>

      {/* =====================================================================
          8. AI SEARCH READINESS & GOLD COAST / AUSTRALIA COVERAGE (PHOTO BAND)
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            <article className="nexus-card rounded-3xl p-7 sm:p-10 border border-[#38BDF8]/30 space-y-4">
              <h2
                className="text-2xl sm:text-3xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Get Your Website Ready for </span>
                <span className="text-[#38BDF8]">
                  AI Search and AI Agents
                </span>
              </h2>
              <div className="h-[3px] w-14 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                AI is changing how customers find businesses as well as how
                businesses operate.{' '}
                <a
                  href="https://developers.google.com/search/docs/appearance/ai-features"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>
                    Google&apos;s guidance on generative AI features in Search
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>{' '}
                notes that browser agents can now complete tasks such as
                bookings on behalf of users.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                A fast, well-structured and accessible website helps both
                customers and AI systems understand your business. We pair AI
                agent development with{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-search-optimisation')}
                  className={inlineLinkClass}
                >
                  AI search optimisation
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('seo')}
                  className={inlineLinkClass}
                >
                  SEO Gold Coast services
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('local-seo')}
                  className={inlineLinkClass}
                >
                  local SEO
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-speed-optimisation')}
                  className={inlineLinkClass}
                >
                  website speed optimisation
                </button>
                , so your business is easier to find and easier to deal with.
              </p>
            </article>

            <article className="nexus-card rounded-3xl p-7 sm:p-10 border border-[#38BDF8]/30 flex flex-col justify-center space-y-4">
              <h2
                className="text-2xl sm:text-3xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">
                  AI Agent Development Across the{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Gold Coast and Australia
                </span>
              </h2>
              <div className="h-[3px] w-14 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                We work with businesses across the Gold Coast, including
                Southport, Surfers Paradise, Broadbeach, Robina, Burleigh Heads,
                Varsity Lakes, Nerang, Helensvale, Coomera and Coolangatta. We
                also build AI agents for businesses in Brisbane and
                Australia-wide, with meetings online or in person on the Coast.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. READY TO PUT AN AI AGENT TO WORK?
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="nexus-card-active relative rounded-3xl p-8 sm:p-12 lg:p-16 border border-[#38BDF8]/40 text-center overflow-hidden space-y-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(8,102,255,0.22),transparent_65%)]"
            />

            <div className="relative z-10 max-w-3xl mx-auto space-y-5">
              <h2
                className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Ready to Put an </span>
                <span className="text-[#38BDF8]">AI Agent to Work?</span>
              </h2>
              <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                Tell us which task is taking up too much of your team&apos;s
                time. We&apos;ll explain how an AI agent could handle it,
                what&apos;s involved and what it will cost, with no jargon and
                no obligation.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all whitespace-nowrap"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="tel:0485921955"
                  className="px-6 py-3.5 rounded-xl bg-[#060A17]/90 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call 0485 921 955</span>
                </a>

                <a
                  href="mailto:admin@chinedigital.com.au"
                  className="px-6 py-3.5 rounded-xl bg-[#060A17]/90 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 text-[#38BDF8]" />
                  <span>Email admin@chinedigital.com.au</span>
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C] border border-white/15 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
                >
                  <span>Contact us</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. FREQUENTLY ASKED QUESTIONS
      ===================================================================== */}
      <section className="pt-4 pb-8 border-t border-white/10">
        <div className={`${SITE_CONTAINER} pt-12 sm:pt-16`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2
                className="text-3xl sm:text-4xl font-bold leading-tight"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Frequently Asked </span>
                <span className="text-[#38BDF8]">Questions</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `ai-agent-faq-panel-${idx}`;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'bg-[#0D162C]/90 border-[#38BDF8]/45'
                        : 'bg-[#0D162C]/60 border-white/10 hover:border-white/25'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-base sm:text-lg font-bold text-white leading-snug">
                        {faq.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${
                          isOpen
                            ? 'bg-[#0866FF] border-[#38BDF8] text-white'
                            : 'bg-[#060A17] border-white/15 text-[#38BDF8]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        className="px-6 pb-6 pt-1 border-t border-white/10"
                      >
                        <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed pt-3">
                          {faq.a}
                        </p>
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
