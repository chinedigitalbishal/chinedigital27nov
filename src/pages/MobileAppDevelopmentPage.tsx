import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Layers,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO } from '../data/chineContent';
import { getServiceCategoryBySlug } from '../data/servicesCatalog';
import { PageRoute } from '../types';

interface MobileAppDevelopmentPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

type PreviewPlatform = 'ios' | 'android' | 'cross';

export const MobileAppDevelopmentPage: React.FC<
  MobileAppDevelopmentPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [activePreview, setActivePreview] = useState<PreviewPlatform>('ios');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const softwareCategory = getServiceCategoryBySlug('service-software');
  const inlineLinkClass =
    'text-[#38BDF8] hover:underline font-semibold cursor-pointer inline';

  const platformShowcase: Record<
    PreviewPlatform,
    {
      label: string;
      platformLine: string;
      appTitle: string;
      appSubtitle: string;
      items: { title: string; meta: string; status: string }[];
      footerNote: string;
    }
  > = {
    ios: {
      label: 'iOS App',
      platformLine: 'iPhone & iPad · Swift / Native UX',
      appTitle: 'Customer Booking & Account Portal',
      appSubtitle: 'Gold Coast Service Business · Live Sync',
      items: [
        {
          title: 'Service Inspection Request',
          meta: 'Southport, QLD · 09:30 AM',
          status: 'Confirmed',
        },
        {
          title: 'Invoice #CD-2048 Payment',
          meta: 'Apple Pay · CRM Synced',
          status: 'Paid',
        },
        {
          title: 'Real-Time Push Update',
          meta: 'Technician En Route Alert',
          status: 'Sent',
        },
      ],
      footerNote: 'Native iOS navigation, push alerts & Apple App Store readiness',
    },
    android: {
      label: 'Android App',
      platformLine: 'Android Phones & Tablets · Field Team App',
      appTitle: 'Field Operations & Job Dispatch',
      appSubtitle: 'Offline-Ready Inspection & Sign-Off',
      items: [
        {
          title: 'Job #412 · Robina Site Audit',
          meta: 'Photos + Checklist Attached',
          status: 'In Progress',
        },
        {
          title: 'Digital Customer Sign-Off',
          meta: 'Synced to Business System',
          status: 'Verified',
        },
        {
          title: 'Offline Queue Upload',
          meta: '3 Site Reports Saved Locally',
          status: 'Ready',
        },
      ],
      footerNote: 'Engineered across screen sizes & Android quality guidelines',
    },
    cross: {
      label: 'Cross-Platform',
      platformLine: 'iOS + Android · Shared Codebase',
      appTitle: 'Unified Booking & E-commerce App',
      appSubtitle: 'Connected Website, CRM & Storefront',
      items: [
        {
          title: 'Live Order & Delivery Status',
          meta: 'Connected to E-commerce API',
          status: 'Live',
        },
        {
          title: 'Customer Loyalty Account',
          meta: 'Surfers Paradise · Active Member',
          status: 'Synced',
        },
        {
          title: 'AI Support Assistant',
          meta: 'Instant FAQ & Booking Handoff',
          status: 'Active',
        },
      ],
      footerNote: 'React Native & Flutter evaluated honestly around your scope',
    },
  };

  const servicesList: {
    num: string;
    title: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      num: '01',
      title: 'iOS App Development for iPhone and iPad',
      paragraphs: [
        'Apple devices are widely used by Australian consumers and businesses, making iOS development an important consideration for many mobile application projects.',
        'Our iOS app development services focus on creating user-friendly applications designed for the Apple ecosystem.',
        'Depending on the project, an iOS application may include appointment bookings, customer accounts, secure payments, push notifications, location-based features or integration with existing business systems.',
        'We consider navigation, accessibility, performance, security and compatibility when planning applications intended for iPhone and iPad users.',
      ],
    },
    {
      num: '02',
      title: 'Android App Development Gold Coast',
      paragraphs: [
        'Android applications provide businesses with access to customers and employees using a broad range of smartphones and tablets.',
        'Chine Digital provides Android mobile application development solutions tailored to different business requirements.',
        'Potential applications include customer service platforms, business management tools, job scheduling systems, field service applications and online ordering solutions.',
        'Android development requires careful consideration of different device sizes, operating system versions and user experiences.',
        'Our approach focuses on selecting suitable technologies and designing applications that are practical for their intended audience.',
      ],
    },
    {
      num: '03',
      title: 'Cross-Platform Mobile App Development',
      paragraphs: [
        'For businesses that want to reach both iOS and Android users, cross-platform app development may provide an effective alternative to building separate applications.',
        'Frameworks such as Flutter and React Native can support development for multiple operating systems using a shared codebase.',
        'This approach can be suitable for booking applications, customer portals, internal business systems and many other mobile products.',
        'However, cross-platform development is not automatically the best option for every project.',
        "The appropriate approach depends on the application's features, performance requirements, device integrations, maintenance needs and available budget.",
        'We help businesses evaluate these considerations before selecting a development direction.',
      ],
    },
    {
      num: '04',
      title: 'Custom Business Mobile Applications',
      paragraphs: [
        'Many businesses rely on spreadsheets, paperwork and disconnected software to manage everyday operations.',
        'A custom mobile application can bring important business activities into one accessible system.',
        'Business applications can be designed to support staff scheduling, job allocation, customer records, inspections, digital forms, task management, reporting and internal communication.',
        'For example, a field service application might allow employees to access job details, upload site photographs, complete inspection forms and submit reports while working away from the office.',
        <React.Fragment key="biz-workflow-link">
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-workflow-automation')}
            className={inlineLinkClass}
          >
            business workflow automation
          </button>{' '}
          solutions can complement these applications by reducing repetitive administrative tasks.
        </React.Fragment>,
      ],
    },
    {
      num: '05',
      title: 'Customer-Facing and E-commerce Mobile Apps',
      paragraphs: [
        'Mobile applications can also provide customers with a convenient way to interact with your business.',
        'Depending on your industry, a customer-facing app might support service bookings, order tracking, account management, notifications, loyalty programmes or digital purchases.',
        'For businesses already selling products online, mobile application development may complement an established E-commerce website.',
        <React.Fragment key="ecom-dev-link">
          We can also explore solutions that connect mobile applications with existing{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-website-design')}
            className={inlineLinkClass}
          >
            E-commerce website development
          </button>{' '}
          platforms, helping businesses manage customer experiences across multiple digital channels.
        </React.Fragment>,
      ],
    },
    {
      num: '06',
      title: 'Startup App Development and Minimum Viable Products',
      paragraphs: [
        'Launching a new application does not always require building every planned feature immediately.',
        'A minimum viable product (MVP) is an initial version of an application containing the essential functionality needed to test an idea with real users.',
        'This approach can help startups and business owners validate assumptions, gather feedback and prioritise future development.',
        'Chine Digital can help businesses define their initial feature requirements, assess technical feasibility and plan a practical development roadmap.',
        'The objective is to create a foundation for an application that can evolve as the business learns more about its users.',
      ],
    },
  ];

  const processSteps: {
    num: string;
    title: string;
    paragraphs: string[];
  }[] = [
    {
      num: '01',
      title: '1. Initial Consultation and Requirement Analysis',
      paragraphs: [
        'We begin by understanding your business, intended users and the problem your application needs to solve.',
        'This includes discussing the application concept, essential functions, potential integrations, commercial objectives and available budget.',
        'If you already have an existing application, we can discuss the improvements or additional functionality you require.',
      ],
    },
    {
      num: '02',
      title: '2. App Planning and Development Strategy',
      paragraphs: [
        'Once the project requirements are clearer, we can assess the technical approach.',
        'This may involve determining whether a native app, cross-platform application or web-based solution is appropriate.',
        'We also consider the proposed feature set, application architecture, integrations, hosting requirements and development priorities.',
        'A clear scope helps establish the deliverables and responsibilities associated with the project.',
      ],
    },
    {
      num: '03',
      title: '3. UI/UX Design and Prototyping',
      paragraphs: [
        'The design stage focuses on how users will navigate and interact with the application.',
        'Depending on the project, this can include user journeys, wireframes, screen layouts and interactive prototypes.',
        'The objective is to identify usability concerns and improve important workflows before development progresses.',
      ],
    },
    {
      num: '04',
      title: '4. Mobile Application Development',
      paragraphs: [
        'During development, the approved application features are implemented using technologies selected for the project.',
        'This may involve building user interfaces, creating databases, developing backend functionality and connecting external software platforms.',
        'Where appropriate, development can be organised into stages to allow progress reviews and feedback.',
      ],
    },
    {
      num: '05',
      title: '5. Application Testing and Quality Assurance',
      paragraphs: [
        'Testing is an important part of preparing an application for practical use.',
        'Relevant testing activities may cover functionality, navigation, device compatibility, performance, security considerations and user workflows.',
        'We also consider how the application behaves when users encounter errors, enter incorrect information or experience connectivity problems.',
      ],
    },
    {
      num: '06',
      title: '6. App Launch and Ongoing Development',
      paragraphs: [
        'Once an application is ready for release, the next steps depend on its intended distribution.',
        "Customer-facing applications may require preparation for Apple's App Store or Google Play, while internal business applications may use a different deployment approach.",
        'Store submission requirements, account responsibilities and ongoing support arrangements should be agreed upon as part of the project scope.',
        'After launch, applications may need updates, security improvements, bug fixes and additional features as business requirements change.',
      ],
    },
  ];

  const industryItems = [
    {
      num: '01',
      title: 'Trades, Construction and Field Services',
      paragraphs: [
        'Mobile applications can support job scheduling, staff communication, inspection checklists, digital forms and customer updates.',
        'These capabilities may be useful for trade businesses and construction-related operations that manage employees across multiple locations.',
      ],
    },
    {
      num: '02',
      title: 'Retail and E-commerce',
      paragraphs: [
        'Retail applications may support product browsing, customer accounts, purchase tracking, loyalty features and communication with existing online stores.',
        'Businesses can also explore connections between their mobile application and inventory or order management systems.',
      ],
    },
    {
      num: '03',
      title: 'Tourism and Hospitality',
      paragraphs: [
        'For Gold Coast tourism and hospitality businesses, mobile applications may provide booking functionality, digital itineraries, event information, customer notifications or personalised service experiences.',
        'The most appropriate features depend on the business model and customer requirements.',
      ],
    },
    {
      num: '04',
      title: 'Fitness and Membership Businesses',
      paragraphs: [
        'Fitness applications may include membership information, class bookings, training schedules, customer accounts and progress tracking.',
        'These features can help create a more convenient experience for customers who regularly interact with a business.',
      ],
    },
    {
      num: '05',
      title: 'Property, Cleaning and Service Businesses',
      paragraphs: [
        'Businesses managing appointments, inspections or mobile workforces may benefit from applications that organise customer records, job information, photographs and service reports.',
        'Every application should be tailored to the actual requirements of the business, rather than relying on a generic set of features.',
      ],
    },
  ];

  const whyChooseItems: {
    num: string;
    title: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      num: '01',
      title: 'Gold Coast-Based Digital Agency',
      paragraphs: [
        'Chine Digital is based on the Gold Coast, Queensland, and works with businesses locally and throughout Australia.',
        'Our understanding of local business marketing and digital operations helps us approach application development from a broader commercial perspective.',
      ],
    },
    {
      num: '02',
      title: 'Connected Digital Development Expertise',
      paragraphs: [
        'We provide more than standalone mobile application development.',
        <React.Fragment key="why-connected">
          Our services also include custom{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-design')}
            className={inlineLinkClass}
          >
            website design
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('php-website-development')}
            className={inlineLinkClass}
          >
            PHP development
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-ecommerce-development')}
            className={inlineLinkClass}
          >
            E-commerce solutions
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('web-application-development')}
            className={inlineLinkClass}
          >
            web applications
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-software-development')}
            className={inlineLinkClass}
          >
            custom software
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-workflow-automation')}
            className={inlineLinkClass}
          >
            business automation
          </button>
          ,{' '}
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
            onClick={() => onNavigate('digital-marketing')}
            className={inlineLinkClass}
          >
            digital marketing
          </button>
          .
        </React.Fragment>,
        'This allows us to consider how an application may fit into your existing digital environment.',
      ],
    },
    {
      num: '03',
      title: 'Solutions Based on Business Requirements',
      paragraphs: [
        'Different businesses require different technologies.',
        'We focus on understanding the actual problem before recommending an application structure, development platform or set of features.',
        'Where a simpler solution may be appropriate, we believe that should form part of the discussion.',
      ],
    },
    {
      num: '04',
      title: 'Clear Communication and Project Planning',
      paragraphs: [
        'We recognise the importance of understanding what is being developed, why particular features are required and how a project will progress.',
        'Our approach is based on discussing expectations, defining requirements and maintaining communication throughout the development process.',
      ],
    },
    {
      num: '05',
      title: 'A Focus on Long-Term Practical Value',
      paragraphs: [
        'A mobile application should remain useful after its initial launch.',
        'Scalability, maintenance, security, integrations and future business needs are therefore important considerations during planning.',
        <React.Fragment key="why-about-portfolio">
          Learn more{' '}
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className={inlineLinkClass}
          >
            about Chine Digital
          </button>{' '}
          or explore our{' '}
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className={inlineLinkClass}
          >
            portfolio
          </button>{' '}
          to learn about our wider digital services and projects.
        </React.Fragment>,
      ],
    },
  ];

  const faqs: { q: string; a: string }[] = [
    {
      q: 'What does a mobile app development company do?',
      a: 'A mobile app development company helps businesses plan, design, build and maintain applications for smartphones and tablets. Services may include iOS and Android development, user interface design, backend systems, integrations, testing and release preparation. The exact services depend on the project requirements.',
    },
    {
      q: 'Does Chine Digital develop mobile apps for iOS and Android?',
      a: "Yes. Chine Digital provides mobile app development services for businesses considering iOS, Android and cross-platform applications. The most suitable development approach depends on the application's functionality, intended users, device requirements and budget.",
    },
    {
      q: 'How much does it cost to develop a mobile app in Australia?',
      a: 'Mobile app development costs vary significantly based on complexity. Factors include the number of features, operating systems, custom design requirements, integrations, security needs and ongoing support. A project-specific estimate is more reliable than a generic price.',
    },
    {
      q: 'How long does it take to develop a mobile application?',
      a: "Development time depends on the application's scope, technical complexity and readiness of the project requirements. A smaller application with limited functionality may require less development time than a platform with multiple user roles, custom integrations and advanced features. A realistic schedule can be discussed after initial scoping.",
    },
    {
      q: 'Can you connect a mobile app to my existing website or CRM?',
      a: 'Yes, integration can be considered where the existing platform provides suitable technical access. Mobile applications may connect with websites, customer databases, CRM systems, booking tools, payment platforms and other business software. Integration feasibility should be confirmed during project planning.',
    },
    {
      q: 'Should I choose native or cross-platform app development?',
      a: 'Native development is designed for a specific operating system, while cross-platform frameworks can support multiple platforms through shared code. The right approach depends on performance requirements, device features, budget, maintenance considerations and the experience you want to provide.',
    },
    {
      q: 'Can artificial intelligence be integrated into a mobile app?',
      a: 'Yes. AI features can be incorporated into suitable applications. Possibilities include AI-assisted customer support, document processing, information search and workflow automation. Each feature should be evaluated for reliability, privacy, cost and practical business value.',
    },
    {
      q: 'Does my business need a mobile app or a mobile-friendly website?',
      a: 'A mobile-friendly website may be sufficient when customers primarily need information, online enquiries or straightforward booking functionality. A dedicated application may be more appropriate for frequent use, device-specific features, push notifications or offline workflows. The decision should reflect your business objectives.',
    },
    {
      q: 'Can Chine Digital help with app launch and ongoing maintenance?',
      a: "App release preparation and ongoing support can be included in the project discussion. Requirements may involve app store submissions, updates, bug fixes, security maintenance and future enhancements. The agreed scope should identify which launch and support services are included. App store approval remains subject to the relevant platform's review process.",
    },
    {
      q: 'Do you provide mobile app development outside the Gold Coast?',
      a: 'Yes. Chine Digital is based on the Gold Coast, Queensland, and provides digital development services to businesses across Australia. We can discuss mobile application requirements with startups, small businesses and growing organisations regardless of their Australian location.',
    },
  ];

  const currentShowcase = platformShowcase[activePreview];

  return (
    <div className="pt-6 pb-16 relative z-10 space-y-12 sm:space-y-16">
      {/* HERO SECTION WITH INTERACTIVE DEVICE PREVIEW */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Custom iOS, Android &amp; Cross-Platform Mobile Apps</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              Mobile App Development Gold Coast
            </h1>

            <h2 className="text-lg sm:text-xl font-semibold text-[#38BDF8] font-['Outfit'] leading-snug">
              Mobile App Development Gold Coast – Custom iOS &amp; Android Apps
            </h2>

            <p className="text-base font-semibold text-white font-['Outfit']">
              Smart Mobile Applications Designed Around Your Business
            </p>

            <div className="space-y-3 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              <p>
                Bring your business ideas to life with professional mobile app development on the Gold Coast. At Chine Digital, we help businesses plan, design and develop custom mobile applications that improve customer experiences, simplify everyday operations and create new opportunities for growth.
              </p>
              <p>
                Whether you need an iPhone application, an Android app, a cross-platform solution or a mobile application connected to your existing business systems, we focus on developing technology that serves a clear purpose.
              </p>
              <p>
                Our mobile app development services cover business applications, customer-facing platforms, booking systems, staff management tools, E-commerce applications and mobile solutions incorporating artificial intelligence (AI) and business automation.
              </p>
              <p>
                Based on the Gold Coast, Queensland, Chine Digital works with startups, small businesses and growing organisations throughout the Gold Coast and across Australia.
              </p>
            </div>

            <p className="text-sm text-white font-medium">
              Have an app idea?{' '}
              <button type="button" onClick={onOpenEstimator} className={inlineLinkClass}>
                Request a Mobile App Development Quote
              </button>{' '}
              or call{' '}
              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="text-[#38BDF8] hover:underline font-mono tabular-nums font-semibold"
              >
                0485 921 955
              </a>{' '}
              to discuss your requirements.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all duration-200 whitespace-nowrap"
              >
                <span>Request a Mobile App Development Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="tel:0485921955"
                className="px-5 py-3 rounded-xl bg-[#0D162C] hover:bg-[#121E3C] border border-[#1E3A8A] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-200 hover:border-[#38BDF8] whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" />
                <span>0485 921 955</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/40 bg-[#0D162C] p-5 sm:p-6 nexus-card-active space-y-4">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src="/assets/aistudio/chine-digital-logo-transparent-dark.webp"
                    alt="Chine Digital original Gold Coast agency emblem since 2017"
                    width={500}
                    height={114}
                    decoding="async"
                    className="chine-logo-dark h-7 w-auto object-contain shrink-0"
                  />
                  <img
                    src="/assets/aistudio/chine-digital-logo-transparent.webp"
                    alt="Chine Digital original Gold Coast agency emblem since 2017"
                    width={500}
                    height={114}
                    loading="lazy"
                    decoding="async"
                    className="chine-logo-light h-7 w-auto object-contain shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white font-['Outfit'] truncate">
                      Mobile App Architecture
                    </div>
                    <div className="text-xs text-[#8E9EB5] truncate">
                      iOS · Android · Cross-Platform
                    </div>
                  </div>
                </div>
                <Smartphone className="w-5 h-5 text-[#38BDF8] shrink-0" />
              </div>

              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#060A17] border border-white/10">
                {(['ios', 'android', 'cross'] as PreviewPlatform[]).map((key) => {
                  const active = activePreview === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActivePreview(key)}
                      className={`py-2 px-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active ? 'bg-[#0866FF] text-white' : 'text-[#8E9EB5] hover:text-white'
                      }`}
                    >
                      {platformShowcase[key].label}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-[#060A17]/80 border border-white/10 p-4 sm:p-5 space-y-3">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#38BDF8]">
                    {currentShowcase.platformLine}
                  </div>
                  <div className="text-base font-bold text-white font-['Outfit']">
                    {currentShowcase.appTitle}
                  </div>
                  <div className="text-xs text-[#8E9EB5]">
                    {currentShowcase.appSubtitle}
                  </div>
                </div>

                <div className="border-t border-white/10 divide-y divide-white/10">
                  {currentShowcase.items.map((item) => (
                    <div key={item.title} className="py-2.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white truncate">
                          {item.title}
                        </div>
                        <div className="text-xs text-[#8E9EB5] truncate">{item.meta}</div>
                      </div>
                      <span className="text-xs font-mono font-semibold text-[#38BDF8] shrink-0">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2.5 border-t border-white/10 flex items-center gap-2 text-xs text-[#8E9EB5]">
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>{currentShowcase.footerNote}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 1: Custom Mobile App Development for Gold Coast Businesses */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-3">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Gold Coast Mobile Engineering</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              Custom Mobile App Development for Gold Coast Businesses
            </h2>
            <div className="nexus-title-line !mx-0" />
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
            <p>
              A successful mobile application should do more than look attractive on a smartphone. It should solve a genuine problem, provide a positive user experience and support the objectives of the business behind it.
            </p>
            <p>
              Mobile app development involves planning, designing, building, testing and maintaining software applications for smartphones and tablets. For businesses, these applications can support customer bookings, online purchases, staff communication, workflow management, data collection and access to essential services.
            </p>
            <p>
              At Chine Digital, we approach mobile application development with your wider business requirements in mind. As a Gold Coast digital technology agency, we understand that mobile applications often need to communicate with websites, databases, customer management systems, payment platforms and other digital tools.
            </p>
            <p>
              Our broader expertise in{' '}
              <button type="button" onClick={() => onNavigate('custom-software-development')} className={inlineLinkClass}>
                custom software development
              </button>
              ,{' '}
              <button type="button" onClick={() => onNavigate('website-development')} className={inlineLinkClass}>
                website development
              </button>{' '}
              and{' '}
              <button type="button" onClick={() => onNavigate('business-workflow-automation')} className={inlineLinkClass}>
                business automation
              </button>{' '}
              allows us to consider these connections from the beginning.
            </p>
            <p>
              Rather than recommending unnecessary features or complicated technology, we aim to identify a practical development approach that supports your current requirements while allowing for future improvements.
            </p>
            <p>
              Whether you operate a local service business in Southport, a retail business in Robina, a tourism business in Surfers Paradise or a growing company elsewhere in Australia, Chine Digital can help you explore the right mobile application solution.
            </p>
          </div>
        </div>
      </section>

      {/* BAND 2: Core Mobile App Services Grid */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>iOS, Android &amp; Cross-Platform</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Our Mobile App Development Services
            </h2>
            <div className="nexus-title-line !mx-0" />
          </div>
          <p className="text-sm sm:text-base text-[#8E9EB5] max-w-xl">
            We provide custom mobile application development services for businesses with different operational needs, customer requirements and project goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesList.map((svc) => (
            <div key={svc.num} className="nexus-card p-6 rounded-3xl space-y-3">
              <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">{svc.num}</div>
              <h3 className="text-lg font-bold text-white font-['Outfit']">{svc.title}</h3>
              <div className="space-y-2 text-sm text-[#8E9EB5] leading-relaxed">
                {svc.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BAND 3: Mobile Apps Designed to Improve Business Operations */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Operational Design</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Mobile Apps Designed to Improve Business Operations
            </h2>
            <div className="nexus-title-line !mx-0" />
            <div className="space-y-3 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              <p>
                Every business has different requirements. An application designed for a construction company will have different priorities from one developed for a restaurant, fitness business or retail operation.
              </p>
              <p>
                Our custom mobile app development approach begins by identifying the functions that will provide meaningful value.
              </p>
              <p>
                Depending on your project, an application may include secure user accounts, appointment scheduling, customer dashboards, payment processing, location services, push notifications, document uploads, digital signatures, reporting tools or third-party integrations.
              </p>
              <p>
                Some applications may also require offline functionality so employees can continue completing selected tasks when internet connectivity is unavailable.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 rounded-2xl bg-[#060A17]/75 border border-white/10 space-y-4">
            <div className="grid grid-cols-3 gap-4 border-b border-white/10 pb-4">
              <div className="space-y-1.5">
                <Bell className="w-5 h-5 text-[#38BDF8]" />
                <div className="text-sm font-bold text-white font-['Outfit']">Push Alerts &amp; Location</div>
              </div>
              <div className="space-y-1.5">
                <CalendarCheck className="w-5 h-5 text-[#38BDF8]" />
                <div className="text-sm font-bold text-white font-['Outfit']">Bookings &amp; Signatures</div>
              </div>
              <div className="space-y-1.5">
                <Layers className="w-5 h-5 text-[#38BDF8]" />
                <div className="text-sm font-bold text-white font-['Outfit']">Offline Field Sync</div>
              </div>
            </div>
            <div className="space-y-3 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              <p>
                A well-planned mobile application should make important tasks easier to complete, rather than introducing additional complexity.
              </p>
              <p>
                We also consider the needs of the people using the software, including customers, employees, administrators and business owners.
              </p>
              <p>
                Through effective{' '}
                <button type="button" onClick={() => onNavigate('ui-ux-design')} className={inlineLinkClass}>
                  UI/UX design
                </button>
                , we aim to create interfaces that are clear, accessible and appropriate for the application&apos;s intended purpose.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 4: Mobile App or Web Application Comparison */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="space-y-3 max-w-4xl">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Platform Choice</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Mobile App or Web Application: Which Is Right for Your Business?
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Not every business needs a downloadable mobile application. In some circumstances, a responsive website or browser-based application may provide the required functionality at a more appropriate development cost. Understanding the differences can help businesses make better technology decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#060A17]/75 border border-[#38BDF8]/35 space-y-3">
              <div className="text-xs font-mono font-bold text-[#38BDF8]">Downloadable App</div>
              <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
                When a Mobile App Makes Sense
              </h3>
              <div className="space-y-2.5 text-sm text-[#8E9EB5] leading-relaxed">
                <p>
                  A dedicated mobile application may be suitable when customers or employees need frequent access to specific features.
                </p>
                <p>
                  Examples include push notifications, advanced camera functionality, device integrations, location-based services or selected offline capabilities.
                </p>
                <p>
                  An app may also be appropriate when a business wants to provide customers with a dedicated mobile experience.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#060A17]/75 border border-white/10 space-y-3">
              <div className="text-xs font-mono font-bold text-[#8E9EB5]">Browser-Based Platform</div>
              <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
                When a Web Application May Be Better
              </h3>
              <div className="space-y-2.5 text-sm text-[#8E9EB5] leading-relaxed">
                <p>
                  A web application runs through a browser and can often be accessed across desktop computers, tablets and smartphones without requiring installation through an app store.
                </p>
                <p>
                  Web applications can be suitable for business dashboards, booking portals, customer management systems and internal administration tools. For some businesses, a web application will be the most practical starting point.
                </p>
                <p>
                  Chine Digital also offers custom{' '}
                  <button type="button" onClick={() => onNavigate('web-application-development')} className={inlineLinkClass}>
                    web application development
                  </button>{' '}
                  for businesses requiring browser-based software.
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm sm:text-base text-white font-medium">
            Our recommendation is to choose the platform that best suits the people using it, the features required and the business objectives — not simply the technology that appears most advanced.
          </p>
        </div>
      </section>

      {/* BAND 5: 6-Stage Mobile App Design & Development Process */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Delivery Process</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Our Mobile App Design and Development Process
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              A structured development process helps establish clear expectations and reduce avoidable technical or operational issues. At Chine Digital, we approach mobile application projects through the following stages.
            </p>
            <div className="p-5 sm:p-6 rounded-2xl bg-[#060A17]/75 border border-[#38BDF8]/30 space-y-2.5">
              <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                Stage {processSteps[activeProcessStep].num} of 06
              </div>
              <h3 className="text-lg font-bold text-white font-['Outfit']">
                {processSteps[activeProcessStep].title}
              </h3>
              <div className="space-y-2 text-sm text-[#8E9EB5] leading-relaxed">
                {processSteps[activeProcessStep].paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border border-white/10 rounded-2xl divide-y divide-white/10 overflow-hidden">
            {processSteps.map((step, idx) => {
              const isSelected = activeProcessStep === idx;
              return (
                <div
                  key={step.num}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveProcessStep(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveProcessStep(idx);
                    }
                  }}
                  className={`py-4 px-5 flex items-start gap-4 transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#0866FF]/15' : 'bg-[#060A17]/50 hover:bg-[#0D162C]'
                  }`}
                >
                  <span
                    className={`text-xs font-mono font-bold tabular-nums pt-1 shrink-0 ${
                      isSelected ? 'text-[#38BDF8]' : 'text-[#8E9EB5]'
                    }`}
                  >
                    {step.num}
                  </span>
                  <div className="space-y-1.5">
                    <div className="text-base font-bold text-white font-['Outfit']">{step.title}</div>
                    <div className="space-y-1.5 text-sm text-[#8E9EB5] leading-relaxed">
                      {step.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BAND 6: Software Integration and AI Automation */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Connected Architecture</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Mobile App Development With Software Integration and AI Automation
            </h2>
            <div className="nexus-title-line !mx-0" />
            <div className="space-y-3 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              <p>
                For many businesses, the real value of a mobile application comes from its ability to communicate with existing systems. An isolated application may create additional work if employees need to enter the same information across multiple platforms.
              </p>
              <p>
                Chine Digital provides{' '}
                <button type="button" onClick={() => onNavigate('api-integration')} className={inlineLinkClass}>
                  API integration
                </button>{' '}
                services to help connect compatible business applications and digital systems. Depending on technical feasibility and available integrations, your app may connect with customer databases, CRM platforms, booking software, payment gateways, accounting tools, mapping services or business management systems.
              </p>
              <p>
                We also provide custom{' '}
                <button type="button" onClick={() => onNavigate('crm-software-development')} className={inlineLinkClass}>
                  CRM software development
                </button>{' '}
                for businesses requiring tailored customer information and management workflows.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 rounded-2xl bg-[#060A17]/75 border border-white/10 space-y-3">
            <div className="text-xs font-mono font-bold text-[#38BDF8]">Applied Intelligence</div>
            <h3 className="text-xl font-bold text-white font-['Outfit']">
              AI-Powered Mobile App Features
            </h3>
            <div className="space-y-3 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              <p>
                Artificial intelligence can introduce additional capabilities when it addresses a genuine business requirement. Examples may include AI-assisted customer support, intelligent search, document processing, information retrieval and workflow assistance.
              </p>
              <p>
                Our{' '}
                <button type="button" onClick={() => onNavigate('ai-automation')} className={inlineLinkClass}>
                  AI automation
                </button>{' '}
                services and{' '}
                <button type="button" onClick={() => onNavigate('ai-chatbot-development')} className={inlineLinkClass}>
                  AI chatbot development
                </button>{' '}
                solutions can be explored alongside suitable mobile application projects.
              </p>
              <p>
                However, AI should not be included simply because it is a popular technology. Any proposed AI functionality should be assessed for accuracy, data privacy, operating costs, reliability and the value it provides to users.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 7: Mobile App Development for Different Gold Coast Industries */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-3 max-w-3xl">
          <div className="nexus-pill">
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Industry Applications</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Mobile App Development for Different Gold Coast Industries
          </h2>
          <div className="nexus-title-line !mx-0" />
          <p className="text-sm sm:text-base text-[#8E9EB5]">
            Chine Digital works with businesses across the Gold Coast and Australia, helping organisations explore digital solutions that reflect their industry requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industryItems.map((ind) => (
            <div key={ind.num} className="nexus-card p-6 rounded-3xl space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                  {ind.num}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">{ind.title}</h3>
              </div>
              <div className="space-y-2 text-sm text-[#8E9EB5] leading-relaxed">
                {ind.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BAND 8: Security, Privacy and Reliable Mobile App Development */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="space-y-3">
            <div className="nexus-pill">
              <ShieldCheck className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Compliance &amp; Store Standards</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Security, Privacy and Reliable Mobile App Development
            </h2>
            <div className="nexus-title-line !mx-0" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
            <div className="space-y-3">
              <p>
                Security and privacy should be considered during the planning and development of any application that handles business or customer information.
              </p>
              <p>
                Important considerations may include user authentication, appropriate access permissions, secure data transmission, information storage, software updates and protection of sensitive records.
              </p>
              <p>
                Businesses should also consider their obligations under Australian privacy legislation. The Office of the Australian Information Commissioner provides guidance on the Australian Privacy Principles, which are relevant to organisations covered by those requirements.
              </p>
            </div>
            <div className="space-y-3">
              <p>
                Applications intended for public distribution must also consider platform-specific requirements.
              </p>
              <p>
                Apple provides App Review Guidelines covering application functionality, security, privacy and other submission considerations. Google also publishes Android app quality guidelines addressing usability, technical quality and platform requirements.
              </p>
              <p>
                These considerations should be addressed during development rather than treated as an afterthought.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 9: Supported by SEO, AEO and Digital Marketing */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="space-y-3 max-w-4xl">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Discoverability &amp; Growth</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Mobile App Development Supported by SEO, AEO and Digital Marketing
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Developing an application is only one part of creating a successful digital product. Businesses also need to consider how potential customers will discover the application, understand its benefits and decide whether to use it. This is where Chine Digital&apos;s broader digital services can complement mobile app development. As a Gold Coast agency offering{' '}
              <button type="button" onClick={() => onNavigate('website-development')} className={inlineLinkClass}>
                website development
              </button>
              ,{' '}
              <button type="button" onClick={() => onNavigate('seo')} className={inlineLinkClass}>
                SEO
              </button>
              ,{' '}
              <button type="button" onClick={() => onNavigate('ai-search-optimisation')} className={inlineLinkClass}>
                AI search optimisation
              </button>{' '}
              and{' '}
              <button type="button" onClick={() => onNavigate('digital-marketing')} className={inlineLinkClass}>
                digital marketing
              </button>
              , we can help businesses consider the digital experience surrounding their application.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#060A17]/75 border border-white/10 space-y-2.5">
              <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                SEO and Online Visibility
              </h3>
              <div className="space-y-2 text-sm text-[#8E9EB5] leading-relaxed">
                <p>
                  A dedicated website or landing page can help explain what an application does, who it serves and why someone should use it.
                </p>
                <p>
                  Through our{' '}
                  <button type="button" onClick={() => onNavigate('seo')} className={inlineLinkClass}>
                    SEO services on the Gold Coast
                  </button>
                  , we help businesses improve the relevance, technical structure and discoverability of their website content. For businesses targeting local customers, relevant location information and clear service descriptions can support local search visibility.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#060A17]/75 border border-white/10 space-y-2.5">
              <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                AI Search Optimisation, AEO and GEO
              </h3>
              <div className="space-y-2 text-sm text-[#8E9EB5] leading-relaxed">
                <p>
                  AI-powered search experiences are changing the ways customers research businesses, software and digital services.
                </p>
                <p>
                  Our{' '}
                  <button type="button" onClick={() => onNavigate('ai-search-optimisation')} className={inlineLinkClass}>
                    AI search optimisation services
                  </button>{' '}
                  focus on helping businesses communicate their expertise through useful, well-structured and reliable online content. This includes content that clearly explains services, answers customer questions and provides accurate business information. AEO and GEO should complement established SEO practices, not replace them.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#060A17]/75 border border-white/10 space-y-2.5">
              <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                Digital Marketing and Customer Acquisition
              </h3>
              <div className="space-y-2 text-sm text-[#8E9EB5] leading-relaxed">
                <p>
                  Depending on the application&apos;s audience and business objectives, marketing activities may include search advertising, social media campaigns, email marketing or promotional landing pages. Chine Digital also provides{' '}
                  <button type="button" onClick={() => onNavigate('digital-marketing')} className={inlineLinkClass}>
                    digital marketing services
                  </button>{' '}
                  to help businesses plan their broader online presence. App Store Optimisation (ASO) is another consideration for publicly distributed mobile applications, as visibility within an app store differs from traditional website SEO. The right promotional strategy depends on your target audience, available budget and commercial objectives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 10: How Much Does Mobile App Development Cost on the Gold Coast? */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-5">
          <div className="space-y-3">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Transparent Scoping &amp; MVPs</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              How Much Does Mobile App Development Cost on the Gold Coast?
            </h2>
            <div className="nexus-title-line !mx-0" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
            <div className="space-y-3">
              <p>
                The cost of custom mobile app development depends on the scope and technical requirements of the project. A straightforward application with a limited number of screens and basic functionality will generally require a different investment from a platform containing multiple user roles, complex integrations, real-time information or advanced automation.
              </p>
              <p>
                Important cost considerations include the number of features, design requirements, choice of operating systems, backend development, database architecture, third-party integrations, testing and ongoing maintenance. Applications requiring AI integrations, advanced security or complex business workflows may involve additional development and operating costs.
              </p>
            </div>
            <div className="space-y-3">
              <p>
                For businesses with a limited initial budget, an MVP may provide a sensible starting point.
              </p>
              <p>
                Rather than providing an unreliable fixed price without understanding the requirements, Chine Digital recommends discussing the project before establishing a development proposal.
              </p>
              <p>
                <button type="button" onClick={() => onNavigate('contact')} className={inlineLinkClass}>
                  Contact us
                </button>{' '}
                with your application idea, essential features and business objectives so we can discuss an appropriate solution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 11: Why Choose Chine Digital */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Your Digital Partner</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Why Choose Chine Digital for Mobile App Development on the Gold Coast?
            </h2>
            <div className="nexus-title-line !mx-0" />
          </div>
          <p className="text-sm sm:text-base text-[#8E9EB5] max-w-xl">
            Choosing a mobile app development company involves more than comparing designs or programming languages. It requires finding a digital partner who understands your business requirements and can explain the available technical options.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseItems.map((item) => (
            <div key={item.num} className="nexus-card p-6 rounded-3xl space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">{item.num}</span>
                <h3 className="text-lg font-bold text-white font-['Outfit']">{item.title}</h3>
              </div>
              <div className="space-y-2 text-sm text-[#8E9EB5] leading-relaxed">
                {item.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BAND 12: FAQs (Spacious 1-Col Accordion) */}
      <section className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-3">
          <div className="nexus-pill mx-auto">
            <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Answers &amp; Details</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="nexus-title-line" />
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={faq.q}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#0D162C] border-[#38BDF8]/50 shadow-lg shadow-[#0866FF]/10'
                    : 'bg-[#0D162C]/50 border-white/5 hover:border-[#38BDF8]/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#38BDF8] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm text-[#8E9EB5] leading-relaxed border-t border-white/5">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-[#8E9EB5]">
          iOS, Android, cross-platform builds, native vs. web apps, pricing, integrations &amp; launch support.
        </p>
      </section>

      {/* BAND 13: Closing CTA */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-8 sm:p-12 lg:p-16 rounded-3xl border border-[#38BDF8]/35 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit']">
            Start Your Mobile App Development Project With Chine Digital
          </h2>
          <p className="text-base sm:text-lg font-semibold text-[#38BDF8] font-['Outfit'] max-w-2xl mx-auto">
            Have a Mobile App Idea? Let&apos;s Explore the Possibilities.
          </p>
          <div className="space-y-2 text-sm sm:text-base text-[#8E9EB5] max-w-3xl mx-auto leading-relaxed">
            <p>
              Whether you are planning a new mobile application, replacing an outdated business system or looking for ways to connect existing digital platforms, Chine Digital can help you explore your options. We bring together mobile app development, custom software, website design, business automation, artificial intelligence and digital marketing to help businesses make informed technology decisions.
            </p>
            <p>
              Our objective is straightforward: to develop practical digital solutions that support your business and the people who use them. Based on the Gold Coast and serving clients throughout Australia, we welcome enquiries from businesses at different stages of their digital development journey.
            </p>
            <p className="text-white font-medium pt-1">
              Discuss your mobile app development requirements today.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#8E9EB5]">
            <span>
              Phone:{' '}
              <a
                href="tel:0485921955"
                className="inline-flex items-center gap-1.5 text-white hover:text-[#38BDF8] font-semibold font-mono tabular-nums transition-colors"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" />
                <span>0485 921 955</span>
              </a>
            </span>
            <span>
              Email:{' '}
              <a
                href="mailto:admin@chinedigital.com.au"
                className="inline-flex items-center gap-1.5 text-[#38BDF8] hover:underline font-mono"
              >
                <Mail className="w-4 h-4" />
                <span>admin@chinedigital.com.au</span>
              </a>
            </span>
            <span className="inline-flex items-center gap-1.5 text-white">
              <MapPin className="w-4 h-4 text-[#38BDF8]" />
              <span>Location: Gold Coast, Queensland, Australia</span>
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenEstimator}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all duration-200 whitespace-nowrap"
            >
              <span>Request a Mobile App Development Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* BAND 14: Related Software Development Services */}
      {softwareCategory && (
        <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit']">
              Related Software Development Services
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('service-software')}
              className="text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
            >
              <span>All Software Development Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {softwareCategory.subServices
              .filter((s) => s.slug !== 'mobile-app-development')
              .map((sub) => (
                <button
                  key={sub.slug}
                  type="button"
                  onClick={() => onNavigate(sub.slug as PageRoute)}
                  className="p-5 rounded-2xl bg-[#0D162C]/80 border border-white/10 hover:border-[#38BDF8]/50 text-left space-y-2 transition-all duration-200 cursor-pointer group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-bold text-white font-['Outfit'] group-hover:text-[#38BDF8] transition-colors">
                      {sub.name}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  </div>
                  <p className="text-xs text-[#8E9EB5] line-clamp-2 leading-relaxed">
                    {sub.tagline}
                  </p>
                </button>
              ))}
          </div>
        </section>
      )}
    </div>
  );
};
