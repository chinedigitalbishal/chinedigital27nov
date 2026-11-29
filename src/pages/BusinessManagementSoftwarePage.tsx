import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  HelpCircle,
  Layers,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO } from '../data/chineContent';
import { getServiceCategoryBySlug } from '../data/servicesCatalog';
import { PageRoute } from '../types';
import heroSystemPhoto from '../assets/images/business-management-software-hero-system.webp';
import fieldOpsPhoto from '../assets/images/business-management-software-field-ops.webp';
import dashboardReviewPhoto from '../assets/images/business-management-software-dashboard-review.webp';

interface BusinessManagementSoftwarePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const BusinessManagementSoftwarePage: React.FC<
  BusinessManagementSoftwarePageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [fieldImgFailed, setFieldImgFailed] = useState(false);
  const [dashImgFailed, setDashImgFailed] = useState(false);

  const softwareCategory = getServiceCategoryBySlug('service-software');
  const inlineLinkClass =
    'text-[#38BDF8] hover:underline font-semibold cursor-pointer inline';

  const whatItManages = [
    'Customer records, enquiries and follow-ups (CRM)',
    'Quotes, jobs, projects or bookings',
    'Staff schedules, tasks and timesheets',
    'Invoices, payments and accounting connections',
    'Stock, orders and suppliers',
    'Documents, photos, forms and compliance records',
    'Reports and dashboards that show how the business is performing',
  ];

  const outgrownSigns = [
    'The same information is typed into two or three different places',
    'Jobs, bookings or enquiries fall through the cracks between staff',
    'You pay for several subscriptions that each solve only part of the problem',
    'Pulling together a simple report means exporting and merging spreadsheets',
    'Your team works around the software instead of with it',
    'Growth, such as more staff, another location or more customers, is making admin harder rather than easier',
  ];

  const comparisonRows = [
    {
      criteria: 'Best for',
      offShelf: 'Common processes that fit a standard template',
      custom: 'Workflows unique to your business or industry',
    },
    {
      criteria: 'Upfront cost',
      offShelf: 'Lower, usually a monthly subscription per user',
      custom: 'Higher, a one-off build plus hosting and support',
    },
    {
      criteria: 'Fit',
      offShelf: 'You adapt your processes to the software',
      custom: 'The software is built around your processes',
    },
    {
      criteria: 'Integrations',
      offShelf: 'Limited to what the vendor offers',
      custom: 'Connected to the tools you already use through APIs',
    },
    {
      criteria: 'Growth',
      offShelf: 'Costs often rise as you add users',
      custom: 'Features and users are added as you need them',
    },
    {
      criteria: 'Control',
      offShelf: 'The vendor decides features, pricing and changes',
      custom: 'You decide what gets built and when',
    },
  ];

  const modulesBuilt: {
    num: string;
    title: string;
    body: React.ReactNode;
  }[] = [
    {
      num: '01',
      title: 'Custom CRM and Customer Management',
      body: (
        <>
          Keep every enquiry, customer, conversation and follow-up in one place, with clear ownership and reminders so nothing slips through. Learn more about our{' '}
          <button
            type="button"
            onClick={() => onNavigate('crm-software-development')}
            className={inlineLinkClass}
          >
            CRM software development
          </button>
          .
        </>
      ),
    },
    {
      num: '02',
      title: 'Job, Project and Booking Management',
      body: 'Schedule work, assign staff, track progress and capture job notes, photos and sign-offs from the field. It suits service businesses that need to see who is doing what, where and when.',
    },
    {
      num: '03',
      title: 'Quoting, Invoicing and Accounting Integrations',
      body: (
        <>
          Create quotes from templates, turn approved quotes into jobs and invoices, and sync with the accounting, payment and email platforms you already use through secure{' '}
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
      num: '04',
      title: 'Workflow Automation',
      body: (
        <>
          Automate repetitive admin such as reminders, approvals, status updates and follow-up emails with{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-workflow-automation')}
            className={inlineLinkClass}
          >
            business workflow automation
          </button>
          , so your team spends more time on work that needs a person.
        </>
      ),
    },
    {
      num: '05',
      title: 'Client Portals and Web Applications',
      body: (
        <>
          Give customers, suppliers or contractors a secure login to view jobs, documents, invoices or bookings. We build these through our{' '}
          <button
            type="button"
            onClick={() => onNavigate('web-application-development')}
            className={inlineLinkClass}
          >
            web application development
          </button>{' '}
          service, so they work on any device with a browser.
        </>
      ),
    },
    {
      num: '06',
      title: 'Mobile Apps for Field Teams',
      body: (
        <>
          Let staff check schedules, update jobs and capture photos or signatures on site with a purpose-built{' '}
          <button
            type="button"
            onClick={() => onNavigate('mobile-app-development')}
            className={inlineLinkClass}
          >
            mobile app
          </button>{' '}
          connected to your central system.
        </>
      ),
    },
    {
      num: '07',
      title: 'Inventory, Orders and E-commerce',
      body: (
        <>
          Track stock across locations and keep orders in sync. If you sell online, your system can connect to a{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-ecommerce-development')}
            className={inlineLinkClass}
          >
            custom E-commerce
          </button>{' '}
          or{' '}
          <button
            type="button"
            onClick={() => onNavigate('shopify-website-development')}
            className={inlineLinkClass}
          >
            Shopify
          </button>{' '}
          store, so stock levels and orders stay accurate.
        </>
      ),
    },
    {
      num: '08',
      title: 'Reporting Dashboards',
      body: 'See sales, jobs, revenue, staff workload and the other numbers you care about in real time, without exporting a single spreadsheet.',
    },
    {
      num: '09',
      title: 'AI-Powered Business Tools',
      body: (
        <>
          Add practical AI where it genuinely helps, from{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-business-assistants')}
            className={inlineLinkClass}
          >
            AI business assistants
          </button>{' '}
          that draft quotes and summarise notes to{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-chatbot-development')}
            className={inlineLinkClass}
          >
            AI chatbots
          </button>{' '}
          that answer common questions and capture enquiries. For more complex tasks,{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-agent-development')}
            className={inlineLinkClass}
          >
            AI agents
          </button>{' '}
          can carry out multi-step work across your systems. Explore our full range of{' '}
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
          services.
        </>
      ),
    },
    {
      num: '10',
      title: 'Software You Can Offer to Others',
      body: (
        <>
          If your system could serve other businesses in your industry, we can plan it as a{' '}
          <button
            type="button"
            onClick={() => onNavigate('saas-development')}
            className={inlineLinkClass}
          >
            SaaS product
          </button>{' '}
          from the start, with subscriptions, multiple customer accounts and room to scale.
        </>
      ),
    },
  ];

  const industryRows = [
    {
      industry: 'Tradies',
      handles:
        'Quotes, job scheduling, digital job sheets, site photos and invoicing',
    },
    {
      industry: 'Construction',
      handles:
        'Projects, subcontractors, variations, documents and progress tracking',
    },
    {
      industry: 'Cleaning',
      handles:
        'Recurring bookings, staff allocation, checklists and client sign-off',
    },
    {
      industry: 'Healthcare',
      handles:
        'Appointments, intake forms, reminders and careful handling of private records',
    },
    {
      industry: 'Restaurants',
      handles:
        'Bookings, orders, stock, supplier ordering and staff rosters',
    },
    {
      industry: 'Real estate',
      handles:
        'Property listings, enquiries, inspections and maintenance requests',
    },
    {
      industry: 'Retail',
      handles: 'Inventory, orders, suppliers and online store sync',
    },
    {
      industry: 'Fitness',
      handles: 'Memberships, class bookings, payments and attendance',
    },
    {
      industry: 'Tourism',
      handles:
        'Tour and accommodation bookings, availability and guest communication',
    },
    {
      industry: 'Removalists',
      handles:
        'Quotes by volume, crew and truck scheduling, and job tracking',
    },
  ];

  const processSteps: {
    num: string;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      num: '01',
      title: 'Discovery and workflow mapping.',
      desc: 'We learn how your business runs today: who does what, which tools you use and where time is being lost.',
    },
    {
      num: '02',
      title: 'Scope and quote.',
      desc: 'We turn those findings into a clear scope with prioritised features and a written quote, so you know what you’re getting before any work begins.',
    },
    {
      num: '03',
      title: 'Design.',
      desc: (
        <>
          We plan screens your team will find simple to use, guided by sound{' '}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate('ui-ux-design');
            }}
            className={inlineLinkClass}
          >
            UI/UX design
          </button>{' '}
          principles.
        </>
      ),
    },
    {
      num: '04',
      title: 'Development.',
      desc: 'We build your system with proven technologies such as PHP, JavaScript, HTML and CSS, with regular check-ins so you can see progress along the way.',
    },
    {
      num: '05',
      title: 'Testing and data migration.',
      desc: 'We test with real-world scenarios and help move your existing customer, job or product data across from spreadsheets or older systems.',
    },
    {
      num: '06',
      title: 'Launch, training and support.',
      desc: (
        <>
          We help your team get started, then keep your system secure and up to date with ongoing{' '}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate('website-maintenance');
            }}
            className={inlineLinkClass}
          >
            maintenance
          </button>{' '}
          and reliable{' '}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate('website-hosting');
            }}
            className={inlineLinkClass}
          >
            hosting
          </button>
          .
        </>
      ),
    },
  ];

  const securityMeasures = [
    'User roles and permissions, so staff only see what they need',
    'Multi-factor authentication for logins',
    'Encrypted connections and secure hosting',
    'Regular backups and a clear recovery plan',
    'Activity logs that show who changed what, and when',
  ];

  const whyChooseItems: {
    num: string;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      num: '01',
      title: 'Local and accessible.',
      desc: 'We’ve been based on the Gold Coast since 2017. We serve businesses right across the city, including Southport, Surfers Paradise, Broadbeach, Robina, Carrara, Nerang, Helensvale, Coomera, Burleigh Heads and Coolangatta, as well as clients Australia-wide.',
    },
    {
      num: '02',
      title: 'Built around your workflow.',
      desc: 'We map how you work before we write any code, so the system fits your business from day one.',
    },
    {
      num: '03',
      title: 'One team for software, websites and marketing.',
      desc: (
        <>
          Your software,{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-development')}
            className={inlineLinkClass}
          >
            website development
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('seo')}
            className={inlineLinkClass}
          >
            SEO
          </button>{' '}
          and AI tools can be planned together, so everything works together.
        </>
      ),
    },
    {
      num: '04',
      title: 'Plain-English communication.',
      desc: 'Clear scopes, no unnecessary jargon and direct contact with the people building your system.',
    },
    {
      num: '05',
      title: 'Support that continues after launch.',
      desc: 'We stay on hand to maintain, improve and extend your system as your business grows.',
    },
  ];

  const marketingConnections: {
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      title: 'Your website.',
      desc: (
        <>
          Contact and quote forms send new enquiries straight into your CRM. We build these as part of our Gold Coast{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-design')}
            className={inlineLinkClass}
          >
            website design
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('landing-page-design')}
            className={inlineLinkClass}
          >
            landing page design
          </button>{' '}
          services.
        </>
      ),
    },
    {
      title: 'Your lead sources.',
      desc: (
        <>
          Track enquiries from{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-ads')}
            className={inlineLinkClass}
          >
            Google Ads
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('social-media-marketing')}
            className={inlineLinkClass}
          >
            social media
          </button>{' '}
          and your{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-business-profile')}
            className={inlineLinkClass}
          >
            Google Business Profile
          </button>
          , so you can see which channels bring in real work.
        </>
      ),
    },
    {
      title: 'Your search visibility.',
      desc: (
        <>
          Pair your new system with{' '}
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
            onClick={() => onNavigate('ai-search-optimisation')}
            className={inlineLinkClass}
          >
            AI search optimisation
          </button>
          , so more of the right customers find you in Google and AI-powered search tools.
        </>
      ),
    },
    {
      title: 'Your marketing reporting.',
      desc: (
        <>
          Compare{' '}
          <button
            type="button"
            onClick={() => onNavigate('digital-marketing')}
            className={inlineLinkClass}
          >
            digital marketing
          </button>{' '}
          spend with actual enquiries, quotes and jobs.
        </>
      ),
    },
  ];

  const faqs: { q: string; a: string }[] = [
    {
      q: 'What is business management software?',
      a: 'Business management software is a central system that manages core business tasks in one place, such as customers, quotes, jobs or bookings, staff, invoicing and reporting. It reduces double handling and gives owners a clear view of how the business is running.',
    },
    {
      q: 'Should I choose off-the-shelf or custom business management software?',
      a: 'Off-the-shelf software suits businesses with standard processes and smaller budgets. Custom software suits businesses with unique workflows, several disconnected tools or clear growth plans. We can review your current setup and recommend the most cost-effective option for you.',
    },
    {
      q: 'How much does custom business management software cost on the Gold Coast?',
      a: 'The cost depends on the number of features, users and integrations, and whether you need a web app, a mobile app or both. A focused system with a few core modules costs considerably less than a full platform. After an initial discussion, we provide a written quote based on your actual requirements.',
    },
    {
      q: 'How long does it take to build business management software?',
      a: 'Timeframes depend on scope. A smaller system with core features can be delivered much sooner than a large platform with many integrations. We agree on milestones up front, and we can launch a first version with the essential features, then add more in stages.',
    },
    {
      q: 'Can it integrate with the software I already use?',
      a: 'In most cases, yes. If a platform offers an API, as many accounting, payment, email and booking tools do, we can usually connect it to your system so information flows automatically without re-typing.',
    },
    {
      q: 'Is my business data secure?',
      a: "Security is planned from the start, with user permissions, secure logins, encrypted connections and regular backups. We'll also talk you through where your data is hosted and who can access it.",
    },
    {
      q: 'Can you add AI and automation to my business software?',
      a: 'Yes. We build practical AI features such as assistants that summarise notes or draft replies, chatbots that capture enquiries around the clock, and automations that handle reminders and follow-ups.',
    },
    {
      q: 'Do you only work with Gold Coast businesses?',
      a: 'No. The Gold Coast is our home and our main focus, and we also build business management software for clients across Australia.',
    },
    {
      q: 'Can we start small and add features later?',
      a: 'Yes. Starting with the module that will make the biggest difference, then expanding over time, is often the smartest way to invest in custom software. It keeps the first investment manageable and lets real use guide what comes next.',
    },
    {
      q: 'Do you provide support after launch?',
      a: 'Yes. We offer ongoing support, updates, hosting and maintenance, so your system stays secure, reliable and up to date as your business grows.',
    },
  ];

  const relatedItems = softwareCategory
    ? softwareCategory.subServices
        .filter((s) => s.slug !== 'business-management-software')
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
              <span>Chine Digital · Software Development · Established 2017</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              Business Management Software Gold Coast Businesses Can Rely On
            </h1>

            <p className="text-lg sm:text-xl font-semibold text-[#38BDF8] font-['Outfit'] leading-snug">
              One connected system for your customers, jobs, staff, invoices and reports, designed and built locally by Chine Digital.
            </p>

            <div className="space-y-3 text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              <h2 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                Custom Business Management Systems Designed and Developed on the Gold Coast
              </h2>
              <p>
                Business management software brings the everyday parts of running a business into one system your whole team can use: enquiries, customers, quotes, jobs or bookings, staff, invoices and reporting. Instead of juggling spreadsheets, paper job sheets and apps that don&apos;t talk to each other, you work from a single, reliable source of information.
              </p>
              <p>
                Chine Digital is a Gold Coast web design and software development agency, established in 2017. We build custom business management software Gold Coast businesses can grow with, designed around the way you actually work rather than forcing your team to work around the software. We help small and medium-sized businesses across the Gold Coast and throughout Australia.
              </p>
            </div>

            <p className="text-xs sm:text-sm text-[#8E9EB5]">
              Gold Coast · Established 2017 · Australia-Wide
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all duration-200 whitespace-nowrap"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="px-5 py-3 rounded-xl bg-[#0D162C] hover:bg-[#121E3C] border border-[#1E3A8A] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-200 hover:border-[#38BDF8] whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" />
                <span>Call 0485 921 955</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/40 bg-[#0D162C] p-2.5 nexus-card-active space-y-2.5">
              {heroImgFailed ? (
                <div className="w-full h-64 sm:h-72 lg:h-[310px] rounded-2xl bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex flex-col items-center justify-center p-6 text-center space-y-2">
                  <Layers className="w-10 h-10 text-[#38BDF8]" />
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    Business Management Software Gold Coast
                  </span>
                </div>
              ) : (
                <img
                  src={heroSystemPhoto}
                  alt="Operations manager and software developer reviewing unified business management software in a Gold Coast office"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-64 sm:h-72 lg:h-[310px] rounded-2xl object-cover"
                />
              )}
              <div className="px-3 py-1.5 flex items-center justify-between text-xs text-[#8E9EB5]">
                <span className="font-semibold text-white font-['Outfit']">
                  CRM · Jobs · Rosters · Invoicing · Reporting
                </span>
                <span className="tabular-nums text-[#38BDF8] font-mono">Est. 2017</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 1: What Is Business Management Software + Outgrown Spreadsheets */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4 lg:pr-6 lg:border-r lg:border-white/10">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Single Reliable Source</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              What Is Business Management Software?
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Business management software is a central system that stores the information and runs the tasks your business relies on every day. Depending on how you operate, it can manage:
            </p>
            <div className="border-t border-white/10 divide-y divide-white/10">
              {whatItManages.map((item, idx) => (
                <div
                  key={item}
                  className="py-3 flex items-baseline gap-3 text-sm text-white font-medium"
                >
                  <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-[#8E9EB5] leading-relaxed">
              The aim is simple: less double handling, fewer missed details and a clearer view of the business for owners and managers. The Australian Government&apos;s guide to digital tools for business makes a similar point, noting that businesses using digital tools are more likely to grow and respond quickly to change.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-7 space-y-3">
                <div className="nexus-pill">
                  <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>When To Upgrade</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
                  Signs Your Business Has Outgrown Spreadsheets and Generic Apps
                </h2>
                <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
                  Most businesses don&apos;t start with custom software, and they shouldn&apos;t. Spreadsheets and off-the-shelf apps are a sensible starting point. It&apos;s usually time to look at a proper business management system when:
                </p>
              </div>
              <div className="sm:col-span-5">
                <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#060A17]">
                  {fieldImgFailed ? (
                    <div className="w-full h-44 bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center p-4 text-center">
                      <span className="text-sm font-bold text-white font-['Outfit']">
                        Connected Field &amp; Office Operations
                      </span>
                    </div>
                  ) : (
                    <img
                      src={fieldOpsPhoto}
                      alt="Gold Coast trades operations supervisor checking digital job schedules and client sign-off on tablet"
                      referrerPolicy="no-referrer"
                      onError={() => setFieldImgFailed(true)}
                      className="w-full h-44 object-cover"
                    />
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {outgrownSigns.map((sign, idx) => (
                <div
                  key={sign}
                  className="p-4 rounded-2xl bg-[#060A17]/70 border border-white/10 flex items-baseline gap-3 text-sm text-white leading-snug"
                >
                  <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{sign}</span>
                </div>
              ))}
            </div>

            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              If two or more of these sound familiar, a system built around your workflow can free up time and give you a clearer picture of what&apos;s happening in your business.
            </p>
          </div>
        </div>
      </section>

      {/* BAND 2: Business Management Software We Build */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Modular Architecture</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Business Management Software We Build
            </h2>
            <div className="nexus-title-line !mx-0" />
          </div>
          <p className="text-sm sm:text-base text-[#8E9EB5] max-w-xl">
            Every system we build is tailored to the business it serves, but most projects combine several of the modules below. All of them sit within our wider{' '}
            <button
              type="button"
              onClick={() => onNavigate('custom-software-development')}
              className={inlineLinkClass}
            >
              custom software development
            </button>{' '}
            service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modulesBuilt.map((mod, idx) => (
            <div
              key={mod.num}
              className={`nexus-card p-6 rounded-3xl space-y-3 ${
                idx === 8 ? 'lg:col-span-2' : ''
              }`}
            >
              <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                {mod.num}
              </div>
              <h3 className="text-lg font-bold text-white font-['Outfit']">
                {mod.title}
              </h3>
              <p className="text-sm text-[#8E9EB5] leading-relaxed">
                {mod.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BAND 3: Off-the-Shelf vs Custom Comparison Table */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="space-y-3 max-w-3xl">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Architecture Comparison</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Off-the-Shelf vs Custom Business Management Software
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Both options have a place. The right choice depends on how standard your processes are and how much the gaps in your current tools are costing you.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/10">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#060A17] border-b border-white/10 text-xs uppercase tracking-wider font-['Outfit'] text-white">
                    <th className="py-3.5 px-5 font-bold w-1/5"></th>
                    <th className="py-3.5 px-5 font-bold w-2/5 text-[#8E9EB5]">
                      Off-the-shelf software
                    </th>
                    <th className="py-3.5 px-5 font-bold w-2/5 text-[#38BDF8]">
                      Custom business management software
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {comparisonRows.map((row, idx) => (
                    <tr
                      key={row.criteria}
                      className={idx % 2 === 0 ? 'bg-[#0D162C]' : 'bg-[#060A17]'}
                    >
                      <td className="py-3.5 px-5 font-bold text-white font-['Outfit']">
                        {row.criteria}
                      </td>
                      <td className="py-3.5 px-5 text-[#8E9EB5]">{row.offShelf}</td>
                      <td className="py-3.5 px-5 text-white font-medium">{row.custom}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-sm text-[#8E9EB5]">
            Not sure which path suits you? We&apos;ll give you an honest view. Sometimes the best answer is a well-configured existing tool with a few smart integrations, rather than a full custom build.
          </p>
        </div>
      </section>

      {/* BAND 4: Business Management Software for Gold Coast Industries */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="space-y-3 max-w-3xl">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Gold Coast Sectors</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Business Management Software for Gold Coast Industries
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Different industries need different workflows. Here&apos;s what a business management system commonly handles in the industries we serve:
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/10">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#060A17] border-b border-white/10 text-xs uppercase tracking-wider font-['Outfit'] text-white">
                    <th className="py-3.5 px-5 font-bold w-1/4">Industry</th>
                    <th className="py-3.5 px-5 font-bold text-[#38BDF8]">
                      What your system can handle
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {industryRows.map((row, idx) => (
                    <tr
                      key={row.industry}
                      className={idx % 2 === 0 ? 'bg-[#0D162C]' : 'bg-[#060A17]'}
                    >
                      <td className="py-3 px-5 font-bold text-white font-['Outfit']">
                        {row.industry}
                      </td>
                      <td className="py-3 px-5 text-[#8E9EB5]">{row.handles}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-sm text-[#8E9EB5]">
            Don&apos;t see your industry?{' '}
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className={inlineLinkClass}
            >
              View all the industries we work with
            </button>{' '}
            or tell us how your business runs and we&apos;ll show you what&apos;s possible.
          </p>
        </div>
      </section>

      {/* BAND 5: Our 6-Stage Business Software Development Process */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Delivery Workflow</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Our Business Software Development Process
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              A clear process keeps your project on budget and makes sure the finished system fits the way your team works.
            </p>
            <div className="p-5 sm:p-6 rounded-2xl bg-[#060A17]/75 border border-[#38BDF8]/30 space-y-2.5">
              <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                Stage {processSteps[activeProcessStep].num} of 06
              </div>
              <h3 className="text-lg font-bold text-white font-['Outfit']">
                {processSteps[activeProcessStep].title}
              </h3>
              <p className="text-sm text-[#8E9EB5] leading-relaxed">
                {processSteps[activeProcessStep].desc}
              </p>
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
                  <div className="space-y-1">
                    <div className="text-base font-bold text-white font-['Outfit']">
                      {step.title}
                    </div>
                    <p className="text-sm text-[#8E9EB5] leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BAND 6: Security, Privacy & Website / Marketing Integrations */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div className="nexus-pill">
              <ShieldCheck className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Built-In Governance</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Security, Privacy and Data Protection
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Your business software will hold customer, staff and financial information, so security is planned from the start, not added at the end. Depending on your needs, this can include:
            </p>
            <div className="border-t border-white/10 divide-y divide-white/10">
              {securityMeasures.map((measure, idx) => (
                <div
                  key={measure}
                  className="py-3 flex items-baseline gap-3 text-sm text-white"
                >
                  <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{measure}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-[#8E9EB5] leading-relaxed">
              If your business handles personal information, it&apos;s worth understanding your obligations under the Australian Privacy Principles. The OAIC&apos;s privacy guidance for small businesses explains when the Privacy Act applies, and the Australian Signals Directorate&apos;s Small Business Cyber Security Guide is a practical place to start.
            </p>
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#060A17]">
              {dashImgFailed ? (
                <div className="w-full h-52 bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center p-6 text-center">
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    Secure Reporting &amp; Access Controls
                  </span>
                </div>
              ) : (
                <img
                  src={dashboardReviewPhoto}
                  alt="Business owner reviewing real-time revenue, invoicing, and team roster dashboards"
                  referrerPolicy="no-referrer"
                  onError={() => setDashImgFailed(true)}
                  className="w-full h-52 sm:h-60 object-cover"
                />
              )}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4 lg:pl-6 lg:border-l lg:border-white/10">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Full Digital Integration</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Connect Your Software to Your Website and Marketing
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Business management software works best when it&apos;s connected to how customers find you. We can link your system to:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {marketingConnections.map((conn, idx) => (
                <div
                  key={conn.title}
                  className="p-5 rounded-2xl bg-[#060A17]/75 border border-white/10 space-y-2"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="text-base font-bold text-white font-['Outfit']">
                      {conn.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#8E9EB5] leading-relaxed">
                    {conn.desc}
                  </p>
                </div>
              ))}
            </div>
            <p className="text-sm text-[#8E9EB5] leading-relaxed">
              Just getting started? A professional{' '}
              <button
                type="button"
                onClick={() => onNavigate('small-business-website-design')}
                className={inlineLinkClass}
              >
                small business website
              </button>{' '}
              is often the best first step, and your business software can connect to it as you grow.
            </p>
          </div>
        </div>
      </section>

      {/* BAND 7: Why Gold Coast Businesses Choose Chine Digital */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Local Gold Coast Team</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Why Gold Coast Businesses Choose Chine Digital
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5]">
              We&apos;re a local team that understands both the technology and the day-to-day reality of running a small or medium-sized business.
            </p>
          </div>
          <p className="text-sm text-[#8E9EB5]">
            See examples of what we do in our{' '}
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className={inlineLinkClass}
            >
              portfolio and case studies
            </button>
            , or find out more{' '}
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className={inlineLinkClass}
            >
              about our team
            </button>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseItems.map((item, idx) => (
            <div
              key={item.num}
              className={`nexus-card p-6 rounded-3xl space-y-3 ${
                idx === 4 ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex items-baseline gap-2.5">
                <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                  {item.num}
                </span>
                <h3 className="text-lg font-bold text-white font-['Outfit']">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm text-[#8E9EB5] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BAND 8: FAQs (Spacious 1-Col Accordion) */}
      <section className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-3">
          <div className="nexus-pill mx-auto">
            <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Questions &amp; Answers</span>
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
          Scope, pricing, integrations, security, AI automation, and ongoing support after launch.
        </p>
      </section>

      {/* BAND 9: Closing CTA */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-8 sm:p-12 lg:p-16 rounded-3xl border border-[#38BDF8]/35 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit']">
            Ready to Simplify How Your Business Runs?
          </h2>
          <p className="text-sm sm:text-base text-[#8E9EB5] max-w-2xl mx-auto leading-relaxed">
            Tell us how your business works today and what&apos;s slowing you down. We&apos;ll show you how a custom business management system could help, with honest, practical advice from a local Gold Coast team.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[#8E9EB5]">
            <span>
              Call:{' '}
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
            <span>
              Prefer to write? Use our{' '}
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className={inlineLinkClass}
              >
                contact page
              </button>
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenEstimator}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all duration-200 whitespace-nowrap"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* BAND 10: Related Software Development Services */}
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
