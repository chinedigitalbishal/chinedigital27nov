import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bot,
  Briefcase,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Compass,
  Cpu,
  DollarSign,
  ExternalLink,
  FileText,
  FolderSearch,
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
import assistantHeroImg from '../assets/images/ai-business-assistants-hero-workspace.webp';
import systemsBridgeImg from '../assets/images/ai-business-assistants-systems-bridge.webp';
import humanControlsImg from '../assets/images/ai-business-assistants-human-controls.webp';
import goldCoastBgImg from '../assets/images/small-business-website-design-goldcoast-studio-bg.webp';
import techBackdropImg from '../assets/images/website-development-tech-backdrop.webp';

interface AiBusinessAssistantsPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx (max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8)
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';

export const AiBusinessAssistantsPage: React.FC<
  AiBusinessAssistantsPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [systemsImgFailed, setSystemsImgFailed] = useState(false);
  const [controlsImgFailed, setControlsImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inject Schema.org JSON-LD (Service, BreadcrumbList, FAQPage) for AI Business Assistants Gold Coast
  useEffect(() => {
    const scriptId = 'ai-business-assistants-gold-coast-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': 'https://chinedigital.com.au/ai-business-assistants/#service',
          name: 'AI Business Assistants Gold Coast',
          alternateName: [
            'AI business assistants Gold Coast',
            'Custom AI Business Assistant Development Gold Coast',
            'Internal AI Staff Assistants Australia',
            'Business AI Assistants Gold Coast',
          ],
          serviceType: 'Custom AI Business Assistant Development',
          url: 'https://chinedigital.com.au/ai-business-assistants/',
          description:
            'Custom AI business assistants for Gold Coast businesses. Connect enquiries, admin and business systems with Chine Digital. Discuss your project today.',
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
              name: 'AI Business Assistants Gold Coast',
              item: 'https://chinedigital.com.au/ai-business-assistants/',
            },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Can a Small Business Benefit from an AI Assistant?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, when there is a suitable task and reliable information to support it. Repetitive enquiries, internal information searches and routine drafting are possible starting points. The expected benefit should be considered against setup, review and ongoing costs.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can You Build an Assistant for My Existing Website?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We can assess your current website and recommend an implementation approach. Compatibility depends on the platform, access available and required features. Some projects need only a suitable interface, while others require additional development or connected services.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will the Assistant Understand My Business?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'It can be configured to use approved information about your services, processes and policies. Its usefulness depends on the quality of that material and how the system retrieves and applies it. Missing or outdated information needs to be addressed.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do I Need to Replace My Existing Software?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Not necessarily. Your existing systems may support the required integrations. We review their capabilities first and explain any limitations. Replacing software should be a separate business decision based on the wider requirements.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can an AI Assistant Work Outside Business Hours?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'It can be configured to remain available outside staffed hours, subject to hosting and service availability. It may answer approved questions or collect enquiries, while requests requiring a person can be queued for your team’s next available response.',
              },
            },
            {
              '@type': 'Question',
              name: 'Will It Send Messages or Change Records Automatically?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Only if those functions are explicitly included and configured. An initial implementation can focus on preparing drafts and recommendations for review. Any automatic action should have defined permissions, conditions and handling for unsuccessful attempts.',
              },
            },
            {
              '@type': 'Question',
              name: 'How Long Does Development Take?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Timing depends on the scope, integration complexity and readiness of your business information. A focused assistant generally needs less work than a system supporting several teams and applications. We can provide a schedule after reviewing your requirements.',
              },
            },
            {
              '@type': 'Question',
              name: 'How Do We Measure Whether It Is Useful?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Agree on measures before launch. These might include enquiry completeness, response accuracy, time spent reviewing drafts, successful handovers and staff usage. Compare results with your existing process, including the effort required to maintain the assistant.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does an AI Assistant Improve SEO or AI Overview Rankings?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Adding an assistant does not automatically improve search visibility. Important service information should still be available on accessible website pages. Google’s guidance on AI features and websites explains that established SEO practices remain relevant and inclusion is not guaranteed.',
              },
            },
            {
              '@type': 'Question',
              name: 'Do You Work with Businesses Outside the Gold Coast?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Chine Digital is based on the Gold Coast, Queensland, and provides digital services Australia-wide. We can discuss your workflows, systems and requirements remotely, then define an appropriate development scope.',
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

  const capabilities: {
    id: string;
    icon: React.ComponentType<{ className?: string }>;
    titleWhite: string;
    titleAccent: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      id: 'routine-questions',
      icon: MessageSquare,
      titleWhite: 'Answer Routine ',
      titleAccent: 'Customer Questions',
      paragraphs: [
        'An assistant can help visitors understand your services, service areas, opening hours and enquiry process using information your business has approved.',
        'For example, a customer might ask whether you service their suburb or what information they should provide when requesting a quote. The assistant can explain the next step and direct them to the relevant page.',
        'Questions involving unusual requirements, complaints or decisions outside its scope should be passed to your team.',
      ],
    },
    {
      id: 'better-enquiries',
      icon: ClipboardList,
      titleWhite: 'Collect Better ',
      titleAccent: 'Enquiries',
      paragraphs: [
        'Incomplete enquiries create extra work. An assistant can ask relevant questions before passing a request to your business, helping collect details such as the required service, location, preferred contact method and timing.',
        'A cleaning enquiry, for example, may need property type and service requirements. A website enquiry may need information about the existing site and the customer’s goals.',
        'This helps your team begin the conversation with useful context. It does not mean every enquiry will become a sale.',
      ],
    },
    {
      id: 'admin-drafts',
      icon: FileText,
      titleWhite: 'Prepare ',
      titleAccent: 'Administrative Drafts',
      paragraphs: [
        'AI assistance can support repetitive writing tasks such as drafting enquiry acknowledgements, preparing meeting summaries or organising notes into a consistent format.',
        'Your team can review the result before it is sent or saved. This is particularly useful when the assistant is working with incomplete information or communicating on behalf of your business.',
        <>
          Where appropriate, these tasks can form part of a wider{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-workflow-automation')}
            className={inlineLinkClass}
          >
            business workflow automation
          </button>{' '}
          project.
        </>,
      ],
    },
    {
      id: 'find-information',
      icon: FolderSearch,
      titleWhite: 'Help Staff Find ',
      titleAccent: 'Business Information',
      paragraphs: [
        'An internal assistant can help authorised staff locate answers within approved procedures, service documents and internal guidance.',
        'Instead of searching several documents, a team member can ask a question in everyday language and receive a response grounded in the available material. Where the implementation supports it, the assistant can also identify the source document for checking.',
        'This approach works best when your business information is organised, accurate and maintained.',
      ],
    },
    {
      id: 'appointments-followups',
      icon: Calendar,
      titleWhite: 'Support Appointment ',
      titleAccent: 'Requests and Follow-Ups',
      paragraphs: [
        'An assistant can collect preferred appointment windows and prepare information for your team. If a compatible scheduling integration is included, it may also check availability or support booking actions.',
        'There should be a clear distinction between requesting a time and confirming an appointment. The assistant must follow the actual rules and capabilities of your booking system.',
        'Follow-up workflows can also be scoped around your communication preferences, customer permissions and approval requirements.',
      ],
    },
    {
      id: 'assist-shoppers',
      icon: ShoppingBag,
      titleWhite: 'Assist Online ',
      titleAccent: 'Shoppers',
      paragraphs: [
        'For E-commerce businesses, an assistant can help explain product details, published delivery information and returns processes.',
        'Access to order information requires a suitable integration and appropriate customer verification. Live stock, pricing or order status should come from the relevant system rather than an assumption.',
        <>
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-ecommerce-development')}
            className={inlineLinkClass}
          >
            E-commerce website development
          </button>{' '}
          services can support the website experience around these interactions,
          making it easier for customers to find information and complete their
          next step.
        </>,
      ],
    },
  ];

  const comparisonRows = [
    {
      solution: 'AI chatbot',
      role: 'Provides a conversational interface for questions and answers',
      example: 'Explains a business’s services on its website',
      featured: false,
    },
    {
      solution: 'AI business assistant',
      role: 'Supports defined customer or staff tasks using approved information and tools',
      example: 'Prepares an enquiry summary and drafts a follow-up',
      featured: true,
    },
    {
      solution: 'AI agent',
      role: 'Carries out a sequence of actions within configured permissions',
      example: 'Checks a system, creates a task and routes it for approval',
      featured: false,
    },
    {
      solution: 'Workflow automation',
      role: 'Moves information or triggers actions according to defined rules',
      example: 'Sends a submitted enquiry to the correct team',
      featured: false,
    },
  ];

  const industryIdeas: {
    id: string;
    icon: React.ComponentType<{ className?: string }>;
    titleWhite: string;
    titleAccent: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      id: 'tradies',
      icon: HardHat,
      titleWhite: 'Tradies, Construction and ',
      titleAccent: 'Property Services',
      paragraphs: [
        'An assistant could collect job location, service requirements and preferred contact times, then prepare a concise summary for office staff.',
        'For businesses with several service categories, it can help route enquiries to the right team. Site assessments, technical recommendations and final pricing can remain with the appropriate person.',
        <>
          Explore our{' '}
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className={inlineLinkClass}
          >
            services for tradies and construction businesses
          </button>
          .
        </>,
      ],
    },
    {
      id: 'cleaning',
      icon: Sparkles,
      titleWhite: 'Cleaning and ',
      titleAccent: 'Other Service Businesses',
      paragraphs: [
        'A cleaning business might use an assistant to distinguish between recurring cleaning, end-of-lease enquiries and specialist services.',
        'It could collect the details required for an initial discussion, explain the enquiry process and help customers prepare information. Your team would still confirm availability, scope and pricing where an assessment is required.',
      ],
    },
    {
      id: 'retail',
      icon: ShoppingBag,
      titleWhite: 'Retail and ',
      titleAccent: 'E-commerce',
      paragraphs: [
        'Retail assistants can support product discovery and answer questions based on approved product descriptions.',
        'A useful starting scope might cover product categories, published delivery information and routes to customer support. More detailed account or order assistance can be considered once integration and verification requirements are understood.',
      ],
    },
    {
      id: 'tourism',
      icon: Compass,
      titleWhite: 'Tourism, Hospitality ',
      titleAccent: 'and Fitness',
      paragraphs: [
        'An assistant could explain published facilities, class options, booking procedures or frequently asked questions.',
        'For Gold Coast businesses receiving enquiries outside staffed hours, this can give customers a useful first step. Any live availability, booking confirmation or account change must depend on the connected system and agreed permissions.',
      ],
    },
    {
      id: 'professional',
      icon: Briefcase,
      titleWhite: 'Professional Services ',
      titleAccent: 'and Office Teams',
      paragraphs: [
        'Internal assistants can help teams locate procedures, summarise approved documents and prepare routine correspondence.',
        'The scope should distinguish general administrative support from work requiring professional judgement. Clear review responsibilities help staff use the assistant consistently and recognise when to escalate a question.',
      ],
    },
  ];

  const devProcessSteps: {
    id: string;
    icon: React.ComponentType<{ className?: string }>;
    headingWhite: string;
    headingAccent: string;
    paragraphs: string[];
  }[] = [
    {
      id: 'step-1',
      icon: Search,
      headingWhite: '1. Understand Your Business and ',
      headingAccent: 'Choose a Useful Starting Task',
      paragraphs: [
        'We begin by discussing your workflow, recurring questions and current systems.',
        'The first priority is identifying a problem worth solving. We consider how often the task occurs, how much manual work it creates and whether the necessary information is available.',
        'A focused initial project makes it easier to test usefulness before expanding.',
      ],
    },
    {
      id: 'step-2',
      icon: ShieldCheck,
      headingWhite: '2. Define Information Sources, ',
      headingAccent: 'Permissions and Boundaries',
      paragraphs: [
        'We identify the content the assistant can use and the actions it may perform.',
        'This includes deciding which questions it should answer, what it should refer to your team and whether outputs require approval. We also establish responsibility for keeping source information current.',
        'Clear boundaries give the project a practical foundation.',
      ],
    },
    {
      id: 'step-3',
      icon: GitBranch,
      headingWhite: '3. Design the User Experience and ',
      headingAccent: 'Build the Agreed Connections',
      paragraphs: [
        'We plan how customers or staff will interact with the assistant, then develop the agreed functionality.',
        'This can include conversation flows, information retrieval, business rules and compatible integrations. The interface should make the next step clear and provide useful alternatives when the assistant cannot complete a request.',
      ],
    },
    {
      id: 'step-4',
      icon: Wrench,
      headingWhite: '4. Test ',
      headingAccent: 'Realistic Scenarios',
      paragraphs: [
        'Testing should include common requests, unclear questions, missing information and situations outside the assistant’s scope.',
        'For connected workflows, we also assess what happens when a system is unavailable or an action cannot be completed. Your team can review sample responses and refine the assistant before launch.',
      ],
    },
    {
      id: 'step-5',
      icon: Sparkles,
      headingWhite: '5. Launch, Review ',
      headingAccent: 'and Improve',
      paragraphs: [
        'A controlled rollout helps identify where the assistant is useful and where adjustments are needed.',
        'Ongoing maintenance and support should be agreed as part of the project. Changes to services, documents, software or business rules may require updates to keep the assistant relevant.',
      ],
    },
  ];

  const controlChecklist = [
    'Staff approval before sending drafted communications.',
    'Limited permissions for connected applications.',
    'Clear handover for complaints or unusual requests.',
    'Source references for internal answers.',
    'Defined processes for maintaining business information.',
  ];

  const faqs: { question: string; answer: React.ReactNode }[] = [
    {
      question: 'Can a Small Business Benefit from an AI Assistant?',
      answer:
        'Yes, when there is a suitable task and reliable information to support it. Repetitive enquiries, internal information searches and routine drafting are possible starting points. The expected benefit should be considered against setup, review and ongoing costs.',
    },
    {
      question: 'Can You Build an Assistant for My Existing Website?',
      answer:
        'We can assess your current website and recommend an implementation approach. Compatibility depends on the platform, access available and required features. Some projects need only a suitable interface, while others require additional development or connected services.',
    },
    {
      question: 'Will the Assistant Understand My Business?',
      answer:
        'It can be configured to use approved information about your services, processes and policies. Its usefulness depends on the quality of that material and how the system retrieves and applies it. Missing or outdated information needs to be addressed.',
    },
    {
      question: 'Do I Need to Replace My Existing Software?',
      answer:
        'Not necessarily. Your existing systems may support the required integrations. We review their capabilities first and explain any limitations. Replacing software should be a separate business decision based on the wider requirements.',
    },
    {
      question: 'Can an AI Assistant Work Outside Business Hours?',
      answer:
        'It can be configured to remain available outside staffed hours, subject to hosting and service availability. It may answer approved questions or collect enquiries, while requests requiring a person can be queued for your team’s next available response.',
    },
    {
      question: 'Will It Send Messages or Change Records Automatically?',
      answer:
        'Only if those functions are explicitly included and configured. An initial implementation can focus on preparing drafts and recommendations for review. Any automatic action should have defined permissions, conditions and handling for unsuccessful attempts.',
    },
    {
      question: 'How Long Does Development Take?',
      answer:
        'Timing depends on the scope, integration complexity and readiness of your business information. A focused assistant generally needs less work than a system supporting several teams and applications. We can provide a schedule after reviewing your requirements.',
    },
    {
      question: 'How Do We Measure Whether It Is Useful?',
      answer:
        'Agree on measures before launch. These might include enquiry completeness, response accuracy, time spent reviewing drafts, successful handovers and staff usage. Compare results with your existing process, including the effort required to maintain the assistant.',
    },
    {
      question: 'Does an AI Assistant Improve SEO or AI Overview Rankings?',
      answer: (
        <>
          Adding an assistant does not automatically improve search visibility.
          Important service information should still be available on accessible
          website pages. Google’s{' '}
          <a
            href="https://developers.google.com/search/docs/appearance/ai-features"
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>guidance on AI features and websites</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>{' '}
          explains that established SEO practices remain relevant and inclusion
          is not guaranteed.
        </>
      ),
    },
    {
      question: 'Do You Work with Businesses Outside the Gold Coast?',
      answer:
        'Yes. Chine Digital is based on the Gold Coast, Queensland, and provides digital services Australia-wide. We can discuss your workflows, systems and requirements remotely, then define an appropriate development scope.',
    },
  ];

  return (
    <div className="relative z-10 overflow-x-clip">
      {/* =====================================================================
          SECTION 1: CUSTOM AI BUSINESS ASSISTANT DEVELOPMENT FOR GOLD COAST BUSINESSES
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
                className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">
                  Custom AI Business Assistant Development{' '}
                </span>
                <span className="text-[#38BDF8]">
                  for Gold Coast Businesses
                </span>
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  An AI business assistant is a software tool that helps
                  customers or staff complete defined tasks using approved
                  information and, where configured, connected business systems.
                  It can answer questions, prepare drafts, summarise information
                  and assist with workflows within agreed limits.
                </p>
                <p>
                  For a growing business, this could mean collecting a clearer
                  enquiry before your team calls back. For an office team, it
                  could mean finding an internal procedure without searching
                  through several folders. For an online retailer, it could mean
                  helping customers understand product information before they
                  purchase.
                </p>
                <p>
                  Chine Digital brings together custom development,{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-solutions')}
                    className={inlineLinkClass}
                  >
                    AI solutions
                  </button>{' '}
                  and business process planning to create assistants with a
                  clear purpose. We consider where information comes from, how
                  it stays current and what should happen when the assistant
                  cannot confidently help.
                </p>
                <p className="text-white font-medium border-l-2 border-[#38BDF8] pl-4">
                  The aim is a useful business tool that fits how you work and
                  gives your team greater control over repetitive tasks.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5 shadow-2xl shadow-[#0866FF]/15">
                {!heroImgFailed ? (
                  <img
                    src={assistantHeroImg}
                    alt="Custom AI business assistant workspace displaying approved company knowledge, structured enquiry details and human draft review"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#091224] flex items-center justify-center">
                    <Bot className="w-14 h-14 text-[#38BDF8]/70" />
                  </div>
                )}

                <div className="mt-2.5 px-4 py-2.5 rounded-2xl bg-[#070E1F]/90 border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-white font-['Space_Grotesk']">
                    Approved Knowledge · Structured Enquiries · Draft Review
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
          SECTION 2: WHAT CAN AN AI BUSINESS ASSISTANT HELP YOUR BUSINESS DO?
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10 bg-[#070D1D]/55">
        <div className={SITE_CONTAINER}>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
              <Layers className="w-4 h-4" />
              <span>Practical Business Applications</span>
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">
                What Can an AI Business Assistant{' '}
              </span>
              <span className="text-[#38BDF8]">Help Your Business Do?</span>
            </h2>
            <div className="nexus-title-line" />

            <p className="pt-2 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              The right starting point is usually a repeated task with clear
              inputs, reliable information and an outcome you can assess. Your
              assistant’s capabilities depend on the agreed scope, available
              data and integrations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.id}
                  className="nexus-card p-7 sm:p-8 rounded-3xl border border-white/10 hover:border-[#38BDF8]/45 transition-all duration-300 flex flex-col space-y-5"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8] shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk'] leading-snug">
                    <span className="text-white">{cap.titleWhite}</span>
                    <span className="text-[#38BDF8]">{cap.titleAccent}</span>
                  </h3>

                  <div className="space-y-3.5 text-sm text-[#CBD5E1] leading-relaxed">
                    {cap.paragraphs.map((para, pIdx) => (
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
          SECTION 3: AI ASSISTANTS, CHATBOTS AND AI AGENTS: WHICH DO YOU NEED?
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-5xl mx-auto space-y-8">
            <div className="max-w-3xl mx-auto text-center space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
                <Cpu className="w-4 h-4" />
                <span>Choosing the Right Architecture</span>
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">
                  AI Assistants, Chatbots and AI Agents:{' '}
                </span>
                <span className="text-[#38BDF8]">Which Do You Need?</span>
              </h2>
              <div className="nexus-title-line" />

              <p className="pt-2 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                These terms often overlap. The most useful distinction is what
                you want the system to do and how much authority it should have.
              </p>
            </div>

            {/* Clean Responsive Comparison Table */}
            <div className="nexus-card rounded-3xl border border-[#38BDF8]/25 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="bg-[#081228] border-b border-white/10">
                      <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-[#38BDF8] font-['Space_Grotesk']">
                        Solution
                      </th>
                      <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-[#38BDF8] font-['Space_Grotesk']">
                        Typical role
                      </th>
                      <th className="py-4 px-6 text-xs font-bold uppercase tracking-wider text-[#38BDF8] font-['Space_Grotesk']">
                        Example
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-sm">
                    {comparisonRows.map((row) => (
                      <tr
                        key={row.solution}
                        className={
                          row.featured
                            ? 'bg-[#0866FF]/12'
                            : 'hover:bg-white/[0.02] transition-colors'
                        }
                      >
                        <td className="py-4 px-6 font-bold text-white font-['Space_Grotesk'] whitespace-nowrap">
                          <span className="inline-flex items-center gap-2">
                            {row.featured && (
                              <span
                                aria-hidden="true"
                                className="w-2 h-2 rounded-full bg-[#38BDF8]"
                              />
                            )}
                            <span
                              className={
                                row.featured ? 'text-[#38BDF8]' : 'text-white'
                              }
                            >
                              {row.solution}
                            </span>
                          </span>
                        </td>
                        <td className="py-4 px-6 text-[#CBD5E1] leading-relaxed">
                          {row.role}
                        </td>
                        <td className="py-4 px-6 text-[#CBD5E1] leading-relaxed">
                          {row.example}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="nexus-card p-7 sm:p-8 rounded-3xl border border-white/10 space-y-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              <p>
                A business assistant may include a chatbot interface and
                selected automated actions. More autonomy is not automatically
                more useful; the right design depends on the task and the
                consequences of an error.
              </p>
              <p>
                Chine Digital can help assess whether your project needs{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-chatbot-development')}
                  className={inlineLinkClass}
                >
                  AI chatbot development
                </button>
                , an assistant,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-agent-development')}
                  className={inlineLinkClass}
                >
                  AI agent development
                </button>{' '}
                or a simpler automation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: CONNECT YOUR AI ASSISTANT WITH YOUR WEBSITE AND BUSINESS SYSTEMS
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10 bg-[#070D1D]/55">
        <div className={SITE_CONTAINER}>
          <div className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
                  <GitBranch className="w-4 h-4" />
                  <span>Connected Architecture</span>
                </div>

                <h2
                  className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
                  style={{ textWrap: 'balance' }}
                >
                  <span className="text-white">Connect Your AI Assistant </span>
                  <span className="text-[#38BDF8]">
                    with Your Website and Business Systems
                  </span>
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    An assistant becomes more useful when it can work with the
                    right information at the right point in your process.
                  </p>
                  <p>
                    Depending on compatibility and project scope, potential
                    connections include your website, CRM, enquiry forms,
                    approved document sources, calendars and business
                    applications. Each connection needs a clear purpose and an
                    agreed level of access.
                  </p>
                  <p>
                    Our{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('api-integration')}
                      className={inlineLinkClass}
                    >
                      API integration
                    </button>{' '}
                    services support planning for how information moves between
                    systems. We assess available interfaces, account
                    permissions, subscription limitations and any additional
                    development required before confirming an integration.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#0D162C] p-2.5 shadow-2xl shadow-black/40">
                  {!systemsImgFailed ? (
                    <img
                      src={systemsBridgeImg}
                      alt="Gold Coast specialists planning modular system integrations linking website portal, CRM database, calendar and knowledge base"
                      onError={() => setSystemsImgFailed(true)}
                      className="w-full aspect-[16/10] object-cover rounded-2xl"
                    />
                  ) : (
                    <div className="w-full aspect-[16/10] rounded-2xl bg-[#091224] flex items-center justify-center">
                      <GitBranch className="w-14 h-14 text-[#38BDF8]/70" />
                    </div>
                  )}

                  <div className="mt-2.5 px-4 py-2.5 rounded-2xl bg-[#070E1F]/90 border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-white font-['Space_Grotesk']">
                      Website Portal · CRM · Calendar · Approved Knowledge
                    </span>
                    <span className="text-[#38BDF8] font-mono">
                      Gold Coast Studio
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Two H3 Sub-blocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="nexus-card p-7 sm:p-9 rounded-3xl border border-white/10 hover:border-[#38BDF8]/40 transition-colors space-y-4">
                <div className="w-11 h-11 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                  <Globe className="w-5 h-5" />
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk'] leading-snug">
                  <span className="text-white">Website and Customer </span>
                  <span className="text-[#38BDF8]">Portal Integration</span>
                </h3>

                <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    An assistant can be incorporated into a suitable website or
                    customer portal as part of the overall user experience.
                  </p>
                  <p>
                    Through our{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('website-development')}
                      className={inlineLinkClass}
                    >
                      website development
                    </button>{' '}
                    services, we consider placement, mobile usability,
                    accessibility and clear routes to contact your business.
                    Customers should be able to understand the assistant’s
                    purpose and reach a person when needed.
                  </p>
                </div>
              </article>

              <article className="nexus-card p-7 sm:p-9 rounded-3xl border border-white/10 hover:border-[#38BDF8]/40 transition-colors space-y-4">
                <div className="w-11 h-11 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                  <Cpu className="w-5 h-5" />
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk'] leading-snug">
                  <span className="text-white">CRM and Operational </span>
                  <span className="text-[#38BDF8]">Software Integration</span>
                </h3>

                <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  <p>
                    For internal workflows, an assistant may prepare structured
                    information for your CRM or help staff retrieve authorised
                    records.
                  </p>
                  <p>
                    Where existing software does not support the required
                    process,{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('custom-software-development')}
                      className={inlineLinkClass}
                    >
                      custom software development
                    </button>{' '}
                    may provide a suitable interface or supporting application.
                    Any ability to change records should be deliberately scoped,
                    tested and restricted.
                  </p>
                  <p>We confirm what is practical before recommending a build.</p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: PRACTICAL AI ASSISTANT IDEAS FOR GOLD COAST BUSINESSES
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
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
              <MapPin className="w-4 h-4" />
              <span>Gold Coast Industry Scenarios</span>
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">Practical AI Assistant Ideas </span>
              <span className="text-[#38BDF8]">for Gold Coast Businesses</span>
            </h2>
            <div className="nexus-title-line" />

            <p className="pt-2 text-sm sm:text-base text-[#E2E8F0] leading-relaxed">
              Different businesses need different workflows. The examples below
              illustrate possible applications; they are not claims about
              completed Chine Digital projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {industryIdeas.map((idea, idx) => {
              const Icon = idea.icon;
              const colSpanClass =
                idx < 3
                  ? 'lg:col-span-2'
                  : idx === 3
                    ? 'lg:col-span-3'
                    : 'md:col-span-2 lg:col-span-3';
              return (
                <article
                  key={idea.id}
                  className={`${colSpanClass} p-7 sm:p-8 rounded-3xl bg-[#09132A]/85 border border-[#38BDF8]/25 hover:border-[#38BDF8]/50 backdrop-blur-md transition-colors flex flex-col space-y-4`}
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#0866FF]/20 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-xl font-extrabold font-['Space_Grotesk'] leading-snug">
                    <span className="text-white">{idea.titleWhite}</span>
                    <span className="text-[#38BDF8]">{idea.titleAccent}</span>
                  </h3>

                  <div className="space-y-3 text-sm text-[#E2E8F0] leading-relaxed">
                    {idea.paragraphs.map((para, pIdx) => (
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
          SECTION 6: OUR AI BUSINESS ASSISTANT DEVELOPMENT PROCESS
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
              <Layers className="w-4 h-4" />
              <span>Clear Project Delivery</span>
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">Our AI Business Assistant </span>
              <span className="text-[#38BDF8]">Development Process</span>
            </h2>
            <div className="nexus-title-line" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {devProcessSteps.map((step, idx) => {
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
          SECTION 7: KEEP YOUR TEAM IN CONTROL
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10 bg-[#070D1D]/55">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
                <ShieldCheck className="w-4 h-4" />
                <span>Boundaries, Approvals &amp; Governance</span>
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-white">Keep Your Team </span>
                <span className="text-[#38BDF8]">in Control</span>
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  AI-generated answers can be incorrect, incomplete or
                  unsuitable for a particular situation. A well-scoped assistant
                  needs clear limits and a reliable route to human help.
                </p>
                <p>
                  During planning, we discuss practical controls such as
                  restricting access to approved information, separating staff
                  and customer functions, and requiring review before selected
                  actions.
                </p>
                <p className="text-white font-medium">
                  Depending on the project, this may include:
                </p>

                <ul className="space-y-2.5 pt-1">
                  {controlChecklist.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5" />
                      <span className="text-[#E2E8F0]">{point}</span>
                    </li>
                  ))}
                </ul>

                <p className="pt-1">
                  Data handling also forms part of the design discussion.
                  Hosting location, retention, provider settings and access
                  arrangements depend on the selected technology and should be
                  confirmed before implementation.
                </p>
                <p>
                  For general background on adopting AI, the{' '}
                  <a
                    href="https://www.industry.gov.au/science-technology-and-innovation/technology/artificial-intelligence"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={extLinkClass}
                  >
                    <span>
                      Australian Government’s artificial intelligence resources
                      for businesses
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>{' '}
                  provide a useful starting point.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5 shadow-2xl shadow-[#0866FF]/15">
                {!controlsImgFailed ? (
                  <img
                    src={humanControlsImg}
                    alt="AI governance and staff approval console showing role permissions, pending review queue and verified source references"
                    onError={() => setControlsImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#091224] flex items-center justify-center">
                    <ShieldCheck className="w-14 h-14 text-[#38BDF8]/70" />
                  </div>
                )}

                <div className="mt-2.5 px-4 py-2.5 rounded-2xl bg-[#070E1F]/90 border border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-white font-['Space_Grotesk']">
                    Staff Approvals · Scoped Permissions · Source References
                  </span>
                  <span className="text-[#38BDF8] font-mono">
                    Human-in-the-Loop
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: WHY CHOOSE CHINE DIGITAL FOR AI BUSINESS ASSISTANTS?
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
              <Sparkles className="w-4 h-4" />
              <span>Gold Coast Digital Engineering</span>
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">Why Choose Chine Digital </span>
              <span className="text-[#38BDF8]">
                for AI Business Assistants?
              </span>
            </h2>
            <div className="nexus-title-line" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Block 1 */}
            <article className="nexus-card p-7 sm:p-9 rounded-3xl border border-white/10 hover:border-[#38BDF8]/40 transition-colors space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                <Layers className="w-5 h-5" />
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk'] leading-snug">
                <span className="text-white">Development Expertise </span>
                <span className="text-[#38BDF8]">
                  Across Your Digital Systems
                </span>
              </h3>

              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Chine Digital combines custom web design and development with
                  AI automation, E-commerce, software and mobile app development.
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
                  capabilities include PHP, HTML, CSS, JavaScript and modern web
                  technologies. This broader development focus helps us consider
                  how an assistant will fit into your website, customer journey
                  and operational systems.
                </p>
                <p>
                  Where your project extends beyond a website interface, our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('mobile-app-development')}
                    className={inlineLinkClass}
                  >
                    mobile app development
                  </button>{' '}
                  capabilities can support planning for an appropriate mobile
                  experience.
                </p>
              </div>
            </article>

            {/* Block 2 */}
            <article className="nexus-card p-7 sm:p-9 rounded-3xl border border-white/10 hover:border-[#38BDF8]/40 transition-colors space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                <Search className="w-5 h-5" />
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk'] leading-snug">
                <span className="text-white">
                  A Practical Connection Between{' '}
                </span>
                <span className="text-[#38BDF8]">
                  Marketing and Enquiry Handling
                </span>
              </h3>

              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Attracting an enquiry is one part of the customer journey.
                  Collecting useful information and helping someone take the
                  next step also matter.
                </p>
                <p>
                  Our services include SEO, digital marketing, answer engine
                  optimisation (AEO) and generative engine optimisation (GEO).
                  We can consider these alongside an assistant’s role in
                  supporting visitors once they reach your business.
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
                  services address search discoverability as a separate
                  discipline. Installing an assistant does not itself guarantee
                  better rankings.
                </p>
              </div>
            </article>

            {/* Block 3 */}
            <article className="nexus-card p-7 sm:p-9 rounded-3xl border border-white/10 hover:border-[#38BDF8]/40 transition-colors space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                <Cpu className="w-5 h-5" />
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk'] leading-snug">
                <span className="text-white">Recommendations </span>
                <span className="text-[#38BDF8]">
                  Based on Your Requirements
                </span>
              </h3>

              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Your project may need a custom assistant, a simpler form or a
                  defined automation. We assess the workflow before recommending
                  the solution.
                </p>
                <p>
                  We also consider the effort involved in maintaining
                  information and reviewing outputs. A tool needs to be
                  manageable for the people using it after launch.
                </p>
              </div>
            </article>

            {/* Block 4 */}
            <article className="nexus-card p-7 sm:p-9 rounded-3xl border border-white/10 hover:border-[#38BDF8]/40 transition-colors space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                <MapPin className="w-5 h-5" />
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold font-['Space_Grotesk'] leading-snug">
                <span className="text-white">Gold Coast Focus, </span>
                <span className="text-[#38BDF8]">Australia-Wide Service</span>
              </h3>

              <div className="space-y-3.5 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  We work with businesses across the Gold Coast, including
                  Southport, Surfers Paradise, Broadbeach, Robina, Nerang and
                  Burleigh Heads, as well as clients throughout Australia.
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
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: HOW MUCH DOES A CUSTOM AI BUSINESS ASSISTANT COST?
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10 bg-[#070D1D]/55">
        <div className={SITE_CONTAINER}>
          <div className="max-w-5xl mx-auto">
            <div className="nexus-card p-8 sm:p-10 lg:p-12 rounded-3xl border border-[#38BDF8]/25 space-y-6">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8] shrink-0">
                  <DollarSign className="w-6 h-6" />
                </div>
                <h2
                  className="text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.15]"
                  style={{ textWrap: 'balance' }}
                >
                  <span className="text-white">
                    How Much Does a Custom AI{' '}
                  </span>
                  <span className="text-[#38BDF8]">
                    Business Assistant Cost?
                  </span>
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Pricing depends on what the assistant needs to do, the
                  information it uses and the systems it connects with.
                </p>
                <p>
                  A focused assistant answering questions from approved content
                  has different requirements from an internal tool with account
                  access, multiple integrations and approval workflows.
                </p>
                <p>
                  Project costs may include discovery, development, integration,
                  testing and staff handover. Ongoing costs can include hosting,
                  AI provider usage, software subscriptions and agreed
                  maintenance.
                </p>
                <p className="text-white font-medium border-l-2 border-[#38BDF8] pl-4">
                  Before proceeding, establish what is included in the build,
                  which charges are recurring and how usage affects cost. Share
                  your intended workflow with Chine Digital so we can assess the
                  requirements and prepare a project quote.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-all duration-200 shadow-lg shadow-[#0866FF]/25 cursor-pointer"
                >
                  <span>Request a Project Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="px-5 py-3 rounded-xl bg-[#060C1D] border border-[#38BDF8]/30 hover:border-[#38BDF8] text-white text-sm font-semibold cursor-pointer transition-colors"
                >
                  Launch Scope Calculator
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 10: FREQUENTLY ASKED QUESTIONS - AI BUSINESS ASSISTANTS
      ====================================================================== */}
      <section className="relative py-16 sm:py-20 lg:py-24 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
              <Sparkles className="w-4 h-4" />
              <span>Answers Before You Start</span>
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              <span className="text-white">Frequently Asked Questions - </span>
              <span className="text-[#38BDF8]">AI Business Assistants</span>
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
          SECTION 11: DISCUSS YOUR AI BUSINESS ASSISTANT WITH CHINE DIGITAL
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
              <span className="text-white">
                Discuss Your AI Business Assistant{' '}
              </span>
              <span className="text-[#38BDF8]">with Chine Digital</span>
            </h2>

            <p className="text-base sm:text-lg font-semibold text-[#38BDF8] font-['Space_Grotesk']">
              Start with one task your team repeats every day.
            </p>

            <div className="space-y-3.5 text-sm sm:text-base text-[#E2E8F0] leading-relaxed max-w-3xl mx-auto">
              <p>
                Whether that is answering service questions, organising
                enquiries or finding internal information, Chine Digital can
                help assess where an AI assistant may be useful and what a
                practical first version should include.
              </p>
              <p>
                Tell us what your team does manually, which software you use and
                where you would like support. We will help turn that information
                into a clearer project scope.
              </p>
              <p className="text-white font-semibold pt-1">
                Chine Digital — Your One-Stop Solutions for All Business Digital
                Needs.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-all duration-200 shadow-lg shadow-[#0866FF]/30 cursor-pointer"
              >
                <span>Request an AI Business Assistant Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="px-5 py-3.5 rounded-xl bg-[#0D162C]/90 border border-[#38BDF8]/35 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" />
                <span>Phone: {BRAND_INFO.phone}</span>
              </a>

              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="px-5 py-3.5 rounded-xl bg-[#0D162C]/90 border border-white/15 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#38BDF8]" />
                <span>Email: {BRAND_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
