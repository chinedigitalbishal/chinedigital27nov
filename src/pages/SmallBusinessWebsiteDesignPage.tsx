import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Bot,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  Dumbbell,
  ExternalLink,
  Gauge,
  Globe,
  HardHat,
  HeartPulse,
  Home,
  LayoutTemplate,
  Mail,
  MapPin,
  Megaphone,
  MessageSquare,
  Minus,
  MousePointerClick,
  Palette,
  Phone,
  Plus,
  RefreshCw,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Truck,
  UtensilsCrossed,
  Wrench,
} from 'lucide-react';
import { PageRoute } from '../types';
import heroShowcaseImg from '../assets/images/small-business-website-design-hero.webp';
import goldCoastBgImg from '../assets/images/small-business-website-design-goldcoast-studio-bg.webp';
import localBusinessUxImg from '../assets/images/small-business-website-design-local-business-ux.webp';
import aiSearchBgImg from '../assets/images/small-business-website-design-ai-search-bg.webp';

interface SmallBusinessWebsiteDesignPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

// Exact shared inner container matching Header.tsx (max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8)
const SITE_CONTAINER = 'max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8';
const CONTACT_URL = 'https://chinedigital.com.au/contact/';
const QUOTE_URL = 'https://chinedigital.com.au/get-a-quote/';

