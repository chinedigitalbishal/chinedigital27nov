import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  HelpCircle,
  Mail,
  MapPin,
  Network,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO } from '../data/chineContent';
import { getServiceCategoryBySlug } from '../data/servicesCatalog';
import { PageRoute } from '../types';
import apiHeroSystemsPhoto from '../assets/images/api_integration_hero_systems_1794897582496.webp';
import apiSecurityOpsPhoto from '../assets/images/api_integration_security_ops_1794897584327.webp';
import apiWorkflowSyncPhoto from '../assets/images/api_integration_workflow_sync_1794897584336.webp';

interface ApiIntegrationPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const ApiIntegrationPage: React.FC<
  ApiIntegrationPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [securityImgFailed, setSecurityImgFailed] = useState(false);
  const [workflowImgFailed, setWorkflowImgFailed] = useState(false);

  const softwareCategory = getServiceCategoryBySlug('service-software');
  const inlineLinkClass =
    'text-[#38BDF8] hover:underline font-semibold cursor-pointer inline';

  const importanceItems = [
    {
      num: '01',
      title: 'Reduce Manual Data Entry',
      paragraphs: [
        'Repeatedly entering the same customer details, orders or invoices into different applications takes time and creates opportunities for mistakes.',
        'API integrations can automate appropriate data transfers between connected systems, allowing your team to spend less time on administration.',
      ],
    },
    {
      num: '02',
      title: 'Improve Data Accuracy and Consistency',
      paragraphs: [
        'When customer records, bookings and transaction details are managed across separate platforms, inconsistencies can develop.',
        'A properly configured integration helps maintain more consistent information by defining which system controls each record and how updates should be processed.',
      ],
    },
    {
      num: '03',
      title: 'Streamline Business Workflows',
      paragraphs: [
        'Connect different stages of your business process so information can move between applications with less manual intervention.',
        'For example, a submitted enquiry could create a CRM record, notify the appropriate team member and begin an approved follow-up workflow.',
      ],
    },
    {
      num: '04',
      title: 'Improve Customer Experience',
      paragraphs: [
        'Connected systems can help your business respond to enquiries, update booking information and process customer requests more efficiently.',
        'The result is a more organised experience for both customers and staff.',
      ],
    },
    {
      num: '05',
      title: 'Support Future Business Growth',
      paragraphs: [
        'As your operations expand, you may need additional software, new sales channels or more advanced automation.',
        'A well-designed integration architecture can make it easier to introduce new functionality without unnecessarily replacing your entire technology setup.',
      ],
    },
  ];

  const integrationServices: {
    title: string;
    paragraphs: React.ReactNode[];
    bullets?: string[];
    afterBullets?: React.ReactNode[];
  }[] = [
    {
      title: '1. CRM and Customer Management Integration',
      paragraphs: [
        'Your CRM should help organise customer information, sales opportunities and follow-up activities without creating additional administration.',
        'We develop integration solutions that can connect websites, online forms and supported business applications with compatible customer management platforms.',
        'Depending on the available API functionality, integrations may support enquiry capture, customer record updates, lead allocation, appointment information and sales pipeline workflows.',
        <React.Fragment key="crm-link">
          For businesses requiring additional functionality, explore our{' '}
          <button
            type="button"
            onClick={() => onNavigate('crm-software-development')}
            className={inlineLinkClass}
          >
            CRM software development services
          </button>
          .
        </React.Fragment>,
      ],
    },
    {
      title: '2. Accounting and Invoicing Software Integration',
      paragraphs: [
        'Managing invoices, payments and customer billing across separate systems can create unnecessary administrative work.',
        'Chine Digital can assess integration requirements involving accounting applications such as Xero, MYOB and other supported financial platforms.',
        'Potential integration functions include transferring invoice information, synchronising customer records, updating payment statuses and connecting approved financial workflows.',
        "The available features depend on the software provider's API, account permissions and applicable integration requirements.",
      ],
    },
    {
      title: '3. E-commerce and Online Store API Integration',
      paragraphs: [
        'Online businesses often need their E-commerce platforms to communicate with inventory systems, fulfilment providers, payment gateways and customer management software.',
        'We provide integration development for compatible E-commerce systems, including Shopify, WooCommerce and custom-built online stores.',
        'Examples of integration requirements include:',
      ],
      bullets: [
        'Product and inventory synchronisation.',
        'Order information transfers.',
        'Customer account updates.',
        'Payment and transaction status updates.',
        'Shipping and fulfilment connections.',
        'Integration with supported third-party business software.',
      ],
      afterBullets: [
        <React.Fragment key="ecom-links">
          Our capabilities also include{' '}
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
          .
        </React.Fragment>,
        "We assess each platform's available integration methods before recommending a suitable technical approach.",
      ],
    },
    {
      title: '4. Website and WordPress API Integration',
      paragraphs: [
        'Your business website can do more than display information and collect contact enquiries.',
        'With suitable integrations, it can become a connected part of your everyday operations.',
        'Chine Digital develops custom website functionality using PHP, JavaScript and other modern web technologies.',
        'We can assess requirements involving enquiry forms, customer databases, booking tools, external applications and third-party services.',
        'For businesses using WordPress, integrations may involve existing plugins, supported platform APIs or purpose-built functionality.',
        <React.Fragment key="wp-links">
          Learn more about our{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className={inlineLinkClass}
          >
            WordPress website development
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
        </React.Fragment>,
      ],
    },
    {
      title: '5. Business Process and Workflow Automation',
      paragraphs: [
        'Many repetitive business processes involve information moving between applications.',
        'These tasks can potentially be automated when compatible systems provide the necessary access.',
        'For example, a completed customer booking might trigger an internal notification, create an authorised customer record or update an existing job-management platform.',
        'We help businesses identify where integration can reduce repetitive work and where human review should remain part of the process.',
        <React.Fragment key="workflow-link">
          Explore our{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-workflow-automation')}
            className={inlineLinkClass}
          >
            business workflow automation
          </button>{' '}
          solutions for more ways to streamline operations.
        </React.Fragment>,
      ],
    },
    {
      title: '6. AI and Intelligent Automation Integration',
      paragraphs: [
        'Artificial intelligence can become more useful when it is appropriately connected with existing business systems.',
        'Chine Digital provides AI solutions and automation services designed to help businesses explore practical applications of modern technology.',
        'Depending on your requirements and available integrations, an AI-enabled workflow might assist with organising incoming enquiries, retrieving approved business information or preparing information for staff review.',
        'We consider access permissions, data privacy, accuracy and human oversight when assessing these solutions.',
        <React.Fragment key="ai-link">
          Discover our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-automation')}
            className={inlineLinkClass}
          >
            AI automation services
          </button>
          .
        </React.Fragment>,
      ],
    },
    {
      title: '7. Custom Software, Web Applications and Mobile App Integration',
      paragraphs: [
        'Businesses using custom-built applications often require connections with external systems, databases and third-party services.',
        'We provide integration solutions for compatible applications, including customer portals, internal management systems and business software.',
        <React.Fragment key="custom-sw-links">
          Our development capabilities extend to{' '}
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
          </button>
          .
        </React.Fragment>,
        'Where suitable, we can help create connections between your existing technology and new digital applications.',
      ],
    },
  ];

  const platformGroups = [
    {
      num: '01',
      title: 'CRM and Sales Platforms',
      desc: 'Integration requirements may involve HubSpot, Salesforce or other CRM applications that support authorised third-party connections.',
    },
    {
      num: '02',
      title: 'Accounting and Financial Applications',
      desc: 'Supported integrations may involve Xero, MYOB, payment processing services or other financial software.',
    },
    {
      num: '03',
      title: 'E-commerce Platforms',
      desc: 'Businesses may require integrations involving Shopify, WooCommerce, inventory platforms and fulfilment services.',
    },
    {
      num: '04',
      title: 'Google and Communication Services',
      desc: 'Potential requirements include connecting supported Google services, mapping functionality, calendar systems, email applications and communication platforms.',
    },
    {
      num: '05',
      title: 'Industry-Specific Business Software',
      desc: 'We can also assess connections involving booking systems, job-management applications, property management tools and other specialist platforms.',
    },
  ];

  const securityPillars = [
    {
      title: 'Secure Authentication and Access Control',
      paragraphs: [
        'Where supported, integrations should use appropriate authentication methods, encrypted connections and carefully managed permissions.',
        'Access credentials should be protected, and connected applications should receive only the permissions required for their intended functions.',
      ],
    },
    {
      title: 'Accurate Data Synchronisation',
      paragraphs: [
        'A successful integration needs clear rules about where information originates, when updates occur and how conflicting records are handled.',
        'We consider data mapping, field validation and synchronisation requirements during integration planning.',
      ],
    },
    {
      title: 'Error Handling and Monitoring',
      paragraphs: [
        'External APIs can experience temporary interruptions, request limits or configuration changes.',
        'Integration design should consider appropriate error logging, retry mechanisms and monitoring so that issues can be identified and addressed.',
      ],
    },
    {
      title: 'Responsible Data Management',
      paragraphs: [
        'Businesses should understand what information is being exchanged, who can access it and how it is stored.',
        'Relevant privacy and security obligations should be considered, particularly where personal or commercially sensitive information is involved.',
      ],
    },
  ];

  const processSteps = [
    {
      num: '01',
      title: 'Step 1: Business Requirements and Workflow Assessment',
      paragraphs: [
        'We begin by discussing the applications your business currently uses and identifying the information that needs to move between them.',
        'This includes understanding existing manual processes, operational challenges and the intended outcomes of the integration.',
      ],
    },
    {
      num: '02',
      title: 'Step 2: Technical Compatibility Review',
      paragraphs: [
        'We assess relevant API documentation, available integration methods, authentication requirements and software limitations.',
        'This helps determine whether the proposed integration is technically achievable and whether additional functionality or subscriptions may be required.',
      ],
    },
    {
      num: '03',
      title: 'Step 3: Integration Planning and Architecture',
      paragraphs: [
        'Once the requirements are understood, we develop a suitable technical approach.',
        'This may involve data mapping, API connections, webhook processing, scheduled synchronisation or custom application logic.',
        'We also consider how errors, duplicate records and changes to third-party services should be managed.',
      ],
    },
    {
      num: '04',
      title: 'Step 4: Development and Configuration',
      paragraphs: [
        'The required integration components are developed and configured according to the agreed project scope.',
        'Our development approach focuses on creating maintainable connections between the relevant platforms.',
      ],
    },
    {
      num: '05',
      title: 'Step 5: Testing and Quality Assurance',
      paragraphs: [
        'Before deployment, integration workflows should be tested using suitable scenarios.',
        'Testing may cover data accuracy, authentication, failed requests, duplicate transactions, system responses and expected business outcomes.',
      ],
    },
    {
      num: '06',
      title: 'Step 6: Deployment and Ongoing Support',
      paragraphs: [
        'Following testing and approval, the integration can be deployed into the intended environment.',
        'Depending on your requirements, ongoing assistance can include troubleshooting, monitoring, adjustments and updates when connected platforms change.',
      ],
    },
  ];

  const industrySolutions = [
    {
      num: '01',
      title: 'Trades and Construction',
      paragraphs: [
        'Tradies and construction businesses may benefit from connecting website enquiries, job-management software, scheduling systems and invoicing applications.',
        'A suitable integration can help reduce repeated administration between the initial customer enquiry and the completion of a job.',
      ],
    },
    {
      num: '02',
      title: 'Retail and E-commerce',
      paragraphs: [
        'Retailers and online stores may need product, inventory, order and customer information to remain consistent across multiple platforms.',
        'API connections can support more efficient information sharing between compatible sales and operational systems.',
      ],
    },
    {
      num: '03',
      title: 'Tourism and Hospitality',
      paragraphs: [
        'Tourism operators, restaurants and hospitality businesses often rely on booking platforms, customer communication tools and payment services.',
        'Integrations can help coordinate information between supported applications and reduce unnecessary manual updates.',
      ],
    },
    {
      num: '04',
      title: 'Real Estate and Property Services',
      paragraphs: [
        'Property-related businesses may require connections between enquiry forms, CRM software, appointment tools and other business applications.',
        'A tailored integration can support more organised information management and customer communication.',
      ],
    },
    {
      num: '05',
      title: 'Professional and Service-Based Businesses',
      paragraphs: [
        'Service providers may benefit from integrating customer enquiries, appointment scheduling, project management and accounting applications.',
        'The appropriate solution depends on the business workflow and available software capabilities.',
      ],
    },
  ];

  const whyChooseItems = [
    {
      title: 'Business-Focused Integration Solutions',
      desc: 'We focus on the practical problems an integration needs to solve, including repetitive administration, disconnected information and inefficient workflows.',
    },
    {
      title: 'Custom Development Capabilities',
      paragraphs: [
        'Our services include custom website development, business applications, software development and automation.',
        'This allows us to consider integration requirements that may extend beyond a basic third-party connection.',
      ],
    },
    {
      title: 'Clear Communication and Defined Requirements',
      desc: 'We aim to explain the available integration options, relevant technical limitations and proposed scope in understandable terms.',
    },
    {
      title: 'Security and Maintainability Considerations',
      desc: 'We consider authentication, data handling, error management and the ongoing maintenance requirements of connected systems.',
    },
    {
      title: 'Gold Coast Focus, Australia-Wide Services',
      paragraphs: [
        'Chine Digital is based on the Gold Coast, Queensland, and provides digital technology services to businesses throughout Australia.',
        'Whether you are establishing a new digital workflow or improving an existing business system, we can discuss your requirements and explore suitable options.',
      ],
    },
  ];

  const faqs: { q: string; a: string }[] = [
    {
      q: 'What is API integration?',
      a: 'API integration connects compatible software applications so they can exchange information and perform authorised actions. It can help automate business processes such as transferring customer enquiries, updating inventory records and synchronising information between different platforms.',
    },
    {
      q: 'Do you provide API integration services on the Gold Coast?',
      a: 'Yes. Chine Digital is based on the Gold Coast, Queensland, and provides API integration, custom software development and digital technology services for local businesses. We also assist businesses across Australia.',
    },
    {
      q: 'Can you integrate my website with CRM software?',
      a: 'We can assess your website and CRM platform to determine the available integration options. Depending on compatibility and permissions, it may be possible to automatically transfer enquiries, update customer records and support approved sales workflows.',
    },
    {
      q: 'Can you connect Shopify or WooCommerce with accounting software?',
      a: 'Many E-commerce and accounting platforms provide APIs or supported integration options. We can assess your specific software combination and determine whether the required order, payment, customer or invoicing information can be exchanged.',
    },
    {
      q: 'Can API integration automate my business processes?',
      a: 'Yes, API integration can support business automation where compatible systems provide the necessary functionality. Examples include sending website enquiries to a CRM, updating booking details and transferring approved information between operational applications.',
    },
    {
      q: 'What is the difference between API integration and workflow automation?',
      a: 'API integration creates a connection that allows applications to exchange information or perform actions. Workflow automation uses defined rules and triggers to carry out a process. They are often used together to automate tasks involving multiple software systems.',
    },
    {
      q: 'Do I need custom API development or an automation platform?',
      a: 'It depends on your requirements. Existing connectors and automation platforms may be suitable for straightforward workflows. Custom API development may be more appropriate when specialised business rules, complex data mapping, greater control or unsupported connections are required.',
    },
    {
      q: 'How much does API integration cost on the Gold Coast?',
      a: 'API integration costs depend on the number of systems involved, the complexity of the required functionality, API availability, security considerations and ongoing support requirements. Chine Digital can review your project and provide a tailored quotation based on the agreed scope.',
    },
    {
      q: 'How long does API integration take?',
      a: 'Development time varies depending on technical complexity, access to API documentation, third-party approval requirements and testing needs. A straightforward connection may require less development work than an integration involving multiple applications and complex business rules.',
    },
    {
      q: 'Is API integration secure?',
      a: 'API integrations can be designed with appropriate authentication, encryption, permissions and monitoring. Security depends on the implementation and the systems involved, so relevant risks should be assessed during planning, development and ongoing maintenance.',
    },
    {
      q: 'Will API integration work with my existing software?',
      a: "That depends on the software provider's available APIs, permissions and technical restrictions. We can assess your existing systems and explain whether the required integration is possible or whether an alternative approach should be considered.",
    },
    {
      q: 'Do you provide ongoing API integration support?',
      a: 'Ongoing support can be discussed as part of your project requirements. Depending on the agreed arrangement, assistance may include troubleshooting, integration adjustments and updates needed when connected applications change.',
    },
  ];

  const relatedItems = softwareCategory
    ? softwareCategory.subServices
        .filter((s) => s.slug !== 'api-integration')
        .slice(0, 4)
    : [];

  return (
    <div className="pt-6 pb-16 relative z-10 space-y-12 sm:space-y-16">
      {/* HERO SECTION */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Custom API Development &amp; Business Software Integration</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              API Integration Gold Coast – Connect Your Business Systems
            </h1>

            <p className="text-lg sm:text-xl font-semibold text-[#38BDF8] font-['Outfit'] leading-snug">
              Connect Your Software. Automate Your Workflows. Simplify Your Business Operations.
            </p>

            <div className="space-y-3 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              <p>
                Your business relies on different software platforms to manage customers, sales, bookings, payments and everyday operations. But when those systems cannot communicate effectively, your team can spend valuable time transferring information manually, updating multiple platforms and correcting avoidable errors.
              </p>
              <p>
                At Chine Digital, we provide professional API integration services on the Gold Coast, helping businesses connect websites, CRM platforms, accounting applications, E-commerce stores and custom software into more efficient digital workflows.
              </p>
              <p>
                Our approach focuses on understanding how your business operates and developing integration solutions that support accurate information sharing, reduce repetitive administration and make existing technology work more effectively together. Whether you need a straightforward third-party integration or a more complex connection between multiple business systems, Chine Digital can help you explore a practical solution. Based on the Gold Coast, Queensland, we work with small and medium-sized businesses locally and across Australia.
              </p>
            </div>

            <p className="text-sm text-[#8E9EB5]">
              Call{' '}
              <a
                href="tel:0485921955"
                className="text-white hover:text-[#38BDF8] font-semibold font-mono tabular-nums"
              >
                0485 921 955
              </a>{' '}
              or email{' '}
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="text-[#38BDF8] hover:underline font-mono"
              >
                admin@chinedigital.com.au
              </a>{' '}
              to discuss your requirements.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all duration-200 whitespace-nowrap"
              >
                <span>Discuss Your API Integration Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="px-5 py-3 rounded-xl bg-[#0D162C] hover:bg-[#121E3C] border border-[#1E3A8A] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-200 hover:border-[#38BDF8] whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" />
                <span>0485 921 955</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/40 bg-[#0D162C] p-2.5 nexus-card-active space-y-2.5">
              {heroImgFailed ? (
                <div className="w-full h-64 sm:h-72 lg:h-[310px] rounded-2xl bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex flex-col items-center justify-center p-6 text-center space-y-2">
                  <Network className="w-10 h-10 text-[#38BDF8]" />
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    API Integration Gold Coast
                  </span>
                </div>
              ) : (
                <img
                  src={apiHeroSystemsPhoto}
                  alt="Senior software engineers reviewing API architecture and business system connections on the Gold Coast"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-64 sm:h-72 lg:h-[310px] rounded-2xl object-cover"
                />
              )}
              <div className="px-3 py-1.5 flex items-center justify-between text-xs text-[#8E9EB5]">
                <span className="font-semibold text-white font-['Outfit']">
                  CRM · Accounting · E-commerce · Webhooks
                </span>
                <span className="tabular-nums text-[#38BDF8] font-mono">
                  Est. 2017
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 1: Custom API Integration Services + What Is API Integration? */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4 lg:pr-6 lg:border-r lg:border-white/10">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Connected Software Operations</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              Custom API Integration Services for Gold Coast Businesses
            </h2>
            <div className="nexus-title-line !mx-0" />
            <div className="space-y-3 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              <p>
                Modern businesses use multiple digital tools to manage their operations. Your website might collect enquiries, your CRM manages customers, your accounting software handles invoices and your booking system organises appointments. When these applications operate independently, important information can become disconnected.
              </p>
              <p>
                Professional API integration allows compatible software platforms to exchange information automatically, helping your team work with more consistent and accessible business data.
              </p>
              <p>
                At Chine Digital, our custom API integration Gold Coast services are designed around your existing software, business processes and operational requirements. Rather than recommending unnecessary software replacements, we assess whether your current platforms can be connected through their available APIs, webhooks or other supported integration methods. Our objective is to create reliable digital connections that simplify everyday operations and provide a stronger foundation for future business growth.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Overview</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              What Is API Integration?
            </h2>
            <div className="nexus-title-line !mx-0" />
            <div className="space-y-3 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              <p>
                API integration is the process of connecting two or more software applications using Application Programming Interfaces (APIs), allowing them to exchange information and perform authorised actions.
              </p>
              <p>
                For example, an API integration can transfer a new website enquiry into your CRM, update product inventory after an online sale or send completed job information to an accounting platform.
              </p>
              <p>
                Depending on the systems involved, information can be exchanged in real time, at scheduled intervals or when a specific event occurs.
              </p>
              <p>
                This helps businesses reduce duplicated work, maintain more consistent records and improve coordination between different applications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: Our API Integration and Development Services */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Capabilities &amp; Scope</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Our API Integration and Development Services
            </h2>
            <div className="nexus-title-line !mx-0" />
          </div>
          <p className="text-sm sm:text-base text-[#8E9EB5] max-w-xl">
            Chine Digital provides tailored software integration solutions for businesses with different technical requirements. We focus on connecting the applications that matter to your operations while considering data accuracy, security, reliability and long-term maintainability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrationServices.map((serviceItem, idx) => (
            <div
              key={serviceItem.title}
              className={`nexus-card p-6 rounded-3xl space-y-3 ${
                idx === 6 ? 'md:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <h3 className="text-lg font-bold text-white font-['Outfit']">
                {serviceItem.title}
              </h3>
              <div className="space-y-2 text-sm text-[#8E9EB5] leading-relaxed">
                {serviceItem.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
                {serviceItem.bullets && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 py-3 border-y border-white/10 text-sm text-white">
                    {serviceItem.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="text-[#38BDF8] font-mono">·</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {serviceItem.afterBullets?.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BAND 3: Why API Integration Is Important for Your Business */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-3 max-w-3xl">
          <div className="nexus-pill">
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Operational Value</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Why API Integration Is Important for Your Business
          </h2>
          <div className="nexus-title-line !mx-0" />
          <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
            As your business grows, managing disconnected software systems can become increasingly complicated. A professionally planned API integration can help simplify information management and improve the way your business operates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {importanceItems.map((item) => (
            <div
              key={item.num}
              className="nexus-card p-6 rounded-3xl space-y-3"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                  {item.num}
                </span>
                <h3 className="text-lg font-bold text-white font-['Outfit']">
                  {item.title}
                </h3>
              </div>
              <div className="space-y-2 text-sm text-[#8E9EB5] leading-relaxed">
                {item.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BAND 4: Third-Party API Integration for Popular Business Platforms */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Supported Platforms</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Third-Party API Integration for Popular Business Platforms
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Different businesses depend on different software environments. Chine Digital can assess integration opportunities involving widely used business technologies, subject to technical compatibility, available APIs and appropriate account permissions.
            </p>
            <p className="text-sm text-[#8E9EB5] leading-relaxed">
              Not every application provides the same integration capabilities. Some providers restrict API access, require paid subscriptions or limit the information that external systems can access. Our role is to assess the available options and recommend an appropriate solution based on your business requirements.
            </p>
          </div>

          <div className="lg:col-span-7 border border-white/10 rounded-2xl divide-y divide-white/10 bg-[#060A17]/60">
            {platformGroups.map((group) => (
              <div
                key={group.num}
                className="p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline"
              >
                <div className="sm:col-span-5 flex items-baseline gap-2.5">
                  <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums shrink-0">
                    {group.num}
                  </span>
                  <h3 className="text-base font-bold text-white font-['Outfit']">
                    {group.title}
                  </h3>
                </div>
                <p className="sm:col-span-7 text-sm text-[#8E9EB5] leading-relaxed">
                  {group.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 5: Secure and Reliable API Integration Development */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="nexus-pill">
                <ShieldCheck className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Security, Governance &amp; Reliability</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Secure and Reliable API Integration Development
              </h2>
              <div className="nexus-title-line !mx-0" />
              <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
                API integration involves transferring information between applications, making security, reliability and data management essential considerations. At Chine Digital, we approach integration projects with attention to how information is accessed, exchanged and maintained.
              </p>
              <p className="text-sm text-[#8E9EB5] leading-relaxed">
                For additional technical guidance, businesses can refer to the OWASP API Security Project and the Australian Government&apos;s Information Security Manual guidance for software development. These resources provide useful information about common API security risks and secure software development considerations.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#060A17]">
                {securityImgFailed ? (
                  <div className="w-full h-56 bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center p-6 text-center">
                    <span className="text-sm font-bold text-white font-['Outfit']">
                      Secure Authentication &amp; Endpoint Monitoring
                    </span>
                  </div>
                ) : (
                  <img
                    src={apiSecurityOpsPhoto}
                    alt="Software engineer reviewing secure API authentication schemas and endpoint monitoring"
                    referrerPolicy="no-referrer"
                    onError={() => setSecurityImgFailed(true)}
                    className="w-full h-56 sm:h-64 object-cover"
                  />
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {securityPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="p-5 rounded-2xl bg-[#060A17]/75 border border-white/10 space-y-2.5"
              >
                <h3 className="text-base font-bold text-white font-['Outfit']">
                  {pillar.title}
                </h3>
                <div className="space-y-2 text-sm text-[#8E9EB5] leading-relaxed">
                  {pillar.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 6: Our API Integration Development Process */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>6-Step Process</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Our API Integration Development Process
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Every business has different systems, workflows and technical requirements. Chine Digital focuses on understanding your objectives before recommending an integration approach.
            </p>
            <div className="p-5 sm:p-6 rounded-2xl bg-[#060A17]/75 border border-[#38BDF8]/30 space-y-2.5">
              <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                Stage {processSteps[activeProcessStep].num} of 06
              </div>
              <h3 className="text-lg font-bold text-white font-['Outfit']">
                {processSteps[activeProcessStep].title}
              </h3>
              <div className="space-y-2 text-sm text-[#8E9EB5] leading-relaxed">
                {processSteps[activeProcessStep].paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border border-white/10 rounded-2xl divide-y divide-white/10 overflow-hidden">
            {processSteps.map((step, idx) => {
              const isSelected = activeProcessStep === idx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveProcessStep(idx)}
                  className={`w-full py-4 px-5 text-left flex items-start gap-4 transition-colors cursor-pointer ${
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
                    <div className="text-base font-bold text-white font-['Outfit']">
                      {step.title}
                    </div>
                    <div className="text-sm text-[#8E9EB5] leading-relaxed space-y-1">
                      {step.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* BAND 7: API Integration Solutions for Gold Coast Industries */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Gold Coast Sectors</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              API Integration Solutions for Gold Coast Industries
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Businesses across the Gold Coast use digital systems to manage different operational requirements. Our integration services can be tailored to the systems and workflows used within your industry.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#060A17]">
              {workflowImgFailed ? (
                <div className="w-full h-48 bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center p-6 text-center">
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    Industry Software Synchronisation
                  </span>
                </div>
              ) : (
                <img
                  src={apiWorkflowSyncPhoto}
                  alt="Gold Coast commercial operations coordinator checking synchronised orders and accounting workflows on tablet"
                  referrerPolicy="no-referrer"
                  onError={() => setWorkflowImgFailed(true)}
                  className="w-full h-48 sm:h-56 object-cover"
                />
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industrySolutions.map((ind) => (
            <div
              key={ind.num}
              className="nexus-card p-6 rounded-3xl space-y-3"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                  {ind.num}
                </span>
                <h3 className="text-lg font-bold text-white font-['Outfit']">
                  {ind.title}
                </h3>
              </div>
              <div className="space-y-2 text-sm text-[#8E9EB5] leading-relaxed">
                {ind.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BAND 8: Web, Digital Marketing & Local / Australia-Wide Delivery */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Connected Ecosystem</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              API Integration, Website Development and Digital Marketing
            </h2>
            <div className="nexus-title-line !mx-0" />
            <div className="space-y-3 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              <p>
                At Chine Digital, API integration forms part of our broader digital technology services. We provide professional website design and development, SEO, AI search optimisation, digital marketing, E-commerce development, AI solutions and custom software development.
              </p>
              <p>
                This connected service offering enables us to consider how your website, marketing systems and operational applications work together. For example, a business investing in{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('seo')}
                  className={inlineLinkClass}
                >
                  SEO services on the Gold Coast
                </button>{' '}
                may also need an effective way to manage the enquiries generated through its website. Connecting enquiry forms with a CRM can help organise leads and support more consistent follow-up processes.
              </p>
              <p>
                Similarly, connecting relevant marketing and business platforms may improve the availability of information used to evaluate campaign performance, provided appropriate tracking and privacy controls are in place. API integration does not directly guarantee improved Google rankings or AI Overview visibility. However, it can support the business systems that manage enquiries generated by SEO, AEO and GEO strategies.{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-search-optimisation')}
                  className={inlineLinkClass}
                >
                  Learn more about our AI search optimisation services.
                </button>
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4 lg:pl-6 lg:border-l lg:border-white/10">
            <div className="nexus-pill">
              <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Local &amp; Australia-Wide Delivery</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white font-['Outfit'] tracking-tight">
              API Integration Services Across the Gold Coast and Australia
            </h2>
            <div className="space-y-3 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              <p>
                Chine Digital works with businesses across the Gold Coast, including Southport, Surfers Paradise, Broadbeach, Robina, Nerang, Burleigh Heads and surrounding areas. We also provide API integration and custom software development services to businesses throughout Queensland and across Australia.
              </p>
              <p>
                Whether your business operates from one location or manages multiple systems and teams, our objective is to help you use technology more effectively.
              </p>
              <p className="text-white font-semibold">
                Looking for API integration services on the Gold Coast?{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className={inlineLinkClass}
                >
                  Contact Chine Digital
                </button>{' '}
                to discuss your existing software, integration requirements and business objectives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 9: Why Choose Chine Digital for API Integration */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-3 max-w-3xl">
          <div className="nexus-pill">
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Integration Partner</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Why Choose Chine Digital for API Integration on the Gold Coast?
          </h2>
          <div className="nexus-title-line !mx-0" />
          <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
            Choosing an API integration provider involves more than finding someone who can connect two applications. It is important to understand how the integration will support your operations and how the connected systems will function over time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseItems.map((item, idx) => (
            <div
              key={item.title}
              className="nexus-card p-6 rounded-3xl space-y-3"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-bold text-white font-['Outfit']">
                  {item.title}
                </h3>
              </div>
              {'desc' in item && item.desc && (
                <p className="text-sm text-[#8E9EB5] leading-relaxed">
                  {item.desc}
                </p>
              )}
              {'paragraphs' in item &&
                item.paragraphs?.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm text-[#8E9EB5] leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
            </div>
          ))}
        </div>
      </section>

      {/* BAND 10: FAQs (Spacious 1-Col Accordion) */}
      <section className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-3">
          <div className="nexus-pill mx-auto">
            <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Common Integration Questions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Frequently Asked Questions - API Integration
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
          Technical compatibility, timelines, CRM and accounting connections, security, and ongoing support.
        </p>
      </section>

      {/* BAND 11: Closing CTA */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-8 sm:p-12 lg:p-16 rounded-3xl border border-[#38BDF8]/35 text-center space-y-6">
          <div className="nexus-pill mx-auto">
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Professional API Integration Gold Coast – Discuss Your Project Today</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit']">
            Connect Your Business Systems with Chine Digital
          </h2>
          <p className="text-sm sm:text-base text-[#8E9EB5] max-w-3xl mx-auto leading-relaxed">
            Disconnected software should not make everyday business operations unnecessarily complicated. Whether you need to connect your website with a CRM, integrate accounting and E-commerce applications, automate operational workflows or develop custom software connections, Chine Digital can help you assess the available options. Our Gold Coast-based digital technology agency focuses on practical, tailored solutions that support your business requirements. Tell us which systems you currently use, what information needs to move between them and what you would like to automate. We can discuss your requirements and help determine an appropriate next step.
          </p>
          <p className="text-sm font-bold text-white font-['Outfit']">
            Chine Digital – Your One-Stop Solutions for All Business Digital Needs.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#8E9EB5]">
            <span>
              Phone:{' '}
              <a
                href="tel:0485921955"
                className="text-white hover:text-[#38BDF8] font-semibold font-mono tabular-nums"
              >
                0485 921 955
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
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="text-white hover:text-[#38BDF8] font-semibold cursor-pointer"
            >
              Contact Chine Digital to discuss your API integration project.
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenEstimator}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all duration-200 whitespace-nowrap"
            >
              <span>Contact Chine Digital</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* BAND 12: Related Software Development Services */}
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
            {relatedItems.map((sub) => (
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
