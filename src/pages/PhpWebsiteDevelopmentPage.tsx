import React, { useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import {
  ArrowRight,
  Code2,
  Compass,
  Cpu,
  Database,
  Dumbbell,
  ExternalLink,
  Globe,
  HardHat,
  HeartPulse,
  Home,
  Layers,
  Lock,
  Mail,
  Map,
  Minus,
  PenTool,
  Phone,
  Plug,
  Plus,
  RefreshCw,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Sparkles,
  Store,
  TrendingUp,
  Truck,
  UtensilsCrossed,
  Wallet,
  Wrench,
} from 'lucide-react';
import { PageRoute } from '../types';
import { Spatial3DStage } from '../components/Spatial3DStage';
import {
  IllustrativeMarketingStudio,
  PhpArchitectureInteractive,
  PhpCodeStudioWidget,
  SecurityLayersStrip,
} from '../components/PhpCreativeVisuals';

// 10 Bespoke Generated Creative-Technology Visuals + Gold Coast Imagery
import visual01Hero from '../assets/images/php_development_hero_1795088094995.webp';
import visual02ArchitectureFlow from '../assets/images/php_custom_webapp_workspace_1795088093776.webp';
import visual03DevStudio from '../assets/images/wdv_custom_code_hero_1795169807571.webp';
import visual04LaravelApp from '../assets/images/service_work_software_apps_1795758141407.webp';
import visual05CmsStudio from '../assets/images/wp_seo_cms_studio_1795172356819.webp';
import visual06Ecommerce from '../assets/images/wdv_ecommerce_conversion_1795169810892.webp';
import visual07ApiMesh from '../assets/images/api_integration_hero_systems_1794897582496.webp';
import visual08SecurityCloud from '../assets/images/php_security_database_arch_1795088092274.webp';
import visual09DigitalMarketing from '../assets/images/service_work_seo_marketing_1795758142652.webp';
import visual10DevWorkflow from '../assets/images/digital_services_software_craft_1794825795527.webp';
import goldCoastImg from '../assets/images/php_ct_development_studio_1795672776234.webp';
import service03LaravelFrameworkImg from '../assets/images/saas_platform_hero_1795069340003.webp';
import service07LegacyMigrationImg from '../assets/images/wdr_redesign_hero_1795170928704.webp';
import hostingSecurityImg from '../assets/images/hosting_security_performance_1795409490324.webp';
import portfolioAbundantHotWaterImg from '../assets/images/portfolio_abundanthotwater.webp';
import portfolioDougsFencingImg from '../assets/images/portfolio_dougsfencing.webp';

interface PhpWebsiteDevelopmentPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx line 189 (max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8)
const SITE_CONTAINER = 'max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8';
const QUOTE_URL = 'https://chinedigital.com.au/get-a-quote/';

interface ResilientVisualProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon: React.ComponentType<{ className?: string }>;
  fallbackTitle: string;
  loading?: 'eager' | 'lazy';
}

