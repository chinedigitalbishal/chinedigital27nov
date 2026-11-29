import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Briefcase,
  Building2,
  CalendarClock,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  ExternalLink,
  Globe,
  Layers,
  LayoutDashboard,
  Lock,
  MapPin,
  Phone,
  Rocket,
  Search,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Users,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react';
import { getServiceCategoryBySlug } from '../data/servicesCatalog';
import { PageRoute } from '../types';
import webAppHeroPhoto from '../assets/images/web-application-development-nexus-hero.webp';
import webAppTechPhoto from '../assets/images/web-application-development-nexus-architecture.webp';
import webAppSecurityPhoto from '../assets/images/web-application-development-nexus-security.webp';
import webAppGoldCoastPhoto from '../assets/images/api-integration-hero-systems.webp';

interface WebApplicationDevelopmentPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const WebApplicationDevelopmentPage: React.FC<
  WebApplicationDevelopmentPageProps
> = ({ onNavigate }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [techImgFailed, setTechImgFailed] = useState(false);
  const [secImgFailed, setSecImgFailed] = useState(false);
  const [ctaImgFailed, setCtaImgFailed] = useState(false);

  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [openFaqs, setOpenFaqs] = useState<number[]>([0, 1]);

  const softwareCategory = getServiceCategoryBySlug('service-software');
  const siblingServices =
    softwareCategory?.subServices.filter(
      (s) => s.slug !== 'web-application-development'
    ) ?? [];

  const inlineLinkClass =
    'text-[#38BDF8] hover:underline underline-offset-4 font-semibold cursor-pointer inline transition-colors';
  const extLinkClass =
    'text-[#38BDF8] hover:underline underline-offset-4 font-semibold inline-flex items-baseline gap-1 transition-colors';

  const customBusinessAppFeatures = [
    'Secure user accounts and access permissions.',
    'Customer and employee management.',
    'Booking and appointment functionality.',
    'Document uploads and record management.',
    'Project and task tracking.',
    'Reporting dashboards.',
    'Notifications and approval workflows.',
    'Integration with existing business systems.',
  ];

  const customerPortalFeatures = [
    'Account registration and secure login.',
    'Appointment requests.',
    'Service history.',
    'Project progress updates.',
    'Document submissions.',
    'Invoices and payment information.',
    'Support requests.',
    'Notifications and messages.',
  ];

  const whyInvestItems = [
    {
      num: '01',
      icon: Zap,
      title: 'Reduce Manual Work and Repetitive Tasks',
      paragraphs: [
        'Many businesses spend valuable time manually transferring information between spreadsheets, emails, booking systems and separate software platforms.',
        'A custom web application can bring selected processes together, automate repetitive activities and reduce unnecessary administrative work.',
        'For example, information entered into a customer booking form could automatically create a job record, notify an assigned employee and update an internal dashboard.',
        'The result is a more connected workflow with fewer opportunities for duplicate data entry.',
      ],
    },
    {
      num: '02',
      icon: Database,
      title: 'Centralise Your Business Information',
      paragraphs: [
        'When important information is stored across different platforms, accessing accurate records can become difficult.',
        'A centralised web application can provide authorised users with access to relevant customer details, job information, documents, reports and business activities.',
        'This can improve visibility across departments while supporting more consistent record management.',
      ],
    },
    {
      num: '03',
      icon: Users,
      title: 'Improve Customer Experience',
      paragraphs: [
        'Customers increasingly expect convenient online services.',
        'A customer-facing web application can make it easier to submit enquiries, request appointments, upload documents, track service requests or access account information.',
        'Well-designed self-service functionality can also reduce routine administrative enquiries.',
      ],
    },
    {
      num: '04',
      icon: Rocket,
      title: 'Support Business Growth',
      paragraphs: [
        'As your business expands, managing operations through spreadsheets and disconnected systems can become increasingly difficult.',
        'A custom web application can be designed with future requirements in mind, allowing additional features, users and integrations to be considered as your needs change.',
        'However, custom development is not always necessary. Where existing software already meets your requirements, improving its configuration or connecting existing platforms may offer better value.',
        'Our focus is helping you identify the appropriate digital solution rather than recommending unnecessary development.',
      ],
    },
  ];

  const servicesList: {
    num: string;
    featured?: boolean;
    icon: React.ComponentType<{ className?: string }>;
    fullTitle: string;
    content: React.ReactNode;
  }[] = [
    {
      num: '01',
      icon: LayoutDashboard,
      fullTitle: '1. Custom Business Web Applications',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
          <p>
            We develop browser-based applications designed to support business
            operations and industry-specific processes. Depending on your
            requirements, a custom platform may include:
          </p>
          <ul className="space-y-1.5">
            {customBusinessAppFeatures.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs text-white/90 leading-snug"
              >
                <Check className="w-3.5 h-3.5 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p>
            Applications can be designed for internal teams, external customers
            or a combination of authorised user groups. For more complex
            operational requirements, explore our{' '}
            <button
              type="button"
              onClick={() => onNavigate('custom-software-development')}
              className={inlineLinkClass}
            >
              custom software development services
            </button>
            .
          </p>
        </div>
      ),
    },
    {
      num: '02',
      featured: true,
      icon: Users,
      fullTitle: '2. Custom CRM Web Application Development',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
          <p>
            Customer relationship management software helps businesses organise
            customer information, enquiries and ongoing relationships. However,
            every organisation manages its sales and customer service processes
            differently.
          </p>
          <p>
            A custom CRM application can be designed around your preferred
            workflow. Possible features include customer profiles, enquiry
            tracking, sales pipelines, follow-up reminders, appointment records,
            document management and reporting.
          </p>
          <p>
            For businesses with multiple departments, different levels of access
            can be incorporated to help users view and manage information
            relevant to their responsibilities. Our{' '}
            <button
              type="button"
              onClick={() => onNavigate('crm-software-development')}
              className={inlineLinkClass}
            >
              CRM software development solutions
            </button>{' '}
            can support businesses seeking more control over their customer
            management processes.
          </p>
        </div>
      ),
    },
    {
      num: '03',
      icon: Globe,
      fullTitle: '3. Customer Portals and Online Service Platforms',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
          <p>
            A customer portal provides a dedicated online environment where
            customers can access information and interact with your business.
            Instead of relying entirely on telephone calls and emails, customers
            may be able to manage selected activities through their accounts.
            Depending on your business model, a customer portal could include:
          </p>
          <ul className="space-y-1.5">
            {customerPortalFeatures.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs text-white/90 leading-snug"
              >
                <Check className="w-3.5 h-3.5 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p>
            These applications are particularly useful where customers need
            regular access to information or ongoing services.
          </p>
        </div>
      ),
    },
    {
      num: '04',
      icon: CalendarClock,
      fullTitle: '4. Booking, Scheduling and Job Management Applications',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
          <p>
            Managing bookings, employees and job schedules can become
            complicated as service demand increases. A custom booking and job
            management application can help businesses coordinate daily
            activities through a single platform.
          </p>
          <p>
            Potential features include appointment calendars, service requests,
            employee assignments, job status updates, customer notifications and
            administrative reporting.
          </p>
          <p>
            For example, a cleaning or maintenance company may need to manage
            multiple employees working across different Gold Coast locations. A
            suitable web application could help administrators allocate jobs,
            update schedules and monitor progress while employees access
            relevant job information on their devices.
          </p>
        </div>
      ),
    },
    {
      num: '05',
      featured: true,
      icon: Briefcase,
      fullTitle: '5. Business Management Web Applications',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
          <p>
            Businesses often require more than a basic customer database. A
            broader management platform may need to connect customer records
            with employees, projects, inventory, transactions and operational
            reports.
          </p>
          <p>
            Chine Digital can help businesses plan and develop applications that
            bring selected functions into a centralised environment. Features
            can be tailored to different user roles and business
            responsibilities.
          </p>
          <p>
            Our{' '}
            <button
              type="button"
              onClick={() => onNavigate('business-management-software')}
              className={inlineLinkClass}
            >
              business management software development services
            </button>{' '}
            are relevant to organisations seeking a more connected approach to
            daily operations.
          </p>
        </div>
      ),
    },
    {
      num: '06',
      icon: BarChart3,
      fullTitle: '6. Reporting Dashboards and Data Management Systems',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
          <p>
            Business owners need access to reliable information to make informed
            decisions. Custom dashboards can organise information from connected
            systems and present it in a more accessible format.
          </p>
          <p>
            Depending on available data, dashboards may display enquiry volumes,
            job progress, appointment activity, sales performance, operational
            workloads or other business-specific indicators.
          </p>
          <p>
            Filters, reporting periods and permissions can be designed around
            user requirements. The objective is to make relevant business
            information easier to understand and act upon.
          </p>
        </div>
      ),
    },
    {
      num: '07',
      icon: Workflow,
      fullTitle: '7. API Integration and Connected Web Applications',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
          <p>
            Many businesses already rely on several software platforms. The
            challenge is ensuring those systems work together effectively. An
            application programming interface, or API, allows supported software
            systems to exchange information and perform permitted operations.
          </p>
          <p>
            Where appropriate APIs and permissions are available, custom
            integrations may connect your web application with accounting
            software, payment services, customer databases, calendar systems or
            other business platforms. Integration requirements depend on the
            capabilities, restrictions and policies of each third-party service.
          </p>
          <p>
            Our{' '}
            <button
              type="button"
              onClick={() => onNavigate('api-integration')}
              className={inlineLinkClass}
            >
              API integration services
            </button>{' '}
            can help businesses evaluate ways to connect their existing
            technologies.
          </p>
        </div>
      ),
    },
    {
      num: '08',
      featured: true,
      icon: Cloud,
      fullTitle: '8. SaaS Web Application Development',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
          <p>
            Software as a Service, commonly called SaaS, allows users to access
            software through an internet-connected platform. Businesses may
            choose this model to offer subscription-based services, specialised
            industry software or ongoing digital products.
          </p>
          <p>
            A SaaS application may require account management, subscription
            functionality, billing integrations, user permissions and
            administrative controls. Depending on the intended business model,
            additional considerations may include managing multiple customer
            organisations, maintaining separate data access and supporting
            future platform expansion.
          </p>
          <p>
            Explore our{' '}
            <button
              type="button"
              onClick={() => onNavigate('saas-development')}
              className={inlineLinkClass}
            >
              SaaS development services
            </button>{' '}
            for custom subscription software and online platforms.
          </p>
        </div>
      ),
    },
    {
      num: '09',
      icon: ShoppingBag,
      fullTitle:
        '9. E-commerce Web Applications and Custom Business Integrations',
      content: (
        <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
          <p>
            Standard online stores are suitable for many businesses, but some
            require specialised functionality. Examples include custom product
            configurators, wholesale ordering systems, customer-specific
            pricing, inventory workflows and connections to external systems.
          </p>
          <p>
            A web application can extend an existing E-commerce platform or
            provide functionality for a more specialised online business model.
            Chine Digital combines E-commerce knowledge with software development
            capabilities to help businesses explore these requirements.
          </p>
          <p>
            Learn more about our{' '}
            <button
              type="button"
              onClick={() => onNavigate('custom-ecommerce-development')}
              className={inlineLinkClass}
            >
              custom E-commerce development services
            </button>
            .
          </p>
        </div>
      ),
    },
  ];

  const processSteps: {
    num: string;
    shortTitle: string;
    icon: React.ComponentType<{ className?: string }>;
    fullTitle: string;
    body: React.ReactNode;
  }[] = [
    {
      num: '01',
      shortTitle: 'Discovery',
      icon: Compass,
      fullTitle: 'Step 1: Business Discovery and Requirements Analysis',
      body: (
        <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
          We begin by discussing your business, existing processes, operational
          challenges and project objectives. This helps identify who will use
          the application, which tasks it needs to support and what information
          it must manage. We also review the systems you already use and any
          technical requirements that may affect development.
        </p>
      ),
    },
    {
      num: '02',
      shortTitle: 'Scope & Plan',
      icon: Layers,
      fullTitle: 'Step 2: Project Scope and Functionality Planning',
      body: (
        <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
          Once the requirements are understood, the next step is defining the
          proposed application functionality. This may involve identifying
          essential features, optional enhancements, user roles, integrations
          and administrative requirements. For larger projects, development may
          be divided into stages. Clearly defined requirements help establish
          realistic expectations around scope, cost and delivery.
        </p>
      ),
    },
    {
      num: '03',
      shortTitle: 'UI/UX Design',
      icon: Sparkles,
      fullTitle: 'Step 3: User Interface and Experience Design',
      body: (
        <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
          A successful application should be practical and easy to navigate. Our
          approach to interface design considers how users complete tasks,
          access information and move between application features. Depending on
          the project, wireframes or interactive prototypes may be used to
          explore layouts and workflows before development progresses. Learn
          more about our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ui-ux-design')}
            className={inlineLinkClass}
          >
            UI/UX design services
          </button>
          .
        </p>
      ),
    },
    {
      num: '04',
      shortTitle: 'Development',
      icon: Code2,
      fullTitle: 'Step 4: Custom Application Development',
      body: (
        <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
          Once the proposed functionality and design approach have been
          established, development can begin. This involves building the
          application interface, implementing business logic, configuring data
          storage and connecting required components. Our development approach
          considers the agreed requirements, maintainability, performance and
          the application&apos;s future needs.
        </p>
      ),
    },
    {
      num: '05',
      shortTitle: 'QA Testing',
      icon: ShieldCheck,
      fullTitle: 'Step 5: Testing and Quality Assurance',
      body: (
        <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
          Testing is an important part of preparing an application for use.
          Depending on the project, testing may cover functionality, user
          permissions, form validation, device compatibility, integrations and
          relevant security controls. Issues identified during testing are
          reviewed and addressed before the agreed release.
        </p>
      ),
    },
    {
      num: '06',
      shortTitle: 'Launch & Care',
      icon: Rocket,
      fullTitle: 'Step 6: Deployment, Handover and Ongoing Improvement',
      body: (
        <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
          After testing and approval, the application can be prepared for
          deployment. This stage may include hosting configuration, user access
          setup, documentation and relevant handover arrangements. Requirements
          for ongoing maintenance, software updates, backups and future
          development should also be discussed. Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            website maintenance services
          </button>{' '}
          provide an additional point of reference for ongoing website and
          digital platform support.
        </p>
      ),
    },
  ];

  const industries = [
    {
      num: '01',
      icon: Wrench,
      title: 'Trades and Construction Businesses',
      paragraphs: [
        'Trade and construction businesses may require systems for customer enquiries, job scheduling, staff assignments, project information, documentation and reporting.',
        'A centralised application can help coordinate selected activities across office and field-based teams.',
      ],
    },
    {
      num: '02',
      icon: Building2,
      title: 'Cleaning and Property Service Businesses',
      paragraphs: [
        'Cleaning companies and other property service providers often manage recurring appointments, customer records, job instructions and employees working across multiple locations.',
        'A suitable web application may simplify bookings, employee coordination and job tracking.',
      ],
    },
    {
      num: '03',
      icon: ShieldCheck,
      title: 'Healthcare and Appointment-Based Services',
      paragraphs: [
        'Healthcare and other appointment-based businesses may require booking systems, customer communication tools and administrative workflows.',
        'Applications handling health information require particular attention to privacy, security and applicable legal obligations.',
      ],
    },
    {
      num: '04',
      icon: ShoppingBag,
      title: 'Retail and E-commerce Businesses',
      paragraphs: [
        'Retailers and online businesses may benefit from custom ordering tools, inventory-related workflows, reporting dashboards and integrations with existing E-commerce platforms.',
      ],
    },
    {
      num: '05',
      icon: Globe,
      title: 'Hospitality and Tourism Businesses',
      paragraphs: [
        'Hospitality and tourism operators may require booking management, customer portals, staff coordination or connections to existing business systems.',
      ],
    },
    {
      num: '06',
      icon: MapPin,
      title: 'Real Estate and Property Management',
      paragraphs: [
        'Property-related businesses may benefit from structured enquiry management, document workflows, appointment scheduling and customer communication systems.',
      ],
    },
    {
      num: '07',
      icon: Users,
      title: 'Fitness and Membership-Based Businesses',
      paragraphs: [
        'Gyms, fitness studios and membership organisations may require member portals, booking systems, subscription functionality or administrative dashboards.',
      ],
    },
  ];

  const costFactors = [
    'The number and complexity of application features.',
    'User roles, permissions and authentication requirements.',
    'Custom interface and workflow design.',
    'Database structure and information management.',
    'Third-party software integrations.',
    'Security and privacy requirements.',
    'Data migration from existing platforms.',
    'Testing and deployment requirements.',
    'Hosting, maintenance and future development needs.',
  ];

  const whyChoosePoints = [
    {
      num: '01',
      icon: Briefcase,
      title: 'Business-Focused Development',
      paragraphs: [
        'We begin with the problems your business needs to solve.',
        'This helps keep the project focused on functionality that provides practical value rather than adding unnecessary complexity.',
      ],
    },
    {
      num: '02',
      icon: Settings2,
      featured: true,
      title: 'Custom Solutions Instead of Unnecessary Features',
      paragraphs: [
        'Every business operates differently. We help identify the features, integrations and workflows relevant to your requirements. Where an existing platform is sufficient, we can discuss alternatives to building a completely new system.',
      ],
    },
    {
      num: '03',
      icon: LayoutDashboard,
      title: 'Design and Development Expertise',
      paragraphs: [
        'An application should be functional, but it should also be clear and easy to use. Our combination of web development and interface design capabilities supports a balanced approach to technical functionality and user experience.',
      ],
    },
    {
      num: '04',
      icon: Cpu,
      title: 'Connected Digital Services',
      paragraphs: [
        'Chine Digital offers more than web application development. Our services also include custom website design, E-commerce development, SEO, AEO, GEO, digital marketing, AI automation and mobile application development. This broader perspective can be valuable when a new application needs to connect with an existing website, business systems or future digital initiatives.',
      ],
    },
    {
      num: '05',
      icon: Compass,
      title: 'Clear Project Planning',
      paragraphs: [
        'We believe that understanding project requirements is essential before development begins. Our approach prioritises discussing functionality, technical considerations, scope and relevant ongoing requirements.',
      ],
    },
    {
      num: '06',
      icon: MapPin,
      title: 'Gold Coast Focus, Australia-Wide Service',
      paragraphs: [
        'We primarily work with businesses throughout the Gold Coast, including Southport, Surfers Paradise, Broadbeach, Robina, Nerang, Burleigh Heads and surrounding areas. Our services are also available to businesses across Queensland and the rest of Australia.',
      ],
    },
  ];

  const faqs = [
    {
      q: 'What is custom web application development?',
      a: 'Custom web application development involves building browser-based software designed for specific business requirements. These applications can manage information, automate processes, provide customer access and connect with other business systems. Unlike standard websites, web applications generally provide interactive functionality beyond displaying information.',
    },
    {
      q: 'How much does a custom web application cost in Australia?',
      a: 'The cost depends on application complexity, features, integrations, design requirements and development scope. A straightforward internal system typically requires a different level of investment from a complex SaaS platform. Chine Digital can discuss your requirements and prepare a project-specific proposal.',
    },
    {
      q: 'How long does it take to develop a web application?',
      a: 'Development time varies according to the scope and complexity of the project. Factors include design requirements, number of features, third-party integrations, testing and feedback. A clearly defined first version can help businesses prioritise essential functionality before planning additional features.',
    },
    {
      q: 'Can a web application work on mobile phones and tablets?',
      a: 'Yes. A responsive web application can be designed to work through supported browsers on desktop computers, tablets and mobile phones. However, some device-specific functions may require additional development or a dedicated mobile application. The appropriate approach depends on your requirements.',
    },
    {
      q: 'Can you build a custom CRM for my business?',
      a: 'Chine Digital provides custom CRM software development services. A CRM application can be designed to manage enquiries, customer records, sales activities, appointments and other relevant workflows. The exact features depend on your business processes and the systems you need to connect.',
    },
    {
      q: 'Can a custom web application integrate with existing software?',
      a: "Many applications can exchange information with third-party platforms through supported APIs or other approved integration methods. Integration possibilities depend on each provider's technical capabilities, permissions and commercial requirements. We can assess your current software during project planning.",
    },
    {
      q: 'Is a custom web application better than ready-made software?',
      a: 'Not necessarily. Ready-made software can be cost-effective when it already provides the features your business needs. Custom development may be more appropriate when your processes require specialised functionality, integrations or greater control. The best option depends on the long-term value of the solution.',
    },
    {
      q: 'Can AI be integrated into a custom web application?',
      a: 'Yes, where technically and commercially suitable. AI functionality may help with document processing, information retrieval, customer assistance or selected workflow tasks. AI features should be evaluated carefully for accuracy, data privacy, operating costs and appropriate human oversight.',
    },
    {
      q: 'Will my web application be secure?',
      a: "Security depends on the application's architecture, implementation, configuration and ongoing maintenance. Appropriate controls may include authentication, permissions, input validation, secure communications and testing. Requirements should be established according to the data handled and the application's intended use. No application should be considered completely risk-free.",
    },
    {
      q: 'Will I own my custom web application?',
      a: 'Ownership, intellectual property rights, licences and access arrangements should be clearly documented in the project agreement. These matters can vary depending on the application, third-party components and commercial terms. We recommend discussing them during the proposal stage so expectations are established before development begins.',
    },
    {
      q: 'Can a web application help my business rank on Google?',
      a: 'A web application can support your overall digital strategy, but it does not automatically improve search rankings. Publicly accessible, relevant website content can be optimised for organic search, while private application dashboards should remain appropriately protected. SEO results depend on multiple factors, including competition, website quality, content and technical accessibility.',
    },
    {
      q: 'Do you provide web application development outside the Gold Coast?',
      a: 'Yes. Chine Digital is based on the Gold Coast, Queensland, and provides digital development services to businesses across Australia. Project discussions, requirements planning, design reviews and other suitable activities can be coordinated remotely.',
    },
  ];

  const toggleFaq = (idx: number) => {
    setOpenFaqs((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const allFaqsOpen = openFaqs.length === faqs.length;
  const ActiveStepIcon = processSteps[activeProcessStep].icon;

  return (
    <div className="pt-8 pb-20 relative z-10 space-y-16 sm:space-y-20">
      {/* =================================================================== */}
      {/* 1. NEXUSTECH LUMINOUS HERO STAGE                                    */}
      {/* =================================================================== */}
      <section className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 right-8 w-[420px] h-[320px] rounded-full bg-[#0866FF]/12 blur-[110px] -z-10"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h1
              className="text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold text-white font-['Outfit'] tracking-tight leading-[1.07]"
              style={{ textWrap: 'balance' }}
            >
              Web Application Development{' '}
              <span className="bg-gradient-to-r from-[#38BDF8] via-[#2563EB] to-[#0866FF] bg-clip-text text-transparent">
                Gold Coast
              </span>
            </h1>

            <p className="text-base sm:text-lg font-semibold text-white/95 font-['Outfit'] leading-snug max-w-xl">
              Custom Web Applications That Simplify Business, Improve Efficiency
              and Support Growth
            </p>

            <div className="space-y-2 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed max-w-xl">
              <p>
                Transform the way your business operates with professional web
                application development on the Gold Coast.
              </p>
              <p className="text-white/90 font-medium">
                Your One-Stop Solutions for All Business Digital Needs. Ready to
                discuss your project?
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all duration-200 shadow-lg shadow-[#0866FF]/30 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Get a Free Project Quote</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <a
                href="tel:0485921955"
                className="px-5 py-3 rounded-xl bg-[#0D162C] border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>Call 0485 921 955</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="hologram-frame nexus-card-active p-2 sm:p-2.5 bg-[#0D162C]">
              <div className="rounded-xl overflow-hidden aspect-[16/10] w-full bg-[#060A17]">
                {!heroImgFailed ? (
                  <img
                    src={webAppHeroPhoto}
                    alt="Custom web application dashboard and analytics software studio by Chine Digital Gold Coast"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#0D162C] via-[#121E3C] to-[#060A17] flex flex-col items-center justify-center p-6 text-center space-y-2">
                    <Code2 className="w-10 h-10 text-[#38BDF8]" />
                    <span className="text-sm font-semibold text-white font-['Outfit']">
                      Custom Web Application Engineering
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. CUSTOM WEB APPLICATION DEVELOPMENT FOR GOLD COAST BUSINESSES     */}
      {/*    (EXACT RESPECTED CONTENT — ZERO EXTRA TEXT)                      */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card rounded-3xl p-6 sm:p-10 lg:p-12 space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-[#38BDF8] font-['Outfit']">
              Practical Digital Solutions Built Around Your Business
            </p>
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Custom Web Application Development for Gold Coast Businesses
            </h2>
            <div className="nexus-title-line" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-sm sm:text-base text-white/95 font-medium leading-relaxed">
                A custom web application can do much more than provide
                information about your business. It can become an essential part
                of how your organisation manages customers, employees, bookings,
                projects, communication and daily operations.
              </p>
              <p>
                Web application development involves designing and building
                interactive software that users access through a web browser.
                Unlike a standard informational website, a web application
                allows users to perform tasks, manage data, complete
                transactions and interact with connected business systems.
              </p>
              <p>
                For example, a Gold Coast service business might use a custom
                application to manage customer enquiries, schedule appointments,
                assign jobs to employees, generate invoices and track project
                progress from one central dashboard.
              </p>
            </div>

            <div className="lg:col-span-6 lg:pl-8 lg:border-l lg:border-white/10 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <p>
                  At Chine Digital, our approach focuses on creating useful,
                  reliable and manageable software that supports your business
                  objectives.
                </p>
                <p>
                  We combine custom software development, user experience
                  design, modern web technologies and business process planning
                  to develop applications that solve practical problems.
                </p>
                <p>
                  Whether you need a new web application, additional
                  functionality for an existing platform or a system that
                  connects your current software, we can help you plan a
                  suitable solution.
                </p>
              </div>

              <p className="pt-4 border-t border-white/10">
                Our wider{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-development')}
                  className={inlineLinkClass}
                >
                  website development services on the Gold Coast
                </button>{' '}
                also support businesses requiring professional websites, dynamic
                platforms and connected digital solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. WHY INVEST IN CUSTOM WEB APPLICATION DEVELOPMENT?                */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Why Invest in Custom Web Application Development?
          </h2>
          <div className="nexus-title-line" />
          <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed pt-2">
            Every business has different processes, challenges and requirements.
            While ready-made software can be suitable for standard business
            functions, it does not always provide the flexibility required for
            specialised workflows, complex operations or industry-specific
            requirements. Custom web application development allows your
            business to create software around the way your organisation
            operates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {whyInvestItems.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="nexus-card rounded-3xl p-6 sm:p-8 space-y-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="nexus-icon-box">
                    <Icon className="w-5 h-5 text-[#38BDF8]" />
                  </div>
                  <span className="text-xs font-mono tabular-nums font-semibold text-[#38BDF8]">
                    {item.num}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit'] leading-snug">
                  {item.title}
                </h3>
                <div className="space-y-2.5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                  {item.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. OUR CUSTOM WEB APPLICATION DEVELOPMENT SERVICES (ALL 9 VISIBLE)  */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Our Custom Web Application Development Services
          </h2>
          <div className="nexus-title-line" />
          <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed pt-2">
            Chine Digital provides tailored web application development services
            for businesses looking to improve operations, customer communication
            and digital capabilities. We assess each project&apos;s requirements
            to determine the most suitable features, integrations and technical
            approach.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {servicesList.map((svc) => {
            const Icon = svc.icon;
            return (
              <article
                key={svc.fullTitle}
                className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-5 ${
                  svc.featured ? 'nexus-card-active' : 'nexus-card'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={
                        svc.featured
                          ? 'nexus-icon-box nexus-icon-box-active bg-gradient-to-r from-[#2563EB] to-[#7C3AED]'
                          : 'nexus-icon-box'
                      }
                    >
                      <Icon
                        className={`w-5 h-5 ${
                          svc.featured ? 'text-white' : 'text-[#38BDF8]'
                        }`}
                      />
                    </div>
                    <span className="text-xs font-mono tabular-nums font-semibold text-[#38BDF8]">
                      {svc.num} / 09
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit'] leading-snug">
                    {svc.fullTitle}
                  </h3>

                  {svc.content}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. INTERACTIVE 6-STEP NEXUSTECH DELIVERY JOURNEY                    */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-[#38BDF8] font-['Outfit']">
            A Structured Approach From Initial Planning to Launch
          </p>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Our Web Application Development Process
          </h2>
          <div className="nexus-title-line" />
          <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed pt-2">
            Successful web application development begins with understanding the
            problem the application needs to solve. Building features without
            clearly defining business requirements can lead to unnecessary
            complexity, additional costs and software that does not fully
            support the people using it. At Chine Digital, we approach
            development through a structured process that supports clear
            communication and informed decisions.
          </p>
        </div>

        <div className="space-y-5">
          <div
            role="tablist"
            aria-label="Web application development process steps"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
          >
            {processSteps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeProcessStep === idx;
              return (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveProcessStep(idx)}
                  className={`p-4 rounded-2xl text-left transition-all duration-200 cursor-pointer flex flex-col gap-2.5 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0866FF] to-[#2563EB] text-white shadow-lg shadow-[#0866FF]/30 border border-[#38BDF8]'
                      : 'nexus-card text-[#8E9EB5]'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`text-xs font-mono tabular-nums font-bold ${
                        isActive ? 'text-white' : 'text-[#38BDF8]'
                      }`}
                    >
                      {step.num}
                    </span>
                    <Icon
                      className={`w-4 h-4 ${
                        isActive ? 'text-white' : 'text-[#38BDF8]'
                      }`}
                    />
                  </div>
                  <div
                    className={`text-xs sm:text-sm font-bold font-['Outfit'] truncate ${
                      isActive ? 'text-white' : 'text-white'
                    }`}
                  >
                    {step.shortTitle}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="nexus-card-active rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-start gap-4 sm:gap-5 max-w-4xl">
                <div className="nexus-icon-box nexus-icon-box-active bg-gradient-to-r from-[#2563EB] to-[#7C3AED] shrink-0 hidden sm:flex">
                  <ActiveStepIcon className="w-5 h-5 text-white" />
                </div>
                <div className="space-y-2 flex-1">
                  {processSteps.map((step, idx) => (
                    <div
                      key={step.fullTitle}
                      role="tabpanel"
                      className={
                        activeProcessStep === idx ? 'space-y-2' : 'hidden'
                      }
                    >
                      <div className="text-xs font-mono tabular-nums font-semibold text-[#38BDF8]">
                        Stage {step.num} of 06
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
                        {step.fullTitle}
                      </h3>
                      {step.body}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end lg:self-center">
                <button
                  type="button"
                  onClick={() =>
                    setActiveProcessStep(
                      (activeProcessStep - 1 + processSteps.length) %
                        processSteps.length
                    )
                  }
                  aria-label="Previous step"
                  className="px-3.5 py-2 rounded-xl bg-[#060A17]/80 border border-white/15 hover:border-[#38BDF8] text-xs font-semibold text-white inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveProcessStep(
                      (activeProcessStep + 1) % processSteps.length
                    )
                  }
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-xs font-semibold text-white inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <span>Next Step</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 6. MODERN WEB TECHNOLOGIES — GLOWING ARCHITECTURE SHOWCASE          */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs sm:text-sm font-semibold text-[#38BDF8] font-['Outfit']">
                Choosing Technology Based on Your Project Requirements
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] leading-tight">
                Modern Web Technologies for Custom Application Development
              </h2>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                Different applications require different technical approaches.
                The right technology depends on the application&apos;s purpose,
                functionality, expected usage, integrations, hosting environment
                and maintenance requirements. Chine Digital works with
                technologies including PHP, HTML, CSS, JavaScript and modern web
                development tools.
              </p>
              <p>
                For suitable projects, a PHP-based application may provide a
                practical approach to handling business logic, database
                interactions and administrative functionality. JavaScript and
                related technologies can support interactive interfaces and
                dynamic user experiences. Where appropriate, applications may
                also require database systems, external APIs, cloud
                infrastructure and supporting development frameworks. Our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('php-website-development')}
                  className={inlineLinkClass}
                >
                  PHP website development services
                </button>{' '}
                provide further information about one of the development
                technologies used in custom digital projects.
              </p>
              <p>
                Rather than selecting technology because it is fashionable, we
                focus on matching the technical approach to the actual
                requirements of the business. An application intended for a
                small internal team may have very different needs from a
                customer-facing platform supporting numerous users. Planning
                these considerations early helps reduce avoidable complexity.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="hologram-frame p-2 bg-[#060A17]/80">
              <div className="rounded-xl overflow-hidden aspect-[16/10] w-full">
                {!techImgFailed ? (
                  <img
                    src={webAppTechPhoto}
                    alt="Full-stack web application software engineering architecture and API workflow design"
                    referrerPolicy="no-referrer"
                    onError={() => setTechImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#0D162C]">
                    <Code2 className="w-10 h-10 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 7. SECURITY, PRIVACY AND PERFORMANCE IN WEB APPLICATION DEVELOPMENT */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="nexus-icon-box">
              <Lock className="w-5 h-5 text-[#38BDF8]" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] leading-tight">
              Security, Privacy and Performance in Web Application Development
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Web applications frequently handle information that businesses and
              customers rely upon. Security, privacy and application performance
              should therefore be considered throughout the development process.
            </p>
            <div className="hologram-frame p-1.5 bg-[#060A17]/80">
              <div className="rounded-xl overflow-hidden aspect-[16/10] w-full">
                {!secImgFailed ? (
                  <img
                    src={webAppSecurityPhoto}
                    alt="Enterprise web application security, cloud network nodes and role-based access architecture"
                    referrerPolicy="no-referrer"
                    onError={() => setSecImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#0D162C]">
                    <ShieldCheck className="w-10 h-10 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-white font-['Outfit']">
                Protecting Access to Business Information
              </h3>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Depending on the nature of the application, appropriate security
                measures may include secure authentication, role-based
                permissions, protected data transmission, input validation and
                access controls. The{' '}
                <a
                  href="https://owasp.org/www-project-top-ten/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>OWASP Top 10</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>{' '}
                provides recognised guidance about important web application
                security risks. Security requirements should be reviewed
                according to the application&apos;s functionality, intended
                users and the sensitivity of the information it handles.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-white font-['Outfit']">
                Considering Australian Privacy Requirements
              </h3>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Applications that collect or process personal information may
                need to address relevant Australian privacy obligations. The
                Office of the Australian Information Commissioner provides
                guidance on the{' '}
                <a
                  href="https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>Australian Privacy Principles</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                , which govern how certain organisations and agencies handle
                personal information. Privacy obligations vary according to the
                organisation and its activities. Businesses should assess their
                legal requirements when planning systems that handle personal or
                sensitive data.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-white font-['Outfit']">
                Accessibility and Usability
              </h3>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                A well-designed application should be accessible and practical
                for its intended users. Clear navigation, readable text,
                understandable forms and responsive layouts can improve the
                experience across different devices. The{' '}
                <a
                  href="https://www.w3.org/TR/WCAG22/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>Web Content Accessibility Guidelines</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>{' '}
                provide a recognised framework for improving web accessibility.
                Accessibility requirements and testing should be considered
                during project planning.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2">
              <h3 className="text-sm sm:text-base font-bold text-white font-['Outfit']">
                Application Speed and Reliability
              </h3>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Application performance can influence productivity and user
                satisfaction. Efficient database queries, suitable hosting,
                optimised code and appropriate loading strategies all contribute
                to performance. For business-critical systems, ongoing
                monitoring, maintenance and recovery arrangements should also be
                considered as part of the overall solution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 8. AI-POWERED WEB APPLICATIONS AND BUSINESS AUTOMATION              */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-[#38BDF8] font-['Outfit']">
            Connecting Custom Software With Modern AI Technology
          </p>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            AI-Powered Web Applications and Business Automation
          </h2>
          <div className="nexus-title-line" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 nexus-card rounded-3xl p-6 sm:p-8 space-y-3.5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
            <p>
              Artificial intelligence is creating new opportunities for
              businesses to improve how they handle information, communicate and
              manage operational tasks.
            </p>
            <p>
              When used appropriately, AI functionality can complement
              traditional web application development.
            </p>
            <p>
              For example, an application may incorporate AI-assisted document
              processing, information retrieval, customer support functions or
              internal workflow assistance.
            </p>
            <p>
              However, AI is not necessary for every business process.
            </p>
            <p>
              Some tasks are better managed through straightforward rules and
              reliable software automation.
            </p>
            <p>
              At Chine Digital, we assess the potential benefits of AI against
              project requirements, data privacy considerations, operating costs
              and the level of human oversight needed.
            </p>
            <p>
              Our{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-automation')}
                className={inlineLinkClass}
              >
                AI automation services
              </button>{' '}
              focus on helping businesses explore practical ways to integrate
              intelligent functionality into existing or new digital systems.
            </p>
          </div>

          <div className="lg:col-span-5 nexus-card-active rounded-3xl p-6 sm:p-8 space-y-4 flex flex-col justify-center">
            <div className="nexus-icon-box nexus-icon-box-active bg-gradient-to-r from-[#2563EB] to-[#7C3AED]">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit'] leading-snug">
              Custom AI Agents and Business Assistants
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                Some organisations may benefit from AI-enabled systems that help
                staff retrieve information, prepare responses or complete
                defined tasks.
              </p>
              <p>
                These solutions may involve AI agents, knowledge-based
                assistants or connected business workflows.
              </p>
              <p>
                The suitability of an AI agent depends on the available
                information, integration capabilities, security requirements and
                intended level of automation.
              </p>
              <p>
                Explore our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-agent-development')}
                  className={inlineLinkClass}
                >
                  AI agent development services
                </button>{' '}
                for more information about AI-enabled business solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 9. WEB APPLICATIONS, SEO AND AI SEARCH OPTIMISATION                 */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-[#38BDF8] font-['Outfit']">
            Building Connected Digital Experiences That Support Business Growth
          </p>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Web Applications, SEO and AI Search Optimisation
          </h2>
          <div className="nexus-title-line" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 nexus-card rounded-3xl p-6 sm:p-8 space-y-3.5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
            <p>
              Custom application development and digital marketing serve
              different purposes, but they can support a broader business
              strategy.
            </p>
            <p>
              A web application may improve how your business operates, while
              your public website helps potential customers discover your
              services.
            </p>
            <p>
              For businesses launching a customer-facing platform, search
              visibility can be an important consideration.
            </p>
            <p>
              However, secure application dashboards and private customer
              information should not be made publicly accessible simply for
              search engine indexing.
            </p>
            <p>
              Instead, public-facing service pages, product explanations, help
              resources and relevant documentation can provide useful
              information for search engines and prospective customers.
            </p>
            <p>
              Chine Digital combines software development knowledge with broader
              capabilities in{' '}
              <button
                type="button"
                onClick={() => onNavigate('seo')}
                className={inlineLinkClass}
              >
                SEO services on the Gold Coast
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
            </p>
          </div>

          <div className="lg:col-span-6 nexus-card-active rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="nexus-icon-box nexus-icon-box-active bg-gradient-to-r from-[#2563EB] to-[#7C3AED]">
              <Search className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit'] leading-snug">
              SEO, AEO and GEO for Digital Platforms
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                Search Engine Optimisation (SEO) helps eligible website content
                become more discoverable through organic search results.
              </p>
              <p>
                Answer Engine Optimisation (AEO) focuses on presenting useful,
                relevant information in ways that can answer people&apos;s
                questions.
              </p>
              <p>
                Generative Engine Optimisation (GEO) is commonly used to
                describe efforts to improve visibility across AI-powered search
                and discovery experiences.
              </p>
              <p>
                These approaches share important foundations: accurate
                information, useful content, a clear website structure and a
                strong technical experience.
              </p>
              <p>
                Chine Digital also offers{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-search-optimisation')}
                  className={inlineLinkClass}
                >
                  AI search optimisation services
                </button>{' '}
                for businesses seeking to improve how their public websites
                communicate relevant information to traditional and AI-powered
                search systems.
              </p>
              <p>
                No provider can guarantee placement in Google AI Overviews or a
                particular organic search position.
              </p>
              <p>
                Our focus is on building a useful digital presence that supports
                customer discovery and engagement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 10. WEB APPLICATION VS WEBSITE VS MOBILE APP                        */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Web Application vs Website vs Mobile App: What Does Your Business
            Need?
          </h2>
          <div className="nexus-title-line" />
          <div className="space-y-1.5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed pt-2">
            <p>
              Selecting the right type of digital solution is an important early
              decision.
            </p>
            <p>
              Although websites, web applications and mobile applications can
              share technology, they serve different purposes.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <article className="nexus-card rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <div className="nexus-icon-box">
                <Globe className="w-5 h-5 text-[#38BDF8]" />
              </div>
              <span className="text-xs font-mono tabular-nums font-semibold text-[#38BDF8]">
                01
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit'] leading-snug">
              When You Need a Business Website
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                A standard business website is generally designed to present
                information, explain services, demonstrate credibility and
                encourage customer enquiries.
              </p>
              <p>
                It may include service pages, contact forms, portfolios and
                other public-facing content.
              </p>
              <p>
                If your main objective is attracting customers through Google
                and showcasing your business online, professional{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-design')}
                  className={inlineLinkClass}
                >
                  website design on the Gold Coast
                </button>{' '}
                may be the appropriate starting point.
              </p>
            </div>
          </article>

          <article className="nexus-card-active rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <div className="nexus-icon-box nexus-icon-box-active bg-gradient-to-r from-[#2563EB] to-[#7C3AED]">
                <LayoutDashboard className="w-5 h-5 text-white" />
              </div>
              <span className="text-xs font-mono tabular-nums font-semibold text-[#38BDF8]">
                02
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit'] leading-snug">
              When You Need a Custom Web Application
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                A web application is suitable when users need to perform
                interactive tasks or access business functionality.
              </p>
              <p>
                This may include logging into accounts, managing appointments,
                updating records, processing information or coordinating
                operational workflows.
              </p>
              <p>
                Custom web applications are particularly useful when standard
                software does not adequately support your requirements.
              </p>
            </div>
          </article>

          <article className="nexus-card rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <div className="nexus-icon-box">
                <Smartphone className="w-5 h-5 text-[#38BDF8]" />
              </div>
              <span className="text-xs font-mono tabular-nums font-semibold text-[#38BDF8]">
                03
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit'] leading-snug">
              When You Need a Mobile Application
            </h3>
            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                A mobile application may be more appropriate where your project
                requires functionality closely connected to mobile devices.
              </p>
              <p>
                Requirements might include particular offline capabilities,
                device integrations or an experience designed specifically for
                an installed application.
              </p>
              <p>
                In some cases, a responsive web application may meet mobile user
                needs without requiring a separate native app.
              </p>
              <p>
                Chine Digital also provides{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('mobile-app-development')}
                  className={inlineLinkClass}
                >
                  mobile app development services
                </button>{' '}
                for businesses exploring Android and iOS solutions.
              </p>
            </div>
          </article>
        </div>

        <p className="text-center text-xs sm:text-sm text-white/90 font-medium max-w-2xl mx-auto">
          The most suitable option depends on your intended users,
          functionality, budget and long-term objectives.
        </p>
      </section>

      {/* =================================================================== */}
      {/* 11. GOLD COAST INDUSTRIES — ALL 7 VISIBLE NEXUSTECH BENTO GRID      */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-[#38BDF8] font-['Outfit']">
            Custom Software for Businesses With Different Operational Needs
          </p>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Web Application Development for Different Gold Coast Industries
          </h2>
          <div className="nexus-title-line" />
          <div className="space-y-1.5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed pt-2">
            <p>
              Businesses across the Gold Coast have different ways of managing
              customers, employees and daily activities.
            </p>
            <p>
              A tailored web application can provide functionality that reflects
              those differences.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <article
                key={ind.title}
                className="nexus-card rounded-3xl p-6 sm:p-7 space-y-3.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="nexus-icon-box">
                    <Icon className="w-5 h-5 text-[#38BDF8]" />
                  </div>
                  <span className="text-xs font-mono tabular-nums font-semibold text-[#38BDF8]">
                    {ind.num}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit'] leading-snug">
                  {ind.title}
                </h3>
                <div className="space-y-2 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                  {ind.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </article>
            );
          })}

          {/* Balanced Closing Sector Card filling cols 2–3 alongside item 7 */}
          <div className="md:col-span-1 lg:col-span-2 nexus-card-active rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="nexus-icon-box nexus-icon-box-active bg-gradient-to-r from-[#2563EB] to-[#7C3AED]">
                <Layers className="w-5 h-5 text-white" />
              </div>
              <p className="text-base sm:text-lg font-bold text-white font-['Outfit'] leading-snug">
                The appropriate features depend on each organisation&apos;s
                operating model.
              </p>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Explore the different sectors we work with through our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className={inlineLinkClass}
                >
                  industry solutions
                </button>
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all duration-200 shadow-lg shadow-[#0866FF]/25 cursor-pointer whitespace-nowrap"
              >
                <span>Explore Industry Solutions</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 12. HOW MUCH DOES WEB APPLICATION DEVELOPMENT COST? (REDESIGNED)    */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card rounded-3xl p-6 sm:p-10 lg:p-12 space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-2.5">
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              How Much Does Web Application Development Cost on the Gold Coast?
            </h2>
            <div className="nexus-title-line" />
            <div className="space-y-2 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed pt-2">
              <p>
                The cost of developing a custom web application depends on what
                the software needs to do.
              </p>
              <p>
                A relatively simple internal application may require fewer
                features and integrations than a comprehensive business
                management platform or commercial SaaS product.
              </p>
            </div>
          </div>

          {/* 9 Cost Factors in Clean 3x3 Numbered NexusTech Matrix */}
          <div className="space-y-4">
            <p className="text-sm sm:text-base font-bold text-white font-['Outfit'] text-center">
              Important factors influencing the cost include:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {costFactors.map((factor, idx) => (
                <li
                  key={factor}
                  className="p-4 sm:p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 hover:border-[#38BDF8]/45 transition-colors flex items-start gap-3.5"
                >
                  <span className="text-xs font-mono tabular-nums font-bold text-[#38BDF8] mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-xs sm:text-sm text-white/90 leading-snug">
                    {factor}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Planning & Quote Band */}
          <div className="pt-6 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-2.5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                Project timelines also vary according to the scope of work,
                technical complexity, integration dependencies and feedback
                requirements.
              </p>
              <p>
                A practical approach is to identify essential functionality
                first and consider whether additional features can be delivered
                in later stages.
              </p>
              <p>
                At Chine Digital, we discuss project requirements before
                preparing a tailored proposal.
              </p>
              <p>
                This helps establish a clearer understanding of the proposed
                solution and development scope.
              </p>
            </div>

            <div className="lg:col-span-5 nexus-card-active rounded-2xl p-6 text-center space-y-4">
              <p className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                Have a web application idea?
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="w-full px-5 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 shadow-lg shadow-[#0866FF]/30 cursor-pointer"
              >
                <span>Request a Custom Web Application Development Quote</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 13. WHY CHOOSE CHINE DIGITAL — 3x2 LUMINOUS NEXUSTECH GRID          */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-[#38BDF8] font-['Outfit']">
            Your Gold Coast Digital Technology Partner
          </p>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Why Choose Chine Digital for Web Application Development?
          </h2>
          <div className="nexus-title-line" />
          <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed pt-2">
            Choosing a web application developer involves more than selecting
            someone who can write code. Your development partner should
            understand your business objectives, communicate technical decisions
            clearly and consider how the application will be used after launch.
            Chine Digital is a Gold Coast-based digital agency established in
            2017, providing website development, custom software solutions,
            E-commerce development, SEO, digital marketing and AI-related
            services. Our approach brings these connected areas of digital
            technology together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChoosePoints.map((point) => {
            const Icon = point.icon;
            return (
              <article
                key={point.num}
                className={`rounded-3xl p-6 space-y-3.5 ${
                  point.featured ? 'nexus-card-active' : 'nexus-card'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={
                      point.featured
                        ? 'nexus-icon-box nexus-icon-box-active bg-gradient-to-r from-[#2563EB] to-[#7C3AED]'
                        : 'nexus-icon-box'
                    }
                  >
                    <Icon
                      className={`w-5 h-5 ${
                        point.featured ? 'text-white' : 'text-[#38BDF8]'
                      }`}
                    />
                  </div>
                  <span className="text-xs font-mono tabular-nums text-[#38BDF8]">
                    {point.num}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit'] leading-snug">
                  {point.title}
                </h3>
                <div className="space-y-2">
                  {point.paragraphs.map((p) => (
                    <p
                      key={p}
                      className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <p className="text-center text-xs sm:text-sm text-[#8E9EB5]">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className={inlineLinkClass}
          >
            Learn more about Chine Digital
          </button>{' '}
          and explore our{' '}
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className={inlineLinkClass}
          >
            portfolio
          </button>
          .
        </p>
      </section>

      {/* =================================================================== */}
      {/* 14. FREQUENTLY ASKED QUESTIONS — CENTERED SINGLE-COLUMN ACCORDION   */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Frequently Asked Questions - Web Application Development Gold Coast
          </h2>
          <div className="nexus-title-line" />
        </div>

        <div className="max-w-3xl mx-auto space-y-3.5">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setOpenFaqs(allFaqsOpen ? [] : faqs.map((_, idx) => idx))
              }
              className="text-xs font-semibold text-[#38BDF8] hover:underline cursor-pointer whitespace-nowrap"
            >
              {allFaqsOpen ? 'Collapse All Answers' : 'Expand All 12 FAQs'}
            </button>
          </div>

          {faqs.map((faq, idx) => {
            const isOpen = openFaqs.includes(idx);
            return (
              <div
                key={faq.q}
                className={`rounded-2xl transition-all duration-200 ${
                  isOpen ? 'nexus-card-active' : 'nexus-card'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors font-['Outfit'] leading-snug">
                    {faq.q}
                  </h3>
                  <ChevronDown
                    className={`w-4 h-4 text-[#38BDF8] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 15. FLAGSHIP NEXUSTECH CLOSING CTA BANNER + RELATED SERVICES        */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="nexus-card-active rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 w-[360px] h-[260px] rounded-full bg-[#0866FF]/20 blur-[90px]"
          />

          <div className="lg:col-span-7 space-y-4 relative z-10">
            <div className="space-y-1.5">
              <p className="text-xs sm:text-sm font-semibold text-[#38BDF8] font-['Outfit']">
                Let&apos;s Build a Digital Solution That Works for Your Business
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] leading-tight">
                Start Your Web Application Development Project With Chine
                Digital
              </h2>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                Every successful web application starts with a clear
                understanding of the problem it needs to solve. Whether you need
                a customer portal, custom CRM, online booking platform, business
                management system, SaaS product or application integration,
                Chine Digital can help you explore the right development
                approach.
              </p>
              <p>
                Our goal is to create practical digital solutions that improve
                how your business operates and provide a foundation for future
                development. We combine custom web development, software
                engineering, user experience design and connected digital
                services to help businesses plan solutions around their
                requirements.
              </p>
              <p className="text-white/90 font-medium">
                Based on the Gold Coast and supporting businesses throughout
                Australia, Chine Digital is ready to discuss your next web
                application project.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all duration-200 shadow-lg shadow-[#0866FF]/30 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Get a Free Project Quote</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <a
                href="tel:0485921955"
                className="px-5 py-3 rounded-xl bg-[#060A17]/80 border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>Call 0485 921 955</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative z-10">
            <div className="hologram-frame p-1.5 bg-[#060A17]/80">
              <div className="rounded-xl overflow-hidden aspect-[16/10] w-full">
                {!ctaImgFailed ? (
                  <img
                    src={webAppGoldCoastPhoto}
                    alt="Chine Digital Gold Coast team consulting on custom web application architecture"
                    referrerPolicy="no-referrer"
                    onError={() => setCtaImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#0D162C]">
                    <MapPin className="w-10 h-10 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {siblingServices.length > 0 && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-white font-['Outfit']">
                <Layers className="w-4 h-4 text-[#38BDF8]" />
                <span>Related Software Development Services</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('service-software')}
                className="text-xs font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <span>View All Software Development</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {siblingServices.map((sib) => (
                <button
                  key={sib.slug}
                  type="button"
                  onClick={() => onNavigate(sib.slug)}
                  className="nexus-card p-5 rounded-2xl text-left cursor-pointer group flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-white group-hover:text-[#38BDF8] truncate font-['Outfit']">
                      {sib.name}
                    </div>
                    <div className="text-[11px] text-[#8E9EB5] line-clamp-1 mt-0.5">
                      {sib.tagline}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#38BDF8] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
