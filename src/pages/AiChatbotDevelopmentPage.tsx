import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Building2,
  Calendar,
  Compass,
  Cpu,
  Dumbbell,
  ExternalLink,
  GitBranch,
  Globe,
  HardHat,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  Minus,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { PageRoute } from '../types';
import { BRAND_INFO } from '../data/chineContent';
import chatbotHeroImg from '../assets/images/ai-chatbot-development-hero-studio.webp';
import integrationsHubImg from '../assets/images/ai-chatbot-development-integrations-hub.webp';
import guardrailsHandoverImg from '../assets/images/ai-chatbot-development-guardrails-handover.webp';
import goldCoastBgImg from '../assets/images/small-business-website-design-goldcoast-studio-bg.webp';
import techBackdropImg from '../assets/images/website-development-tech-backdrop.webp';

interface AiChatbotDevelopmentPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx (max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8)
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';

export const AiChatbotDevelopmentPage: React.FC<
  AiChatbotDevelopmentPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [integrationsImgFailed, setIntegrationsImgFailed] = useState(false);
  const [guardrailsImgFailed, setGuardrailsImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inject Schema.org JSON-LD (Service, BreadcrumbList, FAQPage) for AI Chatbot Development Gold Coast
  useEffect(() => {
    const scriptId = 'ai-chatbot-development-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/ai-chatbot-development/#service',
          name: 'AI Chatbot Development Gold Coast',
          alternateName: [
            'AI chatbot development Gold Coast',
            'AI chatbot development Gold',
            'Custom AI Chatbot Solutions Gold Coast',
            'Website Chatbot Development Gold Coast',
            'E-commerce Chatbot Solutions Australia',
          ],
          serviceType: 'Custom AI Chatbot Development & Integration',
          url: 'https://chinedigital.com.au/ai-chatbot-development/',
          description:
            'Custom AI chatbot development on the Gold Coast. Help customers find answers, capture enquiries and connect business systems. Speak with Chine Digital.',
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
              name: 'AI Chatbot Development Gold Coast',
              item: 'https://chinedigital.com.au/ai-chatbot-development/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How much does AI chatbot development cost?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Pricing depends on the chatbot’s purpose, content sources, integrations, conversation requirements and support needs. A focused website assistant generally involves less work than a system connected to customer accounts or multiple platforms. Request a quote that separates development costs from subscriptions, usage charges and ongoing maintenance.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can you add a chatbot to my existing website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Often, yes. We first review your website platform, available access and technical requirements. A new website is not automatically necessary. The assessment determines how the chatbot can be installed and whether changes are needed to support usability, performance or integration.',
              },
            },
            {
              '@type': 'Question',
              name: 'How long does development take?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The timeline depends on scope, the readiness of your content and the complexity of integrations. A chatbot using approved FAQs requires different preparation from one connected to live business data. We establish a proposed schedule after reviewing your requirements and identifying any external dependencies.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will the chatbot always give accurate answers?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'No AI chatbot can be assumed to answer every question correctly. Approved sources, testing and defined limits help manage errors. It should acknowledge missing information and provide a route to your team. Reviewing conversations and updating source material remain important after launch.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is the difference between a chatbot and an AI agent?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A chatbot primarily supports conversation, such as answering questions and collecting details. An AI agent may also carry out defined tasks through connected tools. The capabilities can overlap. Projects requiring actions across several systems may benefit from separately scoped AI agent development.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will a chatbot help my website appear in Google AI Overviews?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'A chatbot does not automatically improve search rankings or secure AI Overview inclusion. Keep important answers on accessible website pages rather than only inside conversations. Google’s guidance on AI features explains the continuing importance of established SEO practices, useful content and technical eligibility.',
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

  const chatbotCapabilities: {
    id: string;
    icon: React.ComponentType<{ className?: string }>;
    titleWhite: string;
    titleAccent: string;
    paragraphs: string[];
  }[] = [
    {
      id: 'common-questions',
      icon: MessageSquare,
      titleWhite: 'Answer Common ',
      titleAccent: 'Customer Questions',
      paragraphs: [
        'Help visitors understand your services, operating hours, service areas and enquiry process without searching through several pages.',
        'A useful chatbot draws from information you have reviewed and approved. Where an answer is unavailable or needs individual judgement, it should explain the limitation and offer a practical next step.',
      ],
    },
    {
      id: 'capture-enquiries',
      icon: Sparkles,
      titleWhite: 'Capture More ',
      titleAccent: 'Useful Enquiries',
      paragraphs: [
        'A chatbot can ask relevant questions before passing an enquiry to your team. For example, it might collect the service required, suburb, preferred contact method and a short description of the job.',
        'This gives staff more context for their response. The conversation should remain brief, with a clear option to contact your business directly.',
      ],
    },
    {
      id: 'guide-visitors',
      icon: Compass,
      titleWhite: 'Guide Visitors Towards ',
      titleAccent: 'Relevant Services',
      paragraphs: [
        'Customers do not always know which service or product suits their needs. A chatbot can explain available options and direct them to the right page.',
        'For an online store, this could involve answering product questions using approved catalogue information. For a service business, it could help distinguish between an initial consultation and a quote request.',
      ],
    },
    {
      id: 'booking-workflows',
      icon: Calendar,
      titleWhite: 'Support Booking and ',
      titleAccent: 'Follow-Up Workflows',
      paragraphs: [
        'Where the chosen platform allows it, a chatbot can link to booking pages or connect with scheduling tools.',
        'The distinction matters: collecting a preferred appointment time is different from confirming a booking. We define the intended behaviour so customers understand whether their request is pending or confirmed.',
      ],
    },
  ];

  const developmentProcess: {
    id: string;
    icon: React.ComponentType<{ className?: string }>;
    headingWhite: string;
    headingAccent: string;
    paragraphs: string[];
  }[] = [
    {
      id: 'step-1',
      icon: Search,
      headingWhite: '1. Understand ',
      headingAccent: 'Your Goals',
      paragraphs: [
        'We begin with your business, customers and current enquiry process. What questions arrive most often? Where do visitors get stuck? Which tasks would be useful to automate?',
        'Together, we define an initial scope and practical measures of success, such as relevant enquiries collected or successful transfers to your team.',
      ],
    },
    {
      id: 'step-2',
      icon: BookOpen,
      headingWhite: '2. Prepare Your ',
      headingAccent: 'Business Knowledge',
      paragraphs: [
        'Useful responses depend on reliable source information.',
        'We identify the service pages, FAQs, product information and documents the chatbot should use. Outdated or conflicting details need attention before launch. We also establish who will approve information and keep it current as your business changes.',
      ],
    },
    {
      id: 'step-3',
      icon: MessageSquare,
      headingWhite: '3. Design the ',
      headingAccent: 'Conversation',
      paragraphs: [
        'We plan how the chatbot introduces itself, answers questions, collects details and handles uncertainty.',
        'This includes clear routes to a person, sensible limits on follow-up questions and language that reflects your brand. Visitors should understand they are interacting with an automated assistant and know how to request further help.',
      ],
    },
    {
      id: 'step-4',
      icon: Wrench,
      headingWhite: '4. Develop ',
      headingAccent: 'and Test',
      paragraphs: [
        'Development brings together the conversation design, knowledge sources, website interface and agreed integrations.',
        'Testing should include common questions, ambiguous requests, missing information and unsuccessful connections. We also review the experience on mobile devices and check that contact details reach their intended destination.',
      ],
    },
    {
      id: 'step-5',
      icon: Sparkles,
      headingWhite: '5. Launch ',
      headingAccent: 'and Review',
      paragraphs: [
        'After approval, the chatbot can be introduced to your website with an agreed support arrangement.',
        'Reviewing unanswered questions and customer feedback helps identify useful improvements. Updates may include clearer source content, revised conversation steps or additional features once the initial scope is working well.',
      ],
    },
  ];

  const goldCoastApplications: {
    id: string;
    icon: React.ComponentType<{ className?: string }>;
    label: string;
    detail: string;
  }[] = [
    {
      id: 'trades',
      icon: HardHat,
      label: 'Trades and construction:',
      detail: 'collect job details, locations and preferred contact times.',
    },
    {
      id: 'cleaning',
      icon: Sparkles,
      label: 'Cleaning businesses:',
      detail: 'explain service options and gather quote enquiries.',
    },
    {
      id: 'tourism',
      icon: Compass,
      label: 'Tourism and hospitality:',
      detail:
        'answer visitor questions and direct customers to booking information.',
    },
    {
      id: 'retail',
      icon: ShoppingBag,
      label: 'Retail businesses:',
      detail: 'explain product details, delivery information and store policies.',
    },
    {
      id: 'real-estate',
      icon: Building2,
      label: 'Real estate businesses:',
      detail:
        'organise general enquiries and direct visitors to relevant listings.',
    },
    {
      id: 'fitness',
      icon: Dumbbell,
      label: 'Fitness businesses:',
      detail:
        'explain memberships, timetables and introductory appointment options.',
    },
  ];

  const faqs: { question: string; answer: React.ReactNode }[] = [
    {
      question: 'How much does AI chatbot development cost?',
      answer:
        'Pricing depends on the chatbot’s purpose, content sources, integrations, conversation requirements and support needs. A focused website assistant generally involves less work than a system connected to customer accounts or multiple platforms. Request a quote that separates development costs from subscriptions, usage charges and ongoing maintenance.',
    },
    {
      question: 'Can you add a chatbot to my existing website?',
      answer:
        'Often, yes. We first review your website platform, available access and technical requirements. A new website is not automatically necessary. The assessment determines how the chatbot can be installed and whether changes are needed to support usability, performance or integration.',
    },
    {
      question: 'How long does development take?',
      answer:
        'The timeline depends on scope, the readiness of your content and the complexity of integrations. A chatbot using approved FAQs requires different preparation from one connected to live business data. We establish a proposed schedule after reviewing your requirements and identifying any external dependencies.',
    },
    {
      question: 'Will the chatbot always give accurate answers?',
      answer:
        'No AI chatbot can be assumed to answer every question correctly. Approved sources, testing and defined limits help manage errors. It should acknowledge missing information and provide a route to your team. Reviewing conversations and updating source material remain important after launch.',
    },
    {
      question: 'What is the difference between a chatbot and an AI agent?',
      answer: (
        <>
          A chatbot primarily supports conversation, such as answering questions
          and collecting details. An AI agent may also carry out defined tasks
          through connected tools. The capabilities can overlap. Projects
          requiring actions across several systems may benefit from separately
          scoped{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-agent-development')}
            className={inlineLinkClass}
          >
            AI agent development
          </button>
          .
        </>
      ),
    },
    {
      question:
        'Will a chatbot help my website appear in Google AI Overviews?',
      answer: (
        <>
          A chatbot does not automatically improve search rankings or secure AI
          Overview inclusion. Keep important answers on accessible website pages
          rather than only inside conversations.{' '}
          <a
            href="https://developers.google.com/search/docs/appearance/ai-features"
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>Google’s guidance on AI features</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>{' '}
          explains the continuing importance of established SEO practices,
          useful content and technical eligibility.
        </>
      ),
    },
  ];

  return (
    <div className="relative z-10 overflow-x-clip">
      {/* =====================================================================
          SECTION 1: CUSTOM AI CHATBOT SOLUTIONS FOR GOLD COAST BUSINESSES
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
                <Bot className="w-4 h-4" />
                <span>Gold Coast · Australia-Wide</span>
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-[2.7rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Custom AI Chatbot Solutions </span>
                <span className="text-[#38BDF8]">
                  for Gold Coast Businesses
                </span>
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  AI chatbot development involves designing and building a
                  conversational assistant that responds to questions using
                  approved business information. Depending on its scope, a
                  chatbot can also collect enquiry details, guide visitors
                  towards relevant services and connect with selected business
                  systems.
                </p>
                <p>
                  For Gold Coast businesses, this can help customers get initial
                  assistance while staff are serving clients, attending
                  appointments or working on site. It also gives visitors a way
                  to start an enquiry outside your usual business hours.
                </p>
                <p>
                  Chine Digital starts with the questions your customers ask and
                  the tasks your team repeats. We then recommend a suitable
                  approach, whether that means a focused website assistant or a
                  chatbot connected to your broader{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-automation')}
                    className={inlineLinkClass}
                  >
                    AI automation
                  </button>{' '}
                  setup.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5 shadow-2xl shadow-[#0866FF]/15">
                {!heroImgFailed ? (
                  <img
                    src={chatbotHeroImg}
                    alt="Custom website and mobile AI chatbot interface capturing customer enquiries on a Gold Coast studio desk"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#091224] flex items-center justify-center">
                    <MessageSquare className="w-14 h-14 text-[#38BDF8]/70" />
                  </div>
                )}

                <div className="mt-2.5 px-4 py-2.5 rounded-2xl bg-[#070E1F]/90 border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-white font-['Space_Grotesk']">
                    Desktop &amp; Mobile Chat · Approved Answers · Quote Capture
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
          SECTION 2: WHAT CAN AN AI CHATBOT DO FOR YOUR BUSINESS?
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10 bg-[#070D1D]/55">
        <div className={SITE_CONTAINER}>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
              <MessageSquare className="w-4 h-4" />
              <span>Practical Customer Support</span>
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">What Can an AI Chatbot Do </span>
              <span className="text-[#38BDF8]">for Your Business?</span>
            </h2>
            <div className="nexus-title-line" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {chatbotCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.id}
                  className="nexus-card p-7 sm:p-9 rounded-3xl border border-white/10 hover:border-[#38BDF8]/45 transition-all duration-300 flex flex-col space-y-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk'] leading-snug">
                    <span className="text-white">{item.titleWhite}</span>
                    <span className="text-[#38BDF8]">{item.titleAccent}</span>
                  </h3>

                  <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                    {item.paragraphs.map((para, pIdx) => (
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
          SECTION 3: CHATBOTS BUILT AROUND YOUR WEBSITE AND SYSTEMS
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
                  <GitBranch className="w-4 h-4" />
                  <span>Connected Website &amp; Software Architecture</span>
                </div>

                <h2
                  className="text-3xl sm:text-4xl lg:text-[2.8rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
                  style={{ textWrap: 'balance' }}
                >
                  <span className="text-white">Chatbots Built Around </span>
                  <span className="text-[#38BDF8]">
                    Your Website and Systems
                  </span>
                </h2>

                <article className="nexus-card p-7 sm:p-8 rounded-3xl border border-white/10 space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8] shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk'] leading-snug">
                      <span className="text-white">Website Chatbot </span>
                      <span className="text-[#38BDF8]">Development</span>
                    </h3>
                  </div>

                  <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                    <p>
                      Your chatbot should feel like part of your website. Its
                      appearance, language and placement should support your
                      brand and make it easy for visitors to ask for help.
                    </p>
                    <p>
                      Our{' '}
                      <button
                        type="button"
                        onClick={() => onNavigate('website-development')}
                        className={inlineLinkClass}
                      >
                        website development
                      </button>{' '}
                      capabilities include PHP, HTML, CSS, JavaScript and modern
                      web technologies. We can assess chatbot options for
                      WordPress, custom websites and other supported platforms,
                      with attention to mobile usability and the existing
                      enquiry journey.
                    </p>
                  </div>
                </article>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#0D162C] p-2.5 shadow-2xl shadow-black/40">
                  {!integrationsImgFailed ? (
                    <img
                      src={integrationsHubImg}
                      alt="Gold Coast agency developers planning Website Chat, E-commerce Store and CRM API integration architecture"
                      onError={() => setIntegrationsImgFailed(true)}
                      className="w-full aspect-[16/10] object-cover rounded-2xl"
                    />
                  ) : (
                    <div className="w-full aspect-[16/10] rounded-2xl bg-[#091224] flex items-center justify-center">
                      <GitBranch className="w-14 h-14 text-[#38BDF8]/70" />
                    </div>
                  )}

                  <div className="mt-2.5 px-4 py-2.5 rounded-2xl bg-[#070E1F]/90 border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-white font-['Space_Grotesk']">
                      Website Chat · E-commerce Store · CRM API Integration
                    </span>
                    <span className="text-[#38BDF8] font-mono">
                      Gold Coast Team
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="nexus-card p-7 sm:p-9 rounded-3xl border border-white/10 hover:border-[#38BDF8]/40 transition-colors space-y-4">
                <div className="w-11 h-11 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                  <ShoppingBag className="w-5 h-5" />
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk'] leading-snug">
                  <span className="text-white">E-commerce Chatbot </span>
                  <span className="text-[#38BDF8]">Solutions</span>
                </h3>

                <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    Online shoppers often need clarification about products,
                    delivery information or returns before ordering.
                  </p>
                  <p>
                    A chatbot can help surface approved information and direct
                    shoppers to relevant products within your{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('custom-ecommerce-development')}
                      className={inlineLinkClass}
                    >
                      E-commerce website
                    </button>
                    . Access to live stock, order status or customer accounts
                    requires suitable integrations and access controls; these
                    features should be scoped separately from general product
                    FAQs.
                  </p>
                </div>
              </article>

              <article className="nexus-card p-7 sm:p-9 rounded-3xl border border-white/10 hover:border-[#38BDF8]/40 transition-colors space-y-4">
                <div className="w-11 h-11 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                  <Cpu className="w-5 h-5" />
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk'] leading-snug">
                  <span className="text-white">CRM and Business </span>
                  <span className="text-[#38BDF8]">Software Integration</span>
                </h3>

                <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    A conversation becomes more useful when the right
                    information reaches the right person.
                  </p>
                  <p>
                    Through{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('api-integration')}
                      className={inlineLinkClass}
                    >
                      API integration
                    </button>
                    , a chatbot may be connected to compatible CRM platforms,
                    enquiry systems or internal tools. We assess available
                    interfaces, permissions and data requirements before
                    recommending a connection.
                  </p>
                  <p>
                    If your processes require something more specific, our{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('custom-software-development')}
                      className={inlineLinkClass}
                    >
                      custom software
                    </button>{' '}
                    capabilities can support a tailored workflow.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: OUR AI CHATBOT DEVELOPMENT PROCESS
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10 bg-[#070D1D]/55">
        <div className={SITE_CONTAINER}>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
              <Layers className="w-4 h-4" />
              <span>Structured Delivery</span>
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">Our AI Chatbot </span>
              <span className="text-[#38BDF8]">Development Process</span>
            </h2>
            <div className="nexus-title-line" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {developmentProcess.map((step, idx) => {
              const StepIcon = step.icon;
              const colSpanClass =
                idx < 3
                  ? 'lg:col-span-2'
                  : idx === 3
                    ? 'lg:col-span-3'
                    : 'md:col-span-2 lg:col-span-3';
              return (
                <article
                  key={step.id}
                  className={`${colSpanClass} nexus-card p-7 sm:p-8 rounded-3xl border border-white/10 hover:border-[#38BDF8]/40 transition-colors space-y-4`}
                >
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 text-[#38BDF8]">
                    <StepIcon className="w-5 h-5" />
                  </div>

                  <h3 className="text-xl font-extrabold font-['Space_Grotesk'] leading-snug">
                    <span className="text-white">{step.headingWhite}</span>
                    <span className="text-[#38BDF8]">{step.headingAccent}</span>
                  </h3>

                  <div className="space-y-3 text-sm text-[#CBD5E1] leading-relaxed">
                    {step.paragraphs.map((para, pIdx) => (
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
          SECTION 5: RELEVANT CHATBOT APPLICATIONS ACROSS THE GOLD COAST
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
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
                <MapPin className="w-4 h-4" />
                <span>Local Coverage · Australia-Wide Support</span>
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">
                  Relevant Chatbot Applications{' '}
                </span>
                <span className="text-[#38BDF8]">Across the Gold Coast</span>
              </h2>
              <div className="nexus-title-line" />

              <p className="pt-2 text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                Chine Digital supports businesses in Southport, Surfers
                Paradise, Broadbeach, Robina, Nerang, Burleigh Heads and
                surrounding areas, alongside clients across Australia.
              </p>
              <p className="text-sm sm:text-base font-semibold text-[#38BDF8] font-['Space_Grotesk']">
                Possible applications include:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {goldCoastApplications.map((app) => {
                const Icon = app.icon;
                return (
                  <div
                    key={app.id}
                    className="p-6 sm:p-7 rounded-3xl bg-[#09132A]/85 border border-[#38BDF8]/25 hover:border-[#38BDF8]/50 backdrop-blur-md transition-colors space-y-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#0866FF]/20 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
                      <strong className="text-white font-semibold font-['Space_Grotesk']">
                        {app.label}
                      </strong>{' '}
                      {app.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-[#071024]/85 border border-white/15 border-l-4 border-l-[#38BDF8] backdrop-blur-md">
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                These are potential applications, not claims about completed
                client projects. The right starting point depends on your
                customers, available information and operational requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: CLEAR BOUNDARIES, RELIABLE INFORMATION AND HUMAN SUPPORT
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
                <ShieldCheck className="w-4 h-4" />
                <span>Guardrails &amp; Human Escalation</span>
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-[2.7rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">
                  Clear Boundaries, Reliable Information{' '}
                </span>
                <span className="text-[#38BDF8]">and Human Support</span>
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  A chatbot needs a defined role. It should not invent prices,
                  make unsupported promises or claim that an action succeeded
                  when it did not.
                </p>
                <p>
                  Our recommended approach includes approved information
                  sources, clear escalation paths and confirmation steps for
                  agreed actions. If a question requires individual advice or
                  falls outside the chatbot’s knowledge, the conversation should
                  move towards your team.
                </p>
                <p>
                  Information collection also needs careful planning. We discuss
                  what details are necessary, who can access conversation
                  records and how the selected providers handle data.
                </p>
                <p className="text-white font-medium border-l-2 border-[#38BDF8] pl-4">
                  Before development, we clarify responsibility for content
                  updates, account access, ongoing platform costs and support.
                  These decisions help you understand what you are buying and
                  what will be needed after launch.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5 shadow-2xl shadow-[#0866FF]/15">
                {!guardrailsImgFailed ? (
                  <img
                    src={guardrailsHandoverImg}
                    alt="AI chatbot knowledge verification and human handover governance interface"
                    onError={() => setGuardrailsImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#091224] flex items-center justify-center">
                    <ShieldCheck className="w-14 h-14 text-[#38BDF8]/70" />
                  </div>
                )}

                <div className="mt-2.5 px-4 py-2.5 rounded-2xl bg-[#070E1F]/90 border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-white font-['Space_Grotesk']">
                    Approved Sources · Safety Guardrails · Human Handover
                  </span>
                  <span className="text-[#38BDF8] font-mono">
                    Defined Boundaries
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: WHY CHOOSE CHINE DIGITAL?
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10 bg-[#070D1D]/55">
        <div className={SITE_CONTAINER}>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
              <Sparkles className="w-4 h-4" />
              <span>Gold Coast Partner Since 2017</span>
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">Why Choose </span>
              <span className="text-[#38BDF8]">Chine Digital?</span>
            </h2>
            <div className="nexus-title-line" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Pillar 1 */}
            <article className="nexus-card p-7 sm:p-8 rounded-3xl border border-white/10 hover:border-[#38BDF8]/40 transition-colors space-y-4 flex flex-col">
              <div className="w-11 h-11 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                <Layers className="w-5 h-5" />
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk'] leading-snug">
                <span className="text-white">Website, Marketing and </span>
                <span className="text-[#38BDF8]">
                  Technology Expertise Together
                </span>
              </h3>

              <div className="space-y-3.5 text-sm text-[#CBD5E1] leading-relaxed">
                <p>
                  Established in 2017, Chine Digital brings together custom web
                  design and development, SEO, digital marketing, AI automation,
                  E-commerce, software and mobile app development.
                </p>
                <p>
                  This breadth helps us consider how your chatbot fits the
                  complete customer journey—from the page that attracts a
                  visitor to the system that receives their enquiry. Explore our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('portfolio')}
                    className={inlineLinkClass}
                  >
                    portfolio
                  </button>{' '}
                  to see our broader digital work.
                </p>
              </div>
            </article>

            {/* Pillar 2 */}
            <article className="nexus-card p-7 sm:p-8 rounded-3xl border border-white/10 hover:border-[#38BDF8]/40 transition-colors space-y-4 flex flex-col">
              <div className="w-11 h-11 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                <Search className="w-5 h-5" />
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk'] leading-snug">
                <span className="text-white">Search Visibility and </span>
                <span className="text-[#38BDF8]">Customer Experience</span>
              </h3>

              <div className="space-y-3.5 text-sm text-[#CBD5E1] leading-relaxed">
                <p>
                  Our expertise includes SEO, answer engine optimisation (AEO)
                  and generative engine optimisation (GEO).
                </p>
                <p>
                  For chatbot projects, this means keeping valuable service
                  information accessible on your website while using
                  conversation to help visitors explore it. A chatbot should
                  complement clear pages, useful FAQs and straightforward
                  contact options.
                </p>
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-search-optimisation')}
                    className={inlineLinkClass}
                  >
                    AI search optimisation
                  </button>{' '}
                  services address discoverability separately. Adding a chatbot
                  alone does not guarantee improved rankings or AI
                  recommendations.
                </p>
              </div>
            </article>

            {/* Pillar 3 */}
            <article className="nexus-card p-7 sm:p-8 rounded-3xl border border-white/10 hover:border-[#38BDF8]/40 transition-colors space-y-4 flex flex-col">
              <div className="w-11 h-11 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                <Cpu className="w-5 h-5" />
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk'] leading-snug">
                <span className="text-white">Recommendations </span>
                <span className="text-[#38BDF8]">That Fit Your Business</span>
              </h3>

              <div className="space-y-3.5 text-sm text-[#CBD5E1] leading-relaxed">
                <p>
                  Some businesses need a straightforward FAQ assistant. Others
                  need integrations, custom workflows or an internal knowledge
                  tool.
                </p>
                <p>
                  We help define the useful starting point, explain the
                  dependencies and identify where a more complex build is
                  justified. Learn more{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className={inlineLinkClass}
                  >
                    about Chine Digital
                  </button>{' '}
                  and our approach to supporting businesses across the Gold
                  Coast and Australia.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: AI CHATBOT DEVELOPMENT FAQS
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10">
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
              <span className="text-white">AI Chatbot Development </span>
              <span className="text-[#38BDF8]">FAQs</span>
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
          SECTION 9: TALK TO CHINE DIGITAL ABOUT YOUR AI CHATBOT
      ====================================================================== */}
      <section className="sb-photo-band relative py-16 sm:py-20 lg:py-24 border-t border-white/10 overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src={techBackdropImg}
            alt=""
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#040917]/95 via-[#081736]/92 to-[#040917]/95" />
        </div>

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="max-w-4xl mx-auto rounded-3xl border border-[#38BDF8]/35 bg-[#09132A]/85 backdrop-blur-md p-8 sm:p-12 lg:p-14 text-center space-y-6 shadow-2xl shadow-[#0866FF]/15">
            <h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">Talk to Chine Digital About </span>
              <span className="text-[#38BDF8]">Your AI Chatbot</span>
            </h2>

            <p className="text-base sm:text-lg font-semibold text-[#38BDF8] font-['Space_Grotesk']">
              Make it easier for customers to get answers and start a useful
              conversation with your business.
            </p>

            <div className="space-y-3.5 text-sm sm:text-base text-[#E2E8F0] leading-relaxed max-w-3xl mx-auto">
              <p>
                Tell us about your website, the questions your team handles and
                the systems you use. We will help identify a practical scope for
                your AI chatbot development project.
              </p>
              <p className="text-white font-semibold">
                Gold Coast based. Supporting businesses Australia-wide.
              </p>
              <p>
                Call{' '}
                <a
                  href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                  className={inlineLinkClass}
                >
                  {BRAND_INFO.phone}
                </a>
                , email{' '}
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className={inlineLinkClass}
                >
                  {BRAND_INFO.email}
                </a>{' '}
                or{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className={inlineLinkClass}
                >
                  request a chatbot development quote
                </button>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-all duration-200 shadow-lg shadow-[#0866FF]/30 cursor-pointer"
              >
                <span>Request a Chatbot Development Quote</span>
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
                <span>{BRAND_INFO.email}</span>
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
