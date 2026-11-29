import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  ChevronDown,
  Code2,
  Compass,
  FileCheck2,
  Gauge,
  Globe,
  HelpCircle,
  Layers,
  Mail,
  MapPin,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
  Target,
} from 'lucide-react';
import { BRAND_INFO } from '../data/chineContent';
import { getServiceCategoryBySlug } from '../data/servicesCatalog';
import { PageRoute } from '../types';
import seoHeroStrategyPhoto from '../assets/images/seo_hero_strategy_1794655970121.webp';
import seoTechnicalWorkspacePhoto from '../assets/images/seo_technical_workspace_1794655973364.webp';
import seoGoldCoastCommercePhoto from '../assets/images/seo_gold_coast_commerce_1794655972125.webp';

interface SeoPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const SeoPage: React.FC<SeoPageProps> = ({
  onNavigate,
  onOpenEstimator,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [workspaceImgFailed, setWorkspaceImgFailed] = useState(false);
  const [coastImgFailed, setCoastImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const categoryObj = getServiceCategoryBySlug('service-marketing');
  const relatedServices = categoryObj
    ? categoryObj.subServices.filter((s) => s.slug !== 'seo').slice(0, 4)
    : [];

  const inlineLinkClass =
    'text-[#38BDF8] hover:underline font-semibold cursor-pointer inline';

  const approachSteps = [
    {
      num: '01',
      title: 'Understand your business',
      desc: 'Discuss your services, customers, service areas and goals.',
    },
    {
      num: '02',
      title: 'Review your starting point',
      desc: 'Assess your website, search visibility, competitors and available performance data.',
    },
    {
      num: '03',
      title: 'Set priorities',
      desc: 'Agree on the scope and identify the pages and issues that deserve attention first.',
    },
    {
      num: '04',
      title: 'Implement improvements',
      desc: 'Develop content, address technical barriers and strengthen relevant local signals.',
    },
    {
      num: '05',
      title: 'Review and refine',
      desc: 'Assess search performance and tracked enquiries to guide the next stage.',
    },
  ];

  const faqs = [
    {
      q: 'How long does SEO take?',
      a: 'SEO is ongoing work. Meaningful improvements often take several months, depending on competition, your website’s condition and the scope of changes. We assess your starting point before discussing expectations.',
    },
    {
      q: 'How much does SEO cost?',
      a: 'Pricing depends on your goals, competition, website size and required work. Contact us for a tailored scope covering priorities, deliverables and costs.',
    },
    {
      q: 'Can you guarantee Google rankings or AI Overview inclusion?',
      a: 'No. Search platforms control their results. We focus on improving relevance, accessibility and credibility without promising positions or AI citations we cannot control.',
    },
    {
      q: 'Do I need a new website?',
      a: 'Not necessarily. Many websites can improve through targeted technical and content changes. We recommend a rebuild only when the existing platform or structure creates meaningful limitations.',
    },
    {
      q: 'Can SEO help generate enquiries?',
      a: 'SEO can attract people searching for your offer. Turning visits into enquiries also depends on your services, credibility, website experience and contact options.',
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
              <span>Chine Digital · Gold Coast SEO Agency Since 2017 · Technical, Local &amp; AI Search</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              SEO Gold Coast – Help More Customers Find Your Business
            </h1>

            <div className="text-lg sm:text-xl font-semibold text-[#38BDF8] font-['Outfit'] leading-snug">
              Local SEO, stronger websites and AI search optimisation built around your business goals.
            </div>

            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed max-w-2xl">
              Turn relevant searches into opportunities with Chine Digital. We help Gold Coast businesses improve their online presence through practical SEO strategies, useful content and websites that make it easier to enquire.
            </p>

            <div className="text-xs sm:text-sm text-[#8E9EB5]">
              <button
                type="button"
                onClick={onOpenEstimator}
                className={inlineLinkClass}
              >
                Request an SEO Quote
              </button>{' '}
              or call{' '}
              <a
                href="tel:0485921955"
                className="text-white hover:text-[#38BDF8] font-semibold font-mono tabular-nums"
              >
                0485 921 955
              </a>
              .
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/25"
              >
                <span>Request an SEO Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="px-5 py-3 rounded-xl bg-[#0D162C] border border-[#1E3A8A] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 hover:border-[#38BDF8]"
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
                  <Search className="w-10 h-10 text-[#38BDF8]" />
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    SEO Strategy &amp; Search Growth
                  </span>
                </div>
              ) : (
                <img
                  src={seoHeroStrategyPhoto}
                  alt="Chine Digital Gold Coast SEO strategists reviewing website search performance"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-64 sm:h-72 lg:h-[310px] object-cover rounded-2xl"
                />
              )}
              <div className="px-3 py-1.5 flex items-center justify-between text-xs text-[#8E9EB5]">
                <span className="font-semibold text-white font-['Outfit']">
                  SEO Gold Coast | Chine Digital
                </span>
                <span className="tabular-nums text-[#38BDF8] font-mono">
                  Search Strategy · Web Engineering · Est. 2017
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: SEO SERVICES INTRO + COMMERCIAL INTENT FOCUS */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4 lg:pr-8 lg:border-r lg:border-white/10 flex flex-col justify-between h-full">
            <div className="space-y-3">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Gold Coast &amp; Australia-Wide Search Visibility</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                SEO Services for Gold Coast Businesses Ready to Grow
              </h2>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Search engine optimisation helps your website appear when people search for your services, products or expertise. Effective SEO connects what customers need with clear, trustworthy information and a website they can confidently use.
              </p>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Chine Digital is a Gold Coast digital agency established in 2017, supporting small and medium-sized businesses locally and across Australia. Our SEO services bring together keyword research, technical improvements, content development and local search optimisation.
              </p>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Whether you want more service enquiries, stronger visibility for your online store or a clearer presence in AI-assisted search, we build the strategy around your customers and commercial priorities.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#8E9EB5]">
              <span>Technical SEO · Content · Local Search · AI Search</span>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-[#38BDF8] hover:underline font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Discuss Your SEO Goals</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="nexus-pill">
              <Target className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Commercial Intent Focus</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              A Search Strategy Built Around Your Customers
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Your business does not need traffic from everyone. It needs visibility among people who are likely to become customers.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We research how your audience searches, review competing websites and identify opportunities across your main services. This includes commercial searches, location-specific enquiries and questions customers ask before making a decision.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              For a local service business, that might mean improving service pages and Google Maps visibility. For an online retailer, it could mean strengthening product categories and purchase-focused content.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Our recommendations connect search intent with the right page, helping visitors find useful answers and a clear next step.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT OUR GOLD COAST SEO SERVICES INCLUDE (6 BENTO CARDS) */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 max-w-3xl">
          <div className="nexus-pill">
            <Search className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Comprehensive Search Optimisation</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            What Our Gold Coast SEO Services Include
          </h2>
          <div className="nexus-title-line !mx-0" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 01 */}
          <div className="lg:col-span-7 nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-semibold text-[#38BDF8] tabular-nums">
                01. Technical Foundation
              </span>
              <div className="nexus-icon-box">
                <Gauge className="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
              Website Audits and Technical SEO
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              A useful strategy starts with understanding your website. We assess issues that may affect crawling, indexing, usability and search visibility, then prioritise improvements according to their likely business value.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Areas we review include page structure, internal links, duplicate content, redirects, mobile usability and loading performance. Where necessary, our{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-speed-optimisation')}
                className={inlineLinkClass}
              >
                website speed optimisation
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-development')}
                className={inlineLinkClass}
              >
                development services
              </button>{' '}
              can support implementation.
            </p>
          </div>

          {/* 02 */}
          <div className="lg:col-span-5 nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-semibold text-[#38BDF8] tabular-nums">
                02. Page Mapping &amp; Copy
              </span>
              <div className="nexus-icon-box">
                <Search className="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
              Keyword Research and On-Page Optimisation
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We identify relevant search terms and map them to appropriate pages. This helps each page serve a clear purpose and reduces unnecessary overlap between services.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              On-page work can include titles, meta descriptions, headings, page copy, image descriptions and internal links. Keywords are used naturally, with wording that explains your offer rather than repeating phrases for search engines.
            </p>
          </div>

          {/* 03 */}
          <div className="lg:col-span-6 nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-semibold text-[#38BDF8] tabular-nums">
                03. Regional Presence
              </span>
              <div className="nexus-icon-box">
                <MapPin className="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
              Local SEO and Google Business Profile Optimisation
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Local visibility matters when customers want a nearby provider. Our{' '}
              <button
                type="button"
                onClick={() => onNavigate('local-seo')}
                className={inlineLinkClass}
              >
                local SEO services
              </button>{' '}
              connect your website content with the areas you genuinely serve.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We also provide{' '}
              <button
                type="button"
                onClick={() => onNavigate('google-business-profile')}
                className={inlineLinkClass}
              >
                Google Business Profile optimisation
              </button>
              , including reviews of business details, categories, services and website links.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Accurate information, genuine customer feedback and useful local content help customers assess your business. We avoid artificial location claims and repetitive suburb pages that offer little value.
            </p>
          </div>

          {/* 04 */}
          <div className="lg:col-span-6 nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-semibold text-[#38BDF8] tabular-nums">
                04. Trust &amp; Buyer Clarity
              </span>
              <div className="nexus-icon-box">
                <FileCheck2 className="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
              Helpful Content and Business Credibility
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Good content answers the questions that influence a buying decision: what you provide, who it suits, how it works and what happens next.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We develop service content and supporting resources around those needs. Where available, your genuine project examples, team expertise and customer experiences can add evidence.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Our approach follows Google’s guidance on helpful, reliable content. We focus on information your business can substantiate, with clear explanations and appropriate supporting sources.
            </p>
          </div>

          {/* 05 */}
          <div className="lg:col-span-5 nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-semibold text-[#38BDF8] tabular-nums">
                05. Online Stores
              </span>
              <div className="nexus-icon-box">
                <ShoppingBag className="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
              E-commerce SEO
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Online stores need search visibility across categories, products and buying questions. Our{' '}
              <button
                type="button"
                onClick={() => onNavigate('ecommerce-seo')}
                className={inlineLinkClass}
              >
                E-commerce SEO services
              </button>{' '}
              address site structure, product information, internal linking and technical issues that can affect discovery.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              With capabilities across{' '}
              <button
                type="button"
                onClick={() => onNavigate('shopify-website-development')}
                className={inlineLinkClass}
              >
                Shopify
              </button>
              ,{' '}
              <button
                type="button"
                onClick={() => onNavigate('ecommerce-website-design')}
                className={inlineLinkClass}
              >
                WooCommerce
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => onNavigate('custom-ecommerce-development')}
                className={inlineLinkClass}
              >
                custom E-commerce development
              </button>
              , we can connect SEO recommendations with practical website changes.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              The focus is attracting relevant shoppers and helping them move confidently towards a purchase.
            </p>
          </div>

          {/* 06 */}
          <div className="lg:col-span-7 nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-semibold text-[#38BDF8] tabular-nums">
                06. Answer &amp; Generative Discovery
              </span>
              <div className="nexus-icon-box">
                <Bot className="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
              AI Search Optimisation, AEO and GEO
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Customers increasingly use AI-assisted search to explore options, compare providers and ask detailed questions.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Answer engine optimisation, or AEO, focuses on making information useful for answer-based experiences. Generative engine optimisation, or GEO, describes work aimed at improving discoverability within AI-generated responses. Both overlap with strong SEO.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Our{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-search-optimisation')}
                className={inlineLinkClass}
              >
                AI search optimisation services
              </button>{' '}
              focus on clear service information, direct answers, consistent business details and original expertise. Relevant structured data may help describe page content, but it must reflect what visitors can actually see.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Google’s guidance for generative AI search reinforces the importance of valuable content and sound technical foundations. There is no special markup that guarantees an AI Overview appearance. We help your business build those foundations while keeping enquiries and customer experience central.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHY CHOOSE CHINE DIGITAL FOR SEO */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="nexus-pill">
                <Code2 className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Strategy Connected With Code &amp; Design</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Why Choose Chine Digital for SEO?
              </h2>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                SEO recommendations only drive commercial impact when your website infrastructure, content architecture, and conversion experience work together cleanly.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5">
                {workspaceImgFailed ? (
                  <div className="w-full h-52 rounded-2xl bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center">
                    <Code2 className="w-8 h-8 text-[#38BDF8]" />
                  </div>
                ) : (
                  <img
                    src={seoTechnicalWorkspacePhoto}
                    alt="Chine Digital web developer and SEO specialist inspecting search visibility and site code"
                    referrerPolicy="no-referrer"
                    onError={() => setWorkspaceImgFailed(true)}
                    className="w-full h-52 sm:h-60 object-cover rounded-2xl"
                  />
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/10">
            <div className="p-6 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2.5">
              <div className="flex items-center gap-2 text-[#38BDF8]">
                <Code2 className="w-4 h-4 shrink-0" />
                <h3 className="text-base font-bold text-white font-['Outfit']">
                  SEO Knowledge Connected With Development Expertise
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                SEO recommendations often require website changes. Our capabilities in{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-development')}
                  className={inlineLinkClass}
                >
                  custom website development
                </button>
                , PHP, HTML, CSS, JavaScript and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('wordpress-website-development')}
                  className={inlineLinkClass}
                >
                  WordPress
                </button>{' '}
                help connect strategy with implementation.
              </p>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                We can consider content, performance and usability together, including whether an existing website needs focused improvements or a broader redesign.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2.5">
              <div className="flex items-center gap-2 text-[#38BDF8]">
                <Layers className="w-4 h-4 shrink-0" />
                <h3 className="text-base font-bold text-white font-['Outfit']">
                  Support Across Your Digital Business
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Our expertise extends to web design, digital marketing, AI automation, E-commerce, custom software and mobile app development.
              </p>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                That broader perspective helps connect customer acquisition with what happens after an enquiry, from landing pages and contact forms to business integrations. Recommendations remain focused on what your business needs.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2.5">
              <div className="flex items-center gap-2 text-[#38BDF8]">
                <Compass className="w-4 h-4 shrink-0" />
                <h3 className="text-base font-bold text-white font-['Outfit']">
                  Clear Advice and Practical Priorities
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                You should understand the work being recommended and the outcomes it is intended to support. We explain priorities in straightforward language and help you assess progress using relevant measures.
              </p>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className={inlineLinkClass}
                >
                  Learn more about Chine Digital
                </button>{' '}
                and how we support Australian businesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: 5-STAGE CAMPAIGN APPROACH */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="space-y-2">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Structured Implementation</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              How We Approach Your SEO Campaign
            </h2>
            <div className="nexus-title-line !mx-0" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {approachSteps.map((st) => (
              <div
                key={st.num}
                className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2"
              >
                <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                  {st.num}.
                </div>
                <h3 className="text-base font-bold text-white font-['Outfit']">
                  {st.title}:
                </h3>
                <p className="text-xs text-[#8E9EB5] leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
            Where tracking is configured, useful measures include organic visits, relevant search visibility, enquiry forms and phone-link interactions. These indicators help connect activity with business opportunities.
          </div>
        </div>
      </section>

      {/* SECTION 5: SUPPORTING BUSINESSES ACROSS THE GOLD COAST */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5">
              {coastImgFailed ? (
                <div className="w-full h-64 rounded-2xl bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center">
                  <Globe className="w-10 h-10 text-[#38BDF8]" />
                </div>
              ) : (
                <img
                  src={seoGoldCoastCommercePhoto}
                  alt="Gold Coast commercial corridor and coastal skyline in Queensland Australia"
                  referrerPolicy="no-referrer"
                  onError={() => setCoastImgFailed(true)}
                  className="w-full h-64 sm:h-72 object-cover rounded-2xl"
                />
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="nexus-pill">
              <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Southport · Surfers Paradise · Broadbeach · Robina · Nerang · Burleigh Heads</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Supporting Businesses Across the Gold Coast
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We work with businesses throughout the Gold Coast, including Southport, Surfers Paradise, Broadbeach, Robina, Nerang and Burleigh Heads.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Our services suit trades, professional services, retailers, hospitality businesses and other growing organisations. We also support Australia-wide campaigns, adjusting the strategy to your actual market.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('local-seo')}
                className="px-4 py-2.5 rounded-xl bg-[#060A17]/70 border border-white/10 hover:border-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Explore Local SEO Gold Coast</span>
                <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="px-4 py-2.5 rounded-xl bg-[#060A17]/70 border border-white/10 hover:border-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>View Recent Work</span>
                <ArrowUpRight className="w-4 h-4 text-[#38BDF8]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQs (1-Column Accordion) */}
      <section
        id="seo-faqs"
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
      >
        <div className="text-center space-y-2">
          <div className="nexus-pill">
            <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Common Questions</span>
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
      </section>

      {/* SECTION 7: CLOSING CTA */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-8 sm:p-12 lg:p-16 rounded-3xl border border-[#38BDF8]/35 text-center space-y-6">
          <div className="nexus-pill">
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Gold Coast &amp; Australia-Wide</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Let’s Build Your Gold Coast Search Presence
          </h2>
          <p className="text-xs sm:text-sm text-[#8E9EB5] max-w-2xl mx-auto leading-relaxed">
            Make it easier for the right customers to find and understand your business. Talk to Chine Digital about SEO, local search and AI discoverability aligned with your goals.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onOpenEstimator}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30"
            >
              <span>Request your SEO quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="tel:0485921955"
              className="px-5 py-3 rounded-xl bg-[#0D162C] hover:bg-[#121E3C] border border-[#1E3A8A] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 hover:border-[#38BDF8]"
            >
              <Phone className="w-4 h-4 text-[#38BDF8]" />
              <span>0485 921 955</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm text-[#8E9EB5]">
            <button
              type="button"
              onClick={onOpenEstimator}
              className={inlineLinkClass}
            >
              Request your SEO quote
            </button>
            <span>, call</span>
            <a
              href="tel:0485921955"
              className="text-white hover:text-[#38BDF8] font-semibold font-mono tabular-nums"
            >
              0485 921 955
            </a>
            <span>or email</span>
            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="inline-flex items-center gap-1 text-[#38BDF8] hover:underline font-mono"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>admin@chinedigital.com.au</span>
            </a>
            <span>.</span>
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
                Related Digital Marketing Services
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
