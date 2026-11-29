import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  CheckCircle2,
  ChevronDown,
  Cpu,
  HelpCircle,
  Mail,
  MapPin,
  MousePointerClick,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
  Target,
  Video,
} from 'lucide-react';
import { BRAND_INFO } from '../data/chineContent';
import { getServiceCategoryBySlug } from '../data/servicesCatalog';
import { PageRoute } from '../types';
import googleAdsHeroImg from '../assets/images/google_ads_ppc_hero_1794638109979.webp';
import googleAdsAiMaxImg from '../assets/images/google_ads_ai_max_1794638110826.webp';
import googleAdsLocalImg from '../assets/images/google_ads_local_reach_1794638110207.webp';
import serviceDigitalMarketingImg from '../assets/images/service_digital_marketing_1794386953283.webp';

interface GoogleAdsPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const GoogleAdsPage: React.FC<GoogleAdsPageProps> = ({
  onNavigate,
  onOpenEstimator,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [bannerImgFailed, setBannerImgFailed] = useState(false);
  const [aiMaxImgFailed, setAiMaxImgFailed] = useState(false);
  const [localImgFailed, setLocalImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const categoryObj = getServiceCategoryBySlug('service-marketing');
  const relatedServices = categoryObj
    ? categoryObj.subServices.filter((s) => s.slug !== 'google-ads').slice(0, 4)
    : [];

  const inlineLinkClass =
    'text-[#38BDF8] hover:underline font-semibold cursor-pointer inline';

  const fourPrinciples = [
    {
      title: 'Local intent first',
      desc: 'targeting the Gold Coast suburbs and service areas you actually cover, using search terms your customers really use.',
    },
    {
      title: 'Measurable results',
      desc: 'tracking calls, form submissions and purchases so you can see what each dollar returns.',
    },
    {
      title: 'Relevant landing pages',
      desc: 'sending visitors to pages that match the ad they clicked, built by our own website design team.',
    },
    {
      title: 'Clear reporting',
      desc: 'plain-English reports that explain what happened, what we changed and why.',
    },
  ];

  const adsServices: {
    title: string;
    desc: React.ReactNode;
    icon: React.ElementType;
  }[] = [
    {
      title: 'Google Search Ads',
      desc: 'Text ads that appear at the top of Google results when people search for your services, such as “plumber Southport” or “physio Robina”. Search campaigns capture high-intent demand and are usually the starting point for local service businesses.',
      icon: Search,
    },
    {
      title: 'Performance Max Campaigns',
      desc: "Performance Max uses Google's automation to show your ads across Search, Maps, YouTube, Gmail and the Display Network from one campaign. We set it up with strong conversion data, quality images and clear audience signals so the automation has the right information to work with.",
      icon: Sparkles,
    },
    {
      title: 'Google Shopping Ads for E-commerce',
      desc: (
        <>
          For online stores, Shopping ads show your products with an image, price and store name directly in search results. We optimise your product feed and connect it with your{' '}
          <button
            type="button"
            onClick={() => onNavigate('ecommerce-website-design')}
            className={inlineLinkClass}
          >
            E-commerce website design
          </button>
          , Shopify store or WooCommerce site.
        </>
      ),
      icon: ShoppingBag,
    },
    {
      title: 'Display and Remarketing Ads',
      desc: 'Most visitors do not enquire on their first visit. Remarketing shows relevant ads to people who have already visited your website, keeping your business front of mind while they compare options.',
      icon: Target,
    },
    {
      title: 'YouTube Video Ads',
      desc: 'Video ads build awareness and trust before a customer is ready to buy. We target YouTube ads by location, interests and search behaviour, so your budget reaches people in your market.',
      icon: Video,
    },
    {
      title: 'Conversion and Call Tracking',
      desc: 'We set up Google Ads conversion tracking and Google Analytics 4 events for calls, forms, bookings and purchases. Without accurate tracking, it is impossible to know which keywords and ads are producing real customers.',
      icon: BarChart3,
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Discovery and goals.',
      desc: 'We learn how your business makes money, which services matter most, your service area and what a good lead is worth to you.',
    },
    {
      step: '02',
      title: 'Account audit or setup.',
      desc: 'For existing accounts, we review structure, keywords, search terms, tracking and wasted spend. For new accounts, we build a clean structure from scratch.',
    },
    {
      step: '03',
      title: 'Keyword and competitor research.',
      desc: 'We research local search terms, identify high-intent keywords and build negative keyword lists to block irrelevant searches.',
    },
    {
      step: '04',
      title: 'Ad copy and assets.',
      desc: 'We write clear, compliant ads with relevant headlines, sitelinks, call assets and location assets that follow the Google Ads policies.',
    },
    {
      step: '05',
      title: 'Landing page alignment.',
      desc: 'We check that each ad leads to a fast, relevant page. Where needed, our team builds a dedicated landing page.',
    },
    {
      step: '06',
      title: 'Tracking setup.',
      desc: 'We configure conversion tracking for calls, forms and sales before your budget goes live.',
    },
    {
      step: '07',
      title: 'Launch and weekly optimisation.',
      desc: 'We monitor search terms, bids, budgets and ad performance, then refine what is working and cut what is not.',
    },
    {
      step: '08',
      title: 'Reporting and review.',
      desc: 'You receive regular reports and a plain-English summary of results, changes and next steps.',
    },
  ];

  const aiMaxBullets = [
    'Reviewing the search terms report regularly and adding negative keywords',
    'Setting brand, location and landing page controls so ads stay accurate',
    'Checking automatically generated ad text before it represents your business',
    'Feeding the system accurate conversion data, so automation optimises for real leads',
  ];

  const industriesList = [
    'Tradies and construction companies needing urgent local calls',
    'Cleaning and removalist businesses targeting specific suburbs',
    'Healthcare and fitness providers driving bookings',
    'Restaurants and tourism operators reaching locals and visitors',
    'Real estate agencies generating appraisal and buyer leads',
    'Retail and E-commerce stores selling online',
  ];

  const suburbs = [
    'Carrara',
    'Southport',
    'Surfers Paradise',
    'Broadbeach',
    'Robina',
    'Nerang',
    'Burleigh Heads',
    'Varsity Lakes',
    'Helensvale',
    'Coomera',
    'Palm Beach',
    'Coolangatta',
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'How much does Google Ads cost for a Gold Coast business?',
      a: 'There are two costs: your ad spend, paid directly to Google, and the management fee for running the campaigns. Ad spend depends on how competitive your industry is and how many leads you want. You control the daily budget. We provide a clear quote for management after understanding your goals.',
    },
    {
      q: 'How quickly will I see results from Google Ads?',
      a: 'Ads can start appearing soon after they are approved, so enquiries can begin quickly. Reliable performance data usually takes several weeks to build. Campaigns then improve through ongoing optimisation of keywords, ads and landing pages.',
    },
    {
      q: 'What is the difference between pay-per-click and Google Ads?',
      a: (
        <>
          Pay-per-click (PPC) is an advertising model where you pay each time someone clicks your ad. Google Ads is the most widely used PPC platform. Our broader pay-per-click services and{' '}
          <button
            type="button"
            onClick={() => onNavigate('social-media-marketing')}
            className={inlineLinkClass}
          >
            social media marketing
          </button>{' '}
          cover other paid channels.
        </>
      ),
    },
    {
      q: 'Is Google Ads better than SEO?',
      a: (
        <>
          Neither is better in every situation. Google Ads delivers visibility quickly and gives you precise control over budget and targeting. SEO builds long-term organic visibility. Many Gold Coast businesses use both as part of a complete{' '}
          <button
            type="button"
            onClick={() => onNavigate('digital-marketing')}
            className={inlineLinkClass}
          >
            digital marketing strategy
          </button>
          .
        </>
      ),
    },
    {
      q: 'Can you take over my existing Google Ads account?',
      a: 'Yes. We start with an audit of your account structure, keywords, search terms, conversion tracking and landing pages. You then receive clear recommendations before we make changes.',
    },
    {
      q: 'Can you guarantee results from Google Ads?',
      a: 'No honest agency can guarantee specific results, because performance depends on competition, budget, your offer and your website. What we do commit to is careful management, accurate tracking and transparent reporting.',
    },
    {
      q: 'Do you work with businesses outside the Gold Coast?',
      a: 'Yes. While the Gold Coast is our home market, we manage campaigns for businesses across Queensland and Australia.',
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
              <span>Google Ads Gold Coast · Carrara, Gold Coast · Est. 2017</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              Google Ads Gold Coast: Pay-Per-Click Management That Turns Clicks into Enquiries
            </h1>

            <div className="text-lg sm:text-xl font-semibold text-[#38BDF8] font-['Outfit'] leading-snug">
              Local Google Ads campaigns, built and managed on the Gold Coast, focused on calls, form leads and sales rather than clicks for the sake of clicks.
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed max-w-2xl">
              <h2 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                Expert Google Ads and Pay-Per-Click Management for Gold Coast Businesses
              </h2>
              <p>
                Every day, Gold Coast customers search Google for the services you offer. Chine Digital helps make sure they find you first. As a Carrara-based digital agency operating since 2017, we plan, build and manage Google Ads and pay-per-click campaigns that target high-intent local searches, control wasted spend and turn clicks into calls, bookings and sales.
              </p>
              <p>
                Unlike ad-only agencies, we also design and develop the landing pages and websites your ads lead to, set up accurate conversion tracking and align your paid campaigns with SEO and AI search. That means one accountable Gold Coast team managing the entire journey from search to enquiry, with clear reporting on what your budget delivers.
              </p>
            </div>

            <div className="text-xs sm:text-sm font-medium text-white">
              Serving small and medium-sized businesses across the Gold Coast, South East Queensland and Australia-wide.
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/25"
              >
                <span>Get Your Google Ads Quote</span>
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
                <div className="w-full h-60 sm:h-64 lg:h-[260px] rounded-2xl bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex flex-col items-center justify-center p-6 text-center space-y-2">
                  <MousePointerClick className="w-10 h-10 text-[#38BDF8]" />
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    Google Ads &amp; Pay-Per-Click Gold Coast
                  </span>
                </div>
              ) : (
                <img
                  src={googleAdsHeroImg}
                  alt="Google Ads Gold Coast: Pay-Per-Click Management"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-60 sm:h-64 lg:h-[260px] object-cover rounded-2xl"
                />
              )}
              <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                <div className="p-2.5 rounded-xl bg-[#060A17]/80 border border-white/10">
                  <div className="text-[10px] font-bold text-[#38BDF8] uppercase">Targeting</div>
                  <div className="text-xs font-bold text-white mt-0.5">Local Intent</div>
                </div>
                <div className="p-2.5 rounded-xl bg-[#060A17]/80 border border-white/10">
                  <div className="text-[10px] font-bold text-[#38BDF8] uppercase">Tracking</div>
                  <div className="text-xs font-bold text-white mt-0.5">Calls &amp; Leads</div>
                </div>
                <div className="p-2.5 rounded-xl bg-[#060A17]/80 border border-white/10">
                  <div className="text-[10px] font-bold text-[#38BDF8] uppercase">Carrara HQ</div>
                  <div className="text-xs font-bold text-white mt-0.5">Since 2017</div>
                </div>
              </div>
              <div className="px-3 py-1 flex items-center justify-between text-xs text-[#8E9EB5]">
                <span className="font-semibold text-white font-['Outfit']">
                  Google Ads &amp; Pay-Per-Click Gold Coast | Chine Digital
                </span>
                <span className="text-[#38BDF8] font-mono">Search · PMax · Shopping</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: PPC FUNDAMENTALS & FOUR MANAGEMENT PRINCIPLES */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4 lg:pr-8 lg:border-r lg:border-white/10">
            <div className="nexus-pill">
              <MousePointerClick className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>PPC Fundamentals</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              What Is Google Ads Pay-Per-Click Advertising?
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Google Ads is Google&apos;s pay-per-click (PPC) advertising platform. Your ads appear when people search for the products or services you offer, and you pay only when someone clicks. For a Gold Coast business, that means showing up at the moment a local customer is ready to call, book or buy.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              The platform is powerful, but it is easy to waste money on it. Broad targeting, missing negative keywords, weak landing pages and poor conversion tracking all drain budget without producing enquiries. Good Google Ads management is about controlling those details every week.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Four Management Principles</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                How Chine Digital Manages Google Ads on the Gold Coast
              </h2>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                We treat your ad spend as a business investment, not a marketing experiment. Every campaign we manage is built around four principles:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {fourPrinciples.map((pr) => (
                <div
                  key={pr.title}
                  className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2"
                >
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#38BDF8]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{pr.title}:</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">{pr.desc}</p>
                </div>
              ))}
            </div>

            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              If you are searching for a Google Ads agency on the Gold Coast that also understands websites, SEO and automation, you are in the right place.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: 6 CAMPAIGN TYPES BENTO GRID */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="nexus-pill">
              <Target className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Campaign Types</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Our Google Ads Services for Gold Coast Businesses
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed max-w-2xl">
              Every business needs a different mix of campaign types. We recommend only the ones that suit your goals, budget and customers.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5">
              {bannerImgFailed ? (
                <div className="w-full h-52 rounded-2xl bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center">
                  <Target className="w-8 h-8 text-[#38BDF8]" />
                </div>
              ) : (
                <img
                  src={serviceDigitalMarketingImg}
                  alt="Google Ads Campaign Architecture for Gold Coast Businesses"
                  referrerPolicy="no-referrer"
                  onError={() => setBannerImgFailed(true)}
                  className="w-full h-52 sm:h-60 object-cover rounded-2xl"
                />
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {adsServices.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <div key={svc.title} className="nexus-card p-6 sm:p-8 rounded-3xl space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="nexus-icon-box">
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white font-['Outfit']">
                  {svc.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                  {svc.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: 8-STEP GOOGLE ADS MANAGEMENT PROCESS */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="space-y-2 max-w-3xl">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Accountable Execution</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Our Google Ads Management Process
            </h2>
            <div className="nexus-title-line !mx-0" />
            <p className="text-xs sm:text-sm text-[#8E9EB5] pt-1 leading-relaxed">
              A clear process keeps your campaigns accountable. Here is how we work with Gold Coast clients from first conversation to ongoing optimisation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {processSteps.map((st) => (
              <div
                key={st.step}
                className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2"
              >
                <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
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

      {/* SECTION 4: GOOGLE ADS IN 2026: WHAT AI MAX MEANS */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="nexus-pill">
              <Bot className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>2026 Platform Shift</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Google Ads in 2026: What AI Max Means for Your Campaigns
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                Google Ads is becoming more automated. AI Max for Search campaigns moved out of beta in 2026. From 1 September 2026, Google began automatically upgrading eligible Search campaigns that used automatically created assets or campaign-level broad match to AI Max. Google has also stopped the creation of new Dynamic Search Ads campaigns.
              </p>
              <p>
                AI Max can match your ads to a wider range of searches and generate ad text automatically. That can find new customers, but it can also spend money on searches that do not suit your business.
              </p>
              <p>
                This is where hands-on management matters. Automation works best with clear goals, clean data and an experienced person checking its decisions.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5">
              {aiMaxImgFailed ? (
                <div className="w-full h-56 rounded-2xl bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center">
                  <Bot className="w-8 h-8 text-[#38BDF8]" />
                </div>
              ) : (
                <img
                  src={googleAdsAiMaxImg}
                  alt="AI Max Search Supervision & Conversion Analytics"
                  referrerPolicy="no-referrer"
                  onError={() => setAiMaxImgFailed(true)}
                  className="w-full h-56 sm:h-64 object-cover rounded-2xl"
                />
              )}
            </div>

            <div className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-3">
              <div className="text-xs sm:text-sm font-bold text-white font-['Outfit']">
                For Gold Coast advertisers, the practical response is careful supervision:
              </div>
              <ul className="space-y-2">
                {aiMaxBullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#8E9EB5]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: WEBSITES & SEO SYNERGY */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Conversion-Ready Websites</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Why Your Website Matters as Much as Your Ads
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Google Ads can bring visitors to your website, but your website decides whether they enquire. A slow, confusing or outdated site makes every click more expensive.
            </p>
            <p className="text-xs sm:text-sm text-white font-semibold">
              Because Chine Digital is also a web design and development agency, we can fix the problems many ad agencies can only point out:
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#8E9EB5]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Speed:</strong> improving load times through{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('website-speed-optimisation')}
                    className={inlineLinkClass}
                  >
                    website speed optimisation
                  </button>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Conversion:</strong> clear calls to action, trust signals and simple enquiry forms, guided by our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ui-ux-design')}
                    className={inlineLinkClass}
                  >
                    UI/UX design
                  </button>{' '}
                  work
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Mobile experience:</strong> layouts that work for people searching on their phones
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Outdated sites:</strong> a full{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('website-redesign')}
                    className={inlineLinkClass}
                  >
                    website redesign
                  </button>{' '}
                  when the current site is holding results back
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-4 lg:pl-8 lg:border-l lg:border-white/10">
            <div className="nexus-pill">
              <Search className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Paid + Organic Alignment</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Google Ads and SEO Work Better Together
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Paid ads deliver visibility quickly. Organic search builds visibility that keeps working over time. Our{' '}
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
                onClick={() => onNavigate('local-seo')}
                className={inlineLinkClass}
              >
                local SEO services
              </button>
              , together with{' '}
              <button
                type="button"
                onClick={() => onNavigate('google-business-profile')}
                className={inlineLinkClass}
              >
                Google Business Profile optimisation
              </button>
              , help you appear in the map pack and organic results. Our{' '}
              <button
                type="button"
                onClick={() => onNavigate('ai-search-optimisation')}
                className={inlineLinkClass}
              >
                AI search optimisation service
              </button>
              , covering answer engine optimisation (AEO) and generative engine optimisation (GEO), helps your business get found in Google AI Overviews and AI assistants. Search term data from your ads can also reveal which keywords are worth targeting organically.
            </p>
            <div className="pt-4 border-t border-white/10 flex flex-wrap gap-4 text-xs sm:text-sm font-semibold">
              <button
                type="button"
                onClick={() => onNavigate('seo')}
                className="text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Explore SEO Gold Coast</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('ai-search-optimisation')}
                className="text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Explore AI Search (AEO &amp; GEO)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY CHOOSE CHINE DIGITAL & AREAS SERVED */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-8">
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="nexus-pill">
                  <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Accountable Gold Coast Team</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                  Why Gold Coast Businesses Choose Chine Digital
                </h2>
                <div className="nexus-title-line !mx-0" />
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="px-4 py-2 rounded-xl bg-[#060A17]/70 border border-white/10 text-[#38BDF8] hover:border-[#38BDF8] font-semibold cursor-pointer"
                >
                  Learn more about us
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="px-4 py-2 rounded-xl bg-[#060A17]/70 border border-white/10 text-white hover:border-[#38BDF8] font-semibold cursor-pointer"
                >
                  view our portfolio and case studies →
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-[#38BDF8] text-xs sm:text-sm font-bold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Local and accessible</span>
                </div>
                <p className="text-xs text-[#8E9EB5] leading-relaxed">
                  based in Carrara on the Gold Coast since 2017, with direct contact by phone and email
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-[#38BDF8] text-xs sm:text-sm font-bold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>One team for the whole journey</span>
                </div>
                <p className="text-xs text-[#8E9EB5] leading-relaxed">
                  ads, landing pages, websites, SEO and tracking managed together, without passing your account between suppliers
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-[#38BDF8] text-xs sm:text-sm font-bold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Technical depth</span>
                </div>
                <p className="text-xs text-[#8E9EB5] leading-relaxed">
                  in-house experience in{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('website-development')}
                    className={inlineLinkClass}
                  >
                    custom web development
                  </button>
                  ,{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('php-website-development')}
                    className={inlineLinkClass}
                  >
                    PHP development
                  </button>
                  ,{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('wordpress-website-development')}
                    className={inlineLinkClass}
                  >
                    WordPress development
                  </button>
                  ,{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('service-ecommerce')}
                    className={inlineLinkClass}
                  >
                    E-commerce
                  </button>
                  , custom software and mobile apps
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-[#38BDF8] text-xs sm:text-sm font-bold">
                  <Cpu className="w-4 h-4 shrink-0" />
                  <span>Lead handling with AI</span>
                </div>
                <p className="text-xs text-[#8E9EB5] leading-relaxed">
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
                    onClick={() => onNavigate('ai-chatbot-development')}
                    className={inlineLinkClass}
                  >
                    AI chatbots
                  </button>{' '}
                  and CRM software that help you respond to new enquiries quickly
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-[#38BDF8] text-xs sm:text-sm font-bold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Honest communication</span>
                </div>
                <p className="text-xs text-[#8E9EB5] leading-relaxed">
                  realistic expectations, clear reporting and no guaranteed-ranking or guaranteed-result promises
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="nexus-pill">
                <Target className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Tailored by Sector</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Google Ads for Gold Coast Industries
              </h2>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Every industry has different search behaviour, seasonality and lead value. We tailor campaigns for businesses including:
              </p>
              <ul className="space-y-2">
                {industriesList.map((ind) => (
                  <li
                    key={ind}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#8E9EB5]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>{ind}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>See all industries we work with.</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7 space-y-5 lg:pl-8 lg:border-l lg:border-white/10">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-7 space-y-2.5">
                  <div className="nexus-pill">
                    <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>Targeted Suburb &amp; Regional Reach</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                    Areas We Serve
                  </h2>
                  <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                    We manage Google Ads for businesses throughout the Gold Coast, including Carrara, Southport, Surfers Paradise, Broadbeach, Robina, Nerang, Burleigh Heads, Varsity Lakes, Helensvale, Coomera, Palm Beach and Coolangatta. We also work with businesses across South East Queensland and Australia-wide, with campaigns targeted to the exact locations you serve.
                  </p>
                </div>
                <div className="sm:col-span-5 rounded-2xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2">
                  {localImgFailed ? (
                    <div className="w-full h-36 rounded-xl bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center">
                      <MapPin className="w-8 h-8 text-[#38BDF8]" />
                    </div>
                  ) : (
                    <img
                      src={googleAdsLocalImg}
                      alt="Gold Coast Local Targeting and High-Converting Landing Pages"
                      referrerPolicy="no-referrer"
                      onError={() => setLocalImgFailed(true)}
                      className="w-full h-36 sm:h-44 object-cover rounded-xl"
                    />
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {suburbs.map((sub) => (
                  <span
                    key={sub}
                    className="px-3 py-1.5 rounded-lg bg-[#060A17]/70 border border-white/10 text-xs text-[#38BDF8]"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: FAQs (1-Column Accordion) */}
      <section
        id="google-ads-faqs"
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
      >
        <div className="text-center space-y-2">
          <div className="nexus-pill">
            <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Answers &amp; Clarity</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Google Ads Gold Coast FAQs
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

        <div className="text-center text-xs sm:text-sm text-[#8E9EB5] pt-2">
          Have another question?{' '}
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className={inlineLinkClass}
          >
            Visit our FAQs page
          </button>{' '}
          or{' '}
          <button
            type="button"
            onClick={() => onNavigate('service-marketing')}
            className={inlineLinkClass}
          >
            read more on our blog
          </button>
          .
        </div>
      </section>

      {/* SECTION 8: CLOSING CTA */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-8 sm:p-12 lg:p-16 rounded-3xl border border-[#38BDF8]/35 text-center space-y-6">
          <div className="nexus-pill">
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Gold Coast &amp; Australia-Wide</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Ready to Get More Enquiries from Google Ads?
          </h2>
          <p className="text-xs sm:text-sm text-[#8E9EB5] max-w-2xl mx-auto leading-relaxed">
            Whether you are starting your first campaign or want a fresh set of eyes on an existing account, Chine Digital can help. Talk to our Gold Coast team about your goals, budget and service area, and we will recommend a Google Ads approach that suits your business.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-semibold">
            <a
              href="tel:0485921955"
              className="flex items-center gap-1.5 text-white hover:text-[#38BDF8]"
            >
              <Phone className="w-4 h-4 text-[#38BDF8]" />
              <span>Call: 0485 921 955</span>
            </a>
            <span className="text-white/20">·</span>
            <a
              href="mailto:admin@chinedigital.com.au"
              className="flex items-center gap-1.5 text-[#38BDF8] hover:underline font-mono"
            >
              <Mail className="w-4 h-4" />
              <span>Email: admin@chinedigital.com.au</span>
            </a>
            <span className="text-white/20">·</span>
            <span className="flex items-center gap-1.5 text-[#8E9EB5]">
              <MapPin className="w-4 h-4 text-[#38BDF8]" />
              <span>Office: Carrara, Gold Coast QLD</span>
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onOpenEstimator}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30"
            >
              <span>Get a Google Ads Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-xl bg-[#0D162C] hover:bg-[#121E3C] border border-[#1E3A8A] hover:border-[#38BDF8] text-white text-xs sm:text-sm font-semibold cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 9: RELATED SERVICES */}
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
