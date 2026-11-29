import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Globe,
  HelpCircle,
  Mail,
  MousePointerClick,
  Phone,
  Search,
  Share2,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO } from '../data/chineContent';
import { getServiceCategoryBySlug } from '../data/servicesCatalog';
import { PageRoute } from '../types';
import serviceDigitalMarketingImg from '../assets/images/service_digital_marketing_1794386953283.webp';

interface DigitalMarketingPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const DigitalMarketingPage: React.FC<DigitalMarketingPageProps> = ({
  onNavigate,
  onOpenEstimator,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const categoryObj = getServiceCategoryBySlug('service-marketing');
  const relatedServices = categoryObj
    ? categoryObj.subServices.filter((s) => s.slug !== 'digital-marketing').slice(0, 4)
    : [];

  const servicesList: {
    title: string;
    desc: string;
    icon: React.ElementType;
    route: PageRoute;
    ctaLabel: string;
  }[] = [
    {
      title: 'SEO and Local SEO',
      desc: 'Our SEO services improve how your website ranks for the searches your customers use. We cover technical SEO, on-page optimisation, content and links. For businesses serving nearby customers, local SEO and Google Business Profile optimisation help you appear in the map pack for searches such as “near me”.',
      icon: Search,
      route: 'seo',
      ctaLabel: 'Explore SEO & Local SEO',
    },
    {
      title: 'AI Search Optimisation (AEO and GEO)',
      desc: 'More people now get answers from Google AI Overviews, AI Mode and AI assistants. Google states that the same SEO best practices apply and no special markup is required to appear in these features. Our AI search optimisation focuses on what matters: crawlable pages, clear answers to real questions, accurate business information and content that shows genuine expertise. This is the core of answer engine optimisation (AEO) and generative engine optimisation (GEO).',
      icon: Bot,
      route: 'ai-search-optimisation',
      ctaLabel: 'Explore AI Search (AEO & GEO)',
    },
    {
      title: 'Google Ads and Pay-Per-Click',
      desc: 'Pay-per-click advertising puts your business at the top of search results while organic rankings build. We set up and manage campaigns with tight location targeting, relevant keywords and conversion tracking, so you can see what each enquiry costs.',
      icon: MousePointerClick,
      route: 'google-ads',
      ctaLabel: 'Explore Google Ads',
    },
    {
      title: 'Social Media Marketing',
      desc: 'Our social media marketing keeps your brand visible and trusted on platforms such as Facebook, Instagram and LinkedIn, through organic content and targeted paid campaigns.',
      icon: Share2,
      route: 'social-media-marketing',
      ctaLabel: 'Explore Social Media Marketing',
    },
    {
      title: 'E-commerce Marketing',
      desc: 'For online stores, we combine E-commerce SEO with optimised product and category pages. We work across Shopify, WooCommerce and custom E-commerce builds.',
      icon: ShoppingBag,
      route: 'ecommerce-seo',
      ctaLabel: 'Explore E-commerce SEO',
    },
    {
      title: 'Websites Built to Convert',
      desc: 'Marketing only works if your website turns visitors into enquiries. As a website design Gold Coast and website development studio, we build fast, mobile-friendly sites in WordPress, PHP, HTML, CSS and JavaScript. Where needed, we add dedicated landing pages, UI/UX improvements and website speed optimisation.',
      icon: Globe,
      route: 'website-design',
      ctaLabel: 'Explore Website Design',
    },
    {
      title: 'AI Automation and Lead Handling',
      desc: 'We help you respond to leads faster with AI automation, AI chatbots, CRM software and workflow automation, so enquiries are captured, followed up and tracked.',
      icon: Cpu,
      route: 'ai-automation',
      ctaLabel: 'Explore AI Automation',
    },
  ];

  const whyChoosePoints = [
    {
      title: 'Local and established',
      desc: 'a Gold Coast agency operating since 2017, familiar with how local customers search and buy.',
    },
    {
      title: 'One team, end to end',
      desc: 'web design, development, SEO, paid ads, AI automation, software and mobile app development under one roof.',
    },
    {
      title: 'Built for AI search',
      desc: 'content and site structure planned for Google AI Overviews and AI assistants, not just traditional rankings.',
    },
    {
      title: 'Focused on enquiries',
      desc: 'we track calls, forms and sales, not vanity metrics.',
    },
    {
      title: 'Clear communication',
      desc: 'plain-English reporting so you know what we are doing and why.',
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Discovery and audit',
      desc: 'we review your website, Google Business Profile, competitors and current marketing.',
    },
    {
      step: '02',
      title: 'Strategy',
      desc: 'we agree on goals, target keywords, channels and budget.',
    },
    {
      step: '03',
      title: 'Build and optimise',
      desc: 'we fix technical issues, improve key pages and set up conversion tracking.',
    },
    {
      step: '04',
      title: 'Launch',
      desc: 'SEO, content, ads and social campaigns go live.',
    },
    {
      step: '05',
      title: 'Measure and refine',
      desc: 'regular reports show what is working, and we adjust to improve results.',
    },
  ];

  const industries = [
    'Tradies',
    'Construction',
    'Cleaning',
    'Healthcare',
    'Restaurants',
    'Real Estate',
    'Retail',
    'Fitness',
    'Tourism',
    'Removalists',
  ];

  const suburbs = [
    'Southport',
    'Surfers Paradise',
    'Broadbeach',
    'Robina',
    'Burleigh Heads',
    'Varsity Lakes',
    'Nerang',
    'Carrara',
    'Helensvale',
    'Coomera',
    'Mudgeeraba',
    'Coolangatta',
  ];

  const faqs = [
    {
      q: 'What does a digital marketing agency do?',
      a: 'A digital marketing agency helps businesses attract customers online. At Chine Digital, that includes SEO, local SEO, Google Ads, social media marketing, AI search optimisation and conversion-focused website design, all planned around your business goals.',
    },
    {
      q: 'How long does SEO take to work?',
      a: 'Most businesses see early improvements within a few months, while competitive keywords can take longer. Timing depends on your website’s current condition, your competitors and how much content you publish. Google Ads can generate enquiries sooner while SEO builds.',
    },
    {
      q: 'How can my business appear in Google AI Overviews?',
      a: 'There is no shortcut or special code. Google uses its standard search systems for AI Overviews, so your pages need to be indexed, technically sound and genuinely helpful. Clear answers, accurate business details and a well-maintained Google Business Profile all improve your chances.',
    },
    {
      q: 'Is SEO or Google Ads better for a Gold Coast business?',
      a: 'It depends on your goals. Google Ads delivers visibility quickly but stops when you stop paying. SEO takes longer but builds lasting visibility. Many local businesses use both: ads for immediate leads and SEO for long-term growth.',
    },
    {
      q: 'How much does digital marketing cost on the Gold Coast?',
      a: 'Costs depend on the services, your industry and how competitive your market is. We provide a tailored proposal after understanding your goals. Request a quote for a clear breakdown.',
    },
    {
      q: 'Do you only work with Gold Coast businesses?',
      a: 'No. The Gold Coast is our home market, but we work with businesses across Queensland and Australia.',
    },
    {
      q: 'Can you improve a website you didn’t build?',
      a: 'Yes. We can audit your existing site and recommend SEO, speed or design improvements. If a fresh start makes more sense, we also offer website redesign.',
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
              <span>Digital Marketing · Carrara, Gold Coast · Est. 2017</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              Digital Marketing Gold Coast Businesses Can Measure
            </h1>

            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed max-w-2xl">
              Get found on Google, show up in AI search and turn more visitors into enquiries — with a local Gold Coast agency that has been building and marketing websites since 2017.
            </p>

            <div className="text-xs text-[#8E9EB5] font-medium">
              SEO · Google Ads · AI Search · Australia-Wide
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/25"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="px-5 py-3 rounded-xl bg-[#0D162C] border border-[#1E3A8A] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 hover:border-[#38BDF8]"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" />
                <span>Call {BRAND_INFO.phone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/40 bg-[#0D162C] p-2.5 nexus-card-active space-y-2.5">
              <img
                src={serviceDigitalMarketingImg}
                alt="Digital Marketing Gold Coast Businesses Can Measure"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-64 sm:h-72 lg:h-[310px] object-cover rounded-2xl"
              />
              <div className="px-3 py-1.5 flex items-center justify-between text-xs text-[#8E9EB5]">
                <span className="font-semibold text-white font-['Outfit']">
                  Gold Coast Digital Marketing Agency
                </span>
                <span className="text-[#38BDF8] font-mono">Since 2017</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: INTRO & CORE DEFINITION */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4 lg:pr-8 lg:border-r lg:border-white/10">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Carrara, Queensland · Gold Coast</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Gold Coast Digital Marketing Agency for SEO, Google Ads and AI Search Visibility
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                Chine Digital is a Gold Coast digital marketing agency based in Carrara, Queensland. Since 2017 we have helped small and medium-sized businesses grow online through search engine optimisation (SEO), local SEO, Google Ads, social media marketing, AI search optimisation and conversion-focused websites. Everything is planned and delivered by one team, so your website, marketing and technology work together instead of pulling in different directions.
              </p>
              <p>
                Whether you run a trade business in Nerang, a clinic in Robina or an online store shipping Australia-wide, our goal is the same: put your business in front of the people already searching for what you offer, and make it easy for them to get in touch.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between h-full">
            <div className="space-y-3">
              <div className="nexus-pill">
                <Search className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Core Definition</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                What Is Digital Marketing?
              </h2>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Digital marketing is the use of online channels, search engines, AI search tools, websites, social media, paid ads and email, to attract customers and generate enquiries. For a Gold Coast business, it means appearing when locals search for your service, building trust before they call, and tracking which channels bring in real leads.
              </p>
            </div>
            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs sm:text-sm">
              <span className="text-[#38BDF8] font-semibold">Measurable Lead Generation</span>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-white hover:text-[#38BDF8] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Discuss Strategy</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 7 FULL-FUNNEL GROWTH CHANNELS */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Full-Funnel Growth Channels</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Our Digital Marketing Services on the Gold Coast
            </h2>
            <div className="nexus-title-line !mx-0" />
          </div>
          <p className="text-xs sm:text-sm text-[#8E9EB5] max-w-lg leading-relaxed">
            We build a plan around your goals, budget and market, then use the channels that fit. You can engage us for one service or a complete strategy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesList.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <div
                key={idx}
                className={`nexus-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between space-y-4 ${
                  idx === 6 ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#38BDF8]">
                      0{idx + 1}
                    </span>
                    <div className="nexus-icon-box">
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
                    {svc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                    {svc.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onNavigate(svc.route)}
                    className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{svc.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: 5-STEP DIGITAL MARKETING PROCESS */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="space-y-2">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Execution &amp; Workflow</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Our Digital Marketing Process
            </h2>
            <div className="nexus-title-line !mx-0" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {processSteps.map((st) => (
              <div
                key={st.step}
                className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2"
              >
                <div className="text-xs font-bold text-[#38BDF8] font-mono">
                  STEP {st.step}
                </div>
                <h3 className="text-base font-bold text-white font-['Outfit']">
                  {st.title}
                </h3>
                <p className="text-xs text-[#8E9EB5] leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY GOLD COAST BUSINESSES CHOOSE CHINE DIGITAL */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Track Record</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Why Gold Coast Businesses Choose Chine Digital
              </h2>
              <div className="nexus-title-line !mx-0" />
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="text-[#38BDF8] hover:underline cursor-pointer"
              >
                Learn more about us
              </button>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="text-white hover:text-[#38BDF8] cursor-pointer"
              >
                View our portfolio and case studies →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {whyChoosePoints.map((pt, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2"
              >
                <div className="flex items-center gap-2 text-[#38BDF8] text-xs sm:text-sm font-bold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{pt.title}</span>
                </div>
                <p className="text-xs text-[#8E9EB5] leading-relaxed">{pt.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: INDUSTRIES & SERVICE AREAS */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4 lg:pr-8 lg:border-r lg:border-white/10">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Industry Expertise</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Digital Marketing for Gold Coast Industries
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Every industry searches differently. We tailor strategies for tradies, construction, cleaning, healthcare, restaurants, real estate, retail, fitness, tourism and removalists.
            </p>
            <div className="flex flex-wrap gap-2">
              {industries.map((ind) => (
                <span
                  key={ind}
                  className="px-3 py-1.5 rounded-lg bg-[#060A17]/70 border border-white/10 text-xs text-white font-medium"
                >
                  {ind}
                </span>
              ))}
            </div>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>See all industries we serve</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="nexus-pill">
              <Globe className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Local &amp; National Reach</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Serving the Gold Coast and Businesses Australia-Wide
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We work with businesses across the Gold Coast, including Southport, Surfers Paradise, Broadbeach, Robina, Burleigh Heads, Varsity Lakes, Nerang, Carrara, Helensvale, Coomera, Mudgeeraba and Coolangatta. We also deliver digital marketing for businesses throughout Queensland and Australia, working remotely with clear communication and regular updates.
            </p>
            <div className="flex flex-wrap gap-2">
              {suburbs.map((sub) => (
                <span
                  key={sub}
                  className="px-3 py-1.5 rounded-lg bg-[#060A17]/70 border border-white/10 text-xs text-[#8E9EB5]"
                >
                  {sub}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQs (1-Column Accordion) */}
      <section
        id="digital-marketing-faqs"
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
      >
        <div className="text-center space-y-2">
          <div className="nexus-pill">
            <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Answers &amp; Clarity</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Digital Marketing Gold Coast FAQs
          </h2>
          <div className="nexus-title-line" />
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={faq.q}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-[#0D162C] border-[#38BDF8]/50'
                    : 'bg-[#0D162C]/50 border-white/5 hover:border-[#38BDF8]/30'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-white font-['Outfit']">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isOpen ? 'text-[#38BDF8] rotate-180' : 'text-[#8E9EB5]'
                    }`}
                  />
                </button>
                <div
                  className={
                    isOpen
                      ? 'px-6 pb-5 pt-2 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed border-t border-white/10'
                      : 'hidden'
                  }
                >
                  {faq.a}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline cursor-pointer"
          >
            More answers on our FAQs page →
          </button>
        </div>
      </section>

      {/* SECTION 7: CLOSING CTA */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-8 sm:p-12 lg:p-16 rounded-3xl border border-[#38BDF8]/35 text-center space-y-6">
          <div className="nexus-pill">
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Gold Coast &amp; Australia-Wide</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Ready to Grow Your Gold Coast Business Online?
          </h2>
          <p className="text-xs sm:text-sm text-[#8E9EB5] max-w-2xl mx-auto leading-relaxed">
            Let’s talk about where your business stands online and what it will take to reach more customers. Tell us about your goals and we’ll recommend a practical digital marketing plan for your business.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onOpenEstimator}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-3 rounded-xl bg-[#0D162C] hover:bg-[#121E3C] border border-[#1E3A8A] text-white text-xs sm:text-sm font-semibold cursor-pointer"
            >
              Contact Us
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm font-semibold">
            <a
              href="tel:0485921955"
              className="flex items-center gap-1.5 text-white hover:text-[#38BDF8]"
            >
              <Phone className="w-4 h-4 text-[#38BDF8]" />
              <span>Phone: 0485 921 955</span>
            </a>
            <a
              href="mailto:admin@chinedigital.com.au"
              className="flex items-center gap-1.5 text-[#38BDF8] hover:underline font-mono"
            >
              <Mail className="w-4 h-4" />
              <span>Email: admin@chinedigital.com.au</span>
            </a>
          </div>

          <div className="text-xs sm:text-sm text-[#8E9EB5]">
            Want to learn more first?{' '}
            <button
              type="button"
              onClick={() => onNavigate('service-marketing')}
              className="text-[#38BDF8] hover:underline font-semibold cursor-pointer"
            >
              Browse our blog for practical SEO and digital marketing tips.
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 8: RELATED SERVICES */}
      {categoryObj && relatedServices.length > 0 && (
        <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                More Digital Marketing Services
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">
                Specialized Digital Marketing Services
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('service-marketing')}
              className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>All Digital Marketing Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedServices.map((svc) => (
              <button
                key={svc.slug}
                type="button"
                onClick={() => onNavigate(svc.slug)}
                className="p-5 rounded-2xl bg-[#0D162C]/80 border border-white/10 hover:border-[#38BDF8]/50 text-left transition-colors cursor-pointer group flex items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-1">
                  <div className="text-sm font-bold text-white group-hover:text-[#38BDF8] truncate font-['Outfit']">
                    {svc.name}
                  </div>
                  <div className="text-xs text-[#8E9EB5] line-clamp-1">
                    {svc.tagline}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#8E9EB5] group-hover:text-[#38BDF8] shrink-0" />
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
