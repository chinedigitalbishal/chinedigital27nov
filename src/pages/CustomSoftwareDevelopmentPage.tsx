import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Code2,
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
import heroCustomDevPhoto from '../assets/images/custom_ecom_code_craft_1794658363944.webp';
import securityArchPhoto from '../assets/images/api_integration_security_ops_1794897584327.webp';
import goldCoastRegionPhoto from '../assets/images/digital_services_gold_coast_1794825795304.webp';

interface CustomSoftwareDevelopmentPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const CustomSoftwareDevelopmentPage: React.FC<
  CustomSoftwareDevelopmentPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [secImgFailed, setSecImgFailed] = useState(false);
  const [regionImgFailed, setRegionImgFailed] = useState(false);

  const softwareCategory = getServiceCategoryBySlug('service-software');
  const inlineLinkClass =
    'text-[#38BDF8] hover:underline font-semibold cursor-pointer inline';

  const readySigns = [
    'Your team keys the same information into two or three different apps',
    "Important processes live in spreadsheets, email threads or one person's head",
    "You pay for several subscriptions but still can't get the report you need",
    "Staff rely on workarounds because the software doesn't fit how you operate",
    "Customers want to book, pay, track or self-serve online, and your current setup can't do it",
    'Your business is growing and admin is growing faster than revenue',
  ];

  const comparisonRows = [
    {
      factor: 'Fit with your processes',
      offShelf: 'You adapt your processes to the software',
      custom: 'Built around how you already work',
    },
    {
      factor: 'Upfront cost',
      offShelf: 'Low, usually a monthly subscription',
      custom: 'Higher, quoted per project',
    },
    {
      factor: 'Ongoing cost',
      offShelf: 'Per-user fees that rise as your team grows',
      custom: 'Hosting, support and any third-party services',
    },
    {
      factor: 'Time to get started',
      offShelf: 'Immediate',
      custom: 'Weeks to months, delivered in stages',
    },
    {
      factor: 'Integrations',
      offShelf: 'Limited to what the vendor supports',
      custom: 'Connected to the systems you choose',
    },
    {
      factor: 'Feature roadmap',
      offShelf: 'Set by the vendor',
      custom: 'Set by your priorities',
    },
    {
      factor: 'Competitive edge',
      offShelf: 'Your competitors can buy the same tool',
      custom: "Workflows competitors can't easily copy",
    },
  ];

  const processSteps: {
    num: string;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      num: '01',
      title: 'Consultation and strategy.',
      desc: 'We learn how your business runs today: who does what, where time is lost and what a better result looks like. Then we recommend a custom build, an integration or an existing product, whichever fits best.',
    },
    {
      num: '02',
      title: 'Planning and design.',
      desc: (
        <>
          We map your workflows and data, agree on the features for the first release, and design the screens with our{' '}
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
          team. You review how the software will look and work before development starts.
        </>
      ),
    },
    {
      num: '03',
      title: 'Development and implementation.',
      desc: 'We build in stages, with regular check-ins so you can see progress and give feedback as each feature is completed.',
    },
    {
      num: '04',
      title: 'Testing and quality assurance.',
      desc: 'Each release is tested for functionality, security, performance and usability across devices before it reaches your team or your customers.',
    },
    {
      num: '05',
      title: 'Launch and continuous optimisation.',
      desc: 'We deploy the software, help your team get started and stay on hand for maintenance, hosting and new features as your business grows.',
    },
  ];

  const techStack: { label: string; value: React.ReactNode }[] = [
    {
      label: 'Back end:',
      value: (
        <>
          PHP and Laravel, Python, Java and Ruby. See our{' '}
          <button
            type="button"
            onClick={() => onNavigate('php-website-development')}
            className={inlineLinkClass}
          >
            PHP development services
          </button>
          .
        </>
      ),
    },
    {
      label: 'Front end:',
      value: 'JavaScript, TypeScript, React, HTML and CSS',
    },
    {
      label: 'Mobile:',
      value: 'Swift and Java for native iOS and Android apps',
    },
    {
      label: 'Databases:',
      value: 'PostgreSQL and MySQL',
    },
    {
      label: 'Platforms:',
      value: 'WordPress, WooCommerce and Shopify',
    },
    {
      label: 'AI:',
      value: 'large language models and AI platforms connected through secure APIs',
    },
    {
      label: 'Cloud and DevOps:',
      value: 'cloud hosting, automated deployment and backups',
    },
  ];

  const industryRows = [
    {
      industry: 'Tradies:',
      desc: 'job scheduling, on-site quoting, photo uploads and invoicing in one app',
    },
    {
      industry: 'Construction:',
      desc: 'project tracking, subcontractor management, site diaries and compliance documents',
    },
    {
      industry: 'Cleaning:',
      desc: 'recurring bookings, staff rosters, job checklists and client portals',
    },
    {
      industry: 'Healthcare:',
      desc: 'appointment workflows, online intake forms and secure document handling',
    },
    {
      industry: 'Restaurants:',
      desc: 'online ordering, table bookings, stock control and supplier management',
    },
    {
      industry: 'Real estate:',
      desc: 'property management portals, tenant communication and lead tracking',
    },
    {
      industry: 'Retail:',
      desc: 'inventory kept in sync between your shop and online store',
    },
    {
      industry: 'Fitness:',
      desc: 'memberships, class bookings and member apps',
    },
    {
      industry: 'Tourism:',
      desc: 'tour and activity bookings, availability calendars and supplier integrations',
    },
    {
      industry: 'Removalists:',
      desc: 'instant quote calculators, online bookings and crew dispatch',
    },
  ];

  const whyChooseItems: {
    num: string;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      num: '01',
      title: 'Local and easy to reach.',
      desc: "We're based in Carrara on the Gold Coast, so you can sit down with the people building your software.",
    },
    {
      num: '02',
      title: 'Established in 2017.',
      desc: (
        <>
          We&apos;ve been delivering websites and digital solutions for businesses since 2017.{' '}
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
      num: '03',
      title: 'One team, end to end.',
      desc: (
        <>
          Our in-house team includes web designers, developers, digital marketers and UI/UX specialists. Your software, your{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-development')}
            className={inlineLinkClass}
          >
            website development
          </button>{' '}
          and your marketing are planned together, not by three separate suppliers.
        </>
      ),
    },
    {
      num: '04',
      title: 'Built for your business, not a template.',
      desc: 'Every system is scoped around your workflows, your customers and your goals.',
    },
    {
      num: '05',
      title: 'Straight answers.',
      desc: "We explain options, costs and trade-offs in plain English, including when you don't need custom software at all.",
    },
    {
      num: '06',
      title: 'Support after launch.',
      desc: 'Updates, hosting, fixes and new features as your business changes.',
    },
  ];

  const costFactors = [
    'The number of features and user types (for example, staff, managers and customers)',
    'How many other systems it needs to connect to',
    'Whether you need a web app, a mobile app or both',
    'Design complexity and any custom reporting',
    'AI features, including any usage-based fees from AI providers',
    'Moving data across from your existing systems',
    'Ongoing hosting, maintenance and support',
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'What does a custom software development company do?',
      a: "A custom software development company designs, builds and supports software made for one business's needs. That includes web applications, CRMs, customer portals, mobile apps, integrations between existing tools and AI automation. At Chine Digital, we handle the whole process on the Gold Coast, from planning and design through to development, testing, launch and ongoing support.",
    },
    {
      q: 'How much does custom software development cost on the Gold Coast?',
      a: (
        <>
          Custom software is quoted per project because costs depend on scope. The main factors are the number of features and user types, integrations with other systems, web versus mobile, design complexity, AI features and ongoing support. A focused first release keeps the upfront cost lower.{' '}
          <button
            type="button"
            onClick={onOpenEstimator}
            className={inlineLinkClass}
          >
            Request a free quote
          </button>{' '}
          for a price based on your requirements.
        </>
      ),
    },
    {
      q: 'How long does it take to build custom software?',
      a: 'It depends on scope. A single integration or automated workflow can take a few weeks. A full platform with several user types, integrations and reporting usually takes a few months. We deliver in stages, so your team can start using the most important features sooner rather than waiting for everything at once.',
    },
    {
      q: 'Is custom software better than off-the-shelf software?',
      a: "Not always. Off-the-shelf software suits standard tasks such as email, payroll and basic accounting. Custom software is the better choice when your processes don't fit existing products, when you're paying for several tools that don't talk to each other, or when the way you work gives you an edge over competitors.",
    },
    {
      q: 'Can custom software connect to the tools we already use?',
      a: (
        <>
          In most cases, yes. If a platform offers an API, we can usually connect it to your custom software or to your other systems. Common examples include accounting, payments, CRM, E-commerce, booking and email marketing platforms. Learn more about our{' '}
          <button
            type="button"
            onClick={() => onNavigate('api-integration')}
            className={inlineLinkClass}
          >
            API integration services
          </button>
          .
        </>
      ),
    },
    {
      q: 'Can you add AI to our existing software or website?',
      a: 'Yes. We add AI features such as chatbots that answer customer enquiries, assistants that help staff find and summarise information, and agents that complete routine tasks across your systems. We start by finding the tasks where AI will save the most time, then build and test it carefully before it goes live.',
    },
    {
      q: 'Do you only work with Gold Coast businesses?',
      a: "No. We're based in Carrara on the Gold Coast and most of our focus is on local businesses, but we provide custom software development for businesses right across Australia. We use video calls and shared project tools to work with clients outside South East Queensland.",
    },
    {
      q: 'What happens after our software launches?',
      a: 'We stay on hand after launch. That covers software updates, security patches, hosting, bug fixes and new features as your business grows. We can also train your team and help with the changeover from your old system.',
    },
    {
      q: 'What should I prepare before requesting a quote?',
      a: "A rough outline is enough to get started. Tell us what problem you want to solve, which tools you use now, who will use the software, your must-have features, and your ideal timeframe and budget range. We'll ask the right follow-up questions during the consultation.",
    },
  ];

  const scrollToFaqs = () => {
    const el = document.getElementById('custom-software-faqs');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="pt-6 pb-16 relative z-10 space-y-12 sm:space-y-16">
      {/* HERO SECTION */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Software built around how your business works, not the other way round.</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              Custom Software Development Gold Coast
            </h1>

            <h2 className="text-lg sm:text-xl font-semibold text-[#38BDF8] font-['Outfit'] leading-snug">
              Web Apps, Business Systems and AI Automation Built by a Gold Coast Team
            </h2>

            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Chine Digital designs and builds custom software for Gold Coast businesses. We create web applications, CRMs, customer portals, booking and quoting systems, mobile apps, API integrations and AI automation that fit the way your team already works. We&apos;ve been based on the Gold Coast since 2017 and work with small and growing businesses here and right across Australia.
            </p>

            <p className="text-xs sm:text-sm text-[#8E9EB5]">
              Gold Coast based · Established 2017 · Web, software, mobile, SEO and AI under one roof · Serving businesses Australia-wide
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
                  <Code2 className="w-10 h-10 text-[#38BDF8]" />
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    Custom Software Development Gold Coast
                  </span>
                </div>
              ) : (
                <img
                  src={heroCustomDevPhoto}
                  alt="Gold Coast software developer coding custom web applications, APIs, and business systems at Chine Digital"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-64 sm:h-72 lg:h-[310px] rounded-2xl object-cover"
                />
              )}
              <div className="px-3 py-1.5 flex items-center justify-between text-xs text-[#8E9EB5]">
                <span className="font-semibold text-white font-['Outfit']">
                  Web Apps · CRMs · Portals · Integrations · AI
                </span>
                <span className="tabular-nums text-[#38BDF8] font-mono">Est. 2017</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 1: What Is Custom Software + Operational Fit Check */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4 lg:pr-6 lg:border-r lg:border-white/10">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Purpose-Built Systems</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              What Is Custom Software Development?
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Custom software development is the design, build and ongoing support of software made for one business&apos;s workflows, customers and goals. Off-the-shelf software is built for the widest possible market. Custom software is shaped around how your team quotes, books, schedules, manages jobs, serves customers and reports.
            </p>
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              For a Gold Coast business, that could be a job management app for a trade crew or a client portal for a professional services firm. It could also be a booking platform for a tour operator, or an AI assistant that answers enquiries and updates your CRM. The result is software that does what your business needs, without the features you&apos;ll never use.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Operational Fit Check</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
                Signs Your Business Is Ready for Custom Software
              </h2>
              <p className="text-sm sm:text-base text-[#8E9EB5]">
                Most businesses start with off-the-shelf tools, and that&apos;s usually the right call. It&apos;s time to look at custom software when you notice:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {readySigns.map((sign, idx) => (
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

            <p className="text-sm text-[#8E9EB5] leading-relaxed">
              If two or more of these sound familiar, start with a short conversation. Sometimes the best answer is a custom build. Sometimes it&apos;s simply connecting the tools you already have, and we&apos;ll tell you if that&apos;s the case.{' '}
              <a
                href="https://www.business.qld.gov.au/running-business/marketing-sales/marketing-online/digital-strategy"
                target="_blank"
                rel="noopener noreferrer"
                className={inlineLinkClass}
              >
                Business Queensland&apos;s guide to creating a digital strategy
              </a>{' '}
              is also a useful place to start mapping where technology could save you time.
            </p>
          </div>
        </div>
      </section>

      {/* BAND 2: Core Capabilities Grid */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Web, Mobile &amp; AI Capabilities</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Custom Software Development Services on the Gold Coast
            </h2>
            <div className="nexus-title-line !mx-0" />
          </div>
          <p className="text-sm sm:text-base text-[#8E9EB5] max-w-xl">
            We design and build software for the web, mobile devices and AI. Each service below can stand on its own or form part of a larger system.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 01 Web Application Development */}
          <div className="nexus-card p-6 rounded-3xl space-y-3">
            <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">01</div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              Web Application Development
            </h3>
            <p className="text-sm text-[#8E9EB5] leading-relaxed">
              Web apps run in a browser on any device, with nothing to install. We build dashboards, quoting tools, job and project management systems, internal admin tools and multi-user platforms. See our{' '}
              <button
                type="button"
                onClick={() => onNavigate('web-application-development')}
                className={inlineLinkClass}
              >
                web application development
              </button>{' '}
              services.
            </p>
          </div>

          {/* 02 CRM and Business Management Software */}
          <div className="nexus-card p-6 rounded-3xl space-y-3">
            <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">02</div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              CRM and Business Management Software
            </h3>
            <p className="text-sm text-[#8E9EB5] leading-relaxed">
              A custom{' '}
              <button
                type="button"
                onClick={() => onNavigate('crm-software-development')}
                className={inlineLinkClass}
              >
                CRM
              </button>{' '}
              keeps leads, customers, jobs and follow-ups in one place, set up around your sales process rather than a generic pipeline. We also build{' '}
              <button
                type="button"
                onClick={() => onNavigate('business-management-software')}
                className={inlineLinkClass}
              >
                business management software
              </button>{' '}
              for billing and invoicing, client management, school administration, and restaurant and hospitality operations.
            </p>
          </div>

          {/* 03 Customer Portals, Booking and Quoting Systems */}
          <div className="nexus-card p-6 rounded-3xl space-y-3">
            <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">03</div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              Customer Portals, Booking and Quoting Systems
            </h3>
            <p className="text-sm text-[#8E9EB5] leading-relaxed">
              Give customers a secure place to book, pay, upload documents, approve quotes and check the progress of their job. Fewer phone calls and email chains for your team, and a smoother experience for your clients.
            </p>
          </div>

          {/* 04 Mobile App Development */}
          <div className="nexus-card p-6 rounded-3xl space-y-3">
            <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">04</div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              Mobile App Development
            </h3>
            <p className="text-sm text-[#8E9EB5] leading-relaxed">
              We build iOS and Android apps for your customers or your field staff, connected to the same data as your web systems. Learn more about our{' '}
              <button
                type="button"
                onClick={() => onNavigate('mobile-app-development')}
                className={inlineLinkClass}
              >
                mobile app development
              </button>
              .
            </p>
          </div>

          {/* 05 API and System Integration */}
          <div className="nexus-card p-6 rounded-3xl space-y-3">
            <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">05</div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              API and System Integration
            </h3>
            <p className="text-sm text-[#8E9EB5] leading-relaxed">
              We connect your accounting, payments, CRM, E-commerce, email marketing and booking platforms so data moves between them automatically. Our{' '}
              <button
                type="button"
                onClick={() => onNavigate('api-integration')}
                className={inlineLinkClass}
              >
                API integration
              </button>{' '}
              service removes double handling between the tools you already pay for.
            </p>
          </div>

          {/* 06 SaaS Product Development */}
          <div className="nexus-card p-6 rounded-3xl space-y-3">
            <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">06</div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              SaaS Product Development
            </h3>
            <p className="text-sm text-[#8E9EB5] leading-relaxed">
              Got an idea for a subscription software product? We help founders scope, design and build a{' '}
              <button
                type="button"
                onClick={() => onNavigate('saas-development')}
                className={inlineLinkClass}
              >
                SaaS platform
              </button>
              , starting with a focused first release you can put in front of real users.
            </p>
          </div>

          {/* 07 AI Automation, Chatbots and AI Agents */}
          <div className="nexus-card p-6 rounded-3xl space-y-3 lg:col-span-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-1">
                <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">07</div>
                <h3 className="text-lg font-bold text-white font-['Outfit']">
                  AI Automation, Chatbots and AI Agents
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#8E9EB5]">
                We build artificial intelligence into business software where it saves real time.
              </p>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-white">
              <li className="flex items-baseline gap-2">
                <span className="text-[#38BDF8] font-bold">·</span>
                <span>
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-chatbot-development')}
                    className={inlineLinkClass}
                  >
                    AI chatbots
                  </button>{' '}
                  that answer common customer questions around the clock
                </span>
              </li>
              <li className="flex items-baseline gap-2">
                <span className="text-[#38BDF8] font-bold">·</span>
                <span>
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-agent-development')}
                    className={inlineLinkClass}
                  >
                    AI agents
                  </button>{' '}
                  that carry out multi-step tasks across your systems
                </span>
              </li>
              <li className="flex items-baseline gap-2">
                <span className="text-[#38BDF8] font-bold">·</span>
                <span>
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-business-assistants')}
                    className={inlineLinkClass}
                  >
                    AI business assistants
                  </button>{' '}
                  that help staff draft, search and summarise
                </span>
              </li>
              <li className="flex items-baseline gap-2">
                <span className="text-[#38BDF8] font-bold">·</span>
                <span>
                  <button
                    type="button"
                    onClick={() => onNavigate('business-workflow-automation')}
                    className={inlineLinkClass}
                  >
                    Business workflow automation
                  </button>{' '}
                  that moves information between apps without manual entry
                </span>
              </li>
            </ul>
            <p className="text-sm text-[#8E9EB5]">
              Explore our{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-automation')}
                className={inlineLinkClass}
              >
                AI automation
              </button>{' '}
              services and our wider{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-solutions')}
                className={inlineLinkClass}
              >
                AI solutions
              </button>
              .
            </p>
          </div>

          {/* 08 Custom E-commerce Development */}
          <div className="nexus-card p-6 rounded-3xl space-y-3">
            <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">08</div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              Custom E-commerce Development
            </h3>
            <p className="text-sm text-[#8E9EB5] leading-relaxed">
              Sometimes a standard online store can&apos;t handle your pricing rules, product options or trade accounts. When that happens, we build{' '}
              <button
                type="button"
                onClick={() => onNavigate('custom-ecommerce-development')}
                className={inlineLinkClass}
              >
                custom E-commerce
              </button>{' '}
              functionality or extend{' '}
              <button
                type="button"
                onClick={() => onNavigate('shopify-website-development')}
                className={inlineLinkClass}
              >
                Shopify
              </button>{' '}
              and WooCommerce to do what you need.
            </p>
          </div>
        </div>
      </section>

      {/* BAND 3: Custom Software vs Off-the-Shelf Software Comparison Table */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="space-y-3 max-w-3xl">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Architecture &amp; Strategy</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Custom Software vs Off-the-Shelf Software
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Off-the-shelf software is often the right choice for standard tasks like email, payroll or basic accounting. Custom software earns its place where the way you work is part of what sets you apart.
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/10">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#060A17] border-b border-white/10 text-xs uppercase tracking-wider font-['Outfit'] text-white">
                    <th className="py-3.5 px-5 font-bold w-1/4">Factor</th>
                    <th className="py-3.5 px-5 font-bold w-3/8 text-[#8E9EB5]">
                      Off-the-shelf software
                    </th>
                    <th className="py-3.5 px-5 font-bold w-3/8 text-[#38BDF8]">
                      Custom software
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  {comparisonRows.map((row, idx) => (
                    <tr
                      key={row.factor}
                      className={idx % 2 === 0 ? 'bg-[#0D162C]' : 'bg-[#060A17]'}
                    >
                      <td className="py-3.5 px-5 font-bold text-white font-['Outfit']">
                        {row.factor}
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
            Many businesses end up with a mix of both: off-the-shelf tools for the basics, and custom software or integrations for the work that makes them money.
          </p>
        </div>
      </section>

      {/* BAND 4: Our 5-Stage Custom Software Development Process */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Delivery Workflow</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Our Custom Software Development Process
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Every project follows the same five stages, so you always know what&apos;s happening and what comes next.
            </p>
            <div className="p-5 sm:p-6 rounded-2xl bg-[#060A17]/75 border border-[#38BDF8]/30 space-y-2.5">
              <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                Stage {processSteps[activeProcessStep].num} of 05
              </div>
              <h3 className="text-lg font-bold text-white font-['Outfit']">
                {processSteps[activeProcessStep].title}
              </h3>
              <p className="text-sm text-[#8E9EB5] leading-relaxed">
                {processSteps[activeProcessStep].desc}
              </p>
            </div>
            <p className="text-sm text-[#8E9EB5] leading-relaxed">
              Starting with a focused first release keeps the upfront investment manageable. You get working software sooner, and real feedback from your team shapes what gets built next.
            </p>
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

      {/* BAND 5: Technologies We Use + Security and Privacy From Day One */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Proven Stack</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Technologies We Use
            </h2>
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              We choose the technology for each project based on what it needs to do, your budget and who will maintain it long term. We don&apos;t chase trends.
            </p>
            <div className="border-t border-white/10 divide-y divide-white/10">
              {techStack.map((row) => (
                <div
                  key={row.label}
                  className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 text-sm"
                >
                  <span className="font-bold text-white font-['Outfit'] sm:w-40 shrink-0">
                    {row.label}
                  </span>
                  <span className="text-[#8E9EB5]">{row.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4 lg:pl-6 lg:border-l lg:border-white/10">
            <div className="nexus-pill">
              <ShieldCheck className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Australian Standards</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Security and Privacy From Day One
            </h2>
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              Business software often holds customer names, contact details, payment records and private documents, so security can&apos;t be an afterthought. Software that handles personal information needs to be designed with the Australian Privacy Principles in mind. The Australian Cyber Security Centre&apos;s Essential Eight is a practical security baseline for small businesses. We&apos;ll talk through access levels, data storage, backups and security requirements with you during planning, not after launch.
            </p>
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#060A17]">
              {secImgFailed ? (
                <div className="w-full h-56 bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center p-6 text-center">
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    Security, Access Levels &amp; Data Protection
                  </span>
                </div>
              ) : (
                <img
                  src={securityArchPhoto}
                  alt="Software architect reviewing API authentication schemas and endpoint monitoring for custom business software"
                  referrerPolicy="no-referrer"
                  onError={() => setSecImgFailed(true)}
                  className="w-full h-56 sm:h-64 object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 6: Cost Factors + Gold Coast & Australia-Wide Service Areas */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Transparent Project Quotes</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              How Much Does Custom Software Cost on the Gold Coast?
            </h2>
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
              The cost of custom software depends on what it needs to do, so every project is quoted individually after a consultation. The main factors are:
            </p>
            <div className="border-t border-white/10 divide-y divide-white/10">
              {costFactors.map((factor, idx) => (
                <div key={factor} className="py-3 flex items-baseline gap-3 text-sm text-white">
                  <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{factor}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-[#8E9EB5] leading-relaxed">
              The most cost-effective approach is usually a focused first release that solves your biggest problem, followed by improvements in stages.{' '}
              <button
                type="button"
                onClick={onOpenEstimator}
                className={inlineLinkClass}
              >
                Request a free quote
              </button>{' '}
              and we&apos;ll scope what you need.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#060A17]">
              {regionImgFailed ? (
                <div className="w-full h-56 bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center p-6 text-center">
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    Carrara, Gold Coast &amp; Australia-Wide
                  </span>
                </div>
              ) : (
                <img
                  src={goldCoastRegionPhoto}
                  alt="Gold Coast skyline and waterfront commercial precinct served by Chine Digital in Carrara"
                  referrerPolicy="no-referrer"
                  onError={() => setRegionImgFailed(true)}
                  className="w-full h-56 sm:h-64 object-cover"
                />
              )}
            </div>
            <div className="space-y-3">
              <div className="nexus-pill">
                <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Carrara · Gold Coast · Australia</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white font-['Outfit'] leading-snug">
                Custom Software Development Across the Gold Coast and Australia
              </h2>
              <p className="text-sm text-[#8E9EB5] leading-relaxed">
                Our team is based in Carrara and works with businesses right across the Gold Coast, including Southport, Surfers Paradise, Broadbeach, Robina, Burleigh Heads, Varsity Lakes, Nerang, Helensvale, Coomera, Mudgeeraba and Coolangatta. We also work with businesses in Brisbane, northern New South Wales and across Australia, using video calls and shared project tools to keep everyone on the same page.
              </p>
              <p className="text-sm text-[#8E9EB5]">
                For more answers, visit our{' '}
                <button type="button" onClick={scrollToFaqs} className={inlineLinkClass}>
                  FAQs
                </button>{' '}
                or read the latest articles on our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className={inlineLinkClass}
                >
                  blog
                </button>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 7: Why Gold Coast Businesses Choose Chine Digital */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-3 max-w-3xl">
          <div className="nexus-pill">
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Local Gold Coast Team</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Why Gold Coast Businesses Choose Chine Digital
          </h2>
          <div className="nexus-title-line !mx-0" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseItems.map((item) => (
            <div
              key={item.num}
              className="nexus-card p-6 rounded-3xl space-y-2.5"
            >
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                  {item.num}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm text-[#8E9EB5] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <p className="text-sm text-[#8E9EB5]">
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
      </section>

      {/* BAND 8: Gold Coast Industries & Built to Be Found */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 nexus-card p-6 sm:p-8 rounded-3xl space-y-4">
            <div className="space-y-2">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Sector Solutions</span>
              </div>
              <h2 className="text-2xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Custom Software for Gold Coast Industries
              </h2>
              <p className="text-sm text-[#8E9EB5]">
                Every industry has its own way of working. Here are some of the problems custom software can solve:
              </p>
            </div>
            <div className="border-t border-white/10 divide-y divide-white/10">
              {industryRows.map((row) => (
                <div
                  key={row.industry}
                  className="py-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 text-sm"
                >
                  <span className="font-bold text-white font-['Outfit'] sm:w-32 shrink-0">
                    {row.industry}
                  </span>
                  <span className="text-[#8E9EB5]">{row.desc}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-[#8E9EB5]">
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className={inlineLinkClass}
              >
                See all the industries we work with.
              </button>
            </p>
          </div>

          <div className="lg:col-span-6 nexus-card p-6 sm:p-8 rounded-3xl space-y-4">
            <div className="space-y-2">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Connected Visibility</span>
              </div>
              <h2 className="text-2xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Software and Websites Built to Be Found
              </h2>
              <p className="text-sm text-[#8E9EB5] leading-relaxed">
                A customer portal, booking system or web app only pays off if people can find it and use it. Because we also handle search and marketing, we build every customer-facing project with visibility in mind: fast load times, clean code, mobile-friendly layouts and a clear page structure.
              </p>
            </div>
            <div className="border-t border-white/10 divide-y divide-white/10 text-sm">
              <div className="py-3 space-y-1">
                <div className="font-bold text-white font-['Outfit']">SEO and local search:</div>
                <div className="text-[#8E9EB5]">
                  <button type="button" onClick={() => onNavigate('seo')} className={inlineLinkClass}>
                    SEO Gold Coast
                  </button>
                  ,{' '}
                  <button type="button" onClick={() => onNavigate('local-seo')} className={inlineLinkClass}>
                    local SEO
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('google-business-profile')}
                    className={inlineLinkClass}
                  >
                    Google Business Profile optimisation
                  </button>{' '}
                  to help customers find you on Google Search and Maps
                </div>
              </div>
              <div className="py-3 space-y-1">
                <div className="font-bold text-white font-['Outfit']">AI search (AEO and GEO):</div>
                <div className="text-[#8E9EB5]">
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-search-optimisation')}
                    className={inlineLinkClass}
                  >
                    AI search optimisation
                  </button>{' '}
                  to help your business appear in Google AI Overviews, ChatGPT and other AI answer engines
                </div>
              </div>
              <div className="py-3 space-y-1">
                <div className="font-bold text-white font-['Outfit']">Performance:</div>
                <div className="text-[#8E9EB5]">
                  <button
                    type="button"
                    onClick={() => onNavigate('website-speed-optimisation')}
                    className={inlineLinkClass}
                  >
                    website speed optimisation
                  </button>{' '}
                  so pages and apps load quickly on mobile
                </div>
              </div>
              <div className="py-3 space-y-1">
                <div className="font-bold text-white font-['Outfit']">Websites:</div>
                <div className="text-[#8E9EB5]">
                  <button
                    type="button"
                    onClick={() => onNavigate('website-design')}
                    className={inlineLinkClass}
                  >
                    website design Gold Coast
                  </button>
                  ,{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('small-business-website-design')}
                    className={inlineLinkClass}
                  >
                    small business website design
                  </button>
                  ,{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('website-redesign')}
                    className={inlineLinkClass}
                  >
                    website redesign
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ecommerce-website-design')}
                    className={inlineLinkClass}
                  >
                    E-commerce website design
                  </button>
                </div>
              </div>
              <div className="py-3 space-y-1">
                <div className="font-bold text-white font-['Outfit']">Marketing:</div>
                <div className="text-[#8E9EB5]">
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
                  </button>{' '}
                  to bring the right customers to your door
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 9: FAQs (Spacious 1-Col Accordion) */}
      <section id="custom-software-faqs" className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-3">
          <div className="nexus-pill mx-auto">
            <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Custom Software Development FAQs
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
      </section>

      {/* BAND 10: Closing CTA */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-8 sm:p-12 lg:p-16 rounded-3xl border border-[#38BDF8]/35 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit']">
            Ready to Build Software That Fits Your Business?
          </h2>
          <p className="text-sm sm:text-base text-[#8E9EB5] max-w-2xl mx-auto leading-relaxed">
            Tell us what&apos;s slowing your business down. We&apos;ll recommend the simplest way to fix it, whether that&apos;s custom software, an integration with tools you already use or AI automation, and give you a free quote.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenEstimator}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30 transition-all duration-200 whitespace-nowrap"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="tel:0485921955"
              className="px-5 py-3 rounded-xl bg-[#0D162C] hover:bg-[#121E3C] border border-[#1E3A8A] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-200 hover:border-[#38BDF8] whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#38BDF8]" />
              <span>Call 0485 921 955</span>
            </a>

            <a
              href="mailto:admin@chinedigital.com.au"
              className="px-5 py-3 rounded-xl bg-[#0D162C] hover:bg-[#121E3C] border border-[#1E3A8A] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-200 hover:border-[#38BDF8] whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-[#38BDF8]" />
              <span>Email admin@chinedigital.com.au</span>
            </a>
          </div>
        </div>
      </section>

      {/* BAND 11: Related Software Development Services */}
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
              .filter((s) => s.slug !== 'custom-software-development')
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
