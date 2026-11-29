import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bot,
  CheckCircle2,
  ChevronDown,
  Compass,
  FileSearch,
  Gauge,
  Globe,
  HelpCircle,
  LineChart,
  Link2,
  Mail,
  MapPin,
  MessageSquareHeart,
  Navigation,
  Phone,
  Search,
  Sparkles,
  Store,
} from 'lucide-react';
import { BRAND_INFO } from '../data/chineContent';
import { getServiceCategoryBySlug } from '../data/servicesCatalog';
import { PageRoute } from '../types';
import localSeoHeroPhoto from '../assets/images/local_seo_hero_photo_1794645550175.webp';
import localSeoGoldCoastPhoto from '../assets/images/local_seo_gold_coast_photo_1794645549709.webp';
import localSeoTeamCollabPhoto from '../assets/images/local_seo_team_collab_photo_1794645549904.webp';

interface LocalSeoPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const LocalSeoPage: React.FC<LocalSeoPageProps> = ({
  onNavigate,
  onOpenEstimator,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [coastImgFailed, setCoastImgFailed] = useState(false);
  const [collabImgFailed, setCollabImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const categoryObj = getServiceCategoryBySlug('service-marketing');
  const relatedServices = categoryObj
    ? categoryObj.subServices.filter((s) => s.slug !== 'local-seo').slice(0, 4)
    : [];

  const inlineLinkClass =
    'text-[#38BDF8] hover:underline font-semibold cursor-pointer inline';

  const whyMattersBullets = [
    'appear in the Google Maps local pack for high-intent searches',
    'earn calls, direction requests and website visits from people ready to act',
    'build trust before a customer contacts you, through reviews and accurate information',
    'be understood and cited by AI search tools that answer "best" and "near me" questions',
    'rely less on paid advertising over time',
  ];

  const rankingFactors = [
    {
      title: 'Relevance: Does Your Business Match the Search?',
      desc: 'Relevance is how closely your Business Profile and website match what someone is searching for. Accurate categories, detailed services and clear service pages help Google connect you to searches such as "emergency plumber Gold Coast".',
      icon: Search,
    },
    {
      title: 'Distance: How Close Are You to the Customer?',
      desc: 'Distance is how far your business is from the searcher, or from the location named in the search, such as "dentist Robina". You can\'t move your premises, but an accurate address or service area and suburb-relevant content make sure Google knows exactly where you operate.',
      icon: Navigation,
    },
    {
      title: 'Prominence: How Well Known and Trusted Are You?',
      desc: 'Prominence is how well known your business is. Google looks at links, articles and directory listings across the web, along with your Google review count and rating.',
      icon: Award,
    },
  ];

  const localSeoServices: {
    title: string;
    desc: React.ReactNode;
    icon: React.ElementType;
  }[] = [
    {
      title: 'Google Business Profile Optimisation',
      desc: 'Your Business Profile is often the first thing a local customer sees. We set up or refine your categories, services, service areas, opening hours, photos, products and description, then help you keep the profile active with regular updates.',
      icon: Store,
    },
    {
      title: 'Local Keyword and Suburb Research',
      desc: 'We research the exact terms Gold Coast customers use, including suburb-level and "near me" searches. Each keyword is then mapped to the right page on your site, so Google isn\'t left guessing.',
      icon: Search,
    },
    {
      title: 'On-Page and Location Page Optimisation',
      desc: 'We optimise page titles, headings, content, internal links and calls to action on your service pages. Where it makes sense, we create genuinely useful suburb or service-area pages, never thin copy-and-paste pages.',
      icon: FileSearch,
    },
    {
      title: 'Technical SEO and Website Performance',
      desc: (
        <>
          A slow or poorly structured site holds back both rankings and conversions. We fix crawling and indexing issues, mobile usability and LocalBusiness structured data, and improve load times through{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-speed-optimisation')}
            className={inlineLinkClass}
          >
            website speed optimisation
          </button>
          .
        </>
      ),
      icon: Gauge,
    },
    {
      title: 'Local Citations and NAP Consistency',
      desc: 'Your business name, address and phone number (NAP) should match everywhere they appear, from directories to social profiles and industry listings. We audit, correct and build relevant Australian citations.',
      icon: Link2,
    },
    {
      title: 'Review Strategy and Reputation',
      desc: 'Reviews influence both rankings and customer decisions. We help you set up a simple, guideline-compliant process for requesting reviews from happy customers and responding professionally to every review, positive or negative.',
      icon: MessageSquareHeart,
    },
    {
      title: 'Local Content and Authority Building',
      desc: 'We create helpful content about your services and service area, and pursue genuine local links and mentions from suppliers, associations, sponsorships and community groups.',
      icon: Compass,
    },
    {
      title: 'AI Search Optimisation (AEO and GEO)',
      desc: (
        <>
          Google says the same SEO best practices apply to AI Overviews and AI Mode, with no special extra requirements (Google Search Central). We structure your content with clear answers, accurate business information, FAQs and schema, so AI-driven search tools can understand and cite your business.{' '}
          <button
            type="button"
            onClick={() => onNavigate('ai-search-optimisation')}
            className={inlineLinkClass}
          >
            Learn more about our AI search optimisation service.
          </button>
        </>
      ),
      icon: Bot,
    },
    {
      title: 'Tracking and Reporting',
      desc: 'We track Business Profile calls, direction requests, website enquiries, suburb-level rankings and organic traffic, then report in plain English so you know what\'s working.',
      icon: LineChart,
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Audit',
      desc: 'we review your Business Profile, website, citations, reviews and local competitors.',
    },
    {
      step: '02',
      title: 'Strategy',
      desc: 'we agree on target services, suburbs and keywords, with clear priorities.',
    },
    {
      step: '03',
      title: 'Optimise',
      desc: 'we fix technical issues, improve key pages and complete your Business Profile.',
    },
    {
      step: '04',
      title: 'Build authority',
      desc: 'we strengthen citations, reviews, local content and quality links.',
    },
    {
      step: '05',
      title: 'Measure and refine',
      desc: 'we track results monthly and adjust based on real data.',
    },
  ];

  const goldCoastSuburbs = [
    'Southport',
    'Surfers Paradise',
    'Broadbeach',
    'Robina',
    'Varsity Lakes',
    'Burleigh Heads',
    'Palm Beach',
    'Coolangatta',
    'Nerang',
    'Carrara',
    'Helensvale',
    'Hope Island',
    'Coomera',
    'Upper Coomera',
    'Pimpama',
    'Runaway Bay',
    'Labrador',
    'Ashmore',
    'Mudgeeraba',
  ];

  const industries = [
    'tradies',
    'construction',
    'cleaning',
    'healthcare',
    'restaurants',
    'real estate',
    'retail',
    'fitness',
    'tourism',
    'removalist businesses',
  ];

  const whyChooseCards = [
    {
      title: 'A Gold Coast Agency Since 2017',
      desc: "We've been based on the Gold Coast since 2017. We build every strategy around the services you sell and the suburbs you actually want customers from, not generic keywords.",
    },
    {
      title: 'Website, SEO and AI Under One Roof',
      desc: 'Many local SEO problems start with the website: slow pages, thin service pages or missing structured data. Because we design and build websites ourselves, we fix the cause instead of just reporting it.',
    },
    {
      title: 'Ready for Google Maps and AI Search',
      desc: 'We optimise for the Google Maps local pack and for AI Overviews and AI Mode, using clear answers, accurate business details and schema that help search tools understand and cite you.',
    },
    {
      title: 'Guideline-First, No Shortcuts',
      desc: "No fake reviews, keyword-stuffed business names or spammy links. These tactics can get a Business Profile suspended, so we follow Google's guidelines from day one.",
    },
    {
      title: 'Measured by Enquiries, Not Vanity Metrics',
      desc: 'Rankings are a means, not the goal. We track the calls, direction requests, form submissions and bookings your visibility produces, and report them in plain English.',
    },
  ];

  const faqs = [
    {
      q: 'How long does local SEO take to work?',
      a: 'Some improvements, such as fixing your Business Profile and NAP details, can show results within weeks. Competitive keywords commonly take three to six months or longer. Timing depends on your competition, your starting point and how consistently the work is done.',
    },
    {
      q: 'How much does local SEO cost on the Gold Coast?',
      a: 'Cost depends on your goals, the number of services and suburbs you target, and how competitive your industry is. We review your current position first, then provide a clear quote with no guesswork.',
    },
    {
      q: 'What is the difference between local SEO and regular SEO?',
      a: 'Regular SEO improves rankings for searches anywhere. Local SEO focuses on location-based searches and Google Maps results, using signals such as your Business Profile, reviews, citations and suburb-relevant content.',
    },
    {
      q: 'Do I need a shopfront or office to rank in Google Maps?',
      a: 'No. Service-area businesses, such as mobile tradies and cleaners, can show the areas they serve and hide their street address in their Business Profile. You still need a genuine business location to verify the profile.',
    },
    {
      q: 'Do Google reviews help my local ranking?',
      a: "Yes. Google says review count and review score factor into local ranking. Reviews must be genuine: buying reviews or offering incentives breaches Google's policies and can lead to removal or suspension.",
    },
    {
      q: 'How can my business appear in Google AI Overviews?',
      a: 'No one can guarantee placement in AI Overviews. Your best chance comes from standard SEO best practice: crawlable pages, helpful people-first content, clear answers to common questions, accurate business details and strong local signals.',
    },
    {
      q: 'Can you improve my existing website, or do I need a new one?',
      a: "We work with existing WordPress, WooCommerce, Shopify and custom-built websites. If an audit shows your site is holding you back, we'll explain the options, from targeted fixes to a full rebuild.",
    },
    {
      q: 'Do you only work with Gold Coast businesses?',
      a: 'Our main focus is the Gold Coast, but we provide local SEO for businesses across Australia that want to rank in their own city or region.',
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
              <span>Local SEO Gold Coast · Google Maps · Local Search · AI Overviews</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              Local SEO Gold Coast: Get Found by Customers Near You
            </h1>

            <div className="text-lg sm:text-xl font-semibold text-[#38BDF8] font-['Outfit'] leading-snug">
              Show up in Google Maps, local search results and AI Overviews when Gold Coast customers are ready to call, book or buy.
            </div>

            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed max-w-2xl">
              Chine Digital is a Gold Coast web design and digital agency, established in 2017. We help local businesses earn more visibility and more genuine enquiries from search.
            </p>

            <div className="text-xs text-[#8E9EB5] font-medium">
              Gold Coast Maps &amp; Local Search · Coomera to Coolangatta · Since 2017
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/25"
              >
                <span>Request a Local SEO Quote</span>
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
                  <MapPin className="w-10 h-10 text-[#38BDF8]" />
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    Local SEO Gold Coast | Chine Digital
                  </span>
                </div>
              ) : (
                <img
                  src={localSeoHeroPhoto}
                  alt="Gold Coast small business owner checking local Google Maps pin on smartphone"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-64 sm:h-72 lg:h-[310px] object-cover rounded-2xl"
                />
              )}
              <div className="px-3 py-1.5 flex items-center justify-between text-xs text-[#8E9EB5]">
                <span className="font-semibold text-white font-['Outfit']">
                  Local SEO Gold Coast | Chine Digital
                </span>
                <span className="tabular-nums text-[#38BDF8] font-mono">
                  Google Maps · Local Pack · Search · Since 2017
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: INTRO + WHAT IS LOCAL SEO + WHY LOCAL SEO MATTERS */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Local SEO Services That Help Gold Coast Businesses Win More Local Enquiries
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
            <p>
              When someone searches &quot;electrician near me&quot;, &quot;cafe Burleigh Heads&quot; or &quot;accountant Southport&quot;, Google shows a short list of local businesses first. Those few places in Google Maps, the local pack and, increasingly, AI Overviews are where most local enquiries begin. If your business isn&apos;t there, those customers are calling someone else.
            </p>
            <p>
              Chine Digital&apos;s local SEO services help Gold Coast businesses become the obvious local choice. We combine Google Business Profile optimisation, technical website improvements, locally relevant content and review strategy into one clear plan, built around how your customers actually search.
            </p>
          </div>
        </div>

        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4 lg:pr-8 lg:border-r lg:border-white/10 flex flex-col justify-between h-full">
            <div className="space-y-3">
              <div className="nexus-pill">
                <Search className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Local Search Defined</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                What Is Local SEO?
              </h2>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Local SEO (local search engine optimisation) is the process of improving a business&apos;s visibility in location-based searches on Google Search, Google Maps and AI-powered search results. It focuses on your Google Business Profile, your website&apos;s local relevance, consistent business details across the web and customer reviews, so you appear when nearby customers search for what you offer.
              </p>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Broader SEO services target rankings wherever your customers are. Local SEO targets customers in a defined area, such as the Gold Coast, a group of suburbs or the region you service.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => onNavigate('seo')}
                className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Explore Broader SEO Services</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              <div className="sm:col-span-7 space-y-3">
                <div className="nexus-pill">
                  <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Coomera to Coolangatta</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                  Why Local SEO Matters for Gold Coast Businesses
                </h2>
                <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                  The Gold Coast is a long, spread-out city, running from Coomera and the northern growth corridor down to Coolangatta on the NSW border. Customers usually choose a business that is convenient to them, and search results reflect that. A business in Robina may not appear for a customer searching in Helensvale unless its local signals are strong.
                </p>
              </div>
              <div className="sm:col-span-5 rounded-2xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2">
                {coastImgFailed ? (
                  <div className="w-full h-36 rounded-xl bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center p-2 text-center">
                    <span className="text-xs font-bold text-white">Gold Coast Commercial Precinct</span>
                  </div>
                ) : (
                  <img
                    src={localSeoGoldCoastPhoto}
                    alt="Gold Coast coastline and Broadbeach commercial precinct in Queensland"
                    referrerPolicy="no-referrer"
                    onError={() => setCoastImgFailed(true)}
                    className="w-full h-36 sm:h-44 object-cover rounded-xl"
                  />
                )}
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Competition is real, too. Tradies, health practitioners, hospitality venues, real estate agencies and service businesses all compete for the same handful of local results. Strong local SEO helps you:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-white">
              {whyMattersBullets.map((item) => (
                <li
                  key={item}
                  className="p-3.5 rounded-2xl bg-[#060A17]/70 border border-white/10 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 2: HOW GOOGLE RANKS LOCAL BUSINESSES */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="nexus-pill">
                <Award className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Local Ranking Signals</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                How Google Ranks Local Businesses on the Gold Coast
              </h2>
              <div className="nexus-title-line !mx-0" />
            </div>
            <p className="text-xs sm:text-sm text-[#8E9EB5] max-w-xl leading-relaxed">
              Google ranks local businesses using three main factors: relevance, distance and prominence (Google Business Profile Help). Together, they decide which businesses appear in the Google Maps local pack and local search results when someone on the Gold Coast searches for a service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rankingFactors.map((rf) => {
              const Icon = rf.icon;
              return (
                <div
                  key={rf.title}
                  className="p-6 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-3"
                >
                  <div className="flex items-center gap-3 text-[#38BDF8]">
                    <div className="nexus-icon-box">
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="text-base font-bold text-white font-['Outfit']">
                      {rf.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                    {rf.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="text-xs sm:text-sm font-semibold text-white">
            Our local SEO work strengthens all three signals together, so you can compete in every Gold Coast suburb you serve.
          </p>
        </div>
      </section>

      {/* SECTION 3: 9 CORE LOCAL DELIVERABLES */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 max-w-3xl">
          <div className="nexus-pill">
            <Store className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>9 Core Local Deliverables</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Our Local SEO Services on the Gold Coast
          </h2>
          <div className="nexus-title-line !mx-0" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {localSeoServices.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className="nexus-card p-6 sm:p-8 rounded-3xl space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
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
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: 5-STAGE LOCAL SEO PROCESS & WEBSITE FOUNDATIONS */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Execution &amp; Workflow</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Our Local SEO Process
              </h2>
              <div className="nexus-title-line !mx-0" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {processSteps.map((st) => (
                <div
                  key={st.step}
                  className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2"
                >
                  <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                    STEP {st.step}
                  </div>
                  <h3 className="text-base font-bold text-white font-['Outfit']">
                    {st.title}:
                  </h3>
                  <p className="text-xs text-[#8E9EB5] leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="nexus-pill">
                <Globe className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Website, SEO &amp; Lead Handling</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Local SEO Built on a Better Website
              </h2>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                Chine Digital doesn&apos;t only do SEO. We also design and build websites, so we can fix underlying problems rather than work around them. Our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-design')}
                  className={inlineLinkClass}
                >
                  website design Gold Coast
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-development')}
                  className={inlineLinkClass}
                >
                  website development
                </button>{' '}
                team builds local SEO into the foundations, whether on WordPress, custom PHP or an E-commerce platform. For existing sites, a{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-redesign')}
                  className={inlineLinkClass}
                >
                  website redesign
                </button>{' '}
                or a dedicated{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('landing-page-design')}
                  className={inlineLinkClass}
                >
                  landing page
                </button>{' '}
                can turn more of your current traffic into enquiries.
              </p>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                We can also add an{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-chatbot-development')}
                  className={inlineLinkClass}
                >
                  AI chatbot
                </button>{' '}
                to answer questions after hours, and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('business-workflow-automation')}
                  className={inlineLinkClass}
                >
                  business workflow automation
                </button>{' '}
                so every new lead is followed up quickly.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5">
                {collabImgFailed ? (
                  <div className="w-full h-64 rounded-2xl bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center p-4 text-center">
                    <Globe className="w-8 h-8 text-[#38BDF8]" />
                  </div>
                ) : (
                  <img
                    src={localSeoTeamCollabPhoto}
                    alt="Chine Digital Gold Coast web design and SEO specialists reviewing analytics"
                    referrerPolicy="no-referrer"
                    onError={() => setCollabImgFailed(true)}
                    className="w-full h-64 sm:h-72 object-cover rounded-2xl"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: GOLD COAST SUBURBS & INDUSTRIES */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <div className="nexus-pill">
              <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Suburb-Level Local Reach</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Gold Coast Suburbs We Help Businesses Rank In
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We work with businesses right across the Gold Coast, including Southport, Surfers Paradise, Broadbeach, Robina, Varsity Lakes, Burleigh Heads, Palm Beach, Coolangatta, Nerang, Carrara, Helensvale, Hope Island, Coomera, Upper Coomera, Pimpama, Runaway Bay, Labrador, Ashmore and Mudgeeraba. We also provide local SEO for businesses Australia-wide that want to rank in their own city or region.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {goldCoastSuburbs.map((sub) => (
                <span
                  key={sub}
                  className="px-3 py-1.5 rounded-lg bg-[#060A17]/70 border border-white/10 text-xs text-[#38BDF8] font-medium"
                >
                  {sub}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:pl-8 lg:border-l lg:border-white/10">
            <div className="nexus-pill">
              <Compass className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Sector-Specific Search Strategy</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Industries We Work With
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Local SEO works best when it reflects how your industry&apos;s customers search. We work with tradies, construction, cleaning, healthcare, restaurants, real estate, retail, fitness, tourism and removalist businesses.{' '}
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className={inlineLinkClass}
              >
                See all the industries we serve.
              </button>
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {industries.map((ind) => (
                <span
                  key={ind}
                  className="px-3 py-1.5 rounded-lg bg-[#060A17]/70 border border-white/10 text-xs text-white capitalize font-medium"
                >
                  {ind}
                </span>
              ))}
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Browse Portfolio &amp; Industries</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY GOLD COAST BUSINESSES CHOOSE CHINE DIGITAL FOR LOCAL SEO */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="space-y-3 max-w-3xl">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Trusted Local Partner</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Why Gold Coast Businesses Choose Chine Digital for Local SEO
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Choosing a local SEO partner comes down to trust. You need a team that knows the Gold Coast, follows Google&apos;s rules and can show how its work turns into real enquiries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {whyChooseCards.map((card) => (
              <div
                key={card.title}
                className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2.5"
              >
                <div className="flex items-start gap-2 text-[#38BDF8]">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <h3 className="text-sm font-bold text-white font-['Outfit']">
                    {card.title}
                  </h3>
                </div>
                <p className="text-xs text-[#8E9EB5] leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-xs sm:text-sm text-[#8E9EB5]">
            Want to see how we work?{' '}
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className={inlineLinkClass}
            >
              Read more about us
            </button>
            ,{' '}
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className={inlineLinkClass}
            >
              browse our portfolio and case studies
            </button>
            , or{' '}
            <button
              type="button"
              onClick={onOpenEstimator}
              className={inlineLinkClass}
            >
              request a local SEO quote
            </button>
            .
          </div>
        </div>
      </section>

      {/* SECTION 7: FAQs (1-Column Accordion) */}
      <section
        id="local-seo-faqs"
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
      >
        <div className="text-center space-y-2">
          <div className="nexus-pill">
            <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Common Questions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Local SEO Gold Coast FAQs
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

      {/* SECTION 8: CLOSING CTA */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-8 sm:p-12 lg:p-16 rounded-3xl border border-[#38BDF8]/35 text-center space-y-6">
          <div className="nexus-pill">
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Gold Coast &amp; Australia-Wide</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Ready to Become the Business Gold Coast Locals Find First?
          </h2>
          <p className="text-xs sm:text-sm text-[#8E9EB5] max-w-2xl mx-auto leading-relaxed">
            Let&apos;s look at where your business stands in local search today and what it will take to move up. Talk to Chine Digital about a local SEO plan built around your services, your suburbs and your customers.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onOpenEstimator}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30"
            >
              <span>Request a Local SEO Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-[#8E9EB5]">
            <span>Prefer to talk?</span>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className={inlineLinkClass}
            >
              Contact us
            </button>
            <span>, call</span>
            <a
              href="tel:0485921955"
              className="inline-flex items-center gap-1 text-white hover:text-[#38BDF8] font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>0485 921 955</span>
            </a>
            <span>or email</span>
            <a
              href="mailto:admin@chinedigital.com.au"
              className="inline-flex items-center gap-1 text-[#38BDF8] hover:underline font-mono font-semibold"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>admin@chinedigital.com.au</span>
            </a>
            <span>.</span>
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
