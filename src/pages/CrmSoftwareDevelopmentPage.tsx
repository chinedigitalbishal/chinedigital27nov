import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Database,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO } from '../data/chineContent';
import { getServiceCategoryBySlug } from '../data/servicesCatalog';
import { PageRoute } from '../types';
import heroCrmStudioPhoto from '../assets/images/digital_services_hero_studio_1794825793751.webp';
import connectedCrmOpsPhoto from '../assets/images/api_integration_workflow_sync_1794897584336.webp';
import customCrmEngineeringPhoto from '../assets/images/digital_services_software_craft_1794825795527.webp';

interface CrmSoftwareDevelopmentPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const CrmSoftwareDevelopmentPage: React.FC<
  CrmSoftwareDevelopmentPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [opsImgFailed, setOpsImgFailed] = useState(false);
  const [engImgFailed, setEngImgFailed] = useState(false);

  const softwareCategory = getServiceCategoryBySlug('service-software');
  const inlineLinkClass =
    'text-[#38BDF8] hover:underline font-semibold cursor-pointer inline';

  const crmCapabilities = [
    'Store customer details and interaction histories in one place.',
    'Capture enquiries from websites and other marketing channels.',
    'Track sales opportunities from initial contact through to completion.',
    'Schedule appointments, tasks and customer follow-ups.',
    'Assign responsibilities to relevant team members.',
    'Automate repetitive administrative activities.',
    'Monitor sales performance and customer engagement.',
    'Connect customer information with other business applications.',
  ];

  const crmServices: {
    num: string;
    title: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      num: '01',
      title: '1. Custom CRM System Design and Development',
      paragraphs: [
        'A successful CRM begins with understanding how your business operates.',
        'We assess the customer information your team needs, the processes involved in managing enquiries and the activities that should be recorded or automated.',
        'From there, we can plan a tailored CRM interface with relevant modules, user permissions, dashboards and reporting features.',
        <React.Fragment key="crm-svc-1">
          Our approach to{' '}
          <button
            type="button"
            onClick={() => onNavigate('web-application-development')}
            className={inlineLinkClass}
          >
            web application development
          </button>{' '}
          focuses on creating accessible, practical systems that support business operations across modern browsers and devices.
        </React.Fragment>,
      ],
    },
    {
      num: '02',
      title: '2. Lead Management and Sales Pipeline CRM',
      paragraphs: [
        'When enquiries arrive through different channels, opportunities can become difficult to track.',
        'A lead management CRM helps businesses organise prospective customers, monitor their progress and maintain a clearer follow-up process.',
        'Depending on the agreed requirements, functionality may include enquiry capture, lead assignment, custom sales stages, reminders, communication histories and conversion reporting.',
        'For example, your business could track a potential customer from an initial website enquiry through quotation, approval and project completion.',
        'This creates a more consistent process for managing opportunities and reduces reliance on individual staff members remembering every follow-up.',
      ],
    },
    {
      num: '03',
      title: '3. Customer Database and Contact Management',
      paragraphs: [
        'Customer information is often distributed across spreadsheets, emails, contact lists and accounting applications.',
        'A centralised CRM database can help authorised team members access relevant customer records from a single system.',
        'Custom fields, search functionality, customer categories, document attachments and interaction histories can be incorporated according to operational requirements.',
        'The aim is to improve information consistency and reduce unnecessary duplication while maintaining appropriate access controls.',
      ],
    },
    {
      num: '04',
      title: '4. Sales, Quotation and Business Management Systems',
      paragraphs: [
        'For service-based businesses, customer management often continues well beyond the initial sale.',
        'Your CRM may need to connect enquiries with quotations, job records, appointments, project milestones and customer communications.',
        <React.Fragment key="crm-svc-4">
          Chine Digital can assess how these features could operate within a tailored CRM or alongside dedicated{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-management-software')}
            className={inlineLinkClass}
          >
            business management software
          </button>
          .
        </React.Fragment>,
        'A connected approach may help staff work from more consistent information rather than manually updating several separate systems.',
      ],
    },
    {
      num: '05',
      title: '5. CRM Integration with Existing Business Software',
      paragraphs: [
        'A CRM should complement the software your business already uses.',
        'Integration requirements may involve accounting platforms, ecommerce websites, appointment systems, email services, online forms or other operational applications.',
        "Depending on the relevant platform's API availability, permissions and technical requirements, we can assess opportunities to connect systems and reduce repetitive data entry.",
        <React.Fragment key="crm-svc-5">
          Learn more about our{' '}
          <button
            type="button"
            onClick={() => onNavigate('api-integration')}
            className={inlineLinkClass}
          >
            API integration services
          </button>
          .
        </React.Fragment>,
      ],
    },
    {
      num: '06',
      title: '6. CRM Workflow Automation',
      paragraphs: [
        'Repetitive processes can consume valuable time, especially when customer enquiries and administrative tasks increase.',
        'CRM workflow automation may support activities such as assigning new enquiries, scheduling reminders, updating customer records and notifying staff about outstanding tasks.',
        <React.Fragment key="crm-svc-6">
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-workflow-automation')}
            className={inlineLinkClass}
          >
            business workflow automation services
          </button>{' '}
          help organisations explore ways to simplify recurring processes while retaining appropriate human oversight.
        </React.Fragment>,
        'The right automation should make work easier to manage without introducing unnecessary complexity.',
      ],
    },
  ];

  const processSteps: {
    num: string;
    title: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      num: '01',
      title: 'Step 1: Business Consultation and Requirements Discovery',
      paragraphs: [
        'We begin by discussing your business operations, current software, customer management challenges and project objectives.',
        'This stage helps identify the problems the CRM needs to solve and the features required to support everyday tasks.',
        'We also consider how different team members will interact with the system.',
      ],
    },
    {
      num: '02',
      title: 'Step 2: CRM Planning and User Experience Design',
      paragraphs: [
        'Once the requirements are established, we plan the proposed CRM structure, user journeys and key functionality.',
        'Depending on project scope, this may include workflows, wireframes, interface concepts and technical planning.',
        <React.Fragment key="step-2-link">
          Our{' '}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate('ui-ux-design');
            }}
            className={inlineLinkClass}
          >
            UI/UX design services
          </button>{' '}
          support the development of clear and accessible interfaces that prioritise usability.
        </React.Fragment>,
        'A well-designed CRM should make everyday tasks easier to complete without requiring staff to navigate unnecessary screens or complicated processes.',
      ],
    },
    {
      num: '03',
      title: 'Step 3: Custom Software Development',
      paragraphs: [
        'The approved requirements guide the development of relevant CRM functionality.',
        'Depending on the project, development may involve customer databases, administrative dashboards, reporting tools, authentication, workflow automation and external integrations.',
        "Technology choices are assessed against the system's functional requirements, expected usage and future maintenance needs.",
      ],
    },
    {
      num: '04',
      title: 'Step 4: Testing, Data Preparation and Review',
      paragraphs: [
        'Before launch, the system should be tested against its agreed requirements.',
        'Relevant activities may include functional testing, access permission checks, integration testing and user acceptance testing.',
        'When customer information needs to be transferred from existing platforms, data migration requirements should be assessed carefully.',
        'This helps identify potential problems before the system becomes part of daily operations.',
      ],
    },
    {
      num: '05',
      title: 'Step 5: CRM Launch and Ongoing Improvements',
      paragraphs: [
        'Once testing and approvals are complete, the CRM can be prepared for deployment.',
        'Implementation considerations may include hosting, user access, documentation, training requirements and ongoing maintenance.',
        'As your business evolves, additional features and integrations can be assessed based on changing operational needs.',
        'The development scope, support arrangements and future enhancement process should be agreed upon before work begins.',
      ],
    },
  ];

  const industrySolutions: {
    num: string;
    title: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      num: '01',
      title: 'CRM Software for Trades and Service Businesses',
      paragraphs: [
        'Trades and field service businesses may need to manage enquiries, customer addresses, inspection appointments, quotations, scheduled jobs and service histories.',
        'A suitable CRM can connect customer information with relevant service processes.',
        <React.Fragment key="ind-tradies">
          Explore our{' '}
          <button
            type="button"
            onClick={() => onNavigate('small-business-website-design')}
            className={inlineLinkClass}
          >
            digital solutions for tradies
          </button>
          .
        </React.Fragment>,
      ],
    },
    {
      num: '02',
      title: 'CRM Systems for Construction Businesses',
      paragraphs: [
        'Construction businesses may require customer records, project enquiries, quotation tracking, approval workflows and document management.',
        'Custom functionality can be planned around the stages involved in managing different projects and stakeholders.',
      ],
    },
    {
      num: '03',
      title: 'Real Estate CRM Software',
      paragraphs: [
        'Real estate businesses may benefit from managing property enquiries, buyer or tenant interactions, appointments and communication histories within an organised platform.',
        "CRM requirements should reflect the organisation's actual responsibilities and existing property management systems.",
      ],
    },
    {
      num: '04',
      title: 'Retail and E-commerce CRM Solutions',
      paragraphs: [
        'Retail businesses may require customer support records, enquiry management, order-related communications and integration with ecommerce operations.',
        'A connected CRM can help authorised staff access relevant information more efficiently.',
      ],
    },
    {
      num: '05',
      title: 'CRM Systems for Professional Services',
      paragraphs: [
        'Consultants, agencies and other professional service businesses may need to track enquiries, proposals, client onboarding, project communications and recurring service activities.',
        'Custom workflows can be structured around these requirements without introducing unnecessary features.',
      ],
    },
  ];

  const whyChoosePillars: {
    num: string;
    title: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      num: '01',
      title: 'Business-Focused Software Planning',
      paragraphs: [
        'Chine Digital approaches CRM development from a business requirements perspective.',
        'We focus on understanding your existing processes, identifying areas for improvement and planning software functionality around practical objectives.',
      ],
    },
    {
      num: '02',
      title: 'Expertise Across Connected Digital Services',
      paragraphs: [
        'Our services extend beyond customer management software.',
        'Chine Digital works across custom website design and development, ecommerce, SEO, AEO, GEO, digital marketing, AI automation, web applications and mobile app development.',
        'This broader technology focus helps businesses consider how their websites, customer management tools and operational systems should work together.',
        <React.Fragment key="why-mobile">
          For organisations requiring mobile access or additional functionality, our{' '}
          <button
            type="button"
            onClick={() => onNavigate('mobile-app-development')}
            className={inlineLinkClass}
          >
            mobile app development services
          </button>{' '}
          may also form part of a wider digital solution.
        </React.Fragment>,
      ],
    },
    {
      num: '03',
      title: 'Solutions Designed Around Your Requirements',
      paragraphs: [
        'We recognise that businesses have different budgets, operational structures and growth priorities.',
        'Rather than assuming every organisation needs a large software platform, we help evaluate relevant functionality and potential development approaches.',
      ],
    },
    {
      num: '04',
      title: 'Clear Communication and Practical Recommendations',
      paragraphs: [
        'A successful software project requires a shared understanding of scope, priorities and responsibilities.',
        'We aim to provide clear information about proposed functionality, technical considerations and project requirements before development decisions are made.',
      ],
    },
    {
      num: '05',
      title: 'Gold Coast Focus with Australia-Wide Services',
      paragraphs: [
        'Based on the Gold Coast, Queensland, Chine Digital supports local businesses while also providing digital technology services to organisations across Australia.',
        <React.Fragment key="why-about">
          You can learn more about our business through the{' '}
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className={inlineLinkClass}
          >
            Chine Digital About Us page
          </button>{' '}
          and explore our wider digital work in our{' '}
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className={inlineLinkClass}
          >
            portfolio
          </button>
          .
        </React.Fragment>,
      ],
    },
  ];

  const faqs: { q: string; paragraphs: string[] }[] = [
    {
      q: 'What is CRM software development?',
      paragraphs: [
        'CRM software development involves creating or customising software used to manage customer relationships, sales opportunities, enquiries and business communications.',
        'A custom CRM can include features such as contact databases, sales pipelines, task management, reporting, workflow automation and integrations with other business systems.',
        "The functionality depends on the organisation's requirements.",
      ],
    },
    {
      q: 'How much does custom CRM software development cost on the Gold Coast?',
      paragraphs: [
        'CRM development costs vary depending on the required features, integrations, system complexity and development scope.',
        'A straightforward customer management platform generally requires less development work than a complex system with multiple workflows, reporting functions and third-party integrations.',
        'Chine Digital can discuss your requirements and prepare a project-specific quotation.',
      ],
    },
    {
      q: 'What is the difference between custom CRM software and Salesforce or HubSpot?',
      paragraphs: [
        'Salesforce and HubSpot are established CRM platforms that provide a range of standard features and configuration options.',
        "Custom CRM development involves designing software around a business's particular processes and requirements.",
        'An existing CRM may be more suitable for standard requirements, while custom development may be worth considering when specialised workflows or greater flexibility are needed.',
      ],
    },
    {
      q: 'Can you integrate CRM software with Xero, MYOB or other business applications?',
      paragraphs: [
        'Integration requirements can be assessed during project planning.',
        'Whether a CRM can connect with a particular application depends on factors such as API availability, authentication requirements, licensing conditions and the type of information being exchanged.',
        'Chine Digital can review the technical requirements and discuss suitable integration options.',
      ],
    },
    {
      q: 'Can a CRM automatically capture leads from my website?',
      paragraphs: [
        'Yes. A CRM can be designed to receive enquiries submitted through compatible website forms or other connected systems.',
        'Depending on the implementation, enquiries may be recorded automatically, assigned to staff members and included in relevant follow-up workflows.',
        'Appropriate privacy notices, data handling procedures and permissions should be considered.',
      ],
    },
    {
      q: 'Can artificial intelligence be integrated into a custom CRM?',
      paragraphs: [
        'AI functionality can be considered for suitable use cases, such as enquiry categorisation, information retrieval, drafting responses and assisting with repetitive tasks.',
        'The feasibility depends on the CRM architecture, available data, security requirements and intended functionality.',
        'AI should be implemented with appropriate safeguards and human oversight.',
      ],
    },
    {
      q: 'How long does it take to develop a custom CRM system?',
      paragraphs: [
        'Development time depends on the scope and complexity of the project.',
        'Factors include the number of features, integrations, design requirements, testing activities and data migration needs.',
        'A limited initial version may require less work than a comprehensive business management platform.',
        'A realistic development schedule can be discussed after the requirements have been assessed.',
      ],
    },
    {
      q: 'Is custom CRM software suitable for small businesses?',
      paragraphs: [
        'Yes, provided the system addresses a genuine operational need and the investment is appropriate for the business.',
        'Small businesses may benefit from CRM functionality that organises customer enquiries, maintains contact records and supports consistent follow-ups.',
        'However, an existing CRM platform may be more economical when only standard features are required.',
      ],
    },
    {
      q: 'Can CRM software help improve SEO and digital marketing results?',
      paragraphs: [
        'CRM software does not directly improve search engine rankings.',
        'However, it can help businesses manage enquiries generated through SEO, paid advertising, website forms and other marketing activities.',
        'When appropriate tracking and integrations are in place, a CRM may also provide information about lead sources and customer outcomes.',
        'This can help businesses evaluate their marketing activities and identify opportunities to improve their enquiry management processes.',
      ],
    },
    {
      q: 'Will my business own the custom CRM software?',
      paragraphs: [
        'Software ownership, intellectual property rights, source-code access, licensing and ongoing support arrangements should be clearly specified in the development agreement.',
        'These terms can vary depending on whether the solution involves fully custom code, third-party components or subscription-based services.',
        'Chine Digital can discuss the proposed arrangement during project planning.',
      ],
    },
    {
      q: 'Do you provide CRM development services outside the Gold Coast?',
      paragraphs: [
        'Yes. Chine Digital is based on the Gold Coast, Queensland, and provides software development and digital technology services to businesses across Australia.',
        'Project discussions, requirements planning and ongoing communication can be arranged remotely where appropriate.',
      ],
    },
  ];

  return (
    <div className="pt-6 pb-16 relative z-10 space-y-12 sm:space-y-16">
      {/* HERO SECTION */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Custom CRM Solutions Built Around Your Business</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              CRM Software Development Gold Coast
            </h1>

            <h2 className="text-lg sm:text-xl font-semibold text-[#38BDF8] font-['Outfit'] leading-snug">
              Manage Customers, Automate Workflows and Grow Your Business with Purpose-Built CRM Software
            </h2>

            <div className="space-y-3 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              <p>
                Managing customer relationships should help your business grow, not create additional administrative work. At Chine Digital, we provide professional CRM software development on the Gold Coast, helping Australian businesses organise customer information, manage enquiries, improve sales processes and streamline everyday operations.
              </p>
              <p>
                Whether your business needs a customised customer relationship management system, a centralised lead management platform or a CRM integrated with existing business software, we develop practical solutions designed around your operational requirements. From customer enquiries and sales opportunities to project updates, appointments, reporting and automated follow-ups, a purpose-built CRM can bring important business activities together in one accessible system.
              </p>
              <p>
                As a Gold Coast-based digital technology agency, Chine Digital combines custom software development, website development, user experience design, business automation and AI solutions to help businesses create more connected digital operations.{' '}
                <span className="text-white font-medium">
                  Stop managing your business across disconnected spreadsheets and applications. Start building a CRM solution that works for your team.
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-[#8E9EB5]">
              <span>
                Call:{' '}
                <a
                  href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                  className="text-white hover:text-[#38BDF8] font-semibold font-mono tabular-nums"
                >
                  0485 921 955
                </a>
              </span>
              <span>·</span>
              <span>
                Email:{' '}
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="text-[#38BDF8] hover:underline font-mono"
                >
                  admin@chinedigital.com.au
                </a>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all duration-200 whitespace-nowrap"
              >
                <span>Request a Custom Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 py-3 rounded-xl bg-[#0D162C] hover:bg-[#121E3C] border border-[#1E3A8A] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-200 hover:border-[#38BDF8] cursor-pointer whitespace-nowrap"
              >
                <span>Discuss Your CRM Project</span>
                <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/40 bg-[#0D162C] p-2.5 nexus-card-active space-y-2.5">
              {heroImgFailed ? (
                <div className="w-full h-64 sm:h-72 lg:h-[310px] rounded-2xl bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex flex-col items-center justify-center p-6 text-center space-y-2">
                  <Database className="w-10 h-10 text-[#38BDF8]" />
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    CRM Software Development Gold Coast
                  </span>
                </div>
              ) : (
                <img
                  src={heroCrmStudioPhoto}
                  alt="Chine Digital Gold Coast studio strategists planning custom CRM software architecture and user workflows"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-64 sm:h-72 lg:h-[310px] rounded-2xl object-cover"
                />
              )}
              <div className="px-3 py-1.5 flex items-center justify-between text-xs text-[#8E9EB5]">
                <span className="font-semibold text-white font-['Outfit']">
                  Leads · Pipelines · Automation · Integrations
                </span>
                <span className="tabular-nums text-[#38BDF8] font-mono">Est. 2017</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 1: Built Around Your Team + What Is Custom CRM Software? */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4 lg:pr-6 lg:border-r lg:border-white/10">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Built Around Your Team</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              Custom CRM Software Development Services for Gold Coast Businesses
            </h2>
            <div className="nexus-title-line !mx-0" />
            <div className="space-y-3 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              <p>
                Every business manages its customers differently. Your CRM software should reflect how your business operates rather than forcing your staff to follow processes that do not suit their responsibilities.
              </p>
              <p>
                Chine Digital provides custom CRM development services for small businesses, growing companies and organisations throughout the Gold Coast and Australia. We help businesses explore CRM solutions that bring customer records, sales activities, communications and operational information into a more organised environment.
              </p>
              <p>
                Unlike generic customer management platforms, custom CRM software can be designed around specific requirements such as industry workflows, customer approval processes, service bookings, lead assignments and reporting structures. For example, a Gold Coast trade business may need to manage enquiries, site visits, quotes and scheduled jobs, while a real estate business may require property enquiries, client communications and appointment management.
              </p>
              <p>
                The most suitable CRM depends on the complexity of your operations, your existing technology and what your team needs to accomplish. Our wider{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('custom-software-development')}
                  className={inlineLinkClass}
                >
                  custom software development services
                </button>{' '}
                allow businesses to explore CRM solutions alongside other operational requirements.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-7 space-y-3">
                <div className="nexus-pill">
                  <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Customer Relationship Management</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
                  What Is Custom CRM Software?
                </h2>
                <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
                  Customer Relationship Management (CRM) software is a digital system used to organise and manage interactions with customers, prospective clients and business contacts. A custom CRM is developed or configured around an organisation&apos;s particular processes, data requirements and operational goals. Depending on its design, a CRM can help a business:
                </p>
              </div>
              <div className="sm:col-span-5 rounded-2xl overflow-hidden border border-white/10 bg-[#060A17]">
                {opsImgFailed ? (
                  <div className="w-full h-48 bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center p-4 text-center">
                    <span className="text-sm font-bold text-white font-['Outfit']">
                      Centralised CRM Database &amp; Operations
                    </span>
                  </div>
                ) : (
                  <img
                    src={connectedCrmOpsPhoto}
                    alt="Gold Coast operations director managing customer accounts and CRM pipelines on tablet and desktop"
                    referrerPolicy="no-referrer"
                    onError={() => setOpsImgFailed(true)}
                    className="w-full h-48 object-cover"
                  />
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {crmCapabilities.map((item, idx) => (
                <div
                  key={item}
                  className="p-4 rounded-2xl bg-[#060A17]/70 border border-white/10 flex items-baseline gap-3 text-sm text-white leading-snug"
                >
                  <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <p className="text-sm text-[#8E9EB5] leading-relaxed">
              The objective is not simply to introduce more technology. It is to make important customer information easier to access, reduce unnecessary manual work and support consistent service delivery.
            </p>
          </div>
        </div>
      </section>

      {/* BAND 2: Core CRM Services Grid */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>CRM Capabilities</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Our Custom CRM Software Development Services
            </h2>
            <div className="nexus-title-line !mx-0" />
          </div>
          <p className="text-sm sm:text-base text-[#8E9EB5] max-w-xl">
            Chine Digital provides CRM development solutions designed to support different business models, team structures and operational workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {crmServices.map((svc) => (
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

      {/* BAND 3: Custom CRM vs Off-the-Shelf CRM */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="space-y-3 max-w-4xl">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Platform Evaluation</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Why Choose Custom CRM Software Instead of an Off-the-Shelf CRM?
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Popular CRM platforms can be effective for many businesses. However, a standard system may not always accommodate specialised workflows or industry-specific requirements. The decision between custom CRM development and an existing CRM platform should be based on your business needs rather than technology preferences alone.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-[#060A17]/75 border border-white/10 space-y-3">
              <div className="text-xs font-mono font-bold text-[#8E9EB5]">Option 01</div>
              <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
                When an Existing CRM May Be the Better Option
              </h3>
              <div className="space-y-2.5 text-sm text-[#8E9EB5] leading-relaxed">
                <p>
                  An established CRM platform may be suitable when your business has relatively standard customer management requirements.
                </p>
                <p>
                  If your main priorities are maintaining a contact database, monitoring a straightforward sales pipeline and sending reminders, an existing subscription-based solution may provide what you need. It can also offer a quicker starting point where extensive customisation is unnecessary.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#060A17]/75 border border-[#38BDF8]/35 space-y-3">
              <div className="text-xs font-mono font-bold text-[#38BDF8]">Option 02</div>
              <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
                When Custom CRM Development Makes Sense
              </h3>
              <div className="space-y-2.5 text-sm text-[#8E9EB5] leading-relaxed">
                <p>
                  A custom solution becomes worth considering when your business relies on processes that standard software cannot manage efficiently. For example, your organisation might require industry-specific approval stages, detailed customer records, job management functionality or integrations with existing internal systems.
                </p>
                <p>
                  Custom CRM software may also be appropriate when different departments require tailored interfaces or when a business wants greater control over its software roadmap. The initial development investment can be higher than adopting an existing platform, so long-term costs, maintenance, support and business value should be considered carefully.
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm sm:text-base text-white font-medium">
            At Chine Digital, the objective is to identify a suitable solution for your business, whether that involves custom development, integration or a combination of approaches.
          </p>
        </div>
      </section>

      {/* BAND 4: Connect Your CRM with Website, Marketing and E-commerce */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="space-y-3 max-w-4xl">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Connected Ecosystem</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Connect Your CRM with Your Website, Marketing and Business Operations
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Customer relationship management works best when it is part of a connected business process. A business may invest in website design, SEO, paid advertising and social media marketing to attract potential customers. However, enquiries still need to be captured, assigned and followed up effectively. A properly planned CRM can help connect these activities.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#060A17]/75 border border-white/10 space-y-2.5">
              <div className="text-xs font-mono font-bold text-[#38BDF8]">01</div>
              <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                Website Enquiry and CRM Integration
              </h3>
              <div className="space-y-2 text-sm text-[#8E9EB5] leading-relaxed">
                <p>
                  Your website often provides the first point of contact between your business and a prospective customer. A CRM can be designed to receive information from relevant contact forms, quotation requests or booking enquiries.
                </p>
                <p>
                  This may reduce the need to manually transfer customer details from emails into spreadsheets. Chine Digital combines CRM planning with professional{' '}
                  <button type="button" onClick={() => onNavigate('website-development')} className={inlineLinkClass}>
                    website design and development
                  </button>{' '}
                  to help businesses consider the complete customer journey.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#060A17]/75 border border-white/10 space-y-2.5">
              <div className="text-xs font-mono font-bold text-[#38BDF8]">02</div>
              <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                CRM and Digital Marketing Integration
              </h3>
              <div className="space-y-2 text-sm text-[#8E9EB5] leading-relaxed">
                <p>
                  Digital marketing helps businesses attract potential customers, while CRM software helps organise and manage the resulting enquiries. Where suitable tracking systems and permissions are available, a CRM may provide additional insight into enquiry sources, customer interactions and sales outcomes.
                </p>
                <p>
                  Our experience across{' '}
                  <button type="button" onClick={() => onNavigate('seo')} className={inlineLinkClass}>
                    SEO services on the Gold Coast
                  </button>
                  ,{' '}
                  <button type="button" onClick={() => onNavigate('digital-marketing')} className={inlineLinkClass}>
                    digital marketing
                  </button>{' '}
                  and{' '}
                  <button type="button" onClick={() => onNavigate('ai-search-optimisation')} className={inlineLinkClass}>
                    AI search optimisation
                  </button>{' '}
                  supports a broader understanding of how online visibility, enquiries and customer management connect. SEO, Answer Engine Optimisation (AEO) and Generative Engine Optimisation (GEO) relate to improving digital discoverability. CRM software serves a different purpose: helping businesses manage customer relationships and opportunities. A CRM does not directly improve Google rankings. However, it can help businesses organise and evaluate enquiries generated through their marketing activities.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#060A17]/75 border border-white/10 space-y-2.5">
              <div className="text-xs font-mono font-bold text-[#38BDF8]">03</div>
              <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                E-commerce and CRM Integration
              </h3>
              <div className="space-y-2 text-sm text-[#8E9EB5] leading-relaxed">
                <p>
                  For ecommerce businesses, CRM requirements may include customer records, order-related communications, enquiry histories and customer service workflows. Depending on the ecommerce platform and available integrations, a CRM may help connect relevant customer information with other business processes.
                </p>
                <p>
                  Chine Digital also provides{' '}
                  <button type="button" onClick={() => onNavigate('custom-ecommerce-development')} className={inlineLinkClass}>
                    ecommerce website development
                  </button>{' '}
                  for businesses seeking more connected online sales and customer management systems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 5: AI-Powered CRM Features and Intelligent Business Automation */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="space-y-3 max-w-4xl">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>AI-Assisted Workflows</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              AI-Powered CRM Features and Intelligent Business Automation
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Artificial intelligence can introduce additional functionality into customer management systems when there is a clear operational need. Rather than adding AI features simply because they are available, businesses should identify activities where intelligent assistance can provide meaningful value. Potential AI-assisted CRM functionality may include enquiry categorisation, drafting customer responses, retrieving relevant customer information and highlighting tasks that require attention.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#060A17]/75 border border-white/10 space-y-2.5">
              <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                AI-Assisted Customer Enquiry Management
              </h3>
              <p className="text-sm text-[#8E9EB5] leading-relaxed">
                An AI-enabled workflow may help categorise incoming enquiries and direct them to the appropriate staff member. It may also assist with preparing responses using approved business information. These features should be designed with appropriate permissions, data handling requirements and human review processes.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#060A17]/75 border border-white/10 space-y-2.5">
              <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                Automated Customer Follow-Ups
              </h3>
              <p className="text-sm text-[#8E9EB5] leading-relaxed">
                CRM automation can help teams maintain consistent communication by creating reminders or triggering approved messages at relevant stages of the customer journey. For example, a system might notify a staff member when a quotation has been awaiting review for a specified period.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#060A17]/75 border border-white/10 space-y-2.5">
              <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                Connected AI and CRM Solutions
              </h3>
              <p className="text-sm text-[#8E9EB5] leading-relaxed">
                Chine Digital offers{' '}
                <button type="button" onClick={() => onNavigate('ai-automation')} className={inlineLinkClass}>
                  AI automation solutions
                </button>{' '}
                that can be considered alongside CRM development and other business software requirements. AI features should be assessed individually for suitability, cost, reliability and privacy implications. The goal is to support your team with useful technology while ensuring important customer decisions remain appropriately controlled.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 6: Our 5-Stage CRM Software Development Process */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Delivery Process</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Our CRM Software Development Process
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Developing a CRM requires more than designing a dashboard. It involves understanding business operations, planning information flows, building reliable functionality and preparing staff to use the system. Our approach focuses on clear requirements, practical design and a structured development process.
            </p>
            <div className="p-5 sm:p-6 rounded-2xl bg-[#060A17]/75 border border-[#38BDF8]/30 space-y-2.5">
              <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                Stage {processSteps[activeProcessStep].num} of 05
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

      {/* BAND 7: Custom CRM Solutions for Different Gold Coast Industries */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-3 max-w-3xl">
          <div className="nexus-pill">
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Industry Solutions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Custom CRM Solutions for Different Gold Coast Industries
          </h2>
          <div className="nexus-title-line !mx-0" />
          <p className="text-sm sm:text-base text-[#8E9EB5]">
            Different industries rely on different customer management processes. A CRM that works for a retail business may not suit a construction company or professional services organisation. Chine Digital provides tailored digital solutions for businesses across a range of industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industrySolutions.map((ind) => (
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

      {/* BAND 8: CRM Data Security, Customer Privacy and Responsible Software Design */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="nexus-pill">
              <ShieldCheck className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Privacy &amp; Governance</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              CRM Data Security, Customer Privacy and Responsible Software Design
            </h2>
            <div className="nexus-title-line !mx-0" />
            <div className="space-y-3 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              <p>
                Customer relationship management systems often contain personal information and commercially sensitive business records. Data protection should therefore be considered from the beginning of a CRM project.
              </p>
              <p>
                Depending on the system&apos;s requirements, relevant security measures may include role-based permissions, secure authentication, encryption, activity logging, backups and controlled access to customer records. The specific safeguards should reflect the sensitivity of the information being processed and the risks associated with the system.
              </p>
              <p>
                Australian businesses should also consider their obligations under applicable privacy legislation. The Office of the Australian Information Commissioner (OAIC) provides guidance on the Australian Privacy Principles, including responsibilities relating to the security of personal information.{' '}
                <a
                  href="https://www.oaic.gov.au/privacy/your-privacy-rights/more-privacy-rights/protecting-your-personal-information"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={inlineLinkClass}
                >
                  See the OAIC guidance on protecting personal information
                </a>
                .
              </p>
              <p>
                Businesses can also consult the Australian Government&apos;s small business cyber security handbook for practical information about safeguarding systems and customer data. Security, privacy, hosting arrangements and ongoing maintenance should form part of the planning process rather than being treated as optional additions after development.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#060A17]">
              {engImgFailed ? (
                <div className="w-full h-64 bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center p-6 text-center">
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    Secure CRM Engineering &amp; Access Controls
                  </span>
                </div>
              ) : (
                <img
                  src={customCrmEngineeringPhoto}
                  alt="Software engineer writing secure CRM architecture and database permissions on dual monitors"
                  referrerPolicy="no-referrer"
                  onError={() => setEngImgFailed(true)}
                  className="w-full h-64 sm:h-72 object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 9: Cost & Areas Served */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Transparent Scoping</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white font-['Outfit'] tracking-tight">
              How Much Does Custom CRM Software Development Cost in Australia?
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              <p>
                The cost of custom CRM development depends on the complexity of the system and the work required to design, develop, integrate, test and maintain it. A basic CRM that manages contacts and enquiries will generally have different requirements from an advanced platform involving multiple departments, automated workflows, customer portals and external software integrations.
              </p>
              <p>
                Factors affecting development costs include the number of user roles, custom features, existing data quality, integration requirements, hosting arrangements and ongoing support needs. Some businesses may benefit from launching a smaller initial version containing essential functionality before investing in additional features. This approach can help validate business requirements and identify improvements based on actual staff usage.
              </p>
              <p>
                At Chine Digital, we recommend beginning with a discussion about your business requirements, current challenges and intended outcomes. A project proposal can then outline the recommended approach, proposed scope and associated costs.{' '}
                <button type="button" onClick={() => onNavigate('contact')} className={inlineLinkClass}>
                  Contact Chine Digital
                </button>{' '}
                to discuss a CRM development solution appropriate for your business requirements and budget.
              </p>
            </div>
          </div>

          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-4">
            <div className="nexus-pill">
              <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Gold Coast &amp; Australia-Wide</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white font-['Outfit'] tracking-tight">
              CRM Software Development Across the Gold Coast and Australia
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              <p>
                Chine Digital provides CRM software development services to businesses throughout the Gold Coast, including Southport, Surfers Paradise, Broadbeach, Robina, Nerang, Burleigh Heads, Carrara and surrounding areas.
              </p>
              <p>We also support businesses elsewhere in Queensland and across Australia.</p>
              <p>
                Whether you operate a local service business, an ecommerce company or a growing organisation with more complex customer management requirements, we can discuss a CRM solution designed around your needs.
              </p>
              <p>
                Our objective is to help businesses make more effective use of digital technology through practical software planning, connected systems and improved operational workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 10: Why Choose Chine Digital */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Local Software Partner</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Why Choose Chine Digital for CRM Software Development on the Gold Coast?
            </h2>
            <div className="nexus-title-line !mx-0" />
          </div>
          <p className="text-sm sm:text-base text-[#8E9EB5] max-w-xl">
            Selecting a software development partner involves more than comparing features. Your development partner should understand the business problems being addressed and how the proposed system will fit into your wider operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChoosePillars.map((pillar) => (
            <div key={pillar.num} className="nexus-card p-6 rounded-3xl space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">{pillar.num}</span>
                <h3 className="text-lg font-bold text-white font-['Outfit']">{pillar.title}</h3>
              </div>
              <div className="space-y-2 text-sm text-[#8E9EB5] leading-relaxed">
                {pillar.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BAND 11: FAQs (Spacious 1-Col Accordion) */}
      <section className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-3">
          <div className="nexus-pill mx-auto">
            <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Answers &amp; Details</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Frequently Asked Questions - CRM Software Development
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
                  <div className="px-6 pb-5 pt-1 text-sm text-[#8E9EB5] leading-relaxed border-t border-white/5 space-y-2">
                    {faq.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-[#8E9EB5]">
          Scope, pricing, integrations with Xero and MYOB, website lead capture, AI automation, IP &amp; support.
        </p>
      </section>

      {/* BAND 12: Closing CTA */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-8 sm:p-12 lg:p-16 rounded-3xl border border-[#38BDF8]/35 text-center space-y-6">
          <div className="nexus-pill mx-auto">
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Speak with Chine Digital – Gold Coast CRM Software Developers</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit']">
            Ready to Build a CRM System That Works for Your Business?
          </h2>
          <p className="text-base sm:text-lg font-semibold text-[#38BDF8] font-['Outfit'] max-w-2xl mx-auto">
            Let&apos;s Turn Your Customer Management Challenges into a Practical Digital Solution.
          </p>
          <div className="space-y-2 text-sm sm:text-base text-[#8E9EB5] max-w-3xl mx-auto leading-relaxed">
            <p>
              Your business deserves software that supports the way your team works. Whether you need a custom CRM platform, a lead management system, automated customer follow-ups or better integration between existing applications, Chine Digital can help you explore the most suitable development approach.
            </p>
            <p>
              We combine software development expertise with an understanding of websites, digital marketing, AI solutions and connected business operations. Start with a conversation about your business requirements, existing systems and the challenges you want to solve.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#8E9EB5]">
            <span>
              Phone:{' '}
              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 text-white hover:text-[#38BDF8] font-semibold font-mono tabular-nums transition-colors"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" />
                <span>0485 921 955</span>
              </a>
            </span>
            <span>
              Email:{' '}
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="inline-flex items-center gap-1.5 text-[#38BDF8] hover:underline font-mono"
              >
                <Mail className="w-4 h-4" />
                <span>admin@chinedigital.com.au</span>
              </a>
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenEstimator}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all duration-200 whitespace-nowrap"
            >
              <span>Request a CRM Development Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* BAND 13: Related Software Development Services */}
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
              .filter((s) => s.slug !== 'crm-software-development')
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
