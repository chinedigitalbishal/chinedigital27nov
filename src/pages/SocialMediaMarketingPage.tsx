import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Calendar,
  Camera,
  ChevronDown,
  Globe,
  HelpCircle,
  Layout,
  Mail,
  MapPin,
  Megaphone,
  MessageSquare,
  Phone,
  Share2,
  Sparkles,
  Target,
} from 'lucide-react';
import { BRAND_INFO } from '../data/chineContent';
import { getServiceCategoryBySlug } from '../data/servicesCatalog';
import { PageRoute } from '../types';
import socialHeroStudioPhoto from '../assets/images/social_media_hero_studio_1794656552146.webp';
import socialContentProdPhoto from '../assets/images/social_media_content_production_1794656553361.webp';
import socialWebsiteConvPhoto from '../assets/images/social_media_website_conversion_1794656552603.webp';

interface SocialMediaMarketingPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const SocialMediaMarketingPage: React.FC<
  SocialMediaMarketingPageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [prodImgFailed, setProdImgFailed] = useState(false);
  const [convImgFailed, setConvImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const categoryObj = getServiceCategoryBySlug('service-marketing');
  const relatedServices = categoryObj
    ? categoryObj.subServices
        .filter((s) => s.slug !== 'social-media-marketing')
        .slice(0, 4)
    : [];

  const inlineLinkClass =
    'text-[#38BDF8] hover:underline font-semibold cursor-pointer inline';

  const processSteps = [
    {
      num: '1.',
      title: 'Understand Your Business',
      desc: 'We discuss your services, customers, locations, current channels and priorities. This includes what makes an enquiry suitable and whether your team has the capacity to handle additional demand.',
    },
    {
      num: '2.',
      title: 'Agree on the Strategy and Scope',
      desc: 'We outline recommended platforms, content themes, campaign objectives and responsibilities. Deliverables, creative requirements, approvals and budget are discussed before work begins, so expectations are clear.',
    },
    {
      num: '3.',
      title: 'Prepare and Launch',
      desc: 'Content and advertising are developed around the agreed direction. Relevant links, forms and enquiry destinations are checked, with measurement configured where access and platform capabilities allow.',
    },
    {
      num: '4.',
      title: 'Review and Improve',
      desc: 'We review performance against the agreed goals and recommend adjustments. Testing may involve different messages, creative formats, audiences or landing pages, using customer feedback alongside campaign data.',
    },
  ];

  const whyChoosePillars = [
    {
      title: 'Local Understanding, Relevant Messaging',
      desc: 'We help Gold Coast businesses communicate their services to the people they want to reach. From Southport and Surfers Paradise to Broadbeach, Robina, Nerang and Burleigh Heads, we shape recommendations around your service area, customers and business priorities. We also support businesses targeting customers Australia-wide.',
      icon: MapPin,
    },
    {
      title: 'A Strategy Built Around Your Business',
      desc: 'Your goals guide the approach. We consider your industry, budget, existing content and capacity to manage enquiries before recommending platforms or campaigns. This gives your social media activity a clear purpose, whether you want to introduce a service, promote products or encourage quote requests.',
      icon: Target,
    },
    {
      title: 'Website and Marketing Expertise Together',
      desc: 'An effective campaign needs a useful next step. Our expertise in custom website design, development and E-commerce helps connect social content with relevant pages, straightforward enquiry forms and clear calls to action. We consider the customer journey from initial interest through to contacting your business.',
      icon: Layout,
    },
    {
      title: 'Social Media Connected with SEO and AI Search',
      desc: 'We can align your social messaging with local SEO and AI search optimisation, including AEO and GEO. Consistent business information and useful answers help customers understand your services across channels, supporting a coherent digital presence.',
      icon: Globe,
    },
    {
      title: 'Clear Communication and Meaningful Measurement',
      desc: 'We explain the proposed work, responsibilities and campaign objectives so you know what to expect. Performance reviews focus on measures relevant to your goals, including website visits, enquiries and lead quality where tracking is available. These insights help guide practical improvements.',
      icon: BarChart3,
    },
  ];

  const faqs = [
    {
      q: 'How much does social media marketing cost?',
      a: 'Pricing depends on the platforms, content volume, creative production, advertising management and reporting required. Paid media spend is separate from service fees unless a proposal expressly includes it. Contact us for a scope based on your goals and resources.',
    },
    {
      q: 'How soon can social media generate enquiries?',
      a: 'Timing varies with your offer, audience, budget, existing reputation and website experience. Advertising can begin reaching people once approved and launched, but useful performance assessment requires enough relevant data. Organic visibility and customer familiarity develop through consistent activity.',
    },
    {
      q: 'Do I need both organic content and paid advertising?',
      a: 'Not every business needs both immediately. Organic content helps explain your business and maintain an active presence, while paid campaigns can promote a specific offer to a selected audience. We recommend the combination that suits your priorities and budget.',
    },
    {
      q: 'Do I need to supply photos and videos?',
      a: 'Genuine business images, project footage and product demonstrations can make content more relevant. We discuss available assets and any additional production needs before agreeing on the scope. Permissions and accuracy should be checked before customer material is published.',
    },
    {
      q: 'Can you improve my website as part of the campaign?',
      a: 'Yes. Chine Digital provides website design, development and related digital services. If campaign visitors need clearer information, a better enquiry form or a dedicated landing page, we can discuss that work as part of your wider plan.',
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
              <span>Chine Digital · Gold Coast Social Media Marketing · Content, Paid Campaigns &amp; Websites</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              Social Media Marketing Gold Coast
            </h1>

            <div className="text-lg sm:text-xl font-semibold text-[#38BDF8] font-['Outfit'] leading-snug">
              Build local recognition. Start meaningful conversations. Turn interest into enquiries.
            </div>

            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed max-w-2xl">
              Bring purpose to your social presence with Chine Digital. We help Gold Coast businesses connect with their audience through relevant content, considered advertising and a clear path from the first interaction to the next enquiry.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/25"
              >
                <span>Discuss Your Social Media Goals</span>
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
                  <Share2 className="w-10 h-10 text-[#38BDF8]" />
                  <span className="text-sm font-bold text-white font-['Outfit']">
                    Social Media Marketing Gold Coast
                  </span>
                </div>
              ) : (
                <img
                  src={socialHeroStudioPhoto}
                  alt="Chine Digital Gold Coast social media strategists planning campaign content"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-64 sm:h-72 lg:h-[310px] object-cover rounded-2xl"
                />
              )}
              <div className="px-3 py-1.5 flex items-center justify-between text-xs text-[#8E9EB5]">
                <span className="font-semibold text-white font-['Outfit']">
                  Social Media Marketing Gold Coast | Chine Digital
                </span>
                <span className="tabular-nums text-[#38BDF8] font-mono">Since 2017</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: CONNECTED DIGITAL APPROACH & CUSTOMER-CENTRIC STRATEGY */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4 lg:pr-8 lg:border-r lg:border-white/10">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Connected Digital Approach</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Social Media Marketing Services for Gold Coast Businesses
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                Social media marketing combines content, community engagement and paid advertising to help people discover, understand and contact your business. A useful strategy explains what you offer, builds familiarity and gives potential customers a reason to take the next step.
              </p>
              <p>
                Chine Digital provides social media marketing on the Gold Coast as part of a connected digital approach. We consider your audience, service area, website and capacity to handle enquiries before recommending where to focus your effort.
              </p>
              <p>
                Whether you run a trade business, professional service, retail store or growing online brand, your marketing should reflect how customers choose you. We support businesses across the Gold Coast and Australia, with strategies shaped around practical business objectives.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="nexus-pill">
              <Target className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Purposeful Content &amp; Campaigns</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              A Social Media Strategy Built Around Your Customers
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                Regular posting is more useful when each piece of content has a clear purpose. Some people need an introduction to your business. Others want to see your work, understand your process or ask about pricing before contacting you.
              </p>
              <p>
                We start by identifying your priority services, ideal customers and common sales questions. From there, we develop content themes and campaign recommendations that support those decisions. A local service business might focus on project explanations and quote enquiries, while an online retailer may need product demonstrations and purchase campaigns.
              </p>
              <p>
                Your social activity can also form part of a broader{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('digital-marketing')}
                  className={inlineLinkClass}
                >
                  digital marketing strategy
                </button>
                , keeping your offers and messaging consistent across channels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: AUTHENTIC GOLD COAST CONTENT & 4 CORE DELIVERABLES */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="nexus-pill">
              <Camera className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Strategy, Content, Paid Media &amp; Escalation</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Authentic Gold Coast Content &amp; Campaign Delivery
            </h2>
            <div className="nexus-title-line !mx-0" />
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5">
              {prodImgFailed ? (
                <div className="w-full h-56 rounded-2xl flex items-center justify-center bg-[#060A17]">
                  <Camera className="w-8 h-8 text-[#38BDF8]" />
                </div>
              ) : (
                <img
                  src={socialContentProdPhoto}
                  alt="Creative content production photography for Gold Coast hospitality and retail brands"
                  referrerPolicy="no-referrer"
                  onError={() => setProdImgFailed(true)}
                  className="w-full h-56 sm:h-64 object-cover rounded-2xl"
                />
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                01. Channels &amp; Positioning
              </span>
              <div className="nexus-icon-box">
                <Share2 className="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
              Platform Selection and Profile Planning
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              We recommend platforms according to your customers, content resources and goals. Facebook and Instagram may suit visual storytelling and local promotions. LinkedIn may be more relevant for professional relationships and business services. Video platforms are worth considering when you can regularly provide useful, engaging footage.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Profile planning covers service descriptions, contact details, website links and visual consistency. The aim is to help visitors quickly understand who you help and how to reach you.
            </p>
          </div>

          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                02. Publishing &amp; Consistency
              </span>
              <div className="nexus-icon-box">
                <Calendar className="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
              Content Planning and Social Media Management
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              A practical content calendar brings structure to your marketing. Depending on the agreed scope, support can include topic planning, captions, branded graphics, scheduling and coordination of supplied photographs or video.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Useful content can answer customer questions, explain services, introduce your team and show genuine work with permission. We also plan approval responsibilities and a realistic publishing schedule, so your business can maintain a consistent presence without rushing to fill a feed.
            </p>
          </div>

          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                03. Targeted Reach
              </span>
              <div className="nexus-icon-box">
                <Megaphone className="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
              Paid Social Media Advertising
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Paid campaigns allow you to promote a specific message beyond your existing followers. Campaign planning considers the offer, audience, creative, destination and action you want someone to take, such as requesting a quote or viewing a product.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Advertising recommendations should suit your budget and the value of a suitable enquiry. We clarify proposed management work and platform advertising spend separately, with testing focused on learning which messages and audiences generate worthwhile responses.
            </p>
          </div>

          <div className="nexus-card p-6 sm:p-8 rounded-3xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                04. Conversations &amp; Escalation
              </span>
              <div className="nexus-icon-box">
                <MessageSquare className="w-4 h-4 text-white" />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
              Community Engagement and Enquiry Handling
            </h3>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Comments and direct messages can reveal what customers need before making a decision. We can help establish response guidance, frequently asked answers and a process for directing enquiries to the right person.
            </p>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Where community management is included, response responsibilities, availability and escalation rules are agreed in advance. Questions involving pricing, availability or sensitive customer details should reach someone authorised to answer accurately.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: WEBSITE CONVERSION ALIGNMENT */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>From Social Click to Completed Enquiry</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Connect Social Media with a Website That Supports Enquiries
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                A compelling post or advert is only the beginning. If the next page is unclear, slow or difficult to use on a phone, interested visitors may leave before contacting you.
              </p>
              <p>
                Our expertise in custom{' '}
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
                  development
                </button>{' '}
                helps connect campaign messaging with a useful website experience. We work with{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('php-website-development')}
                  className={inlineLinkClass}
                >
                  PHP
                </button>
                , HTML, CSS, JavaScript and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('wordpress-website-development')}
                  className={inlineLinkClass}
                >
                  WordPress
                </button>
                , recommending improvements according to your existing setup.
              </p>
              <p>
                For a focused campaign,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('landing-page-design')}
                  className={inlineLinkClass}
                >
                  landing page design
                </button>{' '}
                can give visitors a relevant explanation, genuine supporting information and a straightforward enquiry form. For retailers, our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ecommerce-website-design')}
                  className={inlineLinkClass}
                >
                  E-commerce website services
                </button>{' '}
                can support product browsing and a clearer purchase journey.
              </p>
              <p>
                Where follow-up needs improvement,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-automation')}
                  className={inlineLinkClass}
                >
                  AI automation
                </button>{' '}
                and CRM integrations can help route enquiries or reduce repetitive administration. Our broader capabilities include custom software and mobile app development when your requirements extend beyond standard marketing tools.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5">
              {convImgFailed ? (
                <div className="w-full h-64 rounded-2xl bg-gradient-to-br from-[#0866FF]/20 to-[#060A17] flex items-center justify-center p-4">
                  <BarChart3 className="w-8 h-8 text-[#38BDF8]" />
                </div>
              ) : (
                <img
                  src={socialWebsiteConvPhoto}
                  alt="Chine Digital consultant reviewing mobile landing page traffic and social media enquiries with a Gold Coast client"
                  referrerPolicy="no-referrer"
                  onError={() => setConvImgFailed(true)}
                  className="w-full h-64 sm:h-72 object-cover rounded-2xl"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SEO, AI SEARCH, 4-STEP PROCESS & MEASUREMENT */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-8">
          <div className="space-y-4">
            <div className="nexus-pill">
              <Bot className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Unified Brand Discovery</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Social Media, Local SEO and AI Search Visibility
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <div className="space-y-3">
                <p>
                  Social media and search support different parts of the customer journey. Someone may discover your business through a post, search for your name later and visit your website before making contact. Consistent information helps them recognise your business throughout that process.
                </p>
                <p>
                  We can coordinate social messaging with{' '}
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
                    onClick={() => onNavigate('google-business-profile')}
                    className={inlineLinkClass}
                  >
                    Google Business Profile optimisation
                  </button>
                  . Useful customer questions can also inform more detailed website content, giving visitors clear answers about services, locations and next steps.
                </p>
              </div>
              <div className="space-y-3">
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-search-optimisation')}
                    className={inlineLinkClass}
                  >
                    AI search optimisation
                  </button>{' '}
                  work considers answer engine optimisation (AEO) and generative engine optimisation (GEO) alongside established SEO practices. The focus is accurate business information, accessible pages and helpful explanations that people and search systems can understand.
                </p>
                <p>
                  Google’s guidance on AI features confirms that established SEO practices remain relevant to AI Overviews and AI Mode. Social activity is not a shortcut to guaranteed rankings or AI citations. We plan these channels together while measuring their individual contributions.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Our Social Media Marketing Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {processSteps.map((st) => (
                <div
                  key={st.num}
                  className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2"
                >
                  <div className="text-xs font-mono font-bold text-[#38BDF8] tabular-nums">
                    {st.num}
                  </div>
                  <h3 className="text-base font-bold text-white font-['Outfit']">
                    {st.title}
                  </h3>
                  <p className="text-xs text-[#8E9EB5] leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Measure Progress Against Real Business Goals
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                Useful reporting explains what happened and what to do next. Reach and engagement can show whether content attracts attention, while website visits, quote requests and qualified enquiries help assess commercial relevance.
              </p>
              <p>
                The measures selected depend on your objectives and tracking setup. For paid campaigns, this may include advertising spend, cost per enquiry and the quality of leads received. For E-commerce, available purchase data can help assess sales performance.
              </p>
              <p>
                Platform reports and business records do not always match perfectly. We explain measurement limitations and encourage feedback from your team, so decisions reflect the customers you actually want to attract.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE CHINE DIGITAL */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="space-y-3 max-w-3xl">
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Gold Coast Digital Partner Since 2017</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Why Choose Chine Digital for Social Media Marketing on the Gold Coast?
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Your social media marketing should give potential customers a clear reason to choose your business. Established in 2017, Chine Digital brings together website development, digital marketing and business technology to connect your online presence with the actions that matter: enquiries, bookings and sales.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {whyChoosePillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2.5 ${
                    idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center gap-2 text-[#38BDF8]">
                    <Icon className="w-4 h-4 shrink-0" />
                    <h3 className="text-base font-bold text-white font-['Outfit']">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-xs sm:text-sm text-[#8E9EB5] pt-2">
            Learn more about{' '}
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className={inlineLinkClass}
            >
              Chine Digital
            </button>{' '}
            or explore our{' '}
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className={inlineLinkClass}
            >
              website portfolio
            </button>
            .
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQs (1-Column Accordion) */}
      <section
        id="social-media-faqs"
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
      >
        <div className="text-center space-y-2">
          <div className="nexus-pill">
            <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Answers &amp; Expectations</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Social Media Marketing FAQs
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
            Let’s Plan Your Gold Coast Social Media Marketing
          </h2>
          <p className="text-xs sm:text-sm text-[#8E9EB5] max-w-2xl mx-auto leading-relaxed">
            Give your social presence a clearer purpose. Tell us what you offer, who you want to reach and where your current marketing needs support. We’ll discuss practical next steps for connecting your content, campaigns and website.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onOpenEstimator}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30"
            >
              <span>Request a Tailored Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="tel:0485921955"
              className="px-5 py-3 rounded-xl bg-[#0D162C] hover:bg-[#121E3C] border border-[#1E3A8A] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#38BDF8]" />
              <span>0485 921 955</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm text-[#8E9EB5]">
            <span>Call</span>
            <a
              href="tel:0485921955"
              className="text-white hover:text-[#38BDF8] font-semibold font-mono tabular-nums"
            >
              0485 921 955
            </a>
            <span>, email</span>
            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="inline-flex items-center gap-1 text-[#38BDF8] hover:underline font-mono"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>admin@chinedigital.com.au</span>
            </a>
            <span>or</span>
            <button
              type="button"
              onClick={onOpenEstimator}
              className={inlineLinkClass}
            >
              request a tailored quote
            </button>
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
