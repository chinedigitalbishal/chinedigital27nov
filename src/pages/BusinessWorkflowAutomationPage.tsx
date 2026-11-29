import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bot,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  FileSpreadsheet,
  Globe,
  Inbox,
  Mail,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  Receipt,
  ShieldCheck,
  ShoppingBag,
  Users,
  Workflow,
} from 'lucide-react';
import { PageRoute } from '../types';
import { BRAND_INFO } from '../data/chineContent';
import heroWorkflowImg from '../assets/images/business-workflow-automation-hero-command.webp';
import pipelineArchImg from '../assets/images/business-workflow-automation-pipeline-architecture.webp';
import mappingTeamImg from '../assets/images/business-workflow-automation-gc-mapping-team.webp';
import seoBackdropImg from '../assets/images/website-design-seo-ai-backdrop.webp';
import goldCoastBgImg from '../assets/images/small-business-website-design-goldcoast-studio-bg.webp';

interface BusinessWorkflowAutomationPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx (max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8)
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';

export const BusinessWorkflowAutomationPage: React.FC<
  BusinessWorkflowAutomationPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [pipelineImgFailed, setPipelineImgFailed] = useState(false);
  const [teamImgFailed, setTeamImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inject Schema.org JSON-LD (Service, BreadcrumbList, FAQPage) for Business Workflow Automation Gold Coast
  useEffect(() => {
    const scriptId = 'business-workflow-automation-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id':
            'https://chinedigital.com.au/business-workflow-automation-gold-coast/#service',
          name: 'Business Workflow Automation Gold Coast',
          alternateName: [
            'business workflow automation Gold Coast',
            'Business Workflow Automation for Gold Coast Businesses',
            'Workflow Automation and System Integration Gold Coast',
            'AI Workflow Automation Australia',
          ],
          serviceType:
            'Business Workflow Automation, AI Automation and System Integration',
          url: 'https://chinedigital.com.au/business-workflow-automation-gold-coast/',
          description:
            'Business workflow automation for Gold Coast businesses. We automate enquiries, quotes, invoicing and reporting with AI and integrations. Request a quote.',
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
            'Surfers Paradise',
            'Southport',
            'Broadbeach',
            'Robina',
            'Burleigh Heads',
            'Varsity Lakes',
            'Nerang',
            'Helensvale',
            'Coomera',
            'Coolangatta',
            'Brisbane',
            'Northern NSW',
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
              name: 'Business Workflow Automation Gold Coast',
              item: 'https://chinedigital.com.au/business-workflow-automation-gold-coast/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What is business workflow automation?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Business workflow automation uses software to complete repeatable tasks automatically, such as logging enquiries, sending quotes, creating invoices and following up customers. It reduces manual data entry, speeds up response times and helps tasks happen the same way every time.',
              },
            },
            {
              '@type': 'Question',
              name: 'Which business processes should I automate first?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "Start with tasks that are repetitive, rule-based and frequent, such as enquiry handling, data entry between systems, invoicing, reminders and reporting. We usually recommend automating one or two high-impact workflows first, then expanding once they're working well.",
              },
            },
            {
              '@type': 'Question',
              name: 'How much does workflow automation cost on the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Cost depends on the number of workflows, the systems involved and whether custom software or AI is required. A single integration between two tools is a much smaller project than a custom CRM. After a discovery call, we provide a clear, itemised quote.',
              },
            },
            {
              '@type': 'Question',
              name: 'How long does it take to automate a workflow?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Timelines vary with scope. Simple automations between existing tools can often be set up relatively quickly, while custom software, AI features or multi-system integrations take longer. Your quote includes a timeline for each stage.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you automate the software we already use?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: "In most cases, yes. Many business tools, including CRMs, accounting software, booking systems, email platforms and E-commerce stores, offer APIs or integrations that can be connected. Where a tool has no integration options, we'll recommend alternatives or a custom solution.",
              },
            },
            {
              '@type': 'Question',
              name: 'What is the difference between AI automation and workflow automation?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Workflow automation follows set rules to move information and trigger actions. AI automation adds the ability to understand and generate content, such as reading emails, extracting details from documents or drafting replies. Many of the most useful solutions combine both.',
              },
            },
            {
              '@type': 'Question',
              name: 'Is workflow automation suitable for small businesses?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Small businesses often benefit the most because a few hours saved each week makes a real difference to a small team. Automation can help you handle more work without adding the same amount of admin.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will automation replace my staff?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The goal is to remove repetitive admin, not people. Automation frees your team from data entry and chasing tasks, so they can focus on customers, quality work and growing the business.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you only work with Gold Coast businesses?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Our primary focus is the Gold Coast, Queensland, but we deliver workflow automation, integration and software projects for businesses across Australia.',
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

  const readinessSigns: string[] = [
    'Your team copies the same customer details between your website, inbox, CRM and accounting software.',
    'Website or phone enquiries sit unanswered after hours or over the weekend.',
    'Quotes and proposals are built manually from old documents every time.',
    'Staff spend hours each week chasing unpaid invoices, missing paperwork or job updates.',
    'Reports are compiled by hand from spreadsheets, so you only see the numbers once a month.',
    'Bookings, reminders and confirmations are handled one message at a time.',
    'Every new employee needs to learn a long list of manual workarounds.',
  ];

  const workflowsAutomated: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    featured?: boolean;
    content: React.ReactNode;
  }[] = [
    {
      number: '01',
      icon: Inbox,
      title: 'Lead capture and enquiry management',
      featured: true,
      content: (
        <>
          When someone fills in a form on your website, landing page or Google
          Business Profile, the enquiry can be logged in your CRM, assigned to
          the right team member, answered with an instant acknowledgement and
          followed up automatically if nobody responds. Fast, consistent
          responses help you turn more enquiries into customers. Pair this with
          a high-converting{' '}
          <button
            type="button"
            onClick={() => onNavigate('landing-page-design')}
            className={inlineLinkClass}
          >
            landing page design
          </button>{' '}
          to get the most from every lead.
        </>
      ),
    },
    {
      number: '02',
      icon: ClipboardCheck,
      title: 'Quotes, proposals and job booking',
      featured: true,
      content:
        'We can generate quotes from templates, populate them with customer and pricing details, send them for approval and convert accepted quotes into jobs or bookings, with confirmations and reminders sent along the way.',
    },
    {
      number: '03',
      icon: Receipt,
      title: 'Invoicing, payments and accounting',
      content:
        'Invoices can be created automatically when a job is completed or an order is placed, synced with your accounting software and followed by friendly payment reminders. This reduces double handling and keeps your books up to date.',
    },
    {
      number: '04',
      icon: MessageSquare,
      title: 'Customer communication and follow-ups',
      content:
        "Appointment reminders, onboarding emails, review requests, service reminders and re-engagement messages can all run on schedule, triggered by real events in your business rather than someone's memory.",
    },
    {
      number: '05',
      icon: BarChart3,
      title: 'Reporting and dashboards',
      content:
        'Instead of building reports by hand, we connect your data sources to automated reports and dashboards, so sales, jobs, stock and marketing performance are visible when you need them.',
    },
    {
      number: '06',
      icon: ShoppingBag,
      title: 'E-commerce and order workflows',
      content: (
        <>
          For online stores, we automate order processing, stock updates,
          supplier notifications, shipping updates and customer emails across
          platforms such as Shopify and WooCommerce. Learn more about our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-website-design')}
            className={inlineLinkClass}
          >
            E-commerce website design
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('shopify-website-development')}
            className={inlineLinkClass}
          >
            Shopify website development
          </button>{' '}
          services.
        </>
      ),
    },
    {
      number: '07',
      icon: Users,
      title: 'Internal admin, HR and approvals',
      content:
        'Staff onboarding checklists, leave requests, purchase approvals, document routing and compliance reminders can move through a clear, trackable workflow instead of email threads and sticky notes.',
    },
  ];

  const automationServices: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    featured?: boolean;
    content: React.ReactNode;
  }[] = [
    {
      number: '01',
      icon: FileSpreadsheet,
      title: 'Workflow audit and automation strategy',
      featured: true,
      content:
        'We review how work currently flows through your business, identify bottlenecks and repetitive tasks, and prioritise the automations that will deliver the most value first. You receive a clear, practical plan before any build begins.',
    },
    {
      number: '02',
      icon: Workflow,
      title: 'System integration and API connections',
      featured: true,
      content: (
        <>
          Many workflow problems come from systems that don&apos;t talk to each
          other. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('api-integration')}
            className={inlineLinkClass}
          >
            API integration
          </button>{' '}
          services connect your website, CRM, accounting software, booking
          tools, email platform and E-commerce store, so data is entered once and
          flows where it&apos;s needed. Depending on your requirements, we use
          established automation platforms such as Zapier, Make or Microsoft
          Power Automate, or build custom-coded integrations when off-the-shelf
          connectors aren&apos;t enough.
        </>
      ),
    },
    {
      number: '03',
      icon: Bot,
      title: 'AI-powered workflow automation',
      content: (
        <>
          We build AI into workflows where it saves real time: sorting and
          summarising incoming emails, extracting data from documents, drafting
          responses and qualifying leads. Explore our wider{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-solutions')}
            className={inlineLinkClass}
          >
            AI solutions
          </button>
          , including{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-chatbot-development')}
            className={inlineLinkClass}
          >
            AI chatbot development
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-agent-development')}
            className={inlineLinkClass}
          >
            AI agent development
          </button>{' '}
          and{' '}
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
      number: '04',
      icon: Database,
      title: 'CRM and business management software',
      content: (
        <>
          Sometimes the best automation is a system built around your process.
          We develop{' '}
          <button
            type="button"
            onClick={() => onNavigate('crm-software-development')}
            className={inlineLinkClass}
          >
            CRM software
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-management-software')}
            className={inlineLinkClass}
          >
            business management software
          </button>{' '}
          that centralise customers, jobs, staff and documents, with automation
          built in from day one.
        </>
      ),
    },
    {
      number: '05',
      icon: Code2,
      title: 'Custom software, web apps and mobile apps',
      content: (
        <>
          When your workflow needs more than integrations, our{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-software-development')}
            className={inlineLinkClass}
          >
            custom software development
          </button>{' '}
          team builds secure{' '}
          <button
            type="button"
            onClick={() => onNavigate('web-application-development')}
            className={inlineLinkClass}
          >
            web applications
          </button>
          , customer portals,{' '}
          <button
            type="button"
            onClick={() => onNavigate('mobile-app-development')}
            className={inlineLinkClass}
          >
            mobile apps
          </button>{' '}
          for field staff and scalable{' '}
          <button
            type="button"
            onClick={() => onNavigate('saas-development')}
            className={inlineLinkClass}
          >
            SaaS platforms
          </button>
          . We work with PHP, JavaScript and modern web technologies to create
          software that fits your business, not the other way around.
        </>
      ),
    },
    {
      number: '06',
      icon: Globe,
      title: 'Automation-ready websites',
      content: (
        <>
          Your website is often where a workflow begins. Our{' '}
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
          services create fast, mobile-friendly sites with forms, bookings and
          checkouts that feed straight into your automated systems. Already have
          a site? A{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-redesign')}
            className={inlineLinkClass}
          >
            website redesign
          </button>{' '}
          can connect it to your workflows.
        </>
      ),
    },
  ];

  const industryRows: { sector: string; workflows: string }[] = [
    {
      sector: 'Tradies and construction',
      workflows:
        'enquiry-to-quote workflows, job scheduling, site photos, compliance documents and invoicing.',
    },
    {
      sector: 'Cleaning and removalist businesses',
      workflows:
        'online bookings, recurring job reminders, staff rostering and customer updates.',
    },
    {
      sector: 'Healthcare and allied health',
      workflows:
        'appointment reminders, intake forms and internal admin, with careful handling of sensitive information.',
    },
    {
      sector: 'Real estate',
      workflows:
        'lead routing, property enquiry follow-ups, inspection reminders and vendor reporting.',
    },
    {
      sector: 'Retail and E-commerce',
      workflows:
        'order processing, stock alerts, abandoned cart emails and supplier notifications.',
    },
    {
      sector: 'Restaurants, fitness and tourism',
      workflows:
        'bookings, memberships, confirmations, reviews and seasonal campaigns.',
    },
  ];

  const benefitsList: { num: string; title: string; desc: string }[] = [
    {
      num: '01',
      title: 'Time back for your team',
      desc: 'repetitive admin runs in the background, so staff can focus on customers, sales and skilled work.',
    },
    {
      num: '02',
      title: 'Faster responses',
      desc: 'enquiries are acknowledged and routed straight away, including after hours.',
    },
    {
      num: '03',
      title: 'Fewer errors',
      desc: 'data entered once and synced automatically means less retyping and fewer mistakes.',
    },
    {
      num: '04',
      title: 'Consistent customer experience',
      desc: 'every customer receives the same confirmations, reminders and follow-ups.',
    },
    {
      num: '05',
      title: 'Better visibility',
      desc: 'live reports and dashboards show what is happening across the business.',
    },
    {
      num: '06',
      title: 'Room to grow',
      desc: 'automated systems handle more volume without the same increase in admin workload.',
    },
  ];

  const processSteps: {
    step: string;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      step: '01',
      title: 'Discovery call',
      desc: 'we learn about your business, goals, current tools and the tasks that take up the most time.',
    },
    {
      step: '02',
      title: 'Workflow mapping',
      desc: 'we document how each process works today, step by step, and identify what can be automated, simplified or removed.',
    },
    {
      step: '03',
      title: 'Plan and quote',
      desc: 'you receive a clear scope covering the recommended automations, tools, integrations, timeline and cost.',
    },
    {
      step: '04',
      title: 'Build and integrate',
      desc: 'we configure the automations, connect your systems and develop any custom software or AI components.',
    },
    {
      step: '05',
      title: 'Test and train',
      desc: 'every workflow is tested with real scenarios, and your team is shown how it works and what to do when exceptions occur.',
    },
    {
      step: '06',
      title: 'Launch, monitor and improve',
      desc: (
        <>
          after go-live, we monitor performance and refine workflows as your
          business changes. Ongoing support is available through our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            website maintenance and support
          </button>{' '}
          services.
        </>
      ),
    },
  ];

  const whyChinePoints: { num: string; title: string; desc: string }[] = [
    {
      num: '01',
      title: 'Local and accessible',
      desc: "we're a Gold Coast agency, established in 2017, so you can speak with the people building your systems.",
    },
    {
      num: '02',
      title: 'One team, end to end',
      desc: 'web design, development, SEO, AI, E-commerce, custom software and mobile apps under one roof, so your automations connect cleanly with your website and marketing.',
    },
    {
      num: '03',
      title: 'Built around your business',
      desc: 'we design workflows around how you actually operate, not around the limits of a single tool.',
    },
    {
      num: '04',
      title: 'Practical AI, not hype',
      desc: 'we recommend AI only where it saves time or improves service, and keep people in control of important decisions.',
    },
    {
      num: '05',
      title: 'Clear communication',
      desc: "plain-English explanations, documented workflows and no lock-in to tools you don't need.",
    },
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'What is business workflow automation?',
      a: 'Business workflow automation uses software to complete repeatable tasks automatically, such as logging enquiries, sending quotes, creating invoices and following up customers. It reduces manual data entry, speeds up response times and helps tasks happen the same way every time.',
    },
    {
      q: 'Which business processes should I automate first?',
      a: "Start with tasks that are repetitive, rule-based and frequent, such as enquiry handling, data entry between systems, invoicing, reminders and reporting. We usually recommend automating one or two high-impact workflows first, then expanding once they're working well.",
    },
    {
      q: 'How much does workflow automation cost on the Gold Coast?',
      a: (
        <>
          Cost depends on the number of workflows, the systems involved and
          whether custom software or AI is required. A single integration
          between two tools is a much smaller project than a custom CRM. After a
          discovery call, we provide a clear, itemised quote.{' '}
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={inlineLinkClass}
          >
            Request a quote
          </button>{' '}
          to get started.
        </>
      ),
    },
    {
      q: 'How long does it take to automate a workflow?',
      a: 'Timelines vary with scope. Simple automations between existing tools can often be set up relatively quickly, while custom software, AI features or multi-system integrations take longer. Your quote includes a timeline for each stage.',
    },
    {
      q: 'Can you automate the software we already use?',
      a: "In most cases, yes. Many business tools, including CRMs, accounting software, booking systems, email platforms and E-commerce stores, offer APIs or integrations that can be connected. Where a tool has no integration options, we'll recommend alternatives or a custom solution.",
    },
    {
      q: 'What is the difference between AI automation and workflow automation?',
      a: 'Workflow automation follows set rules to move information and trigger actions. AI automation adds the ability to understand and generate content, such as reading emails, extracting details from documents or drafting replies. Many of the most useful solutions combine both.',
    },
    {
      q: 'Is workflow automation suitable for small businesses?',
      a: 'Yes. Small businesses often benefit the most because a few hours saved each week makes a real difference to a small team. Automation can help you handle more work without adding the same amount of admin.',
    },
    {
      q: 'Will automation replace my staff?',
      a: 'The goal is to remove repetitive admin, not people. Automation frees your team from data entry and chasing tasks, so they can focus on customers, quality work and growing the business.',
    },
    {
      q: 'Do you only work with Gold Coast businesses?',
      a: (
        <>
          Our primary focus is the Gold Coast, Queensland, but we deliver
          workflow automation, integration and software projects for businesses
          across Australia. For more answers, visit our{' '}
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={inlineLinkClass}
          >
            FAQs page
          </button>{' '}
          or our{' '}
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className={inlineLinkClass}
          >
            blog
          </button>
          .
        </>
      ),
    },
  ];

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. HERO FEATURE BAND WITH BACKDROP IMAGE & SOLID DUAL-COLOR H2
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
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-[1.12]">
                <span className="text-white">
                  Workflow Automation, AI Automation and System Integration
                  Services{' '}
                </span>
                <span className="text-[#38BDF8]">
                  on the Gold Coast and Across Australia
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Chine Digital is a Gold Coast digital agency, established in
                2017, that designs and builds business workflow automation for
                small and medium-sized businesses. We map how work moves through
                your business today, find the manual steps that slow you down,
                and replace them with reliable automated workflows, AI tools and
                connected software. Whether you&apos;re a tradie in Southport, a
                clinic in Robina or an online store shipping Australia-wide, we
                build automation around the way your business actually runs.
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
                    src={heroWorkflowImg}
                    alt="Business Workflow Automation Gold Coast workstation overlooking the coastline with automated enquiry, CRM, quoting and invoicing stages"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center border border-white/10">
                    <Workflow className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WHAT IS BUSINESS WORKFLOW AUTOMATION? (SPLIT + 2 H3 CARDS)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-12`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!pipelineImgFailed ? (
                  <img
                    src={pipelineArchImg}
                    alt="Connected automated business workflow software pipeline linking website forms, CRM database, automated rules and live reporting dashboard"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setPipelineImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Cpu className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">What Is Business </span>
                <span className="text-[#38BDF8]">Workflow Automation?</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Business workflow automation is the use of software to complete
                repeatable business tasks automatically, triggered by events or
                rules rather than done by hand. A typical automated workflow
                captures information once, such as a website enquiry, then
                routes it to the right person, updates your CRM, replies to the
                customer and creates follow-up tasks without anyone retyping
                data.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                For most Gold Coast small businesses, the biggest wins come from
                the everyday jobs that eat into the week: answering enquiries,
                preparing quotes, booking jobs, sending invoices, chasing
                payments and pulling together reports. Each one is simple on its
                own. Together, they can take hours of staff time and create room
                for mistakes, missed leads and slow responses.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="nexus-card rounded-3xl p-7 sm:p-9 border border-[#38BDF8]/25 space-y-3.5">
              <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                Workflow automation vs business process automation
              </h3>
              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                The two terms are often used interchangeably. Workflow
                automation usually describes automating a specific sequence of
                steps, such as &ldquo;new enquiry &rarr; CRM record &rarr; email
                reply &rarr; sales task&rdquo;. Business process automation
                (BPA) is the broader practice of redesigning and automating
                whole processes across departments and systems. We work at both
                levels: quick, focused workflows that pay off early, and larger
                process automation projects that connect your entire operation.
              </p>
            </div>

            <div className="nexus-card rounded-3xl p-7 sm:p-9 border border-[#38BDF8]/25 space-y-3.5">
              <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                Where AI fits into workflow automation
              </h3>
              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Traditional automation follows fixed rules: if this happens, do
                that. AI-powered workflow automation adds the ability to handle
                less structured information, such as reading an email to work
                out what the customer wants, extracting details from a PDF
                invoice, drafting a reply for staff to approve or answering
                common questions through a chatbot. We combine rule-based
                automation with practical{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-automation')}
                  className={inlineLinkClass}
                >
                  AI automation
                </button>{' '}
                where it genuinely adds value, and keep a person in the loop for
                decisions that need human judgement.
              </p>
              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                The Australian Government&apos;s{' '}
                <a
                  href="https://business.gov.au/online/digital-tools-and-software"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>business.gov.au guide to digital tools</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>{' '}
                recommends that businesses choose digital tools that support
                clear business goals. That is exactly how we approach
                automation: start with the outcome you want, then choose the
                technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. SIGNS YOUR GOLD COAST BUSINESS IS READY FOR WORKFLOW AUTOMATION
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">
                  Signs Your Gold Coast Business{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Is Ready for Workflow Automation
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                You don&apos;t need to be a large company to benefit from
                automation. If any of these sound familiar, there is likely time
                and money to win back:
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="nexus-card rounded-3xl p-6 sm:p-8 border border-[#38BDF8]/25">
                <ul className="divide-y divide-white/10">
                  {readinessSigns.map((sign, index) => (
                    <li
                      key={sign}
                      className="py-5 first:pt-1 last:pb-1 flex items-start gap-4"
                    >
                      <span className="w-8 h-8 rounded-xl bg-[#0D162C] border border-[#38BDF8]/30 flex items-center justify-center shrink-0 mt-0.5">
                        <AlertTriangle className="w-4 h-4 text-[#38BDF8]" />
                      </span>
                      <div className="space-y-1">
                        <span className="font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
                          0{index + 1}
                        </span>
                        <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                          {sign}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. BUSINESS WORKFLOWS WE AUTOMATE (CENTERED 7-CARD GRID)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Business Workflows </span>
              <span className="text-[#38BDF8]">We Automate</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-3xl mx-auto">
              Every business is different, so we start with your workflows
              rather than a one-size-fits-all template. These are some of the
              most common areas we automate for small and medium businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {workflowsAutomated.map((item, idx) => {
              const Icon = item.icon;
              const colSpanClass =
                idx < 6
                  ? 'lg:col-span-2'
                  : 'md:col-span-2 lg:col-span-4 lg:col-start-2';
              return (
                <article
                  key={item.number}
                  className={`${colSpanClass} ${
                    item.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-7 sm:p-8 flex flex-col items-center justify-start text-center gap-5 relative overflow-hidden`}
                >
                  {item.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                    />
                  )}

                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
                    {item.number}
                  </span>

                  <div className="flex flex-col items-center space-y-4">
                    <div
                      className={
                        item.featured
                          ? 'nexus-icon-box nexus-icon-box-active'
                          : 'nexus-icon-box'
                      }
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#A8B3C7] leading-relaxed">
                      {item.content}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. OUR BUSINESS WORKFLOW AUTOMATION SERVICES (PHOTO BAND + 6 CARDS)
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

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Our Business Workflow </span>
              <span className="text-[#38BDF8]">Automation Services</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-3xl mx-auto">
              As a full-service digital agency, we can design, build and support
              the complete automation stack, from the website form that captures
              a lead to the software that manages the job. That means one local
              team accountable for the whole workflow, rather than several
              providers pointing at each other.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {automationServices.map((service) => {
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

                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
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
          6. WORKFLOW AUTOMATION FOR GOLD COAST INDUSTRIES
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Workflow Automation for </span>
              <span className="text-[#38BDF8]">Gold Coast Industries</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Automation looks different in every industry. We tailor workflows
              to how your sector operates, including:
            </p>
          </div>

          <div className="max-w-5xl mx-auto nexus-card rounded-3xl border border-[#38BDF8]/30 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[560px]">
                <tbody className="divide-y divide-white/10 text-sm sm:text-base">
                  {industryRows.map((row) => (
                    <tr
                      key={row.sector}
                      className="hover:bg-white/[0.03] transition-colors"
                    >
                      <td className="py-5 px-6 sm:px-8 font-bold text-white w-1/3 align-top">
                        {row.sector}:
                      </td>
                      <td className="py-5 px-6 sm:px-8 text-[#CBD5E1] leading-relaxed">
                        {row.workflows}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-center text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-3xl mx-auto">
            Don&apos;t see your industry? View all the{' '}
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className={inlineLinkClass}
            >
              industries we work with
            </button>{' '}
            or simply tell us how your business runs.
          </p>
        </div>
      </section>

      {/* =====================================================================
          7. BENEFITS OF AUTOMATING YOUR BUSINESS WORKFLOWS
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Benefits of Automating Your </span>
              <span className="text-[#38BDF8]">Business Workflows</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefitsList.map((benefit) => (
              <div
                key={benefit.num}
                className="nexus-card rounded-3xl p-7 border border-[#38BDF8]/20 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <CheckCircle2 className="w-5 h-5 text-[#38BDF8]" />
                  <span className="font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
                    {benefit.num}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <strong className="text-white font-bold">
                    {benefit.title}:
                  </strong>{' '}
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. OUR WORKFLOW AUTOMATION PROCESS (6-STAGE TIMELINE GRID)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Our Workflow </span>
              <span className="text-[#38BDF8]">Automation Process</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              We keep automation projects practical, transparent and focused on
              outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {processSteps.map((stage) => (
              <div
                key={stage.step}
                className="relative nexus-card rounded-2xl p-6 sm:p-7 flex flex-col items-center text-center gap-4"
              >
                <div className="relative z-10 w-10 h-10 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] text-white font-mono text-xs font-bold tabular-nums flex items-center justify-center shadow-md shadow-[#0866FF]/30">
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
      </section>

      {/* =====================================================================
          9. SECURE, PRIVACY-AWARE AUTOMATION (SPLIT + BESPOKE TEAM IMAGE)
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

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Secure, </span>
                <span className="text-[#38BDF8]">
                  Privacy-Aware Automation
                </span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Automation often moves customer and business data between
                systems, so security is built into every workflow we design. We
                use secure connections, limit system access to what each
                workflow needs, and document where your data flows. We also
                encourage clients to follow the{' '}
                <a
                  href="https://www.cyber.gov.au/business-government/asds-cyber-security-frameworks/small-business-cyber-security-guide"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>
                    Australian Cyber Security Centre&apos;s small business cyber
                    security guidance
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>
                , such as turning on multi-factor authentication, and to check
                their obligations under the{' '}
                <a
                  href="https://www.oaic.gov.au/privacy/australian-privacy-principles"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>Australian Privacy Principles</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>{' '}
                when handling personal information.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!teamImgFailed ? (
                  <img
                    src={mappingTeamImg}
                    alt="Gold Coast workflow automation engineers reviewing mapped system integrations, API security and multi-factor access controls"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setTeamImgFailed(true)}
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
          10. WHY GOLD COAST BUSINESSES CHOOSE CHINE DIGITAL (STICKY + LIST)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Why Gold Coast Businesses </span>
                <span className="text-[#38BDF8]">Choose Chine Digital</span>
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
                    <div className="sm:col-span-2 font-mono text-sm font-semibold text-[#38BDF8] tabular-nums">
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
                  onClick={() => onNavigate('portfolio')}
                  className={inlineLinkClass}
                >
                  case studies
                </button>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          11. ACROSS THE GOLD COAST & GROW FURTHER WITH CONNECTED SERVICES
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            <div className="nexus-card rounded-3xl p-8 sm:p-10 border border-[#38BDF8]/25 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
                <span className="text-white">Workflow Automation Across </span>
                <span className="text-[#38BDF8]">
                  the Gold Coast and Australia
                </span>
              </h2>
              <div className="h-[3px] w-14 rounded-full bg-[#38BDF8]" />
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                We work with businesses throughout the Gold Coast, including
                Surfers Paradise, Southport, Broadbeach, Robina, Burleigh Heads,
                Varsity Lakes, Nerang, Helensvale, Coomera and Coolangatta.
                Local clients can meet with us in person to map their workflows.
              </p>
              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Because automation, integration and software projects can be
                delivered remotely, we also support businesses in Brisbane,
                Northern NSW and across Australia. Wherever you&apos;re based,
                you&apos;ll get the same process, communication and support.
              </p>
            </div>

            <div className="nexus-card rounded-3xl p-8 sm:p-10 border border-[#38BDF8]/25 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
                <span className="text-white">Grow Further with </span>
                <span className="text-[#38BDF8]">
                  Connected Digital Services
                </span>
              </h2>
              <div className="h-[3px] w-14 rounded-full bg-[#38BDF8]" />
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                Automation works best alongside a strong online presence. Once
                your workflows are handling enquiries efficiently, our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('seo')}
                  className={inlineLinkClass}
                >
                  SEO Gold Coast
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('local-seo')}
                  className={inlineLinkClass}
                >
                  local SEO
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('google-business-profile')}
                  className={inlineLinkClass}
                >
                  Google Business Profile optimisation
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-search-optimisation')}
                  className={inlineLinkClass}
                >
                  AI search optimisation
                </button>{' '}
                services help bring more of those enquiries in. We also offer{' '}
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
                , with leads flowing straight into your automated systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          12. BUSINESS WORKFLOW AUTOMATION FAQS (9-ITEM ACCORDION)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Business Workflow </span>
                <span className="text-[#38BDF8]">Automation FAQs</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'bg-[#0D162C]/90 border-[#38BDF8]/45'
                        : 'bg-[#090F20]/70 border-white/10 hover:border-[#38BDF8]/30'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                        {faq.q}
                      </h3>
                      <span className="w-8 h-8 rounded-lg bg-[#060A17] border border-white/15 flex items-center justify-center shrink-0 text-[#38BDF8]">
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-0 text-sm sm:text-base text-[#CBD5E1] leading-relaxed border-t border-white/5">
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
          13. FINAL CTA BAND (READY TO AUTOMATE YOUR BUSINESS WORKFLOWS?)
      ===================================================================== */}
      <section className="pt-4">
        <div className={SITE_CONTAINER}>
          <div className="sb-photo-band relative rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#050814]">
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
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#050814]/92 via-[#091229]/86 to-[#050814]/94"
            />

            <div className="relative z-10 px-6 py-14 sm:px-12 sm:py-16 lg:py-20 text-center max-w-4xl mx-auto space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-tight">
                <span className="text-white">Ready to Automate Your </span>
                <span className="text-[#38BDF8]">Business Workflows?</span>
              </h2>

              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl mx-auto">
                Tell us which tasks are slowing your business down, and
                we&apos;ll show you what can be automated, how it would work and
                what it would involve. No jargon, just a practical plan for your
                business.
              </p>

              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                Call:{' '}
                <a
                  href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                  className="text-white hover:text-[#38BDF8] font-semibold transition-colors inline-flex items-center gap-1"
                >
                  <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>{BRAND_INFO.phone}</span>
                </a>{' '}
                · Email:{' '}
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="text-[#38BDF8] hover:text-[#18C8FF] font-semibold transition-colors inline-flex items-center gap-1"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{BRAND_INFO.email}</span>
                </a>
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all cursor-pointer"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-7 py-3.5 rounded-xl bg-[#0D162C]/85 border border-[#38BDF8]/40 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors cursor-pointer"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