const ResilientVisual: React.FC<ResilientVisualProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackIcon: FallbackIcon,
  fallbackTitle,
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full min-h-[220px] bg-gradient-to-br from-[#0B1020] via-[#101827] to-[#151E30] flex flex-col items-center justify-center gap-3 p-6 text-center">
        <FallbackIcon className="w-10 h-10 text-[#20D5FF]" />
        <span className="text-xs font-medium text-[#AAB5C7]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const PhpWebsiteDevelopmentPage: React.FC<PhpWebsiteDevelopmentPageProps> = ({
  onNavigate,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeProcessIndex, setActiveProcessIndex] = useState<number>(0);

  const inlineLinkClass =
    'text-[#20D5FF] hover:text-[#BDD9FF] underline decoration-[#20D5FF]/45 hover:decoration-[#BDD9FF] underline-offset-4 font-semibold cursor-pointer inline transition-colors';
  const extLinkClass =
    'text-[#20D5FF] hover:text-[#BDD9FF] underline decoration-[#20D5FF]/45 hover:decoration-[#BDD9FF] underline-offset-4 font-medium inline-flex items-baseline gap-1 transition-colors';

  const whyPhpReasons = [
    {
      num: '01',
      icon: Sliders,
      accent: '#367BFF',
      title: 'Flexible',
      desc: 'build exactly the features you need, from simple enquiry forms to complete web applications.',
    },
    {
      num: '02',
      icon: Wallet,
      accent: '#20D5B5',
      title: 'Cost-effective',
      desc: 'PHP is open source, has no licence fees and runs on most Australian hosting.',
    },
    {
      num: '03',
      icon: TrendingUp,
      accent: '#8055F6',
      title: 'Scalable',
      desc: 'frameworks such as Laravel support everything from small business sites to complex platforms.',
    },
    {
      num: '04',
      icon: Wrench,
      accent: '#20D5FF',
      title: 'Easy to support',
      desc: 'a large global developer community means you’re not locked in to a single vendor.',
    },
    {
      num: '05',
      icon: Search,
      accent: '#FFB547',
      title: 'Search-friendly',
      desc: 'server-rendered pages are easy for Google to crawl and index.',
    },
  ];

  const whyChineDigitalPoints: {
    num: string;
    accent: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      num: '01',
      accent: '#367BFF',
      icon: Globe,
      title: 'Gold Coast-based since 2017',
      desc: (
        <>
          a local agency you can speak with directly. Learn more{' '}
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
      accent: '#20D5FF',
      icon: Layers,
      title: 'One team, end to end',
      desc: 'website design, PHP development, hosting, SEO, AI solutions and automation under one roof.',
    },
    {
      num: '03',
      accent: '#ED63CB',
      icon: Search,
      title: 'Built for search from day one',
      desc: (
        <>
          clean code, fast pages, mobile-friendly layouts and structured data, ready for{' '}
          <button
            type="button"
            onClick={() => onNavigate('seo')}
            className={inlineLinkClass}
          >
            SEO Gold Coast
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
    {
      num: '04',
      accent: '#B56BFF',
      icon: Cpu,
      title: 'More than a website',
      desc: (
        <>
          extend your platform with{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-automation')}
            className={inlineLinkClass}
          >
            AI automation
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-workflow-automation')}
            className={inlineLinkClass}
          >
            business workflow automation
          </button>{' '}
          or{' '}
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
      num: '05',
      accent: '#20D5B5',
      icon: ShieldCheck,
      title: 'A clear process',
      desc: 'defined scope, a written quote and regular progress updates.',
    },
  ];

  const processSteps: {
    step: string;
    icon: React.ComponentType<{ className?: string }>;
    accent: string;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      step: '01',
      icon: Compass,
      accent: '#367BFF',
      title: 'Discovery',
      desc: 'we learn about your business, customers, goals and existing systems.',
    },
    {
      step: '02',
      icon: Map,
      accent: '#20D5FF',
      title: 'Planning and scope',
      desc: 'we map features, integrations and the right PHP framework, then provide a written quote.',
    },
    {
      step: '03',
      icon: PenTool,
      accent: '#8055F6',
      title: 'Design',
      desc: (
        <>
          wireframes and{' '}
          <button
            type="button"
            onClick={() => onNavigate('ui-ux-design')}
            className={inlineLinkClass}
          >
            UI/UX design
          </button>{' '}
          focused on usability and enquiries.
        </>
      ),
    },
    {
      step: '04',
      icon: Code2,
      accent: '#B56BFF',
      title: 'Development',
      desc: 'clean, documented PHP code on a supported PHP version, managed with version control.',
    },
    {
      step: '05',
      icon: ShieldCheck,
      accent: '#20D5B5',
      title: 'Testing',
      desc: 'we check functionality, security, speed and cross-device behaviour before launch.',
    },
    {
      step: '06',
      icon: Rocket,
      accent: '#FFB547',
      title: 'Launch and support',
      desc: 'deployment, Google Search Console set-up and ongoing maintenance.',
    },
  ];

  const industries = [
    { icon: Wrench, label: 'Tradies', accent: '#367BFF' },
    { icon: HardHat, label: 'Construction', accent: '#FFB547' },
    { icon: Sparkles, label: 'Cleaning', accent: '#20D5FF' },
    { icon: HeartPulse, label: 'Healthcare', accent: '#20D5B5' },
    { icon: UtensilsCrossed, label: 'Restaurants', accent: '#ED63CB' },
    { icon: Home, label: 'Real estate', accent: '#8055F6' },
    { icon: Store, label: 'Retail', accent: '#B56BFF' },
    { icon: Dumbbell, label: 'Fitness', accent: '#20D5FF' },
    { icon: Compass, label: 'Tourism', accent: '#367BFF' },
    { icon: Truck, label: 'Removalists', accent: '#FFB547' },
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'How much does PHP website development cost on the Gold Coast?',
      a: 'The cost depends on the number of pages, custom features, integrations and design requirements. A simple custom PHP website costs less than a web application with user accounts and third-party integrations. Chine Digital provides a free, written quote once we understand your project scope.',
    },
    {
      q: 'How long does it take to build a custom PHP website?',
      a: 'Timelines depend on scope. A straightforward business website usually takes a few weeks, while complex web applications can take several months. We confirm the timeline in your written quote before work begins.',
    },
    {
      q: 'Is PHP still a good choice for business websites?',
      a: (
        <>
          Yes. PHP is actively maintained, with PHP 8.4 and 8.5 in active support according to{' '}
          <a
            href="https://www.php.net/supported-versions.php"
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>php.net</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>
          , and it is the most widely used server-side language on the web. Modern frameworks such as Laravel keep PHP development fast, secure and maintainable.
        </>
      ),
    },
    {
      q: 'What is the difference between PHP and WordPress?',
      a: 'PHP is a programming language. WordPress is a content management system written in PHP. We can build a fully custom PHP website or customise WordPress with bespoke PHP themes and plugins, whichever best suits your goals and budget.',
    },
    {
      q: 'Can you upgrade or fix my existing PHP website?',
      a: 'Yes. We audit legacy PHP code, fix bugs, upgrade sites to a supported PHP version, improve speed and security, and migrate hosting where needed.',
    },
    {
      q: 'Do you only work with Gold Coast businesses?',
      a: 'No. We’re based on the Gold Coast and focus on local businesses, but we also provide PHP website development for clients Australia-wide.',
    },
    {
      q: 'Will my PHP website be SEO-friendly?',
      a: (
        <>
          Yes. We build with clean URLs, fast-loading pages, mobile-responsive design, a logical heading structure and schema markup. We can also support your growth with ongoing{' '}
          <button
            type="button"
            onClick={() => onNavigate('digital-marketing')}
            className={inlineLinkClass}
          >
            digital marketing
          </button>
          . Have more questions? Visit our{' '}
          <a
            href="https://chinedigital.com.au/faqs/"
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>FAQs</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>
          .
        </>
      ),
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="php-page-typography php-ct-canvas relative z-10 overflow-x-clip pb-20 sm:pb-24">
        {/* =====================================================================
            HERO — COLOURFUL CINEMATIC CREATIVE TECHNOLOGY BANNER (COMPOSITION A)
        ===================================================================== */}
        <section className="relative pt-10 sm:pt-14 lg:pt-16 pb-16 sm:pb-24 overflow-hidden">
          {/* Multicolour atmospheric light architecture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 56% 52% at 14% 12%, rgba(54, 123, 255, 0.24), transparent 68%), radial-gradient(ellipse 46% 48% at 86% 18%, rgba(128, 85, 246, 0.26), transparent 66%), radial-gradient(ellipse 42% 40% at 62% 82%, rgba(32, 213, 255, 0.16), transparent 70%), radial-gradient(ellipse 30% 34% at 92% 76%, rgba(237, 99, 203, 0.14), transparent 72%), radial-gradient(ellipse 26% 26% at 32% 88%, rgba(255, 181, 71, 0.09), transparent 72%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 php-ct-hero-grid opacity-55"
            style={{
              maskImage:
                'radial-gradient(ellipse 85% 75% at 50% 35%, #000 18%, transparent 82%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 85% 75% at 50% 35%, #000 18%, transparent 82%)',
            }}
          />

          <div className={`${SITE_CONTAINER} relative`}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Side — Verbatim Hero Content */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6 space-y-6"
              >
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-medium text-[#AAB5C7]">
                  <span className="text-[#20D5FF]">Gold Coast</span>
                  <span aria-hidden="true">·</span>
                  <span>PHP &amp; Laravel Engineering</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#B56BFF]">AI &amp; Digital Growth</span>
                </div>

                <h1 className="php-ct-hero-h1 text-[2.35rem] sm:text-5xl lg:text-[3.55rem] font-bold tracking-tight leading-[1.06]">
                  PHP Website Development Gold Coast
                </h1>

                <p className="text-base sm:text-lg text-[#F5F7FF] font-medium leading-relaxed max-w-xl">
                  Custom PHP websites and web applications that are secure, fast and built around the way your business works.
                </p>

                <p className="text-sm sm:text-base text-[#AAB5C7] leading-relaxed max-w-xl">
                  Chine Digital: Your One-Stop Solutions for All Business Digital Needs.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <a
                    href={QUOTE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="php-ct-cta-primary px-6 py-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
                  >
                    <span>Get a Free Quote</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>

                  <a
                    href="tel:0485921955"
                    className="px-6 py-3.5 rounded-xl bg-[#101827]/85 border border-[#367BFF]/40 hover:border-[#20D5FF] text-[#F5F7FF] text-sm font-semibold inline-flex items-center gap-2.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-4 h-4 text-[#20D5FF]" />
                    <span>Call 0485 921 955</span>
                  </a>
                </div>
              </motion.div>

              {/* Right Side — Visual 01: Premium 3D Technology Artwork */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-6"
              >
                <Spatial3DStage maxTilt={7} showPlinthShadow>
                  <div className="php-float relative rounded-2xl p-[1px] bg-gradient-to-br from-[#20D5FF]/55 via-[#8055F6]/45 to-[#ED63CB]/40 shadow-[0_32px_90px_-24px_rgba(54,123,255,0.45)]">
                    <div className="relative rounded-2xl overflow-hidden bg-[#070910]">
                      <ResilientVisual
                        src={visual01Hero}
                        alt="Cinematic 3D laptop displaying dark PHP code editor surrounded by Laravel architecture panels, SEO analytics dashboards, database structures and API connections"
                        fallbackIcon={Code2}
                        fallbackTitle="PHP Website Development Gold Coast"
                        loading="eager"
                        className="w-full aspect-[16/10] object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#070910]/35 via-transparent to-[#20D5FF]/10"
                      />
                    </div>
                  </div>
                </Spatial3DStage>
              </motion.div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 01 — CUSTOM PHP DEVELOPERS ON THE GOLD COAST (COMPOSITION B:
            EDITORIAL SPLIT + ASYMMETRIC LAYERED WORKSPACE COLLAGE)
        ===================================================================== */}
        <section className="py-16 sm:py-24 border-t border-white/10 relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#367BFF]/55 to-transparent"
          />

          <div className={SITE_CONTAINER}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left — Verbatim Editorial Copy + Interactive PHP Code Preview */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="lg:col-span-5 space-y-6"
              >
                <div className="space-y-4">
                  <div className="text-xs font-mono text-[#20D5FF]">
                    01 · Gold Coast Engineering Studio
                  </div>
                  <h2 className="php-ct-heading-primary text-3xl sm:text-4xl font-bold leading-tight">
                    Custom PHP Web Developers on the Gold Coast, Helping Local Businesses Since 2017
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#C5D0E4] leading-relaxed">
                  Chine Digital is a Gold Coast web design and digital technology agency, established in 2017. We build custom PHP websites, web applications and business systems for small businesses and growing companies across the Gold Coast, Queensland and Australia. Some businesses need more than a template can offer: online bookings tied to your workflow, a customer portal, quoting tools or a site that talks to your CRM. Custom PHP development gives you a website that fits your operations, so you don’t have to work around it.
                </p>

                {/* Supporting overlapping-feel detail preview on desktop/mobile */}
                <div className="pt-2">
                  <PhpCodeStudioWidget />
                </div>
              </motion.div>

              {/* Right — Asymmetric Multi-Image Studio Collage (Visual 03 + Visual 04 + Visual 07 detail) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.06 }}
                className="lg:col-span-7 space-y-5"
              >
                {/* Main Hero Studio Visual 03 */}
                <div className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#0B1020] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.9)]">
                  <ResilientVisual
                    src={visual03DevStudio}
                    alt="High-end software engineering workstation displaying dark PHP code editor, application interface layers and relational database connections"
                    fallbackIcon={Server}
                    fallbackTitle="Custom PHP Engineering Studio"
                    className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070910]/65 via-transparent to-transparent"
                  />
                </div>

                {/* Two Secondary Asymmetric Visuals with Controlled Layered Depth */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch">
                  <div className="sm:col-span-7 group relative rounded-2xl overflow-hidden border border-[#8055F6]/30 bg-[#101827]">
                    <ResilientVisual
                      src={visual04LaravelApp}
                      alt="3D isometric Laravel and PHP application architecture showing server modules, database cylinders and API pathways"
                      fallbackIcon={Layers}
                      fallbackTitle="Application Architecture"
                      className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="sm:col-span-5 group relative rounded-2xl overflow-hidden border border-[#20D5FF]/30 bg-[#101827] sm:-mt-8 shadow-[0_24px_55px_-16px_rgba(0,0,0,0.92)]">
                    <ResilientVisual
                      src={visual09DigitalMarketing}
                      alt="Colourful 3D digital marketing and SEO analytics interface layers with rising conversion curves"
                      fallbackIcon={TrendingUp}
                      fallbackTitle="SEO & Marketing Architecture"
                      className="w-full h-full min-h-[190px] object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 02 — WHAT IS PHP WEBSITE DEVELOPMENT? (COMPOSITION D:
            TECHNICAL EXPLANATORY ARCHITECTURE — VISUAL 02 + INTERACTIVE LAYERS)
        ===================================================================== */}
        <section className="py-16 sm:py-24 border-t border-white/10 bg-[#0B1020]/55 relative">
          <div className={SITE_CONTAINER}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-12">
              <div className="lg:col-span-5 space-y-3">
                <div className="text-xs font-mono text-[#B56BFF]">
                  02 · Server-Side Architecture
                </div>
                <h2 className="php-ct-heading-ai text-3xl sm:text-4xl font-bold leading-tight">
                  What Is PHP Website Development?
                </h2>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8 md:divide-x md:divide-white/10">
                <p className="text-sm sm:text-base text-[#C5D0E4] leading-relaxed">
                  PHP website development is the process of building websites and web applications using PHP, an open-source, server-side scripting language. PHP runs on the web server, connects to databases such as MySQL and generates pages dynamically. That makes it well suited to logins, enquiry forms, bookings, E-commerce, content management systems and custom business tools.
                </p>

                <p className="text-sm sm:text-base text-[#C5D0E4] leading-relaxed md:pl-8">
                  PHP is still the most widely used server-side language on the web.{' '}
                  <a
                    href="https://w3techs.com/technologies/details/pl-php"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={extLinkClass}
                  >
                    <span>W3Techs</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                  </a>{' '}
                  reports that PHP is used by 69.2% of websites whose server-side language it can identify (29 October 2026). PHP also powers WordPress and WooCommerce, which is why skilled PHP development matters even for “standard” business websites.
                </p>
              </div>
            </div>

            {/* Visual 02 — Browser -> PHP Server -> Database -> Dynamic Website */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="group relative rounded-2xl overflow-hidden border border-[#20D5FF]/25 bg-[#070910] shadow-[0_28px_72px_-24px_rgba(32,213,255,0.22)]">
                  <ResilientVisual
                    src={visual02ArchitectureFlow}
                    alt="Technical 3D illustration showing Browser connecting to PHP Server, MySQL Database and returning a Dynamic Website"
                    fallbackIcon={Database}
                    fallbackTitle="Browser → PHP Server → Database → Dynamic Website"
                    className="w-full aspect-[16/9] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  {/* Clean architectural pipeline legend below image */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10 bg-[#0B1020] border-t border-white/10">
                    {[
                      { step: '01', name: 'Browser Request', color: '#367BFF' },
                      { step: '02', name: 'PHP Server', color: '#20D5FF' },
                      { step: '03', name: 'MySQL Database', color: '#20D5B5' },
                      { step: '04', name: 'Dynamic Website', color: '#B56BFF' },
                    ].map((node) => (
                      <div key={node.step} className="px-4 py-3 flex items-center gap-2.5">
                        <span
                          className="font-mono text-xs font-semibold tabular-nums"
                          style={{ color: node.color }}
                        >
                          {node.step}
                        </span>
                        <span className="text-xs font-medium text-[#E2E8F0] truncate">
                          {node.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <PhpArchitectureInteractive />
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 03 — WHY DO GOLD COAST BUSINESSES CHOOSE PHP?
            (OPEN COLOUR-CODED EDITORIAL STRIP — NOT REPETITIVE BOXES)
        ===================================================================== */}
        <section className="py-16 sm:py-24 border-t border-white/10">
          <div className={SITE_CONTAINER}>
            <div className="max-w-3xl mb-12 space-y-3">
              <div className="text-xs font-mono text-[#20D5B5]">
                03 · Business Advantages
              </div>
              <h2 className="php-ct-heading-primary text-3xl sm:text-4xl font-bold leading-tight">
                Why Do Gold Coast Businesses Choose PHP?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-white/10 divide-y sm:divide-y-0 sm:gap-y-10 lg:divide-x lg:divide-white/10">
              {whyPhpReasons.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group relative pt-7 pb-6 lg:px-6 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-5 transition-colors"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 lg:left-6 lg:right-6 group-first:lg:left-0 group-last:lg:right-0 h-[2px] opacity-80 transition-opacity group-hover:opacity-100"
                      style={{
                        background: `linear-gradient(90deg, ${item.accent}, transparent)`,
                      }}
                    />

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div
                          className="w-10 h-10 rounded-xl bg-[#101827] border border-white/10 flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5"
                          style={{ color: item.accent }}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span
                          className="font-mono text-xs font-semibold tabular-nums"
                          style={{ color: item.accent }}
                        >
                          {item.num}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-[#F5F7FF]">
                        {item.title}
                      </h3>

                      <p className="text-sm text-[#AAB5C7] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 04 — OUR PHP WEBSITE DEVELOPMENT SERVICES (COMPOSITION F:
            CREATIVE ASYMMETRIC BENTO WITH DEDICATED VISUALS 03, 04, 05, 06, 07)
        ===================================================================== */}
        <section className="py-16 sm:py-24 border-t border-white/10 bg-[#0B1020]/45">
          <div className={SITE_CONTAINER}>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="space-y-3 max-w-2xl">
                <div className="text-xs font-mono text-[#367BFF]">
                  04 · Full-Stack Capabilities
                </div>
                <h2 className="php-ct-heading-primary text-3xl sm:text-4xl font-bold leading-tight">
                  Our PHP Website Development Services
                </h2>
              </div>
              <a
                href={QUOTE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-[#20D5FF] hover:text-white inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Request a written scope &amp; quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Service 01 — Custom PHP Website Development (Wide Split Feature Bay + Visual 03) */}
              <article className="lg:col-span-7 group rounded-2xl overflow-hidden php-ct-surface border border-[#367BFF]/25 hover:border-[#20D5FF]/55 transition-colors grid grid-cols-1 md:grid-cols-12 items-stretch">
                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="w-10 h-10 rounded-xl bg-[#367BFF]/15 border border-[#367BFF]/35 flex items-center justify-center text-[#20D5FF]">
                        <Code2 className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-xs text-[#20D5FF] tabular-nums">
                        01
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#F5F7FF] leading-snug">
                      Custom PHP Website Development
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#C5D0E4] leading-relaxed">
                      We hand-code PHP websites with HTML, CSS and JavaScript, designed around your brand and your customers. Pair your build with our{' '}
                      <button
                        type="button"
                        onClick={() => onNavigate('website-design')}
                        className={inlineLinkClass}
                      >
                        website design Gold Coast
                      </button>{' '}
                      services or our{' '}
                      <button
                        type="button"
                        onClick={() => onNavigate('small-business-website-design')}
                        className={inlineLinkClass}
                      >
                        small business website design
                      </button>{' '}
                      packages.
                    </p>
                  </div>
                </div>
                <div className="md:col-span-6 relative min-h-[220px] bg-[#070910] overflow-hidden">
                  <ResilientVisual
                    src={visual03DevStudio}
                    alt="Custom PHP website development studio workstation"
                    fallbackIcon={Code2}
                    fallbackTitle="Custom PHP Website Development"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </article>

              {/* Service 02 — PHP Web Application Development (Visual 04 Architecture Panel) */}
              <article className="lg:col-span-5 group rounded-2xl overflow-hidden php-ct-surface border border-[#8055F6]/30 hover:border-[#B56BFF]/60 transition-colors flex flex-col">
                <div className="relative aspect-[16/9] bg-[#070910] overflow-hidden">
                  <ResilientVisual
                    src={visual04LaravelApp}
                    alt="PHP web application architecture with backend processing, API nodes and database connections"
                    fallbackIcon={Cpu}
                    fallbackTitle="PHP Web Application Development"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3 flex-1 flex flex-col justify-center">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#F5F7FF] leading-snug">
                      PHP Web Application Development
                    </h3>
                    <span className="font-mono text-xs text-[#B56BFF] tabular-nums">
                      02
                    </span>
                  </div>
                  <p className="text-sm sm:text-[15px] text-[#C5D0E4] leading-relaxed">
                    We build customer portals, booking systems, quoting calculators, dashboards and internal tools. Find out more about our{' '}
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
                      onClick={() => onNavigate('custom-software-development')}
                      className={inlineLinkClass}
                    >
                      custom software development
                    </button>{' '}
                    services.
                  </p>
                </div>
              </article>

              {/* Service 03 — Laravel and PHP Framework Development (Code Blueprint Bay) */}
              <article className="lg:col-span-4 group rounded-2xl overflow-hidden php-ct-surface border border-white/10 hover:border-[#8055F6]/50 transition-colors flex flex-col justify-between">
                <div className="relative aspect-[4/3] bg-[#070910] overflow-hidden">
                  <ResilientVisual
                    src={service03LaravelFrameworkImg}
                    alt="Laravel and PHP framework development"
                    fallbackIcon={Layers}
                    fallbackTitle="Laravel and PHP Framework Development"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="w-10 h-10 rounded-xl bg-[#8055F6]/15 border border-[#8055F6]/35 flex items-center justify-center text-[#B56BFF]">
                        <Layers className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-xs text-[#B56BFF] tabular-nums">
                        03
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#F5F7FF] leading-snug">
                      Laravel and PHP Framework Development
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#C5D0E4] leading-relaxed">
                      We use modern PHP frameworks such as Laravel for structured, maintainable and secure code. This approach suits larger builds,{' '}
                      <button
                        type="button"
                        onClick={() => onNavigate('saas-development')}
                        className={inlineLinkClass}
                      >
                        SaaS development
                      </button>{' '}
                      and{' '}
                      <button
                        type="button"
                        onClick={() => onNavigate('crm-software-development')}
                        className={inlineLinkClass}
                      >
                        CRM software development
                      </button>
                      .
                    </p>
                  </div>

                  {/* Syntax-styled Laravel architecture preview */}
                  <div className="rounded-xl bg-[#070910] border border-white/10 p-4 font-mono text-xs leading-6 overflow-x-auto">
                    <div>
                      <span className="text-[#B56BFF]">Route</span>
                      <span className="text-[#94A3B8]">::</span>
                      <span className="text-[#20D5FF]">middleware</span>
                      <span className="text-[#94A3B8]">([</span>
                      <span className="text-[#20D5B5]">&apos;auth:sanctum&apos;</span>
                      <span className="text-[#94A3B8]">])</span>
                    </div>
                    <div className="pl-3">
                      <span className="text-[#94A3B8]">-&gt;</span>
                      <span className="text-[#367BFF]">prefix</span>
                      <span className="text-[#94A3B8]">(</span>
                      <span className="text-[#FFB547]">&apos;portal&apos;</span>
                      <span className="text-[#94A3B8]">)</span>
                      <span className="text-[#94A3B8]">-&gt;</span>
                      <span className="text-[#20D5FF]">group</span>
                      <span className="text-[#94A3B8]">(...);</span>
                    </div>
                  </div>
                </div>
              </article>

              {/* Service 04 — PHP CMS and WordPress Development (Visual 05) */}
              <article className="lg:col-span-4 group rounded-2xl overflow-hidden php-ct-surface border border-white/10 hover:border-[#20D5FF]/50 transition-colors flex flex-col">
                <div className="relative aspect-[4/3] bg-[#070910] overflow-hidden">
                  <ResilientVisual
                    src={visual05CmsStudio}
                    alt="Modern PHP content management and WordPress development interface on desktop display"
                    fallbackIcon={Globe}
                    fallbackTitle="PHP CMS and WordPress Development"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#F5F7FF] leading-snug">
                      PHP CMS and WordPress Development
                    </h3>
                    <span className="font-mono text-xs text-[#20D5FF] tabular-nums">
                      04
                    </span>
                  </div>
                  <p className="text-sm sm:text-[15px] text-[#C5D0E4] leading-relaxed">
                    Want to update your own content? We build custom content management systems, or we extend WordPress with bespoke PHP themes and plugins through our{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('wordpress-website-development')}
                      className={inlineLinkClass}
                    >
                      WordPress website development
                    </button>{' '}
                    service.
                  </p>
                </div>
              </article>

              {/* Service 05 — PHP E-commerce Development (Visual 06) */}
              <article className="lg:col-span-4 group rounded-2xl overflow-hidden php-ct-surface border border-white/10 hover:border-[#FFB547]/50 transition-colors flex flex-col">
                <div className="relative aspect-[4/3] bg-[#070910] overflow-hidden">
                  <ResilientVisual
                    src={visual06Ecommerce}
                    alt="Premium PHP E-commerce online storefront, mobile shopping screen and payment processing visuals"
                    fallbackIcon={ShoppingBag}
                    fallbackTitle="PHP E-commerce Development"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#F5F7FF] leading-snug">
                      PHP E-commerce Development
                    </h3>
                    <span className="font-mono text-xs text-[#FFB547] tabular-nums">
                      05
                    </span>
                  </div>
                  <p className="text-sm sm:text-[15px] text-[#C5D0E4] leading-relaxed">
                    We build online stores around your products, shipping rules and payment gateways, from WooCommerce customisation to fully{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('custom-ecommerce-development')}
                      className={inlineLinkClass}
                    >
                      custom E-commerce development
                    </button>
                    .
                  </p>
                </div>
              </article>

              {/* Service 06 — API and Third-Party Integrations (Wide Split Visual 07) */}
              <article className="lg:col-span-7 group rounded-2xl overflow-hidden php-ct-surface border border-[#20D5FF]/25 hover:border-[#20D5FF]/55 transition-colors grid grid-cols-1 md:grid-cols-12 items-stretch">
                <div className="md:col-span-6 relative min-h-[220px] bg-[#070910] overflow-hidden">
                  <ResilientVisual
                    src={visual07ApiMesh}
                    alt="Enterprise software systems connected through glowing API nodes and optical data streams"
                    fallbackIcon={Plug}
                    fallbackTitle="API and Third-Party Integrations"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-center space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl bg-[#20D5FF]/15 border border-[#20D5FF]/35 flex items-center justify-center text-[#20D5FF]">
                      <Plug className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-xs text-[#20D5FF] tabular-nums">
                      06
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F5F7FF] leading-snug">
                    API and Third-Party Integrations
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#C5D0E4] leading-relaxed">
                    We connect your website to payment gateways, CRMs, accounting software, booking platforms and AI tools through our{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('api-integration')}
                      className={inlineLinkClass}
                    >
                      API integration
                    </button>{' '}
                    services.
                  </p>
                </div>
              </article>

              {/* Service 07 — Legacy PHP Upgrades and Migration (PHP Lifecycle Visual) */}
              <article className="lg:col-span-5 rounded-2xl overflow-hidden php-ct-surface border border-[#ED63CB]/25 hover:border-[#ED63CB]/50 transition-colors flex flex-col justify-between">
                <div className="relative aspect-[16/9] bg-[#070910] overflow-hidden">
                  <ResilientVisual
                    src={service07LegacyMigrationImg}
                    alt="Legacy PHP upgrades and version migration"
                    fallbackIcon={RefreshCw}
                    fallbackTitle="Legacy PHP Upgrades and Migration"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="w-10 h-10 rounded-xl bg-[#ED63CB]/15 border border-[#ED63CB]/35 flex items-center justify-center text-[#ED63CB]">
                        <RefreshCw className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-xs text-[#ED63CB] tabular-nums">
                        07
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#F5F7FF] leading-snug">
                      Legacy PHP Upgrades and Migration
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#C5D0E4] leading-relaxed">
                      Sites running outdated PHP versions no longer receive security patches. The official{' '}
                      <a
                        href="https://www.php.net/supported-versions.php"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={extLinkClass}
                      >
                        <span>PHP supported versions</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                      </a>{' '}
                      page lists PHP 8.1 and earlier as end of life, and PHP 8.2 gets security fixes only until 31 December 2026. We audit, update and migrate legacy code to a supported PHP 8.x release. Where the old site can’t be saved, we plan a complete{' '}
                      <button
                        type="button"
                        onClick={() => onNavigate('website-redesign')}
                        className={inlineLinkClass}
                      >
                        website redesign
                      </button>
                      .
                    </p>
                  </div>

                  {/* Clean visual lifecycle bar directly reflecting php.net facts */}
                  <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/10 font-mono text-[11px]">
                    <div className="rounded-lg bg-[#070910] border border-white/10 p-2.5">
                      <div className="text-[#AAB5C7]">PHP ≤ 8.1</div>
                      <div className="text-[#ED63CB] font-semibold mt-0.5">End of Life</div>
                    </div>
                    <div className="rounded-lg bg-[#070910] border border-white/10 p-2.5">
                      <div className="text-[#AAB5C7]">PHP 8.2</div>
                      <div className="text-[#FFB547] font-semibold mt-0.5">Sec. Only</div>
                    </div>
                    <div className="rounded-lg bg-[#070910] border border-[#20D5B5]/35 p-2.5">
                      <div className="text-[#F5F7FF]">PHP 8.4 / 8.5</div>
                      <div className="text-[#20D5B5] font-semibold mt-0.5">Active</div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 05 — PHP SECURITY HARDENING (COMPOSITION G:
            EDITORIAL IMAGE & TYPOGRAPHY SPLIT — VISUAL 08 WITH TEAL/CYAN/VIOLET)
        ===================================================================== */}
        <section className="py-16 sm:py-24 border-t border-white/10 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 46% 52% at 20% 50%, rgba(32, 213, 181, 0.11), transparent 68%), radial-gradient(ellipse 42% 48% at 85% 40%, rgba(128, 85, 246, 0.11), transparent 68%)',
            }}
          />

          <div className={`${SITE_CONTAINER} relative`}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Visual 08 Left */}
              <div className="lg:col-span-6 order-2 lg:order-1">
                <Spatial3DStage maxTilt={6} showPlinthShadow>
                  <div className="rounded-2xl p-[1px] bg-gradient-to-br from-[#20D5B5]/55 via-[#20D5FF]/35 to-[#8055F6]/45">
                    <div className="rounded-2xl overflow-hidden bg-[#070910]">
                      <ResilientVisual
                        src={visual08SecurityCloud}
                        alt="3D cybersecurity shield protecting encrypted PHP database vaults and cloud server infrastructure"
                        fallbackIcon={Lock}
                        fallbackTitle="PHP Security Hardening"
                        className="w-full aspect-[4/3] object-cover"
                      />
                    </div>
                  </div>
                </Spatial3DStage>
              </div>

              {/* Verbatim Security Copy Right */}
              <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
                <div className="space-y-3">
                  <div className="text-xs font-mono text-[#20D5B5]">
                    05 · Application Security &amp; Hardening
                  </div>
                  <h2 className="php-ct-heading-security text-3xl sm:text-4xl font-bold leading-tight">
                    PHP Security Hardening
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#C5D0E4] leading-relaxed">
                  Our secure-coding practices follow the{' '}
                  <a
                    href="https://owasp.org/www-project-top-ten/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={extLinkClass}
                  >
                    <span>OWASP Top 10</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                  </a>{' '}
                  web application security risks. They include input validation, prepared database queries, secure authentication, proper access control, HTTPS and regular updates. We also encourage clients to follow the{' '}
                  <a
                    href="https://www.cyber.gov.au/business-government/asds-cyber-security-frameworks/small-business-cyber-security-guide"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={extLinkClass}
                  >
                    <span>
                      Australian Cyber Security Centre’s small business cyber security guidance
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                  </a>
                  .
                </p>

                <SecurityLayersStrip />
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 06 — PHP WEBSITE MAINTENANCE AND HOSTING (COMPOSITION C:
            FULL-WIDTH ATMOSPHERIC CLOUD & INFRASTRUCTURE EXPERIENCE)
        ===================================================================== */}
        <section className="relative py-20 sm:py-24 border-t border-white/10 overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <img
              src={visual04LaravelApp}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-22"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#070910] via-[#070910]/92 to-[#070910]/82" />
          </div>

          <div className={`${SITE_CONTAINER} relative`}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="text-xs font-mono text-[#20D5FF]">
                  06 · Hosting, Speed &amp; Ongoing Care
                </div>
                <h2 className="php-ct-heading-primary text-3xl sm:text-4xl font-bold leading-tight">
                  PHP Website Maintenance and Hosting
                </h2>
                <p className="text-sm sm:text-base text-[#C5D0E4] leading-relaxed max-w-2xl">
                  Keep your PHP website patched, backed up and fast with our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('website-maintenance')}
                    className={inlineLinkClass}
                  >
                    website maintenance
                  </button>
                  ,{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('website-hosting')}
                    className={inlineLinkClass}
                  >
                    website hosting
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('website-speed-optimisation')}
                    className={inlineLinkClass}
                  >
                    website speed optimisation
                  </button>{' '}
                  services.
                </p>
              </div>

              <div className="lg:col-span-5 space-y-3">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    {
                      icon: ShieldCheck,
                      label: 'Patched Core',
                      route: 'website-maintenance' as PageRoute,
                      color: '#20D5B5',
                    },
                    {
                      icon: Server,
                      label: 'Managed Hosting',
                      route: 'website-hosting' as PageRoute,
                      color: '#367BFF',
                    },
                    {
                      icon: Rocket,
                      label: 'Speed Tuned',
                      route: 'website-speed-optimisation' as PageRoute,
                      color: '#20D5FF',
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => onNavigate(item.route)}
                        className="group rounded-xl bg-[#101827]/85 backdrop-blur-md border border-white/10 hover:border-[#20D5FF]/50 p-4 text-left space-y-3 transition-colors cursor-pointer"
                      >
                        <span style={{ color: item.color }} className="block">
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="block text-xs sm:text-sm font-semibold text-[#F5F7FF] group-hover:text-[#20D5FF] transition-colors">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-xl overflow-hidden border border-white/10 bg-[#070910]">
                  <ResilientVisual
                    src={hostingSecurityImg}
                    alt="Managed PHP hosting, infrastructure speed tuning and automated core maintenance"
                    fallbackIcon={Server}
                    fallbackTitle="PHP Managed Hosting & Maintenance"
                    className="w-full aspect-[16/9] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 07 — READY TO TALK ABOUT YOUR PHP PROJECT? (ACCENT STRIP)
        ===================================================================== */}
        <section className="py-10 sm:py-12 border-t border-white/10">
          <div className={SITE_CONTAINER}>
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#101827] via-[#151E30] to-[#101827] border border-[#367BFF]/35 p-6 sm:p-8 lg:px-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#367BFF] via-[#B56BFF] to-[#20D5FF]"
              />
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <p className="text-base sm:text-lg text-[#F5F7FF] leading-relaxed max-w-2xl">
                  Ready to talk about your PHP project? Call{' '}
                  <a href="tel:0485921955" className={inlineLinkClass}>
                    0485 921 955
                  </a>
                  , email{' '}
                  <a
                    href="mailto:admin@chinedigital.com.au"
                    className={inlineLinkClass}
                  >
                    admin@chinedigital.com.au
                  </a>{' '}
                  or{' '}
                  <a
                    href={QUOTE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={extLinkClass}
                  >
                    <span>request a free quote</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                  </a>{' '}
                  today.
                </p>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={QUOTE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="php-ct-cta-primary px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                  >
                    <span>Get a Free Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="tel:0485921955"
                    className="px-5 py-3 rounded-xl bg-[#070910]/80 border border-white/15 hover:border-[#20D5FF] text-[#F5F7FF] text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-4 h-4 text-[#20D5FF]" />
                    <span>0485 921 955</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 08 — WHY CHOOSE CHINE DIGITAL? (COMPOSITION E:
            HUMAN-CENTRED EDITORIAL + LAYERED DIGITAL MARKETING & SEO VISUAL 09)
        ===================================================================== */}
        <section className="py-16 sm:py-24 border-t border-white/10 relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 42% 48% at 15% 30%, rgba(237, 99, 203, 0.09), transparent 68%), radial-gradient(ellipse 38% 42% at 85% 70%, rgba(128, 85, 246, 0.1), transparent 68%)',
            }}
          />

          <div className={`${SITE_CONTAINER} relative`}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              {/* Left Sticky Column — Heading, Verbatim Portfolio Link + Visual 09 + Interactive SEO/Marketing Visual */}
              <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
                <div className="space-y-4">
                  <div className="text-xs font-mono text-[#ED63CB]">
                    08 · Engineering Meets Digital Growth
                  </div>
                  <h2 className="php-ct-heading-marketing text-3xl sm:text-4xl font-bold leading-tight">
                    Why Choose Chine Digital as Your PHP Developer on the Gold Coast?
                  </h2>
                  <p className="text-sm sm:text-base text-[#C5D0E4] leading-relaxed">
                    See examples of our work in our{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('portfolio')}
                      className={inlineLinkClass}
                    >
                      portfolio
                    </button>{' '}
                    and case studies.
                  </p>

                  {/* Real Live PHP Client Website Projects */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate('portfolio')}
                      className="group rounded-xl overflow-hidden border border-white/10 hover:border-[#20D5FF]/60 bg-[#070910] text-left transition-colors cursor-pointer"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img
                          src={portfolioAbundantHotWaterImg}
                          alt="Abundant Hot Water custom PHP and HTML website"
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-2.5">
                        <span className="block text-xs font-semibold text-[#F5F7FF] group-hover:text-[#20D5FF] transition-colors truncate">
                          Abundant Hot Water
                        </span>
                        <span className="block text-[11px] font-mono text-[#20D5FF]">
                          Custom PHP / HTML
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate('portfolio')}
                      className="group rounded-xl overflow-hidden border border-white/10 hover:border-[#FFB547]/60 bg-[#070910] text-left transition-colors cursor-pointer"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img
                          src={portfolioDougsFencingImg}
                          alt="Doug's Fencing custom PHP website"
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-2.5">
                        <span className="block text-xs font-semibold text-[#F5F7FF] group-hover:text-[#FFB547] transition-colors truncate">
                          Doug’s Fencing
                        </span>
                        <span className="block text-[11px] font-mono text-[#FFB547]">
                          Custom PHP / HTML
                        </span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Visual 09 — Digital Marketing & SEO Analytics Artwork */}
                <div className="group rounded-2xl overflow-hidden border border-[#ED63CB]/25 bg-[#070910] shadow-[0_24px_60px_-20px_rgba(128,85,246,0.3)]">
                  <ResilientVisual
                    src={visual09DigitalMarketing}
                    alt="Colourful 3D digital marketing and SEO analytics visual with growth curves, conversion funnel bars and AI search prisms"
                    fallbackIcon={TrendingUp}
                    fallbackTitle="SEO & Digital Marketing Synergy"
                    className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Interactive Illustrative Marketing/SEO Architecture Panel */}
                <IllustrativeMarketingStudio />
              </div>

              {/* Right Column — Clean Architectural Editorial List (01–05) */}
              <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
                {whyChineDigitalPoints.map((pt) => {
                  const Icon = pt.icon;
                  return (
                    <div
                      key={pt.num}
                      className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start group"
                    >
                      <div className="sm:col-span-2 flex items-center gap-3">
                        <span
                          className="w-9 h-9 rounded-lg bg-[#101827] border border-white/10 flex items-center justify-center shrink-0"
                          style={{ color: pt.accent }}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <span
                          className="font-mono text-sm font-semibold tabular-nums"
                          style={{ color: pt.accent }}
                        >
                          {pt.num}
                        </span>
                      </div>
                      <div className="sm:col-span-10 space-y-2">
                        <h3 className="text-lg sm:text-xl font-bold text-[#F5F7FF] group-hover:text-[#20D5FF] transition-colors">
                          {pt.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#C5D0E4] leading-relaxed">
                          {pt.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 09 — HOW DOES OUR PHP DEVELOPMENT PROCESS WORK?
            (VISUAL 10 + INTERACTIVE 6-STAGE HORIZONTAL DESKTOP / VERTICAL MOBILE TIMELINE)
        ===================================================================== */}
        <section className="py-16 sm:py-24 border-t border-white/10 bg-[#0B1020]/50">
          <div className={SITE_CONTAINER}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
              <div className="lg:col-span-6 space-y-3">
                <div className="text-xs font-mono text-[#20D5FF]">
                  09 · Transparent Delivery Pipeline
                </div>
                <h2 className="php-ct-heading-primary text-3xl sm:text-4xl font-bold leading-tight">
                  How Does Our PHP Development Process Work?
                </h2>
              </div>
              <div className="lg:col-span-6 lg:text-right text-xs font-mono text-[#AAB5C7]">
                Select any stage below to inspect workflow focus
              </div>
            </div>

            {/* Visual 10 — Wide Software Development Workflow Artwork */}
            <div className="group rounded-2xl overflow-hidden border border-white/10 bg-[#070910] mb-10 shadow-[0_28px_72px_-26px_rgba(0,0,0,0.9)]">
              <ResilientVisual
                src={visual10DevWorkflow}
                alt="3D software development workflow pipeline showing UI wireframes, PHP code planes, testing verification prisms and cloud deployment"
                fallbackIcon={Layers}
                fallbackTitle="PHP Development Workflow"
                className="w-full aspect-[21/9] sm:aspect-[24/9] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>

            {/* Desktop Horizontal Conduit + Mobile Vertical Timeline (All 6 descriptions always in DOM) */}
            <div className="relative">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-6 left-8 right-8 h-[2px] bg-gradient-to-r from-[#367BFF]/45 via-[#B56BFF]/55 to-[#FFB547]/45"
              />
              <div
                aria-hidden="true"
                className="lg:hidden absolute top-6 bottom-6 left-5 w-[2px] bg-gradient-to-b from-[#367BFF]/50 via-[#B56BFF]/50 to-[#FFB547]/50"
              />

              <div className="grid grid-cols-1 lg:grid-cols-6 gap-5">
                {processSteps.map((stage, idx) => {
                  const Icon = stage.icon;
                  const isActive = activeProcessIndex === idx;
                  return (
                    <div
                      key={stage.step}
                      onMouseEnter={() => setActiveProcessIndex(idx)}
                      className={`relative pl-14 lg:pl-0 flex flex-col gap-4 transition-all ${
                        isActive ? 'opacity-100' : 'opacity-90 hover:opacity-100'
                      }`}
                    >
                      {/* Stage trigger node */}
                      <button
                        type="button"
                        onClick={() => setActiveProcessIndex(idx)}
                        aria-pressed={isActive}
                        className="absolute left-0 top-0 lg:static z-10 w-11 h-11 rounded-xl flex items-center justify-center transition-all cursor-pointer shrink-0 border"
                        style={{
                          backgroundColor: isActive ? stage.accent : '#101827',
                          borderColor: isActive ? stage.accent : 'rgba(255,255,255,0.14)',
                          color: isActive ? '#070910' : stage.accent,
                          boxShadow: isActive
                            ? `0 0 28px -4px ${stage.accent}`
                            : 'none',
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </button>

                      <div
                        className={`rounded-xl p-5 border transition-colors h-full ${
                          isActive
                            ? 'bg-[#101827] border-white/25'
                            : 'bg-[#0B1020]/70 border-white/10 hover:border-white/20'
                        }`}
                      >
                        <div
                          className="font-mono text-xs font-semibold tabular-nums mb-1.5"
                          style={{ color: stage.accent }}
                        >
                          {stage.step}
                        </div>
                        <h3 className="text-base font-bold text-[#F5F7FF] mb-2">
                          {stage.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#AAB5C7] leading-relaxed">
                          {stage.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 10 — INDUSTRIES WE BUILD PHP SOLUTIONS FOR
            (MODERN VARIED EDITORIAL INDEX — NOT REPETITIVE BOXES)
        ===================================================================== */}
        <section className="py-16 sm:py-24 border-t border-white/10">
          <div className={SITE_CONTAINER}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
              <div className="lg:col-span-5 space-y-3">
                <div className="text-xs font-mono text-[#B56BFF]">
                  10 · Sector Experience
                </div>
                <h2 className="php-ct-heading-ai text-3xl sm:text-4xl font-bold leading-tight">
                  Industries We Build PHP Solutions For
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="text-sm sm:text-base text-[#C5D0E4] leading-relaxed">
                  We build PHP websites and web applications for businesses across many industries, including tradies, construction, cleaning, healthcare, restaurants, real estate, retail, fitness, tourism and removalists. That could be a job-booking system for a removalist, a property enquiry portal for a real estate agency or online ordering for a restaurant. Either way, we build features that suit the way your industry works.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-l border-white/10">
              {industries.map((ind, idx) => {
                const Icon = ind.icon;
                return (
                  <div
                    key={ind.label}
                    className="group relative p-6 sm:p-7 border-r border-b border-white/10 bg-[#0B1020]/40 hover:bg-[#101827] transition-colors flex flex-col justify-between gap-6"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="w-10 h-10 rounded-xl bg-[#070910] border border-white/10 flex items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5"
                        style={{ color: ind.accent }}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <span className="text-sm sm:text-base font-semibold text-[#F5F7FF] group-hover:text-white">
                      {ind.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 11 — PHP DEVELOPERS ON THE GOLD COAST, SERVING AUSTRALIA-WIDE
            (COMPOSITION G — EDITORIAL SPLIT WITH GOLD COAST IMAGERY)
        ===================================================================== */}
        <section className="py-16 sm:py-24 border-t border-white/10 bg-[#0B1020]/45">
          <div className={SITE_CONTAINER}>
            <div className="rounded-2xl overflow-hidden php-ct-surface border border-white/10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
                <div className="text-xs font-mono text-[#20D5FF]">
                  11 · Gold Coast &amp; Australia-Wide
                </div>
                <h2 className="php-ct-heading-primary text-3xl sm:text-4xl font-bold leading-tight">
                  PHP Developers on the Gold Coast, Serving Businesses Australia-Wide
                </h2>
                <p className="text-sm sm:text-base text-[#C5D0E4] leading-relaxed">
                  We’re based on the Gold Coast, QLD, and work with businesses from Coolangatta to Coomera and across South East Queensland. PHP projects can be run remotely with clear communication and online project tools, so we also build PHP websites for businesses Australia-wide. Add{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('local-seo')}
                    className={inlineLinkClass}
                  >
                    local SEO Gold Coast
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('google-business-profile')}
                    className={inlineLinkClass}
                  >
                    Google Business Profile optimisation
                  </button>{' '}
                  to your new website so local customers can find you on Google and in AI-powered search results.
                </p>
              </div>

              <div className="lg:col-span-6 relative min-h-[280px] lg:min-h-full bg-[#070910] overflow-hidden">
                <ResilientVisual
                  src={goldCoastImg}
                  alt="Gold Coast skyline and coastal business district representing Chine Digital PHP website developers serving Queensland and Australia"
                  fallbackIcon={Globe}
                  fallbackTitle="Gold Coast, Queensland"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#101827]/70 via-transparent to-transparent hidden lg:block"
                />
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 12 — PHP WEBSITE DEVELOPMENT FAQS
            (ACCESSIBLE ACCORDION — ALL 7 ANSWERS KEPT IN INDEXABLE HTML)
        ===================================================================== */}
        <section className="py-16 sm:py-24 border-t border-white/10">
          <div className={SITE_CONTAINER}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
                <div className="text-xs font-mono text-[#20D5FF]">
                  12 · Frequently Asked Questions
                </div>
                <h2 className="php-ct-heading-primary text-3xl sm:text-4xl font-bold leading-tight">
                  PHP Website Development FAQs
                </h2>
              </div>

              <div className="lg:col-span-8 divide-y divide-white/10 border-y border-white/10">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  const panelId = `php-faq-panel-${idx}`;
                  const buttonId = `php-faq-btn-${idx}`;
                  return (
                    <div key={faq.q} className="transition-colors">
                      <h3 className="m-0">
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer group"
                        >
                          <span className="flex items-baseline gap-4">
                            <span className="font-mono text-xs text-[#367BFF] tabular-nums shrink-0">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            <span
                              className={`text-sm sm:text-base font-semibold leading-snug transition-colors ${
                                isOpen
                                  ? 'text-[#20D5FF]'
                                  : 'text-[#F5F7FF] group-hover:text-[#20D5FF]'
                              }`}
                            >
                              {faq.q}
                            </span>
                          </span>
                          <span
                            className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                              isOpen
                                ? 'bg-[#367BFF]/20 border-[#20D5FF]/50 text-[#20D5FF]'
                                : 'bg-[#101827] border-white/10 text-[#AAB5C7] group-hover:border-[#20D5FF]/40 group-hover:text-white'
                            }`}
                          >
                            {isOpen ? (
                              <Minus className="w-4 h-4" />
                            ) : (
                              <Plus className="w-4 h-4" />
                            )}
                          </span>
                        </button>
                      </h3>

                      {/* All answers remain permanently in HTML for searchability & smooth expansion */}
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                          isOpen
                            ? 'grid-rows-[1fr] opacity-100'
                            : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="pb-6 pl-0 sm:pl-9 text-sm sm:text-base text-[#C5D0E4] leading-relaxed">
                            {faq.a}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            SECTION 13 — LET'S BUILD YOUR PHP WEBSITE (FINAL CLOSING MONOLITH)
        ===================================================================== */}
        <section className="pt-8 pb-4">
          <div className={SITE_CONTAINER}>
            <div className="relative rounded-3xl overflow-hidden bg-[#0B1020] border border-[#367BFF]/35 p-7 sm:p-12 lg:p-16 shadow-[0_36px_90px_-28px_rgba(54,123,255,0.35)]">
              {/* Layered multicolour lighting + ambient visual depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 55% 65% at 12% 15%, rgba(54, 123, 255, 0.24), transparent 66%), radial-gradient(ellipse 50% 60% at 88% 20%, rgba(128, 85, 246, 0.24), transparent 66%), radial-gradient(ellipse 46% 52% at 50% 95%, rgba(32, 213, 255, 0.16), transparent 68%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#367BFF] via-[#ED63CB] to-[#20D5FF]"
              />

              {/* Subtle ambient flanking visual panels on wide screens */}
              <div
                aria-hidden="true"
                className="hidden xl:block pointer-events-none absolute -left-10 bottom-6 w-56 rounded-xl overflow-hidden border border-white/10 opacity-30 -rotate-3"
              >
                <img
                  src={visual01Hero}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="hidden xl:block pointer-events-none absolute -right-10 bottom-6 w-56 rounded-xl overflow-hidden border border-white/10 opacity-30 rotate-3"
              >
                <img
                  src={visual09DigitalMarketing}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>

              <div className="relative max-w-3xl mx-auto text-center space-y-6">
                <h2 className="php-ct-hero-h1 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                  Let’s Build Your PHP Website
                </h2>

                <p className="text-sm sm:text-base text-[#C5D0E4] leading-relaxed">
                  Need a custom PHP website, a web application or an upgrade to an old PHP site? Talk to Chine Digital, your Gold Coast PHP website development team. Call{' '}
                  <a href="tel:0485921955" className={inlineLinkClass}>
                    0485 921 955
                  </a>
                  , email{' '}
                  <a
                    href="mailto:admin@chinedigital.com.au"
                    className={inlineLinkClass}
                  >
                    admin@chinedigital.com.au
                  </a>
                  ,{' '}
                  <a
                    href={QUOTE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={extLinkClass}
                  >
                    <span>get a free quote</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                  </a>{' '}
                  or{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className={inlineLinkClass}
                  >
                    contact us
                  </button>{' '}
                  today.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                  <a
                    href={QUOTE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="php-ct-cta-primary px-7 py-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                  >
                    <span>Get a Free Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href="tel:0485921955"
                    className="px-6 py-3.5 rounded-xl bg-[#101827]/90 border border-[#367BFF]/40 hover:border-[#20D5FF] text-[#F5F7FF] text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-4 h-4 text-[#20D5FF]" />
                    <span>Call 0485 921 955</span>
                  </a>

                  <a
                    href="mailto:admin@chinedigital.com.au"
                    className="px-6 py-3.5 rounded-xl bg-[#101827]/90 border border-white/15 hover:border-[#B56BFF] text-[#F5F7FF] text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-4 h-4 text-[#B56BFF]" />
                    <span>admin@chinedigital.com.au</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="px-6 py-3.5 rounded-xl bg-[#070910]/85 border border-white/15 hover:border-[#20D5FF] text-[#F5F7FF] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Contact Us</span>
                    <ArrowRight className="w-4 h-4 text-[#20D5FF]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
};
