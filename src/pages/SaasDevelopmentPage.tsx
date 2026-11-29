import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Cloud,
  ExternalLink,
  Layers,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { getServiceCategoryBySlug } from '../data/servicesCatalog';
import { PageRoute } from '../types';
import saasHeroPhoto from '../assets/images/saas_platform_hero_1795069340003.webp';
import saasSecurityPhoto from '../assets/images/saas_security_architecture_1795069370892.webp';
import saasGoldCoastPhoto from '../assets/images/saas_gold_coast_studio_1795069340523.webp';

interface SaasDevelopmentPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const SaasDevelopmentPage: React.FC<SaasDevelopmentPageProps> = ({
  onNavigate,
  onOpenEstimator,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [secImgFailed, setSecImgFailed] = useState(false);
  const [gcImgFailed, setGcImgFailed] = useState(false);

  const softwareCategory = getServiceCategoryBySlug('service-software');
  const siblingServices =
    softwareCategory?.subServices.filter((s) => s.slug !== 'saas-development') ??
    [];

  const inlineLinkClass =
    'text-[#38BDF8] hover:underline underline-offset-4 font-semibold cursor-pointer inline transition-colors';
  const extLinkClass =
    'text-[#38BDF8] hover:underline underline-offset-4 font-semibold inline-flex items-baseline gap-1 transition-colors';

  const coreWebFeatures = [
    'Secure sign-up, login and role-based user permissions',
    "Multi-tenant architecture, so each customer's data stays separate",
    'Subscription plans, free trials and recurring billing through trusted payment gateways',
    'Admin dashboards, reporting and usage analytics',
    'Customer portals, notifications and automated emails',
  ];

  const processStages = [
    {
      num: '01',
      title: 'Discovery and planning:',
      body: 'We workshop your idea, users, competitors and pricing model, then agree on MVP scope, timeline and budget in writing.',
    },
    {
      num: '02',
      title: 'UX design and prototyping:',
      body: 'We map user journeys and build clickable prototypes so you can test the experience before development begins.',
    },
    {
      num: '03',
      title: 'Agile development:',
      body: 'We build in short sprints and show you working features along the way, so you can give feedback early.',
    },
    {
      num: '04',
      title: 'Testing and security checks:',
      body: 'We test functionality, performance and security across devices and browsers before anything goes live.',
    },
    {
      num: '05',
      title: 'Launch:',
      body: 'We deploy your platform, connect analytics and publish your marketing website and landing pages.',
    },
    {
      num: '06',
      title: 'Support and growth:',
      body: 'We monitor performance, fix issues, release new features and use real user data to shape your product roadmap.',
    },
  ];

  const industryExamples = [
    {
      sector: 'Tradies and construction:',
      scope: 'quoting, job scheduling, site compliance and invoicing',
    },
    {
      sector: 'Cleaning and removalist businesses:',
      scope: 'online booking, instant quotes, staff rostering and route planning',
    },
    {
      sector: 'Healthcare and fitness:',
      scope: 'appointments, memberships, client portals and progress tracking',
    },
    {
      sector: 'Real estate:',
      scope: 'property management portals, tenant communication and reporting dashboards',
    },
    {
      sector: 'Tourism, restaurants and retail:',
      scope: 'bookings, loyalty programs, stock control and multi-location reporting',
    },
  ];

  const costFactors = [
    'The number and complexity of features in your MVP',
    'User roles, permissions and multi-tenant requirements',
    'Integrations with payment, accounting, CRM or other systems',
    'AI features, data processing and reporting needs',
    'Whether you need a companion mobile app',
    'Design, hosting and ongoing support requirements',
  ];

  const faqs = [
    {
      q: 'What is SaaS development?',
      a: 'SaaS development is the process of building cloud software that customers access online and pay for on a subscription. It covers planning, UX design, development, hosting, security and ongoing updates. Chine Digital provides SaaS development on the Gold Coast for startups and businesses across Australia.',
    },
    {
      q: 'How long does it take to build a SaaS MVP?',
      a: 'It depends on the features, integrations and design work involved. A focused MVP with only the core features is much quicker to build than a full platform. We confirm a realistic timeline in writing after a discovery session, and build in stages so you can launch and learn sooner.',
    },
    {
      q: 'How much does SaaS development cost on the Gold Coast?',
      a: 'The cost depends on your scope: features, user roles, integrations, AI functions, mobile apps and ongoing support. Instead of a generic price list, we give you an itemised proposal after discovery. Starting with an MVP keeps your first investment lower while you prove demand.',
    },
    {
      q: 'Is SaaS or custom software better for my business?',
      a: 'Choose SaaS if you plan to sell software to many customers on a subscription. Choose custom software if the system is only for your own team. Many businesses start with an internal tool and later turn it into a SaaS product, and we can help with both.',
    },
    {
      q: 'Can you add AI features to a SaaS platform?',
      a: 'Yes. We can add AI chatbots, AI agents, smart search, document summaries and workflow automation to new or existing SaaS products. We start with the tasks your users find slow or repetitive, then use AI where it clearly saves time.',
    },
    {
      q: 'What technologies do you use for SaaS development?',
      a: 'We build with PHP, HTML, CSS, JavaScript and modern web technologies, and choose the database, hosting and integrations to suit your product. Our focus is secure, maintainable code that can scale as your subscriber numbers grow.',
    },
    {
      q: 'How do you keep a SaaS platform secure?',
      a: 'We plan security from day one. We design against common risks such as those in the OWASP Top 10, use encrypted connections, secure authentication and role-based access, and set up regular backups. We also follow the Australian Privacy Principles when handling personal information.',
    },
    {
      q: 'Do you build SaaS for businesses outside the Gold Coast?',
      a: 'Yes. Our primary market is the Gold Coast, Queensland, but we build SaaS platforms for businesses across Australia. We meet Gold Coast clients in person where helpful and work with interstate clients online, with regular progress updates.',
    },
  ];

  return (
    <div className="pt-8 pb-16 relative z-10 space-y-12 sm:space-y-14">
      {/* 1. OPEN-CANVAS HERO + WHAT IS SAAS (BALANCED 2-COLUMN EDITORIAL SPREAD) */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left 7 Cols: H1, Lead, H2, All Intro Paragraphs, Primary & Secondary Buttons, Trust Line */}
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-2.5">
              <h1
                className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-white font-['Outfit'] tracking-tight leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                SaaS Development Gold Coast: Build, Launch and Grow Your
                Software Platform
              </h1>
              <p className="text-sm sm:text-base text-[#38BDF8] font-medium leading-relaxed">
                Local SaaS developers who plan, build, secure and market
                subscription software for Gold Coast businesses and startups
                across Australia.
              </p>
            </div>

            <div className="pt-2 space-y-3">
              <h2
                className="text-xl sm:text-2xl font-bold text-white font-['Outfit'] leading-snug"
                style={{ textWrap: 'balance' }}
              >
                Custom SaaS Application Development for Gold Coast Startups,
                SMEs and Growing Businesses
              </h2>
              <p className="text-xs sm:text-sm text-white/90 font-medium leading-relaxed">
                From the first idea to paying subscribers, Chine Digital gives
                you one Gold Coast team for SaaS product design, development, AI
                features, hosting and launch marketing.
              </p>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Bring your software idea to life with professional SaaS
                development on the Gold Coast from Chine Digital.
              </p>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                We help startups, entrepreneurs and established businesses plan,
                design and develop custom Software as a Service (SaaS)
                applications. Whether you want to introduce a subscription-based
                platform, develop cloud software for your industry or create an
                AI-powered business solution, we can help turn your requirements
                into a practical development strategy.
              </p>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Based on the Gold Coast, Queensland, Chine Digital combines
                custom software development, web technologies, user experience
                design and digital marketing expertise to support businesses
                throughout Australia.
              </p>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Our focus is on developing software that meets genuine business
                requirements, provides a reliable user experience and can evolve
                as customer needs change.
              </p>
              <p className="text-xs sm:text-sm text-white/90 font-medium leading-relaxed">
                Have a SaaS product idea? Discuss your requirements with our
                team and explore the most suitable development approach.
              </p>
            </div>

            <div className="pt-2 space-y-2.5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all duration-200 shadow-lg shadow-[#0866FF]/25 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Book a Free SaaS Consultation</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
                <a
                  href="tel:0485921955"
                  className="px-5 py-2.5 rounded-xl bg-[#0D162C] border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>Call 0485 921 955</span>
                </a>
              </div>

              <p className="text-xs text-[#8E9EB5] leading-relaxed">
                Gold Coast digital agency since 2017 · Custom software, web and
                mobile apps · SEO and AI search built in
              </p>
            </div>
          </div>

          {/* Right 5 Cols: Proportionally Sized Image + Open Editorial "What Is SaaS Development?" */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0D162C]/70 aspect-[16/10] max-h-[260px] w-full">
              {!heroImgFailed ? (
                <img
                  src={saasHeroPhoto}
                  alt="Custom cloud SaaS analytics and subscription platform engineering studio at Chine Digital Gold Coast"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0D162C] via-[#121E3C] to-[#060A17] flex flex-col items-center justify-center p-6 text-center space-y-2">
                  <Cloud className="w-10 h-10 text-[#38BDF8]" />
                  <span className="text-sm font-semibold text-white font-['Outfit']">
                    Cloud SaaS Architecture
                  </span>
                </div>
              )}
            </div>

            <div className="pt-5 border-t border-white/10 space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit'] leading-snug">
                What Is SaaS Development?
              </h2>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                SaaS (software as a service) development is the process of
                designing, building and running cloud-based software that
                customers use through a web browser or mobile app and pay for on
                a subscription. Instead of installing software on each computer,
                your users log in from anywhere, and every update reaches all of
                them at once.
              </p>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Chine Digital is a Gold Coast digital agency, established in
                2017, that plans, builds, secures and markets SaaS platforms. We
                work with founders turning an idea into a product, and with
                established businesses that want to turn an internal tool or
                service into recurring revenue. Our home market is the Gold
                Coast, Queensland, and we work with clients right across
                Australia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY CHOOSE CHINE DIGITAL (OPEN 3-COLUMN EDITORIAL STRIP — ZERO UNNECESSARY CARDS) */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/10 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-7">
            <h2
              className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Why Gold Coast Businesses Choose Chine Digital for SaaS
              Development
            </h2>
          </div>
          <p className="lg:col-span-5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
            A successful SaaS product needs more than code. It needs a clear
            business model, an interface people enjoy using, reliable hosting
            and a steady flow of new subscribers. We bring those pieces together
            in one local team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x md:divide-white/10 pt-2">
          <article className="md:pr-7 space-y-2">
            <div className="text-xs font-mono tabular-nums text-[#38BDF8]">
              01
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
              One Team From Idea to Launch
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Software projects often stall when developers, designers and
              marketers work in separate silos. At Chine Digital, the team that
              builds your platform can also design your marketing website, set
              up your SEO and plan your launch. That means fewer hand-offs,
              consistent branding and a product that is ready to sell on day
              one. Learn more about our{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-development')}
                className={inlineLinkClass}
              >
                website development on the Gold Coast
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('custom-software-development')}
                className={inlineLinkClass}
              >
                custom software development
              </button>{' '}
              services.
            </p>
          </article>

          <article className="md:px-7 space-y-2">
            <div className="text-xs font-mono tabular-nums text-[#38BDF8]">
              02
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
              Local, Accessible and Australian-Focused
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We are based on the Gold Coast and work in Australian business
              hours, so you can speak directly with the people building your
              product without overnight delays. We design with Australian
              customers in mind, from GST-inclusive pricing and local payment
              options to your privacy obligations under the Privacy Act.{' '}
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className={inlineLinkClass}
              >
                Meet the team behind Chine Digital
              </button>
              .
            </p>
          </article>

          <article className="md:pl-7 space-y-2">
            <div className="text-xs font-mono tabular-nums text-[#38BDF8]">
              03
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
              AI Built In Where It Adds Real Value
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Today&apos;s SaaS users expect smart features. We design and
              integrate AI capabilities such as in-app assistants, automated
              workflows, intelligent search and data summaries, drawing on our{' '}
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
              services. We only add AI where it saves your users time or
              improves their results.
            </p>
          </article>
        </div>
      </section>

      {/* 3. OUR SAAS DEVELOPMENT SERVICES (PURPOSEFUL BENTO CARDS FOR 7 MODULAR OFFERINGS) */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/10 space-y-5">
        <div className="space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">
            Our SaaS Development Services
          </h2>
          <p className="text-xs sm:text-sm text-[#8E9EB5] max-w-2xl leading-relaxed">
            Whether you need a minimum viable product (MVP) to test the market
            or a complete platform ready to scale, our SaaS development services
            cover every stage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 nexus-card rounded-2xl p-6 space-y-2.5">
            <div className="text-xs font-mono tabular-nums text-[#38BDF8]">
              01
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              SaaS Discovery and MVP Development
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We start by defining your target users, the core problem your
              software solves and the smallest set of features needed to prove
              demand. Building an MVP first lets you validate your idea with
              real customers before investing in every feature. This reduces
              risk and gets you to market sooner.
            </p>
          </div>

          <div className="lg:col-span-7 nexus-card rounded-2xl p-6 space-y-3">
            <div className="space-y-2">
              <div className="text-xs font-mono tabular-nums text-[#38BDF8]">
                02
              </div>
              <h3 className="text-lg font-bold text-white font-['Outfit']">
                Custom SaaS Web Application Development
              </h3>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Our developers build secure, scalable web applications using
                PHP, HTML, CSS, JavaScript and modern web technologies. Core
                SaaS features we build include:
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 pt-0.5">
              {coreWebFeatures.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs sm:text-sm text-white/90 leading-snug"
                >
                  <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4 nexus-card rounded-2xl p-6 space-y-2.5">
            <div className="text-xs font-mono tabular-nums text-[#38BDF8]">
              03
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              SaaS UI/UX Design
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Users decide quickly whether new software is worth their time. Our{' '}
              <button
                type="button"
                onClick={() => onNavigate('ui-ux-design')}
                className={inlineLinkClass}
              >
                UI/UX design
              </button>{' '}
              process maps user journeys, creates interactive prototypes and
              refines onboarding so customers reach that first &ldquo;this is
              useful&rdquo; moment fast. We follow the{' '}
              <a
                href="https://www.w3.org/TR/WCAG22/"
                target="_blank"
                rel="noopener noreferrer"
                className={extLinkClass}
              >
                <span>W3C&apos;s WCAG 2.2 accessibility guidelines</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>{' '}
              so your platform works for more people.
            </p>
          </div>

          <div className="lg:col-span-4 nexus-card rounded-2xl p-6 space-y-2.5">
            <div className="text-xs font-mono tabular-nums text-[#38BDF8]">
              04
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              API Integrations and CRM Connections
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              SaaS platforms rarely work alone. Through{' '}
              <button
                type="button"
                onClick={() => onNavigate('api-integration')}
                className={inlineLinkClass}
              >
                API integration
              </button>
              , we connect your software to the tools your customers already
              use, including accounting, payment, CRM, email marketing and
              booking systems. If customer management sits at the heart of your
              product, our{' '}
              <button
                type="button"
                onClick={() => onNavigate('crm-software-development')}
                className={inlineLinkClass}
              >
                CRM software development
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('business-management-software')}
                className={inlineLinkClass}
              >
                business management software
              </button>{' '}
              services help you get it right.
            </p>
          </div>

          <div className="lg:col-span-4 nexus-card rounded-2xl p-6 space-y-2.5">
            <div className="text-xs font-mono tabular-nums text-[#38BDF8]">
              05
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              AI Agents, Chatbots and Workflow Automation
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Give your users an edge with an{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-chatbot-development')}
                className={inlineLinkClass}
              >
                AI chatbot
              </button>{' '}
              for in-app support,{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-agent-development')}
                className={inlineLinkClass}
              >
                AI agents
              </button>{' '}
              that complete multi-step tasks,{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-business-assistants')}
                className={inlineLinkClass}
              >
                AI business assistants
              </button>{' '}
              that answer questions from your data, and{' '}
              <button
                type="button"
                onClick={() => onNavigate('business-workflow-automation')}
                className={inlineLinkClass}
              >
                business workflow automation
              </button>{' '}
              that removes repetitive admin.
            </p>
          </div>

          <div className="lg:col-span-6 nexus-card rounded-2xl p-6 space-y-2.5">
            <div className="text-xs font-mono tabular-nums text-[#38BDF8]">
              06
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              Mobile Apps for Your SaaS Platform
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Many SaaS products need a companion app for staff in the field or
              customers on the go. Our{' '}
              <button
                type="button"
                onClick={() => onNavigate('mobile-app-development')}
                className={inlineLinkClass}
              >
                mobile app development
              </button>{' '}
              team builds iOS and Android apps that share the same secure back
              end as your web platform.
            </p>
          </div>

          <div className="lg:col-span-6 nexus-card rounded-2xl p-6 space-y-2.5">
            <div className="text-xs font-mono tabular-nums text-[#38BDF8]">
              07
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              Hosting, Maintenance and Ongoing Support
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              After launch, your platform needs reliable infrastructure, regular
              updates and fast load times. We support your SaaS with{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-hosting')}
                className={inlineLinkClass}
              >
                website hosting
              </button>
              ,{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-maintenance')}
                className={inlineLinkClass}
              >
                website maintenance
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-speed-optimisation')}
                className={inlineLinkClass}
              >
                speed optimisation
              </button>
              , so it stays secure, quick and available for your subscribers.
            </p>
          </div>
        </div>
      </section>

      {/* 4. OUR SAAS DEVELOPMENT PROCESS (OPEN 3x2 TIMELINE — ZERO BOXED CARDS) */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/10 space-y-5">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">
          Our SaaS Development Process
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
          {processStages.map((stage) => (
            <div
              key={stage.num}
              className="pt-4 border-t border-white/15 space-y-1.5"
            >
              <div className="text-xs font-mono tabular-nums font-semibold text-[#38BDF8]">
                {stage.num}
              </div>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                <strong className="text-white font-semibold">
                  {stage.title}
                </strong>{' '}
                {stage.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SECURITY, PRIVACY & COMPLIANCE (OPEN EDITORIAL SPLIT WITH PROPORTIONAL VISUAL) */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-3.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] leading-tight">
              Security, Privacy and Compliance From Day One
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Your customers trust your platform with their data, so security is
              part of every stage, not an afterthought. Our approach is guided
              by recognised standards and Australian government guidance,
              including:
            </p>

            <ul className="divide-y divide-white/10 border-t border-b border-white/10">
              <li className="py-2.5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                <a
                  href="https://owasp.org/www-project-top-ten/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>The OWASP Top 10</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                , the widely used list of critical web application security
                risks
              </li>
              <li className="py-2.5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                <a
                  href="https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>
                    The Australian Signals Directorate&apos;s Essential Eight
                  </span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>{' '}
                cyber security mitigation strategies
              </li>
              <li className="py-2.5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                <a
                  href="https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>The Australian Privacy Principles guidelines</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>{' '}
                from the Office of the Australian Information Commissioner
              </li>
            </ul>

            <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
              In practice, that means encrypted connections, secure password
              handling, role-based access, regular backups and careful handling
              of personal information.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0D162C]/70 aspect-[16/10] max-h-[260px] w-full">
              {!secImgFailed ? (
                <img
                  src={saasSecurityPhoto}
                  alt="Multi-tenant cloud security and privacy architecture for SaaS platforms"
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
      </section>

      {/* 6. GOLD COAST INDUSTRIES + LAUNCH MARKETING (OPEN 2-COLUMN SPLIT) */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-3.5">
            <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit'] leading-snug">
              SaaS Solutions for Gold Coast Industries
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Some of the strongest SaaS ideas come from business owners who
              know an industry&apos;s frustrations first-hand. Examples of
              platforms we can build include:
            </p>

            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              {industryExamples.map((row, idx) => (
                <div
                  key={row.sector}
                  className="py-2.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-2">
                    <span className="text-[11px] font-mono tabular-nums text-[#38BDF8]">
                      0{idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white">
                      {row.sector}
                    </span>
                  </div>
                  <div className="sm:col-span-7 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                    {row.scope}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer pt-1"
            >
              <span>See all the industries we work with.</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>

          <div className="lg:col-span-6 lg:pl-8 lg:border-l lg:border-white/10 space-y-3.5">
            <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit'] leading-snug">
              Launch Your SaaS With SEO, AI Search and Digital Marketing
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Great software still needs customers. As a full-service{' '}
              <button
                type="button"
                onClick={() => onNavigate('digital-marketing')}
                className={inlineLinkClass}
              >
                digital marketing agency on the Gold Coast
              </button>
              , we can plan your go-to-market alongside your build:
            </p>

            <ul className="space-y-2.5 pt-1">
              <li className="flex items-start gap-2.5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  A conversion-focused marketing site from our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('website-design')}
                    className={inlineLinkClass}
                  >
                    website design Gold Coast
                  </button>{' '}
                  team, plus{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('landing-page-design')}
                    className={inlineLinkClass}
                  >
                    landing pages
                  </button>{' '}
                  for free-trial and demo sign-ups
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  <button
                    type="button"
                    onClick={() => onNavigate('seo')}
                    className={inlineLinkClass}
                  >
                    SEO on the Gold Coast
                  </button>{' '}
                  and Australia-wide, so people searching for your solution find
                  you
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-search-optimisation')}
                    className={inlineLinkClass}
                  >
                    AI search optimisation
                  </button>{' '}
                  so your product is clearly described and easy to reference in
                  Google AI Overviews, AI Mode and AI assistants
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  <button
                    type="button"
                    onClick={() => onNavigate('google-ads')}
                    className={inlineLinkClass}
                  >
                    Pay-per-click advertising
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('social-media-marketing')}
                    className={inlineLinkClass}
                  >
                    social media marketing
                  </button>{' '}
                  to drive early sign-ups
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  <button
                    type="button"
                    onClick={() => onNavigate('local-seo')}
                    className={inlineLinkClass}
                  >
                    Local SEO
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('google-business-profile')}
                    className={inlineLinkClass}
                  >
                    Google Business Profile optimisation
                  </button>{' '}
                  if your SaaS serves a local market
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 7. COST FACTORS + GOLD COAST & AUSTRALIA COVERAGE */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/10 space-y-10">
        {/* Cost Factors — Open Editorial Grid with Clean Divider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit'] leading-snug">
              How Much Does SaaS Development Cost on the Gold Coast?
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              The cost of SaaS development depends on your scope. The main
              factors are:
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              After a discovery session, we provide a clear, itemised proposal
              for your MVP and a roadmap for later stages. That way you can
              launch sooner and invest further as your subscriber base grows.{' '}
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className={inlineLinkClass}
              >
                Request a free SaaS quote
              </button>
              .
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Request a free SaaS quote</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-4 py-2.5 rounded-xl bg-[#0D162C] border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Launch Scope Calculator
              </button>
            </div>
          </div>

          <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
            {costFactors.map((factor, idx) => (
              <li
                key={factor}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90 leading-snug py-2.5 border-b border-white/10"
              >
                <span className="text-[11px] font-mono tabular-nums text-[#38BDF8] mt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <span>{factor}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Gold Coast & Australia Coverage + Proportional Studio Photo */}
        <div className="pt-8 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0D162C]/70 aspect-[16/10] max-h-[250px] w-full">
              {!gcImgFailed ? (
                <img
                  src={saasGoldCoastPhoto}
                  alt="Chine Digital SaaS engineering team studio on the Gold Coast Queensland"
                  referrerPolicy="no-referrer"
                  onError={() => setGcImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#0D162C]">
                  <MapPin className="w-10 h-10 text-[#38BDF8]" />
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-3.5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] leading-tight">
              SaaS Developers Serving the Gold Coast and Australia
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We work with businesses across the Gold Coast, including
              Southport, Surfers Paradise, Broadbeach, Robina, Burleigh Heads,
              Varsity Lakes, Carrara, Nerang, Helensvale, Coomera and
              Coolangatta. We also build SaaS platforms for clients in Brisbane,
              Northern NSW and across Australia, meeting in person on the Gold
              Coast or online.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Want to see what we do? Browse our{' '}
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className={inlineLinkClass}
              >
                portfolio and case studies
              </button>
              , or read practical guides on our{' '}
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className={inlineLinkClass}
              >
                blog
              </button>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all duration-200 shadow-lg shadow-[#0866FF]/25 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Book a Free SaaS Consultation</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <a
                href="tel:0485921955"
                className="px-5 py-2.5 rounded-xl bg-[#0D162C] border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                <span>Call 0485 921 955</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FREQUENTLY ASKED QUESTIONS (ALL 8 VISIBLE IMMEDIATELY IN COMPACT 2-COLUMN EDITORIAL GRID) */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/10 space-y-6">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">
          SaaS Development Gold Coast: Frequently Asked Questions
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6 border-t border-white/10 pt-6">
          {faqs.map((faq) => (
            <article
              key={faq.q}
              className="pb-5 border-b border-white/10 space-y-2"
            >
              <h3 className="text-sm sm:text-base font-bold text-white font-['Outfit'] leading-snug">
                {faq.q}
              </h3>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                {faq.a}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 9. RELATED SOFTWARE DEVELOPMENT SERVICES STRIP */}
      {siblingServices.length > 0 && (
        <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/10 space-y-4">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {siblingServices.map((sib) => (
              <button
                key={sib.slug}
                type="button"
                onClick={() => onNavigate(sib.slug)}
                className="p-4 rounded-xl bg-[#0D162C]/80 border border-white/10 hover:border-[#38BDF8]/55 text-left transition-colors cursor-pointer group flex items-center justify-between gap-3"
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
        </section>
      )}
    </div>
  );
};