export const SmallBusinessWebsiteDesignPage: React.FC<SmallBusinessWebsiteDesignPageProps> = ({
  onNavigate,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [localUxImgFailed, setLocalUxImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const inlineLinkClass =
    'text-[#38BDF8] hover:text-[#18C8FF] underline decoration-[#38BDF8]/40 hover:decoration-[#18C8FF] underline-offset-4 font-semibold cursor-pointer inline transition-colors';
  const extLinkClass =
    'text-[#38BDF8] hover:text-[#18C8FF] underline decoration-[#38BDF8]/40 hover:decoration-[#18C8FF] underline-offset-4 font-medium inline-flex items-baseline gap-1 transition-colors';

  const heroTrustItems = [
    'Gold Coast agency, est. 2017',
    'Custom design & development',
    'SEO, AEO & GEO built in',
    'Local team in Carrara, QLD',
  ];

  const goodWebsiteFundamentals: {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    desc: React.ReactNode;
  }[] = [
    {
      icon: MessageSquare,
      title: 'Clear messaging',
      desc: 'visitors should understand your services within a few seconds.',
    },
    {
      icon: Smartphone,
      title: 'Mobile-first design',
      desc: (
        <>
          most local searches happen on phones, so every page is designed for small screens first through careful{' '}
          <button
            type="button"
            onClick={() => onNavigate('ui-ux-design')}
            className={inlineLinkClass}
          >
            UI/UX design
          </button>
          .
        </>
      ),
    },
    {
      icon: Gauge,
      title: 'Speed and performance',
      desc: (
        <>
          optimised images, clean code and quality hosting, backed by{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-speed-optimisation')}
            className={inlineLinkClass}
          >
            website speed optimisation
          </button>
          , help pages load quickly.
        </>
      ),
    },
    {
      icon: MapPin,
      title: 'Local relevance',
      desc: (
        <>
          service areas, suburbs and contact details that match your{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-business-profile')}
            className={inlineLinkClass}
          >
            Google Business Profile
          </button>
          .
        </>
      ),
    },
    {
      icon: MousePointerClick,
      title: 'Strong calls to action',
      desc: (
        <>
          click-to-call buttons, short enquiry forms and booking options, using the same conversion principles as our{' '}
          <button
            type="button"
            onClick={() => onNavigate('landing-page-design')}
            className={inlineLinkClass}
          >
            landing page design
          </button>
          .
        </>
      ),
    },
    {
      icon: Award,
      title: 'Credibility signals',
      desc: 'real reviews, photos of your work, team information and clear business details.',
    },
  ];

  const designServices: {
    number: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    featured?: boolean;
    content: React.ReactNode;
  }[] = [
    {
      number: '01',
      icon: Code2,
      title: 'Custom Website Design and Development',
      featured: true,
      content: (
        <>
          We design each website around your brand and goals rather than forcing your business into a generic layout. Our developers work with{' '}
          <button
            type="button"
            onClick={() => onNavigate('php-website-development')}
            className={inlineLinkClass}
          >
            PHP
          </button>
          , HTML, CSS, JavaScript and modern web technologies, which means we can build anything from a simple brochure site to a fully custom{' '}
          <button
            type="button"
            onClick={() => onNavigate('web-application-development')}
            className={inlineLinkClass}
          >
            web application
          </button>
          .
        </>
      ),
    },
    {
      number: '02',
      icon: LayoutTemplate,
      title: 'WordPress, Shopify and WooCommerce Websites',
      featured: true,
      content: (
        <>
          Many small businesses want to update their own content. We build on{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className={inlineLinkClass}
          >
            WordPress
          </button>{' '}
          for flexibility and easy editing, and on{' '}
          <button
            type="button"
            onClick={() => onNavigate('shopify-website-development')}
            className={inlineLinkClass}
          >
            Shopify
          </button>{' '}
          or WooCommerce when you need to sell online. We will recommend the platform that suits your budget, products and growth plans, and explain why.
        </>
      ),
    },
    {
      number: '03',
      icon: ShoppingBag,
      title: 'E-commerce Website Development',
      content: (
        <>
          If you sell products, we build online stores with secure checkout, payment gateways, shipping options and product pages written to rank with{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-seo')}
            className={inlineLinkClass}
          >
            E-commerce SEO
          </button>
          . Need something unique? We also offer{' '}
          <button
            type="button"
            onClick={() => onNavigate('custom-ecommerce-development')}
            className={inlineLinkClass}
          >
            custom E-commerce development
          </button>
          , so customers across the Gold Coast and Australia can browse and buy with confidence.
        </>
      ),
    },
    {
      number: '04',
      icon: RefreshCw,
      title: 'Website Redesigns',
      content: (
        <>
          Already have a website that is not performing? We{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-redesign')}
            className={inlineLinkClass}
          >
            redesign outdated sites
          </button>{' '}
          to improve speed, usability, mobile experience and search visibility, while protecting the rankings and content you have already built.
        </>
      ),
    },
  ];

  const searchPillars: {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    content: React.ReactNode;
  }[] = [
    {
      icon: MapPin,
      title: 'Local SEO for Gold Coast Businesses',
      content: (
        <>
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('local-seo')}
            className={inlineLinkClass}
          >
            local SEO
          </button>{' '}
          approach structures your pages, headings, metadata and internal links around the services and suburbs your customers actually search for. We also align your website with your{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-business-profile')}
            className={inlineLinkClass}
          >
            Google Business Profile
          </button>{' '}
          so your name, address and phone details are consistent, which supports visibility in local map results. Explore our{' '}
          <button
            type="button"
            onClick={() => onNavigate('seo')}
            className={inlineLinkClass}
          >
            SEO services
          </button>
          .
        </>
      ),
    },
    {
      icon: Search,
      title: 'Answer Engine Optimisation',
      content:
        'AEO means writing content that directly answers the questions customers ask, in a clear format that search engines can pull into featured snippets and voice results. We include helpful FAQs and concise, answer-first explanations on your key pages.',
    },
    {
      icon: Sparkles,
      title: 'Generative Engine Optimisation and AI Overviews',
      content: (
        <>
          GEO focuses on making your business easy for AI tools such as Google AI Overviews, Gemini and ChatGPT to understand and reference. Through{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-search-optimisation')}
            className={inlineLinkClass}
          >
            AI search optimisation
          </button>
          , we add structured data (Schema.org markup), clear business information and genuinely useful content that reflects your real expertise.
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
      title: 'Discovery',
      desc: 'We learn about your business, customers, competitors and goals.',
    },
    {
      step: '02',
      title: 'Planning and Strategy',
      desc: 'We map out your pages, keywords and the actions you want visitors to take.',
    },
    {
      step: '03',
      title: 'Design',
      desc: 'You review a custom design and give feedback before any development begins.',
    },
    {
      step: '04',
      title: 'Development',
      desc: 'We build a fast, responsive and secure website, with on-page SEO and schema set up.',
    },
    {
      step: '05',
      title: 'Content and Testing',
      desc: 'We check every page on mobile, tablet and desktop, test forms and review speed.',
    },
    {
      step: '06',
      title: 'Launch and Support',
      desc: (
        <>
          We launch your site, set up{' '}
          <button
            type="button"
            onClick={() => onNavigate('domain-management')}
            className={inlineLinkClass}
          >
            domain management
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-hosting')}
            className={inlineLinkClass}
          >
            website hosting
          </button>
          , connect Google tools and offer ongoing{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            website maintenance
          </button>
          .
        </>
      ),
    },
  ];

  const growthSolutions: {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    route?: PageRoute;
    desc: React.ReactNode;
  }[] = [
    {
      icon: Megaphone,
      title: 'Digital Marketing',
      desc: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('seo')}
            className={inlineLinkClass}
          >
            SEO
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-ads')}
            className={inlineLinkClass}
          >
            Google Ads
          </button>{' '}
          (pay per click) and{' '}
          <button
            type="button"
            onClick={() => onNavigate('social-media-marketing')}
            className={inlineLinkClass}
          >
            social media marketing
          </button>{' '}
          to drive steady traffic.
        </>
      ),
    },
    {
      icon: MapPin,
      title: 'Google Business Profile Optimisation',
      route: 'google-business-profile' as PageRoute,
      desc: 'Improve how you appear in local search and Google Maps.',
    },
    {
      icon: Bot,
      title: 'AI Automation',
      desc: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('ai-chatbot-development')}
            className={inlineLinkClass}
          >
            AI chatbots
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-agent-development')}
            className={inlineLinkClass}
          >
            AI agents
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-business-assistants')}
            className={inlineLinkClass}
          >
            AI business assistants
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-workflow-automation')}
            className={inlineLinkClass}
          >
            workflow automation
          </button>{' '}
          that save time. Explore all our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-solutions')}
            className={inlineLinkClass}
          >
            AI solutions
          </button>
          .
        </>
      ),
    },
    {
      icon: Cpu,
      title: 'Custom Software',
      desc: (
        <>
          <button
            type="button"
            onClick={() => onNavigate('crm-software-development')}
            className={inlineLinkClass}
          >
            CRM software
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('business-management-software')}
            className={inlineLinkClass}
          >
            business management software
          </button>
          ,{' '}
          <button
            type="button"
            onClick={() => onNavigate('api-integration')}
            className={inlineLinkClass}
          >
            API integration
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('saas-development')}
            className={inlineLinkClass}
          >
            SaaS development
          </button>{' '}
          built around how you work.
        </>
      ),
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      route: 'mobile-app-development' as PageRoute,
      desc: 'iOS and Android apps for businesses ready to offer customers more.',
    },
    {
      icon: Palette,
      title: 'Branding & Graphic Design',
      desc: 'Logo design and marketing materials that match your website.',
    },
  ];

  const whyChinePoints = [
    {
      num: '01',
      title: 'Local and accessible.',
      desc: 'We are based on the Gold Coast and understand the local market, from tourism and hospitality to trades and professional services.',
    },
    {
      num: '02',
      title: 'Established since 2017.',
      desc: 'We have been designing websites and digital solutions for businesses for years, not months.',
    },
    {
      num: '03',
      title: 'Technical depth.',
      desc: 'Our team covers design, development, SEO, AI and software in-house, so your website can grow with your business.',
    },
    {
      num: '04',
      title: 'Focused on enquiries.',
      desc: 'We design to help you win customers, not just to look good.',
    },
    {
      num: '05',
      title: 'Clear communication.',
      desc: 'Plain-English advice, honest recommendations and no unnecessary jargon.',
    },
  ];

  const serviceAreas = [
    'Southport',
    'Surfers Paradise',
    'Broadbeach',
    'Robina',
    'Burleigh Heads',
    'Coomera',
    'Helensvale',
    'Nerang',
    'Carrara',
    'Coolangatta',
    'Australia-wide',
  ];

  const industries = [
    { icon: Wrench, label: 'Tradies' },
    { icon: HardHat, label: 'Construction' },
    { icon: Sparkles, label: 'Cleaning' },
    { icon: HeartPulse, label: 'Healthcare' },
    { icon: UtensilsCrossed, label: 'Restaurants & Cafés' },
    { icon: Home, label: 'Real Estate' },
    { icon: Store, label: 'Retail' },
    { icon: Dumbbell, label: 'Fitness' },
    { icon: Compass, label: 'Tourism' },
    { icon: Truck, label: 'Removalists' },
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'How much does a small business website cost on the Gold Coast?',
      a: (
        <>
          The cost depends on the number of pages, features, platform and content required. A simple brochure website costs less than an E-commerce store or a custom-built web application. Chine Digital provides a clear, itemised quote after a free consultation, so you know exactly what is included before work begins.{' '}
          <a
            href={QUOTE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={extLinkClass}
          >
            <span>Request your free quote</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
          </a>
          .
        </>
      ),
    },
    {
      q: 'How long does it take to build a small business website?',
      a: 'Timeframes depend on the size of the site and how quickly content and feedback are provided. Smaller websites are generally faster to complete than E-commerce or custom projects. We give you a project timeline at the start and keep you updated at each stage.',
    },
    {
      q: 'Will my new website be optimised for Google?',
      a: (
        <>
          Yes. Every website we build includes on-page SEO foundations: keyword-focused page structure, metadata, fast loading, mobile responsiveness, schema markup and internal linking. For ongoing growth, we also offer dedicated{' '}
          <button
            type="button"
            onClick={() => onNavigate('seo')}
            className={inlineLinkClass}
          >
            SEO
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('google-business-profile')}
            className={inlineLinkClass}
          >
            Google Business Profile optimisation
          </button>{' '}
          services.
        </>
      ),
    },
    {
      q: 'Can you help my business appear in Google AI Overviews?',
      a: 'No one can guarantee placement in AI Overviews, but we can improve your chances. Google says AI features draw on helpful, original, well-structured content from sites that are indexed and technically sound. We build your website and content around those principles, including clear answers to customer questions and structured business information.',
    },
    {
      q: 'What is the difference between SEO, AEO and GEO?',
      a: "SEO (search engine optimisation) helps your website rank in Google's search results. AEO (answer engine optimisation) structures content so it can be shown as a direct answer, such as a featured snippet or voice result. GEO (generative engine optimisation) helps AI tools like Google AI Overviews, Gemini and ChatGPT understand and reference your business.",
    },
    {
      q: 'Will I be able to update my website myself?',
      a: (
        <>
          Yes. If you would like to manage your own content, we can build on{' '}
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
            onClick={() => onNavigate('shopify-website-development')}
            className={inlineLinkClass}
          >
            Shopify
          </button>{' '}
          or WooCommerce and show you how to update text, images and products. We also offer{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-maintenance')}
            className={inlineLinkClass}
          >
            maintenance
          </button>{' '}
          and support if you would rather leave it to us.
        </>
      ),
    },
    {
      q: 'Can you redesign my existing website?',
      a: 'Yes. We redesign existing websites to improve their look, speed, mobile experience and search performance. We plan redirects and keep valuable content so you do not lose the visibility you have already earned.',
    },
    {
      q: 'Do you only work with Gold Coast businesses?',
      a: 'No. We are based on the Gold Coast and work closely with local businesses, but we also design and develop websites for small businesses across Queensland and Australia.',
    },
  ];

  const scrollToIndustries = () => {
    const el = document.getElementById('sb-industries');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="php-page-typography relative z-10 pb-20 sm:pb-24">
      {/* =====================================================================
          1. FUTURISTIC HERO WITH AMBIENT BACKGROUND IMAGE — EXACT HEADER WIDTH
      ===================================================================== */}
      <section className="sb-photo-band relative pt-10 sm:pt-14 pb-16 sm:pb-20 overflow-hidden bg-[#050814]">
        {/* Ambient Full-Bleed Background Image */}
        <img
          src={aiSearchBgImg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/80 via-[#050814]/70 to-[#060A17]"
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-5">
              <h1 className="php-gradient-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08]">
                Small Business Website Design Gold Coast
              </h1>

              <p className="text-base sm:text-lg text-white font-medium leading-relaxed">
                Custom websites that help Gold Coast businesses get found on Google, earn trust at first glance and turn visitors into enquiries.
              </p>

              <h2 className="php-gradient-heading-subtle text-lg sm:text-xl font-semibold leading-snug">
                Professional, SEO-Ready Websites for Small Businesses Across the Gold Coast and Australia
              </h2>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 shadow-lg shadow-[#0866FF]/30 transition-all"
                >
                  <span>Get a Free Website Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="tel:0485921955"
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call 0485 921 955</span>
                </a>
              </div>

              <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {heroTrustItems.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-[#A8B3C7]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                    <span className="text-white font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual Column — Bespoke Generated Hero Image */}
            <div className="lg:col-span-6">
              <div className="php-float relative rounded-3xl overflow-hidden border border-[#38BDF8]/35 bg-[#0D162C]/80 p-2.5 shadow-[0_24px_70px_-18px_rgba(8,102,255,0.45)]">
                {!heroImgFailed ? (
                  <img
                    src={heroShowcaseImg}
                    alt="Small Business Website Design Gold Coast"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center border border-white/10">
                    <Globe className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. WEBSITE DESIGN BUILT FOR GOLD COAST SMALL BUSINESSES
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="hologram-frame bg-[#0D162C]/80 p-2.5">
                {!localUxImgFailed ? (
                  <img
                    src={localBusinessUxImg}
                    alt="Website Design Built for Gold Coast Small Businesses"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setLocalUxImgFailed(true)}
                    className="w-full aspect-[16/10] object-cover rounded-2xl"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] rounded-2xl bg-[#090E20] flex items-center justify-center">
                    <Briefcase className="w-12 h-12 text-[#38BDF8]" />
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <h2 className="php-gradient-heading text-3xl sm:text-4xl font-bold leading-tight">
                Website Design Built for Gold Coast Small Businesses
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                For most small businesses, the website is the first place a potential customer checks before they call, book or buy. If it is slow, outdated or hard to use on a phone, that customer often moves on to a competitor. We have been helping businesses solve that problem since 2017, from our base in Carrara on the Gold Coast.
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Whether you are a tradie in Nerang, a café in Burleigh Heads, a clinic in Robina or a professional services firm in Southport, we design your website around your customers, your services and the enquiries you want more of.{' '}
                <button
                  type="button"
                  onClick={scrollToIndustries}
                  className={inlineLinkClass}
                >
                  See the industries we work with
                </button>
                .
              </p>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Chine Digital is a Gold Coast web design and digital agency that builds custom websites for small and medium-sized businesses. Every site we create is mobile-friendly, fast-loading and set up for{' '}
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
                  AI search
                </button>
                , so customers can find you on Google, trust what they see and contact you easily.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. WHAT MAKES A GOOD SMALL BUSINESS WEBSITE? (CENTERED CARDS)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="php-gradient-heading text-3xl sm:text-4xl font-bold leading-tight">
              What Makes a Good Small Business Website?
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-gradient-to-r from-[#0866FF] to-[#18C8FF]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              A good small business website clearly explains what you do, who you help and where you operate, and makes it simple for visitors to get in touch. It should load quickly, work well on mobile, be easy for Google to understand and give people a reason to trust you.
            </p>
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              In practice, that means getting a handful of fundamentals right. For broader advice on running a business online, the Australian Government&apos;s{' '}
              <a
                href="https://business.gov.au/"
                target="_blank"
                rel="noopener noreferrer"
                className={extLinkClass}
              >
                <span>business.gov.au</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
              </a>{' '}
              is also a useful resource.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {goodWebsiteFundamentals.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="nexus-card rounded-2xl p-7 flex flex-col items-center text-center space-y-4 border-t-2 border-t-[#38BDF8]/60"
                >
                  <div className="nexus-icon-box">
                    <Icon className="w-5 h-5 text-[#38BDF8]" />
                  </div>
                  <h3 className="php-gradient-heading-subtle text-lg sm:text-xl font-bold">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A8B3C7] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. OUR SMALL BUSINESS WEBSITE DESIGN SERVICES (CENTERED BENTO)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="php-gradient-heading text-3xl sm:text-4xl font-bold leading-tight">
              Our Small Business Website Design Services
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-gradient-to-r from-[#0866FF] to-[#18C8FF]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {designServices.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className={`${
                    service.featured ? 'nexus-card-active' : 'nexus-card'
                  } rounded-3xl p-8 sm:p-10 flex flex-col items-center justify-center text-center gap-5 relative overflow-hidden`}
                >
                  {service.featured && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#0866FF] via-[#38BDF8] to-[#18C8FF]"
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

                    <h3 className="php-gradient-heading text-xl sm:text-2xl font-bold leading-snug">
                      {service.title}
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
          5. SEO, AEO AND GEO BUILT IN FROM DAY ONE (FULL-BLEED BACKGROUND IMAGE)
      ===================================================================== */}
      <section className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]">
        <img
          src={aiSearchBgImg}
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
            <h2 className="php-gradient-heading text-3xl sm:text-4xl font-bold leading-tight">
              SEO, AEO and GEO Built In From Day One
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-gradient-to-r from-[#0866FF] to-[#18C8FF]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              A beautiful website is only useful if people can find it. That is why search optimisation is part of every build, not an add-on at the end.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {searchPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="nexus-card rounded-3xl p-7 sm:p-8 flex flex-col items-center text-center space-y-4 border-t-2 border-t-[#38BDF8]/65"
                >
                  <div className="nexus-icon-box nexus-icon-box-active">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="php-gradient-heading-subtle text-xl font-bold leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                    {pillar.content}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="nexus-card-active rounded-2xl p-6 sm:p-8 border border-[#38BDF8]/40 text-center max-w-5xl mx-auto">
            <p className="text-sm sm:text-base text-white leading-relaxed">
              <strong className="text-[#38BDF8]">How AI search works:</strong>{' '}
              <a
                href="https://developers.google.com/search/docs/appearance/ai-features"
                target="_blank"
                rel="noopener noreferrer"
                className={extLinkClass}
              >
                <span>Google&apos;s own guide to AI features and your website</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
              </a>{' '}
              says standard SEO best practices still apply. Google rewards helpful, reliable, people-first content on technically sound websites, so that is exactly what we build.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. OUR WEBSITE DESIGN PROCESS (CENTERED 6-STAGE TIMELINE)
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="php-gradient-heading text-3xl sm:text-4xl font-bold leading-tight">
              Our Website Design Process
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-gradient-to-r from-[#0866FF] to-[#18C8FF]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              We keep the process simple and transparent so you always know what is happening and what comes next.
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-12 right-12 h-[2px] bg-gradient-to-r from-[#0866FF]/40 via-[#38BDF8]/70 to-[#18C8FF]/40"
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
                    <h3 className="php-gradient-heading-subtle text-base sm:text-lg font-bold leading-snug">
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
          7. MORE THAN A WEBSITE: DIGITAL SOLUTIONS THAT GROW WITH YOU
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="text-center max-w-4xl mx-auto mb-12 space-y-4">
            <h2 className="php-gradient-heading text-3xl sm:text-4xl font-bold leading-tight">
              More Than a Website: Digital Solutions That Grow With You
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-gradient-to-r from-[#0866FF] to-[#18C8FF]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              As your business grows, your digital needs change. Because we are a full-service digital technology agency, you can keep working with one team rather than juggling several suppliers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {growthSolutions.map((sol) => {
              const Icon = sol.icon;
              return (
                <div
                  key={sol.title}
                  className="nexus-card rounded-2xl p-7 flex flex-col items-center text-center space-y-4"
                >
                  <div className="nexus-icon-box">
                    <Icon className="w-5 h-5 text-[#38BDF8]" />
                  </div>
                  <h3 className="php-gradient-heading-subtle text-lg sm:text-xl font-bold">
                    {sol.route ? (
                      <button
                        type="button"
                        onClick={() => onNavigate(sol.route!)}
                        className="cursor-pointer hover:opacity-85 transition-opacity"
                      >
                        {sol.title}
                      </button>
                    ) : (
                      sol.title
                    )}
                  </h3>
                  <p className="text-sm text-[#A8B3C7] leading-relaxed">
                    {sol.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. WHY GOLD COAST BUSINESSES CHOOSE CHINE DIGITAL
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <h2 className="php-gradient-heading text-3xl sm:text-4xl font-bold leading-tight">
                Why Gold Coast Businesses Choose Chine Digital
              </h2>
              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                There are many web design agencies on the Gold Coast. Here is what working with us looks like. You can also learn more{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className={inlineLinkClass}
                >
                  about us
                </button>
                , browse our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className={inlineLinkClass}
                >
                  portfolio
                </button>{' '}
                or read our case studies.
              </p>
              <div className="pt-2">
                <a
                  href={CONTACT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-[#0866FF]/25 transition-all"
                >
                  <span>Talk to our team</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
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
                    <h3 className="php-gradient-heading-subtle text-lg sm:text-xl font-bold">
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
          9. SERVING THE GOLD COAST & AUSTRALIA (FULL-BLEED GOLD COAST BACKDROP)
      ===================================================================== */}
      <section
        id="sb-industries"
        className="sb-photo-band relative py-20 sm:py-24 border-t border-white/10 overflow-hidden bg-[#050814]"
      >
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

        <div className={`${SITE_CONTAINER} relative z-10 space-y-12`}>
          <div className="text-center max-w-4xl mx-auto space-y-4">
            <h2 className="php-gradient-heading text-3xl sm:text-4xl font-bold leading-tight">
              Serving the Gold Coast and Businesses Across Australia
            </h2>
            <div className="h-[3px] w-16 mx-auto rounded-full bg-gradient-to-r from-[#0866FF] to-[#18C8FF]" />
            <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
              We work with small businesses throughout the Gold Coast and also design and develop websites for businesses across Queensland and Australia, working remotely with clear communication at every stage.
            </p>
          </div>

          {/* Locations Glass Strip */}
          <div className="nexus-card rounded-2xl p-6 sm:p-8 text-center">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 text-sm sm:text-base font-medium text-white">
              {serviceAreas.map((area, index) => (
                <React.Fragment key={area}>
                  <span>{area}</span>
                  {index < serviceAreas.length - 1 && (
                    <span className="text-[#38BDF8]" aria-hidden="true">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Industries Showcase */}
          <div className="space-y-6">
            <h3 className="php-gradient-heading-subtle text-2xl sm:text-3xl font-bold text-center">
              Websites for every industry
            </h3>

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
        </div>
      </section>

      {/* =====================================================================
          10. SMALL BUSINESS WEBSITE DESIGN GOLD COAST: FREQUENTLY ASKED QUESTIONS
      ===================================================================== */}
      <section className="py-16 sm:py-20 border-t border-white/10">
        <div className={SITE_CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="php-gradient-heading text-3xl sm:text-4xl font-bold leading-tight">
                Small Business Website Design Gold Coast: Frequently Asked Questions
              </h2>
              <div className="h-[3px] w-16 rounded-full bg-gradient-to-r from-[#0866FF] to-[#18C8FF]" />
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
                </a>{' '}
                or read practical tips on the{' '}
                <a
                  href="https://chinedigital.com.au/blog/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={extLinkClass}
                >
                  <span>Chine Digital blog</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>
                .
              </p>
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const panelId = `sb-faq-panel-${idx}`;
                const buttonId = `sb-faq-btn-${idx}`;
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
          11. READY TO GROW YOUR BUSINESS ONLINE? (FINAL CTA WITH BACKDROP IMAGE)
      ===================================================================== */}
      <section className="pt-8 pb-4">
        <div className={SITE_CONTAINER}>
          <div className="sb-photo-band relative rounded-3xl overflow-hidden border border-[#38BDF8]/40 p-8 sm:p-12 lg:p-16 bg-[#050814]">
            <img
              src={goldCoastBgImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-30"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050814]/82 via-[#060A17]/80 to-[#050814]/92"
            />

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
              <h2 className="php-gradient-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                Ready to Grow Your Business Online?
              </h2>

              <p className="text-sm sm:text-base text-[#A8B3C7] leading-relaxed">
                Your website should be your hardest-working salesperson. If you are ready for a professional, search-ready website that helps customers find you and choose you, let&apos;s talk.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <a
                  href={QUOTE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-[#0866FF]/30 transition-all"
                >
                  <span>Get Your Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="tel:0485921955"
                  className="px-6 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call 0485 921 955</span>
                </a>
              </div>

              <p className="text-sm text-[#A8B3C7] pt-1">
                Or{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className={inlineLinkClass}
                >
                  contact us
                </button>{' '}
                · email{' '}
                <a
                  href="mailto:admin@chinedigital.com.au"
                  className="text-[#38BDF8] hover:text-[#18C8FF] underline decoration-[#38BDF8]/40 hover:decoration-[#18C8FF] underline-offset-4 font-semibold inline-flex items-center gap-1.5 transition-colors"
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
