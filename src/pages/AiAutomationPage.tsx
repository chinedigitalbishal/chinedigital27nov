import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Compass,
  Cpu,
  ExternalLink,
  GitBranch,
  Globe,
  Inbox,
  Layers,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Workflow,
  Wrench,
} from 'lucide-react';
import { PageRoute } from '../types';
import { BRAND_INFO } from '../data/chineContent';
import automationHeroImg from '../assets/images/ai_automation_hero_workflows_1795173471296.webp';
import gcTeamImg from '../assets/images/ai_automation_gc_team_1795173463936.webp';
import oversightControlImg from '../assets/images/ai_automation_oversight_control_1795173462983.webp';
import goldCoastBgImg from '../assets/images/sb_goldcoast_studio_bg_1795092015111.webp';
import techBackdropImg from '../assets/images/wdv_tech_backdrop_1795169813345.webp';

interface AiAutomationPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx (max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8)
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';

export const AiAutomationPage: React.FC<AiAutomationPageProps> = ({
  onNavigate,
  onOpenEstimator,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [teamImgFailed, setTeamImgFailed] = useState(false);
  const [oversightImgFailed, setOversightImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inject Schema.org JSON-LD (Service, BreadcrumbList, FAQPage) for AI Automation Gold Coast
  useEffect(() => {
    const scriptId = 'ai-automation-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/ai-automation/#service',
          name: 'AI Automation Gold Coast',
          alternateName: [
            'AI automation Gold Coast',
            'Business AI Automation Gold Coast',
            'Business Workflow Automation Gold Coast',
            'CRM and Business System Integration Gold Coast',
            'AI Chatbots and Business Assistants Gold Coast',
          ],
          serviceType: 'AI Automation & Business Workflow Integration',
          url: 'https://chinedigital.com.au/ai-automation/',
          description:
            'Simplify repetitive work with AI automation on the Gold Coast. Chine Digital connects your website, CRM and business systems. Discuss your project today.',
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
            'Nerang',
            'Burleigh Heads',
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
              name: 'AI Automation Gold Coast',
              item: 'https://chinedigital.com.au/ai-automation/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Is AI automation suitable for small businesses?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, when it addresses a clear operational need. Small businesses can start with one recurring task rather than introducing a large system. The likely benefit should be considered against setup costs, subscriptions and ongoing management.',
              },
            },
            {
              '@type': 'Question',
              name: 'How much does AI automation cost?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Costs depend on the number of workflows, integration requirements, data preparation and level of custom development. Third-party software and AI usage may create ongoing charges. Contact us with your current process so we can discuss an appropriate scope and quote.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you work with our existing website and CRM?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We assess your existing platforms first. Integration may be possible through APIs, supported connectors or custom development. Compatibility depends on the software, account permissions and available features; some systems have limitations that affect the proposed workflow.',
              },
            },
            {
              '@type': 'Question',
              name: 'How long does implementation take?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Timeframes depend on complexity, access to systems, data quality and testing requirements. A focused workflow generally involves less work than a solution connecting several departments. We discuss the delivery stages after reviewing your requirements.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will AI replace our staff?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Our focus is helping staff manage repetitive work and access useful information. People remain important for customer relationships, unusual situations and decisions requiring judgement. The workflow should make responsibilities clearer and give your team appropriate oversight.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do you provide AI automation outside the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Chine Digital is based on the Gold Coast, Queensland, and serves businesses Australia-wide. We can discuss your requirements remotely and plan collaboration around the people and systems involved.',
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

  const automationServices: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    titleWhite: string;
    titleAccent: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      number: '01',
      icon: Inbox,
      titleWhite: 'Enquiry Management and ',
      titleAccent: 'Lead Follow-Up',
      paragraphs: [
        'A useful automation process starts when someone contacts your business. We can help connect website forms with your customer management tools, organise enquiry details and notify the appropriate person.',
        'Depending on your requirements, workflows can also create follow-up tasks, flag incomplete information and prepare response drafts.',
        'This gives your team a clearer view of new opportunities and what needs attention. Customer-facing messages can include approval steps where accuracy, pricing or individual circumstances require a person’s judgement.',
      ],
    },
    {
      number: '02',
      icon: Workflow,
      titleWhite: 'Business Workflow ',
      titleAccent: 'Automation',
      paragraphs: [
        <>
          Repeated administrative tasks can become difficult to manage as your
          business grows. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-workflow-automation')}
            className={inlineLinkClass}
          >
            business workflow automation
          </button>{' '}
          services focus on connecting those tasks into a consistent process.
        </>,
        'Potential applications include customer onboarding, internal notifications, task allocation, document routing and progress updates.',
        'We consider what starts each workflow, which information it needs, who approves the next step and what happens if something goes wrong. Clear rules help make automation easier to understand and maintain.',
      ],
    },
    {
      number: '03',
      icon: Bot,
      titleWhite: 'AI Chatbots and ',
      titleAccent: 'Business Assistants',
      paragraphs: [
        'An AI chatbot can help visitors find service information, ask initial questions and understand how to contact your team. An internal assistant can help staff locate approved information or prepare routine documents.',
        <>
          Through{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-chatbot-development')}
            className={inlineLinkClass}
          >
            AI chatbot development
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-business-assistants')}
            className={inlineLinkClass}
          >
            AI business assistants
          </button>
          , we can explore solutions based on your business content and defined
          responsibilities.
        </>,
        'Useful assistants need clear boundaries. They should direct uncertain questions to a person and avoid presenting unsupported answers as confirmed business information.',
      ],
    },
    {
      number: '04',
      icon: GitBranch,
      titleWhite: 'CRM and Business ',
      titleAccent: 'System Integration',
      paragraphs: [
        'Automation becomes more useful when your systems can exchange the right information. We assess how your website, CRM, online store and operational tools could work together.',
        <>
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('api-integration')}
            className={inlineLinkClass}
          >
            API integration
          </button>{' '}
          services support connections between compatible platforms. Where your
          requirements extend beyond existing software,{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-software-development')}
            className={inlineLinkClass}
          >
            custom software development
          </button>{' '}
          may provide a more suitable foundation.
        </>,
        'Integration possibilities depend on the platforms involved, available APIs, access permissions and subscription limitations. We assess these factors before recommending a solution.',
      ],
    },
    {
      number: '05',
      icon: ShoppingBag,
      titleWhite: 'E-commerce and ',
      titleAccent: 'Reporting Workflows',
      paragraphs: [
        'Online stores often involve repetitive work across customer enquiries, order information, product updates and internal reporting.',
        'AI-assisted workflows can help organise support requests, summarise recurring questions and prepare information for review. Connected systems can also reduce repeated data entry between your store and business tools.',
        <>
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-ecommerce-development')}
            className={inlineLinkClass}
          >
            E-commerce website development
          </button>{' '}
          capabilities allow us to consider automation alongside the buying
          experience. Any workflow involving refunds, order changes or customer
          commitments needs clearly defined approval rules.
        </>,
      ],
    },
  ];

  const approachSteps: {
    id: string;
    icon: React.ComponentType<{ className?: string }>;
    headingWhite: string;
    headingAccent: string;
    body: string;
  }[] = [
    {
      id: 'step-1',
      icon: Search,
      headingWhite: '1. Understand the ',
      headingAccent: 'Current Process',
      body: 'We begin by discussing what your team does, which tools you use and where delays or repeated work occur. Understanding the existing process helps establish whether automation is worthwhile.',
    },
    {
      id: 'step-2',
      icon: Compass,
      headingWhite: '2. Define the Scope and ',
      headingAccent: 'Success Measures',
      body: 'We identify a manageable starting point and agree on what improvement should look like. Measures might include less manual data entry, faster internal routing or fewer incomplete customer records.',
    },
    {
      id: 'step-3',
      icon: GitBranch,
      headingWhite: '3. Design the Workflow and ',
      headingAccent: 'Connections',
      body: 'We plan how information moves, where AI adds value and which decisions remain with your team. Platform compatibility, permissions, exception handling and ongoing costs form part of this discussion.',
    },
    {
      id: 'step-4',
      icon: Wrench,
      headingWhite: '4. Build and ',
      headingAccent: 'Test',
      body: 'Testing should cover ordinary requests as well as missing information, duplicate submissions and connection failures. AI-generated outputs need evaluation against realistic examples before they become part of everyday operations.',
    },
    {
      id: 'step-5',
      icon: Sparkles,
      headingWhite: '5. Launch and ',
      headingAccent: 'Review',
      body: 'A controlled rollout gives your team an opportunity to assess the workflow in practice. We can discuss documentation, staff guidance and ongoing support as part of the project scope.',
    },
  ];

  const faqs: { question: string; answer: React.ReactNode }[] = [
    {
      question: 'Is AI automation suitable for small businesses?',
      answer:
        'Yes, when it addresses a clear operational need. Small businesses can start with one recurring task rather than introducing a large system. The likely benefit should be considered against setup costs, subscriptions and ongoing management.',
    },
    {
      question: 'How much does AI automation cost?',
      answer: (
        <>
          Costs depend on the number of workflows, integration requirements,
          data preparation and level of custom development. Third-party software
          and AI usage may create ongoing charges.{' '}
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className={inlineLinkClass}
          >
            Contact us
          </button>{' '}
          with your current process so we can discuss an appropriate scope and
          quote.
        </>
      ),
    },
    {
      question: 'Can you work with our existing website and CRM?',
      answer:
        'We assess your existing platforms first. Integration may be possible through APIs, supported connectors or custom development. Compatibility depends on the software, account permissions and available features; some systems have limitations that affect the proposed workflow.',
    },
    {
      question: 'How long does implementation take?',
      answer:
        'Timeframes depend on complexity, access to systems, data quality and testing requirements. A focused workflow generally involves less work than a solution connecting several departments. We discuss the delivery stages after reviewing your requirements.',
    },
    {
      question: 'Will AI replace our staff?',
      answer:
        'Our focus is helping staff manage repetitive work and access useful information. People remain important for customer relationships, unusual situations and decisions requiring judgement. The workflow should make responsibilities clearer and give your team appropriate oversight.',
    },
    {
      question: 'Do you provide AI automation outside the Gold Coast?',
      answer:
        'Yes. Chine Digital is based on the Gold Coast, Queensland, and serves businesses Australia-wide. We can discuss your requirements remotely and plan collaboration around the people and systems involved.',
    },
  ];

  return (
    <div className="relative z-10 overflow-x-clip">
      {/* =====================================================================
          SECTION 1: PRACTICAL AI AUTOMATION FOR GOLD COAST BUSINESSES
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
                <Cpu className="w-4 h-4" />
                <span>Gold Coast · Australia-Wide</span>
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Practical AI Automation </span>
                <span className="text-[#38BDF8]">
                  for Gold Coast Businesses
                </span>
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Running a business often means moving information between
                  emails, spreadsheets, websites and customer management
                  systems. When these tools operate separately, your team spends
                  valuable time copying details, checking progress and chasing
                  updates.
                </p>
                <p>
                  Chine Digital’s AI automation services focus on these everyday
                  challenges. We help identify where automation could reduce
                  manual handling, improve consistency and support a smoother
                  customer experience.
                </p>
                <p>
                  You might need a better way to manage website enquiries,
                  prepare follow-up messages or organise information for your
                  team. We start with the business problem, then consider the
                  technology that fits.
                </p>
                <p className="text-white font-medium border-l-2 border-[#38BDF8] pl-4">
                  The aim is practical improvement: fewer unnecessary steps,
                  clearer responsibilities and systems that support the way your
                  business works.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5 shadow-2xl shadow-[#0866FF]/15">
                {!heroImgFailed ? (
                  <img
                    src={automationHeroImg}
                    alt="Connected AI workflow automation workstation linking website forms, CRM sync and human approval on the Gold Coast"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#091224] flex items-center justify-center">
                    <Workflow className="w-14 h-14 text-[#38BDF8]/70" />
                  </div>
                )}

                <div className="mt-2.5 px-4 py-2.5 rounded-2xl bg-[#070E1F]/90 border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-white font-['Space_Grotesk']">
                    Connected Enquiries · CRM Sync · Human Approval
                  </span>
                  <span className="text-[#38BDF8] font-mono">
                    Chine Digital · Est. 2017
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: WHAT IS AI AUTOMATION?
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10 bg-[#070D1D]/55">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#0D162C] p-2.5 shadow-2xl shadow-black/40">
                {!teamImgFailed ? (
                  <img
                    src={gcTeamImg}
                    alt="Gold Coast digital agency specialists mapping enquiry routing and CRM automation pathways"
                    onError={() => setTeamImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#091224] flex items-center justify-center">
                    <Sparkles className="w-14 h-14 text-[#38BDF8]/70" />
                  </div>
                )}

                <div className="mt-2.5 px-4 py-2.5 rounded-2xl bg-[#070E1F]/90 border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-white font-['Space_Grotesk']">
                    Rules-Based Workflows + AI Understanding
                  </span>
                  <span className="text-[#38BDF8] font-mono">
                    Gold Coast Team
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
                <Sparkles className="w-4 h-4" />
                <span>AI + Connected Software</span>
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">What Is </span>
                <span className="text-[#38BDF8]">AI Automation?</span>
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  AI automation combines artificial intelligence with connected
                  software to perform tasks within a defined business process.
                  AI can help interpret written enquiries, categorise
                  information or prepare draft responses, while workflow
                  automation moves information between systems.
                </p>
                <p>
                  For example, a website enquiry could be summarised, assigned
                  to the appropriate team member and added to your customer
                  database. A draft acknowledgement could then be prepared for
                  review.
                </p>
                <p>
                  Traditional automation follows predefined rules. AI adds the
                  ability to work with less structured information, such as
                  emails and documents. Both approaches have a place, and
                  straightforward tasks may only need rules-based automation.
                </p>
                <p>
                  Our broader{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-solutions')}
                    className={inlineLinkClass}
                  >
                    AI solutions
                  </button>{' '}
                  can help you explore which approach suits your requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: AI AUTOMATION SERVICES BUILT AROUND YOUR BUSINESS
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
              <Layers className="w-4 h-4" />
              <span>Tailored Capabilities</span>
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">AI Automation Services </span>
              <span className="text-[#38BDF8]">Built Around Your Business</span>
            </h2>
            <div className="nexus-title-line" />
          </div>

          {/* Balanced 5-card centered grid: 3 across top, 2 centered bottom on desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {automationServices.map((service, index) => {
              const Icon = service.icon;
              const colSpanClass =
                index < 3
                  ? 'lg:col-span-2'
                  : index === 3
                    ? 'lg:col-span-3'
                    : 'md:col-span-2 lg:col-span-3';
              return (
                <article
                  key={service.number}
                  className={`${colSpanClass} nexus-card p-7 sm:p-8 rounded-3xl border border-white/10 hover:border-[#38BDF8]/45 transition-all duration-300 flex flex-col space-y-5`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8] shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-bold tracking-widest text-[#38BDF8]/80 px-3 py-1 rounded-full bg-[#060C1D] border border-[#38BDF8]/25">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk'] leading-snug">
                    <span className="text-white">{service.titleWhite}</span>
                    <span className="text-[#38BDF8]">
                      {service.titleAccent}
                    </span>
                  </h3>

                  <div className="space-y-3.5 text-sm text-[#CBD5E1] leading-relaxed">
                    {service.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: WHERE COULD AUTOMATION HELP YOUR BUSINESS?
      ====================================================================== */}
      <section className="sb-photo-band relative py-16 sm:py-20 lg:py-24 border-t border-white/10 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src={goldCoastBgImg}
            alt=""
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#040917]/95 via-[#07142D]/92 to-[#040917]/96" />
        </div>

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="max-w-5xl mx-auto space-y-8">
            {/* Heading & Opening Paragraph (P1) */}
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
                <MapPin className="w-4 h-4" />
                <span>Gold Coast &amp; Australia-Wide</span>
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Where Could Automation </span>
                <span className="text-[#38BDF8]">Help Your Business?</span>
              </h2>
              <div className="nexus-title-line" />

              <p className="pt-2 text-base sm:text-lg text-[#E2E8F0] leading-relaxed">
                The best starting point is usually a recurring task with a clear
                purpose and a visible administrative burden.
              </p>
            </div>

            {/* Industry Applications (P2 & P3 in exact order) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-7 sm:p-8 rounded-3xl bg-[#09132A]/85 border border-[#38BDF8]/25 backdrop-blur-md space-y-4">
                <div className="w-11 h-11 rounded-2xl bg-[#0866FF]/20 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                  <Wrench className="w-5 h-5" />
                </div>
                <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                  For a trade business, that might mean organising incoming job
                  enquiries before a team member calls the customer. For a
                  cleaning company, it could involve collecting quote
                  information and creating follow-up tasks.
                </p>
              </div>

              <div className="p-7 sm:p-8 rounded-3xl bg-[#09132A]/85 border border-[#38BDF8]/25 backdrop-blur-md space-y-4">
                <div className="w-11 h-11 rounded-2xl bg-[#0866FF]/20 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                  <Compass className="w-5 h-5" />
                </div>
                <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                  A real estate business might need enquiry routing, while a
                  retailer may benefit from more consistent support request
                  handling. A tourism operator could explore booking enquiry
                  summaries and internal notifications.
                </p>
              </div>
            </div>

            {/* Context Note (P4) & Gold Coast Service Coverage (P5) in exact order */}
            <div className="space-y-4">
              <div className="p-6 sm:p-7 rounded-2xl bg-[#071024]/85 border border-white/15 border-l-4 border-l-[#38BDF8] backdrop-blur-md">
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  These are potential applications, not claims about completed
                  client projects. The right solution depends on your workflow,
                  information quality and available systems.
                </p>
              </div>

              <div className="p-6 sm:p-7 rounded-3xl bg-[#0A1733]/90 border border-[#38BDF8]/35 backdrop-blur-md flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#38BDF8]/15 border border-[#38BDF8]/35 flex items-center justify-center text-[#38BDF8] shrink-0 mt-0.5">
                  <Globe className="w-5 h-5" />
                </div>
                <p className="text-sm sm:text-base text-white leading-relaxed">
                  We support businesses across Southport, Surfers Paradise,
                  Broadbeach, Robina, Nerang, Burleigh Heads and surrounding
                  Gold Coast areas, alongside clients throughout Australia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: OUR APPROACH TO AI AUTOMATION
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
              <Workflow className="w-4 h-4" />
              <span>Structured Delivery</span>
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">Our Approach </span>
              <span className="text-[#38BDF8]">to AI Automation</span>
            </h2>
            <div className="nexus-title-line" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {approachSteps.map((item, idx) => {
              const StepIcon = item.icon;
              const colSpanClass =
                idx < 3
                  ? 'lg:col-span-2'
                  : idx === 3
                    ? 'lg:col-span-3'
                    : 'md:col-span-2 lg:col-span-3';
              return (
                <div
                  key={item.id}
                  className={`${colSpanClass} nexus-card p-7 sm:p-8 rounded-3xl border border-white/10 hover:border-[#38BDF8]/40 transition-colors space-y-4`}
                >
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 text-[#38BDF8]">
                    <StepIcon className="w-5 h-5" />
                  </div>

                  <h3 className="text-xl font-extrabold font-['Space_Grotesk'] leading-snug">
                    <span className="text-white">{item.headingWhite}</span>
                    <span className="text-[#38BDF8]">{item.headingAccent}</span>
                  </h3>

                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: WHY CHOOSE CHINE DIGITAL FOR AI AUTOMATION?
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10 bg-[#070D1D]/55">
        <div className={SITE_CONTAINER}>
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
                <Sparkles className="w-4 h-4" />
                <span>Full-Stack Gold Coast Partner</span>
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Why Choose Chine Digital </span>
                <span className="text-[#38BDF8]">for AI Automation?</span>
              </h2>
              <div className="nexus-title-line" />
            </div>

            <article className="nexus-card p-8 sm:p-10 lg:p-12 rounded-3xl border border-[#38BDF8]/25 space-y-6">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8] shrink-0">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-['Space_Grotesk'] leading-snug">
                  <span className="text-white">Website, Marketing and </span>
                  <span className="text-[#38BDF8]">
                    Software Expertise Together
                  </span>
                </h3>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Established in 2017, Chine Digital brings together custom web
                  design, website development, SEO, digital marketing, AI
                  automation, E-commerce, software and mobile app development.
                </p>
                <p>
                  Our development capabilities include PHP, HTML, CSS,
                  JavaScript and modern web technologies. This broader
                  perspective helps us consider how an automation will fit into
                  the systems supporting your business.
                </p>
                <p>
                  For example, an enquiry workflow may require improvements to
                  your{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('website-development')}
                    className={inlineLinkClass}
                  >
                    website development
                  </button>
                  , customer database and internal notifications. Reviewing
                  these together helps identify dependencies early.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: A CONNECTION BETWEEN VISIBILITY AND CUSTOMER RESPONSE
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="space-y-12 sm:space-y-14">
            {/* Section 7 H2 & Opening Paragraphs */}
            <div className="max-w-5xl mx-auto space-y-6">
              <div className="max-w-3xl mx-auto text-center space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
                  <Search className="w-4 h-4" />
                  <span>Discoverability + Operational Follow-Through</span>
                </div>

                <h2
                  className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
                  style={{ textWrap: 'balance' }}
                >
                  <span className="text-white">A Connection Between </span>
                  <span className="text-[#38BDF8]">
                    Visibility and Customer Response
                  </span>
                </h2>
                <div className="nexus-title-line" />
              </div>

              <div className="nexus-card p-7 sm:p-9 lg:p-10 rounded-3xl border border-white/10 space-y-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p className="text-white font-medium text-base sm:text-lg">
                  Attracting enquiries is one part of business growth. Handling
                  them consistently is another.
                </p>
                <p>
                  Our expertise includes SEO, answer engine optimisation (AEO),
                  generative engine optimisation (GEO) and{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-search-optimisation')}
                    className={inlineLinkClass}
                  >
                    AI search optimisation
                  </button>
                  . These services address discoverability, while automation
                  supports what happens after someone contacts you.
                </p>
                <p>
                  Google’s{' '}
                  <a
                    href="https://developers.google.com/search/docs/appearance/ai-features"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={extLinkClass}
                  >
                    <span>guidance on AI features and websites</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>{' '}
                  explains how established SEO practices remain relevant to AI
                  search. Automation itself is not a shortcut to better
                  rankings.
                </p>
              </div>

              {/* H3: Recommendations That Fit Your Operations */}
              <article className="nexus-card p-7 sm:p-9 lg:p-10 rounded-3xl border border-white/10 hover:border-[#38BDF8]/35 transition-colors space-y-5">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8] shrink-0">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk'] leading-snug">
                    <span className="text-white">Recommendations That </span>
                    <span className="text-[#38BDF8]">Fit Your Operations</span>
                  </h3>
                </div>

                <div className="space-y-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    Your business may need one focused workflow or a broader
                    system involving web applications and{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('mobile-app-development')}
                      className={inlineLinkClass}
                    >
                      mobile app development
                    </button>
                    . We consider the scope, practical value and maintenance
                    requirements before recommending an approach.
                  </p>
                  <p>
                    Learn more{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('about')}
                      className={inlineLinkClass}
                    >
                      about Chine Digital
                    </button>{' '}
                    and explore our{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('portfolio')}
                      className={inlineLinkClass}
                    >
                      portfolio
                    </button>{' '}
                    for examples of our broader digital work.
                  </p>
                </div>
              </article>
            </div>

            {/* H3: Keep People in Control of Important Decisions (with bespoke governance visual) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-2">
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Human Oversight &amp; Governance</span>
                </div>

                <h3
                  className="text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.15]"
                  style={{ textWrap: 'balance' }}
                >
                  <span className="text-white">Keep People in Control </span>
                  <span className="text-[#38BDF8]">of Important Decisions</span>
                </h3>

                <div className="space-y-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    AI can produce incomplete or incorrect outputs, so the level
                    of oversight should match the task.
                  </p>
                  <p>
                    A workflow that categorises incoming enquiries has different
                    requirements from one that prepares a quotation or changes a
                    customer record. Approval steps, restricted access and clear
                    escalation paths help define what the system is allowed to
                    do.
                  </p>
                  <p>
                    Before implementation, we discuss what information the
                    workflow needs, which services process it and who can access
                    the results. We also consider how your team will identify
                    errors and continue working if a connection becomes
                    unavailable.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5 shadow-2xl shadow-[#0866FF]/15">
                  {!oversightImgFailed ? (
                    <img
                      src={oversightControlImg}
                      alt="Human-in-the-loop AI governance dashboard showing approval checkpoints, access permissions and API connections"
                      onError={() => setOversightImgFailed(true)}
                      className="w-full aspect-[16/10] object-cover rounded-2xl"
                    />
                  ) : (
                    <div className="w-full aspect-[16/10] rounded-2xl bg-[#091224] flex items-center justify-center">
                      <ShieldCheck className="w-14 h-14 text-[#38BDF8]/70" />
                    </div>
                  )}

                  <div className="mt-2.5 px-4 py-2.5 rounded-2xl bg-[#070E1F]/90 border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-white font-['Space_Grotesk']">
                      Approval Steps · Restricted Access · Escalation Paths
                    </span>
                    <span className="text-[#38BDF8] font-mono">
                      Responsible AI
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: FREQUENTLY ASKED QUESTIONS
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10 bg-[#070D1D]/55">
        <div className={SITE_CONTAINER}>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
              <Sparkles className="w-4 h-4" />
              <span>Common Questions</span>
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">Frequently Asked </span>
              <span className="text-[#38BDF8]">Questions</span>
            </h2>
            <div className="nexus-title-line" />
          </div>

          <div className="max-w-4xl mx-auto space-y-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`nexus-card rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#38BDF8]/50'
                      : 'border-white/10 hover:border-[#38BDF8]/30'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-6 sm:px-7 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <h3 className="text-base sm:text-lg font-bold font-['Space_Grotesk'] text-white pr-2">
                      {faq.question}
                    </h3>
                    <span className="w-8 h-8 rounded-xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8] shrink-0">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-7 pb-6 pt-1 text-sm sm:text-base text-[#CBD5E1] leading-relaxed border-t border-white/10">
                      <p className="pt-4">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CLOSING ACTION BAND
      ====================================================================== */}
      <section className="sb-photo-band relative py-16 sm:py-20 border-t border-white/10 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src={techBackdropImg}
            alt=""
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040917]/95 via-[#081736]/92 to-[#040917]/95" />
        </div>

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="max-w-4xl mx-auto rounded-3xl border border-[#38BDF8]/35 bg-[#09132A]/80 backdrop-blur-md p-8 sm:p-12 lg:p-14 text-center space-y-7 shadow-2xl shadow-[#0866FF]/15">
            <h2
              className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">Ready to </span>
              <span className="text-[#38BDF8]">
                Discuss Your Automation Project?
              </span>
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-all duration-200 shadow-lg shadow-[#0866FF]/30 cursor-pointer"
              >
                <span>Discuss Your Automation Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="px-5 py-3.5 rounded-xl bg-[#0D162C]/90 border border-[#38BDF8]/35 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" />
                <span>Call {BRAND_INFO.phone}</span>
              </a>

              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="px-5 py-3.5 rounded-xl bg-[#0D162C]/90 border border-white/15 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#38BDF8]" />
                <span>Email Our Team</span>
              </a>

              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-5 py-3.5 rounded-xl bg-[#060C1D] border border-white/15 hover:border-[#38BDF8] text-[#CBD5E1] hover:text-white text-sm font-semibold cursor-pointer transition-colors"
              >
                Scope Calculator
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
