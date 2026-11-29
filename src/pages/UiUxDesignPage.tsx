import React, { useState } from 'react';
import {
  Accessibility,
  ArrowRight,
  Compass,
  Cpu,
  Dumbbell,
  ExternalLink,
  Gauge,
  Globe,
  HardHat,
  HeartPulse,
  Home,
  Layers,
  LayoutTemplate,
  Mail,
  Minus,
  Palette,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Target,
  Truck,
  UtensilsCrossed,
  Wrench,
} from 'lucide-react';
import { PageRoute } from '../types';
import uiuxHeroImg from '../assets/images/uiux_design_hero_1795092863823.webp';
import uiuxStudioImg from '../assets/images/uiux_wireframe_prototype_1795092833014.webp';
import uiuxGridBgImg from '../assets/images/uiux_accessibility_bg_1795092838003.webp';
import goldCoastBgImg from '../assets/images/sb_goldcoast_studio_bg_1795092015111.webp';

interface UiUxDesignPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx (max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8)
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';
const QUOTE_URL = 'https://chinedigital.com.au/get-a-quote/';

export const UiUxDesignPage: React.FC<UiUxDesignPageProps> = ({
  onNavigate,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [studioImgFailed, setStudioImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const inlineLinkClass =
    'text-[#38BDF8] hover:text-[#18C8FF] underline decoration-[#38BDF8]/40 hover:decoration-[#18C8FF] underline-offset-4 font-semibold cursor-pointer inline transition-colors';
  const extLinkClass =
    'text-[#38BDF8] hover:text-[#18C8FF] underline decoration-[#38BDF8]/40 hover:decoration-[#18C8FF] underline-offset-4 font-medium inline-flex items-baseline gap-1 transition-colors';

  const uiUxServices: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    titleWhite: string;
    titleAccent: string;
    spanClass: string;
    featured?: boolean;
    content: React.ReactNode;
  }[] = [
    {
      number: '01',
      icon: LayoutTemplate,
      titleWhite: 'Website UX Design ',
      titleAccent: 'and Redesign',
      spanClass: 'lg:col-span-6',
      featured: true,
      content: (
        <>
          For new websites and{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-redesign')}
            className={inlineLinkClass}
          >
            website redesigns
          </button>
          , we plan sitemaps, page layouts and calls to action around how your customers actually search and decide. This suits{' '}
          <button
            type="button"
            onClick={() => onNavigate('small-business-website-design')}
            className={inlineLinkClass}
          >
            small business websites
          </button>
          , service businesses and growing brands.
        </>
      ),
    },
    {
      number: '02',
      icon: Cpu,
      titleWhite: 'Web App and Software ',
      titleAccent: 'Interface Design',
      spanClass: 'lg:col-span-6',
      featured: true,
      content: (
        <>
          Dashboards, customer portals and internal tools need clear, efficient interfaces. We design screens for{' '}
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
            onClick={() => onNavigate('crm-software-development')}
            className={inlineLinkClass}
          >
            CRM software
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('saas-development')}
            className={inlineLinkClass}
          >
            SaaS platforms
          </button>{' '}
          so your team and customers get tasks done with fewer clicks.
        </>
      ),
    },
    {
      number: '03',
      icon: Smartphone,
      titleWhite: 'Mobile App ',
      titleAccent: 'UI Design',
      spanClass: 'lg:col-span-4',
      content: (
        <>
          We design intuitive iOS and Android interfaces with thumb-friendly navigation, comfortable tap targets and consistent components, ready for{' '}
          <button
            type="button"
            onClick={() => onNavigate('mobile-app-development')}
            className={inlineLinkClass}
          >
            mobile app development
          </button>
          .
        </>
      ),
    },
    {
      number: '04',
      icon: ShoppingBag,
      titleWhite: 'E-commerce ',
      titleAccent: 'UX Design',
      spanClass: 'lg:col-span-4',
      content: (
        <>
          From product pages to checkout, we reduce friction in the buying journey for{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-website-design')}
            className={inlineLinkClass}
          >
            E-commerce websites
          </button>
          , including{' '}
          <button
            type="button"
            onClick={() => onNavigate('shopify-website-development')}
            className={inlineLinkClass}
          >
            Shopify stores
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-ecommerce-development')}
            className={inlineLinkClass}
          >
            custom E-commerce builds
          </button>
          .
        </>
      ),
    },
    {
      number: '05',
      icon: Target,
      titleWhite: 'Landing Pages ',
      titleAccent: 'and UX Audits',
      spanClass: 'lg:col-span-4',
      content: (
        <>
          We design focused, conversion-led{' '}
          <button
            type="button"
            onClick={() => onNavigate('landing-page-design')}
            className={inlineLinkClass}
          >
            landing pages
          </button>{' '}
          for campaigns. We also review existing websites to find usability issues, confusing journeys and accessibility gaps, then give you a clear, prioritised list of fixes.
        </>
      ),
    },
  ];

  const processSteps: {
    step: string;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      step: '01',
      title: 'Discover',
      desc: 'We learn about your business, customers, competitors and goals, and review your existing site and analytics.',
    },
    {
      step: '02',
      title: 'Plan the user journey',
      desc: 'We map key tasks, page structure and content priorities so every page has a clear purpose.',
    },
    {
      step: '03',
      title: 'Wireframe',
      desc: 'We create simple layouts to agree on structure before visual design begins.',
    },
    {
      step: '04',
      title: 'Design the interface',
      desc: 'We apply your brand to detailed, responsive designs for mobile, tablet and desktop.',
    },
    {
      step: '05',
      title: 'Prototype and review',
      desc: 'You click through an interactive prototype and give feedback before anything is built.',
    },
    {
      step: '06',
      title: 'Build and handover',
      desc: (
        <>
          Our developers build the approved design in{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className={inlineLinkClass}
          >
            WordPress
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('php-website-development')}
            className={inlineLinkClass}
          >
            PHP
          </button>{' '}
          or your chosen platform, then test it across devices.
        </>
      ),
    },
  ];

  const designPillars: {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      icon: Accessibility,
      title: 'Accessibility',
      desc: (
        <>
          layouts guided by the{' '}
          <a
            href="https://www.w3.org/TR/WCAG22/"
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>Web Content Accessibility Guidelines (WCAG) 2.2 Level AA</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>
          , the benchmark recommended by the{' '}
          <a
            href="https://humanrights.gov.au/our-work/disability-rights/world-wide-web-access-disability-discrimination-act-advisory-notes-ver-41"
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>Australian Human Rights Commission</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>
          , including colour contrast, readable text, keyboard navigation and descriptive labels.
        </>
      ),
    },
    {
      icon: Gauge,
      title: 'Performance',
      desc: (
        <>
          lightweight layouts and optimised images that support Core Web Vitals and our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-speed-optimisation')}
            className={inlineLinkClass}
          >
            website speed optimisation
          </button>{' '}
          service.
        </>
      ),
    },
    {
      icon: Search,
      title: 'Search structure',
      desc: (
        <>
          logical headings, a clear purpose for each page and internal links that work hand in hand with our{' '}
          <button
            type="button"
            onClick={() => onNavigate('seo')}
            className={inlineLinkClass}
          >
            SEO services
          </button>
          ,{' '}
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
          .
        </>
      ),
    },
  ];

  const whyChinePoints: {
    num: string;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      num: '01',
      title: 'Local and established',
      desc: (
        <>
          a Gold Coast-based digital agency helping businesses since 2017. Learn more{' '}
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className={inlineLinkClass}
          >
            about us
          </button>
          .
        </>
      ),
    },
    {
      num: '02',
      title: 'Website, app and software UX in one team',
      desc: (
        <>
          many agencies design websites only. We design and build websites, web apps, mobile apps and{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-software-development')}
            className={inlineLinkClass}
          >
            custom software
          </button>
          , so your customers get a consistent experience everywhere they meet your brand.
        </>
      ),
    },
    {
      num: '03',
      title: 'Design and development under one roof',
      desc: 'the team designing your interface works alongside the developers building it, so designs are practical to build and nothing is lost in handover.',
    },
    {
      num: '04',
      title: 'Built for growth',
      desc: (
        <>
          your new design connects with{' '}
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
            onClick={() => onNavigate('ai-automation')}
            className={inlineLinkClass}
          >
            AI automation
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-chatbot-development')}
            className={inlineLinkClass}
          >
            AI chatbots
          </button>{' '}
          when you&apos;re ready to scale.
        </>
      ),
    },
    {
      num: '05',
      title: 'Gold Coast first, Australia-wide',
      desc: 'we work with local businesses across the Gold Coast and with clients throughout Australia.',
    },
    {
      num: '06',
      title: 'Ongoing support',
      desc: (
        <>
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
            onClick={() => onNavigate('website-hosting')}
            className={inlineLinkClass}
          >
            website hosting
          </button>{' '}
          keep your site secure and performing after launch.
        </>
      ),
    },
  ];

  const industries = [
    { icon: Wrench, label: 'Tradies' },
    { icon: HardHat, label: 'Construction' },
    { icon: Sparkles, label: 'Cleaning' },
    { icon: HeartPulse, label: 'Healthcare' },
    { icon: UtensilsCrossed, label: 'Restaurants' },
    { icon: Home, label: 'Real estate' },
    { icon: Store, label: 'Retail' },
    { icon: Dumbbell, label: 'Fitness' },
    { icon: Compass, label: 'Tourism' },
    { icon: Truck, label: 'Removalists' },
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'What does a UI/UX designer do?',
      a: 'A UI/UX designer plans how a website or app works and how it looks. This includes understanding users, mapping customer journeys, creating wireframes and designing the final screens, buttons and layouts so people can complete tasks easily.',
    },
    {
      q: 'Why is UI/UX design important for my Gold Coast business?',
      a: 'Good UI/UX design makes it easier for local customers to find your services, trust your business and get in touch. A clear, mobile-friendly website also supports your SEO, because Google favours pages that are helpful and easy to use.',
    },
    {
      q: 'How long does a UI/UX design project take?',
      a: 'Timeframes depend on the size of the project. A landing page or UX audit is usually much quicker than a full website, web app or mobile app. We confirm a timeline after the discovery stage, once we understand your goals and scope.',
    },
    {
      q: 'How much does UI/UX design cost on the Gold Coast?',
      a: (
        <>
          The cost depends on the number of pages or screens, the level of research and testing, and whether you also need development. We provide a tailored quote for every project.{' '}
          <a
            href={QUOTE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>Request a free quote</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>{' '}
          to get started.
        </>
      ),
    },
    {
      q: 'Can you improve the UX of my existing website?',
      a: (
        <>
          Yes. We can audit your current website, identify usability and accessibility issues, and either recommend fixes or redesign key pages. If a bigger change is needed, our{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-redesign')}
            className={inlineLinkClass}
          >
            website redesign
          </button>{' '}
          service covers the full rebuild.
        </>
      ),
    },
    {
      q: 'Do you design and build the website as well?',
      a: 'Yes. Chine Digital handles both design and development, so the same team takes your project from wireframes to a live website or app. This keeps the final build true to the approved design.',
    },
    {
      q: 'Do you only work with Gold Coast businesses?',
      a: 'No. We are based on the Gold Coast and focus on local businesses, but we also provide UI/UX design services to businesses across Australia.',
    },
  ];

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. FUTURISTIC HERO WITH GRID BACKDROP & DUAL-COLOR SOLID HEADING
      ===================================================================== */}
      <section className="sb-photo-band relative pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden bg-[#050814]">
        <img
          src={uiuxGridBgImg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/82 via-[#050814]/72 to-[#060A17]"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08]">
                <span className="text-white">UI/UX Design Gold Coast </span>
                <span className="text-[#38BDF8]">
                  That Turns Visitors into Enquiries
                </span>
              </h1>

              <p className="text-base sm:text-lg text-white font-medium leading-relaxed">
                User-focused design for websites, web apps and mobile apps – planned, designed and built by one Gold Coast team since 2017.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href={QUOTE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 cursor-pointer transition-colors"
                >
                  <span>View Our Work</span>
                  <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
                </button>
              </div>

              <p className="pt-4 border-t border-white/10 text-xs sm:text-sm text-[#A8B3C7] leading-relaxed">
                Based on the Gold Coast, QLD · Serving businesses Australia-wide · Call{' '}
                <a
                  href="tel:0485921955"
                  className="text-[#38BDF8] hover:text-[#18C8FF] font-semibold underline decoration-[#38BDF8]/40 underline-offset-4 transition-colors"
                >
                  0485 921 955
                </a>
              </p>
            </div>

            {/* Right Visual Column — Bespoke Multi-Device UI/UX Showcase */}
            <div className="lg:col-span-6">
              <div className="php-float relative rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C]/80 p-2.5 shadow-[0_24px_70px_-18px_rgba(8,102,255,0.45)]">
                {!heroImgFailed ? (
                  <img
                    src={uiuxHeroImg}
                    alt="UI/UX Design Gold Coast That Turns Visitors into Enquiries"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center border border-white/10">
                    <Palette className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. GOLD COAST UI/UX DESIGN SERVICES FOR WEBSITES, WEB APPS AND MOBILE APPS
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!studioImgFailed ? (
                  <img
                    src={uiuxStudioImg}
                    alt="Gold Coast UI/UX Design Services for Websites, Web Apps and Mobile Apps"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setStudioImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Layers className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Gold Coast UI/UX Design Services </span>
                <span className="text-[#38BDF8]">
                  for Websites, Web Apps and Mobile Apps
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Chine Digital is a Gold Coast UI/UX design agency that plans, designs and builds user-friendly websites, web applications and mobile apps for small and medium-sized businesses. We combine user journey planning, wireframing, interface design, accessibility and SEO so your website or app is easy to use, easy to find and built to generate enquiries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. WHAT IS UI/UX DESIGN? & UI VS UX – WHAT'S THE DIFFERENCE?
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={`${SITE_CONTAINER} space-y-12`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">What Is </span>
              <span className="text-[#38BDF8]">UI/UX Design?</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              UI/UX design is the process of planning how a website or app works (user experience, or UX) and how it looks and responds on screen (user interface, or UI). Good UI/UX design helps people find what they need quickly, trust what they see and take the next step – whether that&apos;s calling your business, booking a service or completing a purchase.
            </p>
            <p className="text-sm sm:text-base text-white font-medium leading-relaxed">
              At Chine Digital, every layout, button and form we design has a job: making it easier for your customers to say yes.
            </p>
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-center leading-tight">
              <span className="text-white">UI vs UX – </span>
              <span className="text-[#38BDF8]">What&apos;s the Difference?</span>
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="nexus-card rounded-3xl p-8 flex flex-col items-center text-center space-y-4 border-t-2 border-t-[#38BDF8]">
                <div className="nexus-icon-box">
                  <Layers className="w-5 h-5 text-[#38BDF8]" />
                </div>
                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-xl">
                  <strong className="text-white">UX (user experience)</strong> covers structure and flow: page hierarchy, navigation, content order, forms and the path a customer takes to enquire or buy.
                </p>
              </div>

              <div className="nexus-card rounded-3xl p-8 flex flex-col items-center text-center space-y-4 border-t-2 border-t-[#0866FF]">
                <div className="nexus-icon-box">
                  <Palette className="w-5 h-5 text-[#38BDF8]" />
                </div>
                <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-xl">
                  <strong className="text-white">UI (user interface)</strong> covers the visual layer: typography, colour, spacing, buttons, icons and how each element behaves on mobile, tablet and desktop.
                </p>
              </div>
            </div>

            <div className="nexus-card-active rounded-2xl p-6 sm:p-7 border border-[#38BDF8]/35 text-center max-w-4xl mx-auto">
              <p className="text-sm sm:text-base text-white leading-relaxed">
                You need both. A beautiful interface with confusing navigation loses customers, and a logical structure with a dated look struggles to earn trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. OUR UI/UX DESIGN SERVICES ON THE GOLD COAST (CENTERED BENTO)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Our UI/UX Design Services </span>
              <span className="text-[#38BDF8]">on the Gold Coast</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              We offer UI/UX design as a standalone service or as part of a full{' '}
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
                onClick={() => onNavigate('website-development')}
                className={inlineLinkClass}
              >
                website development
              </button>{' '}
              project.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {uiUxServices.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.number}
                  className={`${service.spanClass} ${
                    service.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-7 sm:p-8 flex flex-col items-center justify-center text-center gap-5 relative overflow-hidden`}
                >
                  {service.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-[#38BDF8]"
                    />
                  )}

                  <span className="absolute top-6 right-7 font-mono text-xs font-semibold text-[#38BDF8]">
                    {service.number}
                  </span>

                  <div className="flex flex-col items-center space-y-4">
                    <div
                      className={
                        service.featured
                          ? 'nexus-icon-box nexus-icon-box-active'
                          : 'nexus-icon-box'
                      }
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>

                    <h3
                      className={`${
                        service.featured
                          ? 'text-xl sm:text-2xl'
                          : 'text-lg sm:text-xl'
                      } font-bold leading-snug`}
                    >
                      <span className="text-white">{service.titleWhite}</span>
                      <span className="text-[#38BDF8]">
                        {service.titleAccent}
                      </span>
                    </h3>

                    <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed max-w-xl mx-auto">
                      {service.content}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. OUR UI/UX DESIGN PROCESS (CENTERED 6-STAGE TIMELINE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Our UI/UX </span>
              <span className="text-[#38BDF8]">Design Process</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] bg-[#38BDF8]/40"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
              {processSteps.map((stage) => (
                <div
                  key={stage.step}
                  className="relative nexus-card rounded-2xl p-6 flex flex-col items-center text-center gap-4"
                >
                  <div className="relative z-10 w-10 h-10 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] text-white font-mono text-xs font-bold flex items-center justify-center shadow-md shadow-[#0866FF]/30">
                    {stage.step}
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      {stage.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A8B3C7] leading-relaxed">
                      {stage.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. ACCESSIBLE, FAST AND SEARCH-FRIENDLY BY DESIGN (BACKDROP BAND)
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={uiuxGridBgImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/88 via-[#050814]/78 to-[#050814]/92"
        />

        <div className={`${SITE_CONTAINER} relative z-10 space-y-10`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">Accessible, Fast and </span>
              <span className="text-[#38BDF8]">Search-Friendly by Design</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              Good UX supports good SEO. Google&apos;s guidance on{' '}
              <a
                href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
                target="_blank"
                rel="noopener noreferrer"
                className={extLinkClass}
              >
                <span>creating helpful, people-first content</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
              </a>{' '}
              and its{' '}
              <a
                href="https://developers.google.com/search/docs/appearance/page-experience"
                target="_blank"
                rel="noopener noreferrer"
                className={extLinkClass}
              >
                <span>page experience</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
              </a>{' '}
              advice both favour websites that are genuinely easy to use. Clear structure and useful content also make your pages easier for Google&apos;s AI-powered results to understand.
            </p>
            <p className="text-sm sm:text-base font-semibold text-white">
              We design every project with:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {designPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="nexus-card rounded-3xl p-7 sm:p-8 flex flex-col items-center text-center space-y-4 border-t-2 border-t-[#38BDF8]"
                >
                  <div className="nexus-icon-box nexus-icon-box-active">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. WHY GOLD COAST BUSINESSES CHOOSE CHINE DIGITAL
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">Why Gold Coast Businesses </span>
                <span className="text-[#38BDF8]">Choose Chine Digital</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
            </div>

            <div className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10">
              {whyChinePoints.map((pt) => (
                <div
                  key={pt.num}
                  className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                >
                  <div className="sm:col-span-2 font-mono text-sm font-semibold text-[#38BDF8]">
                    {pt.num}
                  </div>
                  <div className="sm:col-span-10 space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {pt.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                      {pt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. UI/UX DESIGN FOR EVERY INDUSTRY (GOLD COAST BACKDROP BAND)
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={goldCoastBgImg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/88 via-[#050814]/78 to-[#050814]/92"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="text-center space-y-4 max-w-4xl mx-auto mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              <span className="text-white">UI/UX Design for </span>
              <span className="text-[#38BDF8]">Every Industry</span>
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-[#38BDF8]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              We design user experiences for tradies, construction, cleaning, healthcare, restaurants, real estate, retail, fitness, tourism and removalist businesses. See all the{' '}
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className={inlineLinkClass}
              >
                industries we work with
              </button>
              , or browse our{' '}
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className={inlineLinkClass}
              >
                portfolio
              </button>{' '}
              and case studies.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {industries.map((ind) => {
              const Icon = ind.icon;
              return (
                <div
                  key={ind.label}
                  className="nexus-card rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0866FF]/20 border border-[#38BDF8]/35 flex items-center justify-center shrink-0 text-[#38BDF8]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-white leading-snug">
                    {ind.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. UI/UX DESIGN FAQS (ACCESSIBLE ACCORDION)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                <span className="text-white">UI/UX Design </span>
                <span className="text-[#38BDF8]">FAQs</span>
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-[#38BDF8]" />
              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Have another question? Visit our{' '}
                <a
                  href="https://chinedigital.com.au/faqs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>FAQs page</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>
                .
              </p>
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `uiux-faq-panel-${idx}`;
                const buttonId = `uiux-faq-btn-${idx}`;
                return (
                  <div
                    key={faq.q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'nexus-card-active border-[#38BDF8]/55'
                        : 'nexus-card border-white/10'
                    }`}
                  >
                    <h3 className="m-0">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-semibold text-white leading-snug">
                          {faq.q}
                        </span>
                        <span className="w-8 h-8 rounded-lg bg-[#060A17]/70 border border-white/10 flex items-center justify-center shrink-0 text-[#38BDF8]">
                          {isOpen ? (
                            <Minus className="w-4 h-4" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
                        </span>
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#A8B3C7] leading-relaxed border-t border-white/10"
                      >
                        <div className="pt-4">{faq.a}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. READY TO IMPROVE YOUR WEBSITE'S USER EXPERIENCE? (FINAL CTA)
      ===================================================================== */}
      <section className="pt-8 pb-4">
        <div className={SITE_CONTAINER}>
          <div className="sb-photo-band relative rounded-3xl overflow-hidden border border-[#38BDF8]/40 p-8 sm:p-12 lg:p-16 bg-[#050814]">
            <img
              src={uiuxGridBgImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/82 via-[#060A17]/80 to-[#050814]/92"
            />

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                <span className="text-white">
                  Ready to Improve Your Website&apos;s{' '}
                </span>
                <span className="text-[#38BDF8]">User Experience?</span>
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Whether you need a new design, a redesign or a UX review, our Gold Coast team can help. Tell us about your project and we&apos;ll recommend the right approach for your goals and budget.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <a
                  href={QUOTE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-[#0866FF]/30 transition-all"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
                </button>
              </div>

              <p className="text-sm text-[#A8B3C7] pt-1">
                Phone:{' '}
                <a
                  href="tel:0485921955"
                  className="text-[#38BDF8] hover:text-[#18C8FF] underline decoration-[#38BDF8]/40 underline-offset-4 font-semibold inline-flex items-center gap-1 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>0485 921 955</span>
                </a>{' '}
                · Email:{' '}
                <a
                  href="mailto:admin@chinedigital.com.au"
                  className="text-[#38BDF8] hover:text-[#18C8FF] underline decoration-[#38BDF8]/40 underline-offset-4 font-semibold inline-flex items-center gap-1 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>admin@chinedigital.com.au</span>
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
