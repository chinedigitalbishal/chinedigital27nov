import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  Code2,
  Gauge,
  HelpCircle,
  Mail,
  PackageCheck,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
  Tag,
  TrendingUp,
} from 'lucide-react';
import { BRAND_INFO } from '../data/chineContent';
import { getServiceCategoryBySlug } from '../data/servicesCatalog';
import { PageRoute } from '../types';
import ecommerceFunnelImg from '../assets/images/ecommerce_seo_funnel_1794572698153.webp';
import ecommercePlatformsImg from '../assets/images/ecommerce_platforms_hub_1794572698343.webp';
import ecommerceAiDiscoveryImg from '../assets/images/ecommerce_ai_discovery_1794572698311.webp';
import serviceEcommercePlatformImg from '../assets/images/service_ecommerce_platform_1794386953896.webp';
import ecommerceMetaverseHeroImg from '../assets/images/futuristic_ecommerce_metaverse_1794400722619.webp';

interface EcommerceSeoPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const EcommerceSeoPage: React.FC<EcommerceSeoPageProps> = ({
  onNavigate,
  onOpenEstimator,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [storeImgFailed, setStoreImgFailed] = useState(false);
  const [funnelImgFailed, setFunnelImgFailed] = useState(false);
  const [platImgFailed, setPlatImgFailed] = useState(false);
  const [aiImgFailed, setAiImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const categoryObj = getServiceCategoryBySlug('service-marketing');
  const relatedServices = categoryObj
    ? categoryObj.subServices.filter((s) => s.slug !== 'ecommerce-seo').slice(0, 4)
    : [];

  const inlineLinkClass =
    'text-[#38BDF8] hover:underline font-semibold cursor-pointer inline';

  const challengesList = [
    'Your products rarely appear for relevant non-branded searches.',
    'Category pages contain little useful information.',
    'Product descriptions repeat supplier wording.',
    'Filters create numerous similar URLs.',
    'Mobile visitors struggle with navigation or slow pages.',
    'Traffic is increasing, but purchases and enquiries remain limited.',
  ];

  const technicalBullets = [
    'Reviewing crawling, indexing and XML sitemaps.',
    'Addressing broken links and unnecessary redirects.',
    'Assessing duplicate URLs and canonical settings.',
    'Improving category hierarchy and breadcrumb navigation.',
    'Planning how discontinued and unavailable products are handled.',
  ];

  const processSteps = [
    {
      step: '1',
      title: 'Understand Your Business',
      desc: 'We discuss your products, platform, target customers and current concerns. We also consider seasonal demand, priority categories and the practical resources available for implementation.',
    },
    {
      step: '2',
      title: 'Review and Prioritise',
      desc: 'We assess search performance, important landing pages and technical barriers. The resulting priorities explain what needs attention, why it matters and which changes should come first.',
    },
    {
      step: '3',
      title: 'Implement Agreed Improvements',
      desc: 'Work may include technical fixes, category updates, product content and internal linking. We agree on responsibilities and scope so you understand which changes are included.',
    },
    {
      step: '4',
      title: 'Measure and Refine',
      desc: 'We review relevant search and business outcomes, including organic visits, product visibility and tracked purchases or enquiries where measurement is configured. These findings guide the next round of improvements.',
    },
  ];

  const faqs = [
    {
      q: 'How long does E-commerce SEO take?',
      a: 'SEO is an ongoing process rather than an immediate source of sales. Timing depends on your website’s condition, competition, catalogue and the pace of implementation. We establish priorities after reviewing your store and assess progress over time.',
    },
    {
      q: 'How much does E-commerce SEO cost?',
      a: 'Pricing depends on the size of your catalogue, platform, technical requirements, content needs and campaign scope. Request a quote so we can discuss your priorities and propose suitable work.',
    },
    {
      q: 'Can you improve my existing online store?',
      a: 'Yes. We can assess an existing store and recommend targeted improvements. A complete rebuild is not automatically necessary; that decision depends on the limitations of your current website.',
    },
    {
      q: 'Can you guarantee Google rankings or AI Overview placement?',
      a: 'No. Search engines control rankings and AI-generated results. We focus on improving your website’s relevance, accessibility and usefulness, while reporting on measurable progress.',
    },
    {
      q: 'Do I still need paid advertising?',
      a: 'SEO and paid advertising serve different purposes and can work together. Advertising may support launches or time-sensitive promotions while organic visibility develops. The right mix depends on your products, budget and results.',
    },
    {
      q: 'Do you work with businesses outside the Gold Coast?',
      a: 'Yes. Chine Digital serves Gold Coast businesses and clients throughout Australia. Your campaign can target local customers, national product searches or a combination that reflects your delivery coverage.',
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
              <span>E-commerce SEO Services Gold Coast · Gold Coast &amp; Australia-Wide</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              E-commerce SEO Gold Coast That Helps Customers Find Your Products
            </h1>

            <div className="text-lg sm:text-xl font-semibold text-[#38BDF8] font-['Outfit'] leading-snug">
              Make your online store easier to discover, easier to shop and better prepared for growth.
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed max-w-2xl">
              <p>
                Chine Digital provides E-commerce SEO on the Gold Coast for businesses selling locally and across Australia. We help Shopify, WooCommerce and custom online stores improve search visibility, strengthen product content and create clearer paths from search to purchase.
              </p>
              <p>
                Whether you are launching a store or improving an established website, we build your strategy around your products, customers and commercial priorities.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/25"
              >
                <span>Request an E-commerce SEO Quote</span>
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
                  <ShoppingBag className="w-10 h-10 text-[#38BDF8]" />
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    E-commerce SEO Gold Coast
                  </span>
                </div>
              ) : (
                <img
                  src={ecommerceMetaverseHeroImg}
                  alt="E-commerce SEO Gold Coast That Helps Customers Find Your Products"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-64 sm:h-72 lg:h-[310px] object-cover rounded-2xl"
                />
              )}
              <div className="px-3 py-1.5 flex items-center justify-between text-xs text-[#8E9EB5]">
                <span className="font-semibold text-white font-['Outfit']">
                  E-commerce SEO Gold Coast | Chine Digital
                </span>
                <span className="tabular-nums text-[#38BDF8] font-mono">
                  Shopify · WooCommerce · Custom · Since 2017
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: COMMERCIAL STORE SERVICES & STORE CHALLENGES */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4 lg:pr-8 lg:border-r lg:border-white/10">
            <div className="nexus-pill">
              <ShoppingBag className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Commercial E-commerce Focus</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              E-commerce SEO Services for Gold Coast Online Stores
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              <div className="sm:col-span-7 space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                <p>
                  E-commerce SEO improves how an online store’s products, categories and supporting content appear in organic search. It combines keyword research, technical improvements, useful product information and clear website navigation to help potential customers discover what you sell.
                </p>
                <p>
                  For your business, that means looking beyond isolated keyword positions. Your store needs to reach suitable shoppers, answer their questions and make buying straightforward.
                </p>
              </div>
              <div className="sm:col-span-5 rounded-2xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2">
                {storeImgFailed ? (
                  <div className="w-full h-40 rounded-xl bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center">
                    <ShoppingBag className="w-8 h-8 text-[#38BDF8]" />
                  </div>
                ) : (
                  <img
                    src={serviceEcommercePlatformImg}
                    alt="E-commerce SEO Services for Gold Coast Online Stores"
                    referrerPolicy="no-referrer"
                    onError={() => setStoreImgFailed(true)}
                    className="w-full h-40 sm:h-48 object-cover rounded-xl"
                  />
                )}
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              At Chine Digital, we connect search strategy with the practical requirements of running an online business. We consider your catalogue, delivery coverage, product availability and website platform before recommending priorities.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Our Gold Coast focus supports businesses in Southport, Robina, Burleigh Heads, Broadbeach, Nerang and surrounding areas, while our Australia-wide service supports stores reaching customers nationally.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between h-full">
            <div className="space-y-3">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Common Store Bottlenecks</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Is Your Online Store Missing Valuable Search Opportunities?
              </h2>
              <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                An attractive website can still struggle to attract customers if search engines cannot access its important pages or shoppers cannot find useful information.
              </p>
              <div className="text-xs sm:text-sm font-semibold text-white">
                You may recognise some of these challenges:
              </div>
              <ul className="space-y-2.5">
                {challengesList.map((item) => (
                  <li
                    key={item}
                    className="p-3 rounded-2xl bg-[#060A17]/70 border border-white/10 flex items-start gap-2.5 text-xs sm:text-sm text-[#8E9EB5]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="pt-4 border-t border-white/10 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We investigate what is happening before recommending changes. Sometimes the priority is technical repair. In other cases, stronger category content, clearer product details or better internal linking offers a more useful starting point.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT OUR ECOMMERCE SEO SERVICES INCLUDE (6 CARDS) */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="nexus-pill">
              <Search className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Comprehensive Store Optimisation</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
              What Our E-commerce SEO Services Include
            </h2>
            <div className="nexus-title-line !mx-0" />
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5">
              {funnelImgFailed ? (
                <div className="w-full h-52 rounded-2xl bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center">
                  <Search className="w-8 h-8 text-[#38BDF8]" />
                </div>
              ) : (
                <img
                  src={ecommerceFunnelImg}
                  alt="E-commerce SEO Search Discovery to Conversion Funnel"
                  referrerPolicy="no-referrer"
                  onError={() => setFunnelImgFailed(true)}
                  className="w-full h-52 sm:h-60 object-cover rounded-2xl"
                />
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1 */}
          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">01</span>
              <div className="nexus-icon-box">
                <Search className="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              Keyword Research Based on Buying Intent
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We research how customers search for your products, including category terms, specific product features and questions they ask before buying.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              A shopper researching materials needs different information from someone searching for an exact model. We map those needs to suitable pages, helping your store support both product discovery and purchase decisions.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Priorities reflect relevance, competition, stock availability and business value.
            </p>
          </div>

          {/* 2 */}
          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">02</span>
              <div className="nexus-icon-box">
                <Tag className="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              Product and Category Page Optimisation
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We refine page titles, headings, descriptions and internal links so each important page has a clear purpose.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Category pages should explain the range and help customers choose. Product pages should provide original, accurate details about specifications, dimensions, materials, compatibility and care where relevant.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We also identify opportunities to make delivery, returns and availability information easier to find. Useful information reduces uncertainty and gives shoppers stronger reasons to continue.
            </p>
          </div>

          {/* 3 */}
          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">03</span>
              <div className="nexus-icon-box">
                <Code2 className="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              Technical SEO and Catalogue Structure
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Online stores can generate complex URL structures through filters, sorting options, variants and pagination. We review how these features affect access to your products and the consistency of your catalogue.
            </p>
            <div className="text-xs font-semibold text-white">
              Depending on your platform, work may include:
            </div>
            <ul className="space-y-1.5">
              {technicalBullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-[#8E9EB5]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#38BDF8] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#8E9EB5] leading-relaxed">
              Recommendations are prioritised according to their impact and implementation requirements.
            </p>
          </div>

          {/* 4 */}
          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">04</span>
              <div className="nexus-icon-box">
                <Gauge className="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              Mobile Experience and Website Performance
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Search visibility is more valuable when visitors can comfortably use your store.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We assess issues such as oversized images, unnecessary scripts, awkward navigation and unstable layouts. Our{' '}
              <button
                type="button"
                onClick={() => onNavigate('website-speed-optimisation')}
                className={inlineLinkClass}
              >
                website speed optimisation services
              </button>{' '}
              can support improvements where performance is limiting the shopping experience.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We also consider how easily customers can compare products, select variants and move towards checkout on mobile devices.
            </p>
          </div>

          {/* 5 */}
          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">05</span>
              <div className="nexus-icon-box">
                <PackageCheck className="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              Product Data and Merchant Centre Support
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Accurate product information helps customers understand what is available before they visit your website.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Where included in your project, we review product structured data and Google Merchant Centre setup or feed issues. Prices, availability and product identifiers should accurately reflect your catalogue.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Our approach is informed by Google’s E-commerce SEO guidance, including its recommendations for sharing product data and organising store content. Eligibility does not guarantee enhanced search appearances.
            </p>
          </div>

          {/* 6 */}
          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">06</span>
              <div className="nexus-icon-box">
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-white font-['Outfit']">
              Helpful Content and Relevant Authority
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Buying guides, comparison pages and practical product advice can address questions that product listings alone cannot answer.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We plan content around genuine customer needs and your team’s product knowledge. Where appropriate, we also identify legitimate opportunities for supplier references, industry coverage and relevant partnerships.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              The aim is to build useful information and credible connections without relying on repetitive articles or artificial link schemes.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: SHOPIFY, WOOCOMMERCE & CUSTOM ECOMMERCE SEO */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="nexus-pill">
                <ShoppingBag className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Platform-Specific Expertise</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Shopify, WooCommerce and Custom E-commerce SEO
              </h2>
              <div className="nexus-title-line !mx-0" />
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5">
                {platImgFailed ? (
                  <div className="w-full h-52 rounded-2xl bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center">
                    <ShoppingBag className="w-8 h-8 text-[#38BDF8]" />
                  </div>
                ) : (
                  <img
                    src={ecommercePlatformsImg}
                    alt="Shopify, WooCommerce and Custom E-commerce Storefront SEO Architecture"
                    referrerPolicy="no-referrer"
                    onError={() => setPlatImgFailed(true)}
                    className="w-full h-52 sm:h-60 object-cover rounded-2xl"
                  />
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#060A17]/70 border border-white/10 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <h3 className="text-lg font-bold text-white font-['Outfit']">
                  Shopify SEO
                </h3>
                <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                  Shopify SEO requires attention to collections, product content, navigation, theme performance and the effects of installed apps.
                </p>
                <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                  We work within the platform’s capabilities and assess changes carefully. If development work is needed, our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('shopify-website-development')}
                    className={inlineLinkClass}
                  >
                    Shopify website development service
                  </button>{' '}
                  can support improvements to the storefront alongside your search strategy.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('shopify-website-development')}
                className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer pt-3 border-t border-white/10"
              >
                <span>Explore Shopify Development</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 rounded-2xl bg-[#060A17]/70 border border-white/10 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <h3 className="text-lg font-bold text-white font-['Outfit']">
                  WooCommerce SEO
                </h3>
                <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                  WooCommerce stores need a coordinated approach to content, WordPress configuration, themes, plugins and hosting performance.
                </p>
                <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                  We assess the store as a connected system. This helps identify whether an issue belongs in product content, technical settings or the wider website experience, while keeping recommendations relevant to your setup.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('wordpress-website-development')}
                className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer pt-3 border-t border-white/10"
              >
                <span>Explore WordPress &amp; WooCommerce</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 rounded-2xl bg-[#060A17]/70 border border-white/10 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <h3 className="text-lg font-bold text-white font-['Outfit']">
                  Custom E-commerce SEO
                </h3>
                <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                  Custom stores offer flexibility, but search accessibility needs deliberate planning.
                </p>
                <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('custom-ecommerce-development')}
                    className={inlineLinkClass}
                  >
                    custom E-commerce development
                  </button>{' '}
                  expertise supports discussions around navigation, rendered content, product data and integrations. For businesses planning a new store,{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ecommerce-website-design')}
                    className={inlineLinkClass}
                  >
                    E-commerce website design
                  </button>{' '}
                  and SEO can be considered together from the beginning.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('custom-ecommerce-development')}
                className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer pt-3 border-t border-white/10"
              >
                <span>Explore Custom E-commerce</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: AI SEARCH DISCOVERABILITY & AUSTRALIA-WIDE REACH */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4 lg:pr-8 lg:border-r lg:border-white/10 flex flex-col justify-between h-full">
            <div className="space-y-3">
              <div className="nexus-pill">
                <Bot className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>AI Search Discoverability</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Supporting AI Search Discoverability Through SEO, AEO and GEO
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                <p>
                  Customers may use AI-powered search to explore products, compare options and understand unfamiliar features.
                </p>
                <p>
                  Answer engine optimisation, or AEO, and generative engine optimisation, or GEO, describe work intended to improve discoverability in these experiences. At Chine Digital, our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-search-optimisation')}
                    className={inlineLinkClass}
                  >
                    AI search optimisation
                  </button>{' '}
                  approach focuses on accurate information, accessible pages and useful answers.
                </p>
                <p>
                  For an online store, this means explaining what products do, who they suit and what buyers need to know. Original product knowledge and clearly stated limitations are more useful than generic promotional copy.
                </p>
                <p>
                  Google’s guidance on AI features confirms that normal SEO foundations remain relevant. There is no special AI schema required to appear in AI Overviews.
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => onNavigate('ai-search-optimisation')}
                className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Explore AI Search Optimisation (AEO &amp; GEO)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4 flex flex-col justify-between h-full">
            <div className="space-y-3">
              <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5">
                {aiImgFailed ? (
                  <div className="w-full h-52 rounded-2xl bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center">
                    <Bot className="w-8 h-8 text-[#38BDF8]" />
                  </div>
                ) : (
                  <img
                    src={ecommerceAiDiscoveryImg}
                    alt="AI Search Discoverability and Australia-Wide E-commerce Reach"
                    referrerPolicy="no-referrer"
                    onError={() => setAiImgFailed(true)}
                    className="w-full h-52 sm:h-60 object-cover rounded-2xl"
                  />
                )}
              </div>
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Local &amp; National Strategy</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Local Relevance With Australia-Wide Reach
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                <p>
                  Your agency can be local while your customers are spread across Australia.
                </p>
                <p>
                  We distinguish between searches for a Gold Coast SEO provider and the searches your customers use to find products. Your product strategy should reflect where you actually sell and deliver.
                </p>
                <p>
                  For retailers with a physical presence, local content can explain genuine store locations, collection options and customer services. Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('local-seo')}
                    className={inlineLinkClass}
                  >
                    local SEO services
                  </button>{' '}
                  can complement an E-commerce campaign where relevant.
                </p>
                <p>
                  We avoid adding suburb names to every product page. Local information should help customers make a decision.
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => onNavigate('local-seo')}
                className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Explore Local SEO Services</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: 4-STEP ECOMMERCE SEO PROCESS & WHY CHOOSE CHINE DIGITAL */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Structured Delivery</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Our E-commerce SEO Process
              </h2>
              <div className="nexus-title-line !mx-0" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {processSteps.map((st) => (
                <div
                  key={st.step}
                  className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2"
                >
                  <div className="text-xs font-mono font-bold text-[#38BDF8]">
                    {st.step}.
                  </div>
                  <h3 className="text-base font-bold text-white font-['Outfit']">
                    {st.title}
                  </h3>
                  <p className="text-xs text-[#8E9EB5] leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 space-y-6">
            <div className="space-y-2">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Established Since 2017</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Why Choose Chine Digital?
              </h2>
              <div className="nexus-title-line !mx-0" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2.5">
                <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                  Search Strategy Supported by Development Expertise
                </h3>
                <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                  Established in 2017, Chine Digital brings together custom web design and development, SEO and digital marketing.
                </p>
                <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                  Our work with PHP, HTML, CSS, JavaScript and modern web technologies helps connect marketing recommendations with practical implementation. When your store needs a technical change, we can assess the development requirements alongside its search purpose.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2.5">
                <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                  Connected Digital Services
                </h3>
                <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                  Our broader capabilities include AI automation, custom software, mobile app development and business integrations.
                </p>
                <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                  That wider perspective is useful when your store needs to connect with stock management, customer systems or internal workflows. We recommend additional services when they address a clear business requirement.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2.5">
                <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                  Clear Communication and Practical Priorities
                </h3>
                <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                  You should understand what is being worked on and how it relates to your goals.
                </p>
                <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                  We explain recommendations in straightforward language and discuss trade-offs between effort, budget and potential benefit.{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className={inlineLinkClass}
                  >
                    Learn more about Chine Digital and our approach.
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQs (1-Column Accordion) */}
      <section
        id="ecommerce-seo-faqs"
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
            Discuss Your E-commerce SEO With Chine Digital
          </h2>
          <p className="text-base sm:text-lg font-semibold text-[#38BDF8] font-['Outfit']">
            Give your online store a clearer direction for search visibility and customer growth.
          </p>
          <p className="text-xs sm:text-sm text-[#8E9EB5] max-w-2xl mx-auto leading-relaxed">
            Tell us what you sell, which platform you use and where you want to reach customers. We will help you identify sensible next steps for your website and marketing.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-semibold">
            <a
              href="tel:0485921955"
              className="flex items-center gap-1.5 text-white hover:text-[#38BDF8]"
            >
              <Phone className="w-4 h-4 text-[#38BDF8]" />
              <span>Phone: 0485 921 955</span>
            </a>
            <span className="text-white/20">·</span>
            <a
              href="mailto:admin@chinedigital.com.au"
              className="flex items-center gap-1.5 text-[#38BDF8] hover:underline font-mono"
            >
              <Mail className="w-4 h-4" />
              <span>Email: admin@chinedigital.com.au</span>
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onOpenEstimator}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30"
            >
              <span>Request Your E-commerce SEO Quote</span>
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
