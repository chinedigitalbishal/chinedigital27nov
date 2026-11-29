import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Camera,
  ChevronDown,
  FileText,
  Globe,
  HelpCircle,
  Link2,
  Mail,
  MessageSquareHeart,
  Phone,
  SearchCheck,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO } from '../data/chineContent';
import { getServiceCategoryBySlug } from '../data/servicesCatalog';
import { PageRoute } from '../types';
import gbpHeroImg from '../assets/images/google-business-profile-hero.webp';
import gbpMapsImg from '../assets/images/google-business-profile-maps-gold-coast.webp';
import gbpWebsiteSyncImg from '../assets/images/google-business-profile-website-sync.webp';

interface GoogleBusinessProfilePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const GoogleBusinessProfilePage: React.FC<
  GoogleBusinessProfilePageProps
> = ({ onNavigate, onOpenEstimator }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const categoryObj = getServiceCategoryBySlug('service-marketing');
  const relatedServices = categoryObj
    ? categoryObj.subServices
        .filter((s) => s.slug !== 'google-business-profile')
        .slice(0, 4)
    : [];

  const inlineLinkClass =
    'text-[#38BDF8] hover:underline font-semibold cursor-pointer inline';

  const coverageServices: {
    title: string;
    paragraphs: string[];
    icon: React.ElementType;
  }[] = [
    {
      title: 'Profile Review and Priority Recommendations',
      paragraphs: [
        'We begin by reviewing your existing profile, website and business goals. This helps identify missing information, unsuitable categories, outdated details and obstacles that may prevent customers from making an enquiry.',
        'We also consider relevant competitors and how customers search for your services. The recommendations focus on your actual offering, the areas you serve and the work you want to attract.',
      ],
      icon: SearchCheck,
    },
    {
      title: 'Business Details, Categories and Services',
      paragraphs: [
        'Your profile should reflect how your business operates in the real world. We review your business name, phone number, website, opening hours and location or service-area details.',
        'Category selection focuses on your main business activity, with relevant secondary categories where appropriate. Service descriptions explain what customers can book or enquire about in clear, natural language.',
        'We follow Google’s business representation guidelines, including using your genuine business name rather than adding promotional keywords.',
      ],
      icon: Building2,
    },
    {
      title: 'Business Description and Customer Information',
      paragraphs: [
        'A useful description should quickly explain what you do, who you help and what makes your approach relevant.',
        'We write business information in Australian English, using language customers understand. Where available and applicable, we also review attributes and booking links that help people make informed decisions.',
        'The aim is a complete, credible profile with consistent information across the customer journey.',
      ],
      icon: FileText,
    },
    {
      title: 'Photographs and Useful Updates',
      paragraphs: [
        'Real photographs help customers understand your business before they contact you. Depending on your industry, suitable images may show your team, premises, equipment, products or completed work.',
        'We can advise on image selection and prepare updates around genuine services, announcements or offers. Content should stay relevant to your customers and reflect what your business actually delivers.',
        'We agree on the scope and frequency of ongoing updates before work begins.',
      ],
      icon: Camera,
    },
    {
      title: 'Review Requests and Response Guidance',
      paragraphs: [
        'Customer feedback deserves a professional, consistent approach. We help you plan appropriate review requests and responses that acknowledge customers without exposing private information.',
        'Review requests should invite honest feedback from genuine customers. Google prohibits paid or incentivised reviews, including discounts offered in exchange for a review. Our recommendations follow Google’s review policies.',
      ],
      icon: MessageSquareHeart,
    },
    {
      title: 'Website Connections and Enquiry Tracking',
      paragraphs: [
        'A profile visit is only part of the journey. Someone who clicks through should reach a relevant page with clear services, contact details and a useful next step.',
        'We review the destination page and recommend improvements where needed. Depending on your setup, tracking can help distinguish profile-driven website visits and enquiries from other traffic sources.',
      ],
      icon: Link2,
    },
  ];

  const processSteps = [
    {
      step: '1',
      title: 'Understand Your Business',
      desc: 'We discuss your priority services, customer types, service areas and current challenges. You can explain whether the main goal is more calls, suitable quote requests, bookings or visits.',
    },
    {
      step: '2',
      title: 'Review and Agree on the Work',
      desc: 'We assess the profile and relevant website pages, then outline recommended changes. The agreed scope distinguishes initial improvements from ongoing management and any additional website work.',
    },
    {
      step: '3',
      title: 'Implement Approved Improvements',
      desc: 'We update agreed profile elements and coordinate supporting content or website changes. You retain ownership of your profile, with appropriate management access used to carry out the work.',
    },
    {
      step: '4',
      title: 'Review Performance and Refine',
      desc: 'We assess available profile activity, website engagement and enquiry information. These findings help identify useful next steps, while recognising that clicks and interactions do not automatically represent qualified leads.',
    },
  ];

  const goldCoastSuburbs = [
    'Southport',
    'Surfers Paradise',
    'Broadbeach',
    'Robina',
    'Nerang',
    'Burleigh Heads',
  ];

  const faqs = [
    {
      q: 'Is Google Business Profile free?',
      a: 'Google Business Profile is free to use. Chine Digital’s fees cover agreed professional work such as reviewing, optimising and managing your profile. Any advertising or additional website services are separate unless included in your proposal.',
    },
    {
      q: 'How long does optimisation take to produce results?',
      a: 'Timing depends on your starting position, required changes, competition and Google’s processes. Improving information does not guarantee an immediate ranking change. We agree on the work and review available performance data over time.',
    },
    {
      q: 'Can you guarantee a top-three Google Maps position?',
      a: 'No. Local results vary by search term, location and other factors. Our service focuses on improving your business presentation and supporting local visibility, with realistic expectations about what can be influenced.',
    },
    {
      q: 'Can you help with an existing Google My Business listing?',
      a: 'Yes. Google My Business is the former name of Google Business Profile. We can review your existing listing and recommend improvements rather than creating an unnecessary duplicate.',
    },
    {
      q: 'Do you work with businesses outside the Gold Coast?',
      a: 'Yes. We serve Gold Coast businesses and clients Australia-wide. Recommendations reflect your genuine operating location, service area, customer needs and profile eligibility.',
    },
    {
      q: 'Do I need ongoing profile management?',
      a: 'That depends on your business. Changing hours, new services, customer reviews and updated photographs can create ongoing work. We can discuss an initial optimisation project or continued support based on your needs.',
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
              <span>Google Business Profile Optimisation · Gold Coast &amp; Australia-Wide</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              Google Business Profile Optimisation Gold Coast
            </h1>

            <div className="text-lg sm:text-xl font-semibold text-[#38BDF8] font-['Outfit'] leading-snug">
              Make your business easier to find, easier to trust and easier to contact.
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed max-w-2xl">
              <p>
                Chine Digital helps Gold Coast businesses improve their local presence through professional Google Business Profile optimisation. We bring your business information, services, images and website into alignment so potential customers can understand what you offer and take the next step.
              </p>
              <p>
                Whether your profile needs a thorough refresh or ongoing attention, our approach connects local visibility with your wider business goals. Based on the Gold Coast, we also support eligible businesses across Australia.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/25"
              >
                <span>Request a Profile Optimisation Quote</span>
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
              <img
                src={gbpHeroImg}
                alt="Google Business Profile Optimisation Gold Coast"
                referrerPolicy="no-referrer"
                className="w-full h-60 sm:h-64 lg:h-[260px] object-cover rounded-2xl"
              />
              <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                <div className="p-2.5 rounded-xl bg-[#060A17]/80 border border-white/10">
                  <div className="text-[10px] font-bold text-[#38BDF8] uppercase">
                    Search &amp; Maps
                  </div>
                  <div className="text-xs font-bold text-white mt-0.5">Local Presence</div>
                </div>
                <div className="p-2.5 rounded-xl bg-[#060A17]/80 border border-white/10">
                  <div className="text-[10px] font-bold text-[#38BDF8] uppercase">
                    Trust Signals
                  </div>
                  <div className="text-xs font-bold text-white mt-0.5">Reviews &amp; Info</div>
                </div>
                <div className="p-2.5 rounded-xl bg-[#060A17]/80 border border-white/10">
                  <div className="text-[10px] font-bold text-[#38BDF8] uppercase">
                    Gold Coast
                  </div>
                  <div className="text-xs font-bold text-white mt-0.5">Since 2017</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: FIRST IMPRESSION + WHAT IS GBP OPTIMISATION */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4 lg:pr-8 lg:border-r lg:border-white/10 flex flex-col justify-between h-full">
            <div className="space-y-3">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>First Impression Matters</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Help Local Customers Discover and Choose Your Business
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                <p>
                  Your Google Business Profile may be someone’s first interaction with your business. Before visiting your website, a potential customer might check your opening hours, browse photographs, read reviews or look for a phone number.
                </p>
                <p>
                  Incomplete information makes that decision harder. A well-maintained profile helps people assess whether your business suits their needs and how to contact you.
                </p>
                <p>
                  Our Google Business Profile optimisation service focuses on accurate information, useful content and a straightforward enquiry journey. It complements our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('local-seo')}
                    className={inlineLinkClass}
                  >
                    local SEO services
                  </button>{' '}
                  on the Gold Coast, connecting your profile with the website and business information customers find elsewhere.
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => onNavigate('local-seo')}
                className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Explore Local SEO Gold Coast</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="nexus-pill">
              <Building2 className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Relevance · Distance · Prominence</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              What Is Google Business Profile Optimisation?
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                Google Business Profile optimisation is the process of reviewing, improving and maintaining your business listing on Google Search and Maps. It includes checking categories, contact details, services, opening hours, photographs, website links and other available features.
              </p>
              <p>
                Previously known as Google My Business, the platform helps eligible businesses communicate essential information to local customers.
              </p>
              <p>
                Optimisation gives your profile a clearer purpose: accurately explain your business and help suitable customers take action. It also identifies gaps between what your profile promises and what visitors find on your website.
              </p>
              <p>
                Google describes relevance, distance and prominence as key considerations in local ranking. You can improve how clearly your business is represented, but you cannot control where a searcher is located. Read Google’s local ranking guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: 6 COVERAGE DELIVERABLES */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 max-w-3xl">
          <div className="nexus-pill">
            <SearchCheck className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Complete Profile Alignment</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            What Our Google Business Profile Optimisation Service Covers
          </h2>
          <div className="nexus-title-line !mx-0" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coverageServices.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <div key={idx} className="nexus-card p-6 sm:p-8 rounded-3xl space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#38BDF8]">
                    0{idx + 1}
                  </span>
                  <div className="nexus-icon-box">
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white font-['Outfit']">
                  {svc.title}
                </h3>
                <div className="space-y-2.5 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                  {svc.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: GOOGLE MAPS & 4-STEP PROCESS */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Local Maps Strategy</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Google Maps Optimisation for Gold Coast Businesses
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                <p>
                  Local customers search differently depending on their location, urgency and needs. A person looking for a cleaner in Robina may need different information from someone comparing restaurants in Broadbeach or tradespeople in Nerang.
                </p>
                <p>
                  Chine Digital supports businesses throughout the Gold Coast, including Southport, Surfers Paradise, Broadbeach, Robina, Nerang and Burleigh Heads.
                </p>
                <p>
                  We build recommendations around the areas you genuinely serve and the services you actually provide. Adding suburb names alone is not a complete local strategy.
                </p>
                <p>
                  For service-area businesses, we review whether the address should be displayed and how the service area is represented. Online-only businesses generally do not qualify for a Business Profile; eligibility depends on Google’s requirements for in-person customer contact.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {goldCoastSuburbs.map((suburb) => (
                  <span
                    key={suburb}
                    className="px-3 py-1.5 rounded-lg bg-[#060A17]/70 border border-white/10 text-xs text-[#38BDF8] font-medium"
                  >
                    {suburb}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5">
                <img
                  src={gbpMapsImg}
                  alt="Google Maps Optimisation for Gold Coast Businesses"
                  referrerPolicy="no-referrer"
                  className="w-full h-64 sm:h-72 object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Our Google Business Profile Optimisation Process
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
        </div>
      </section>

      {/* SECTION 4: WEBSITE SYNC, AEO & GEO */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4 lg:pr-8 lg:border-r lg:border-white/10">
            <div className="nexus-pill">
              <Globe className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Website &amp; Conversion Alignment</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Connect Your Business Profile With a Better Website
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                Your profile and website should tell the same story. If your listing promotes a service, the linked page should explain that service clearly and make it easy to enquire.
              </p>
              <p>
                Our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-design')}
                  className={inlineLinkClass}
                >
                  website design services
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-development')}
                  className={inlineLinkClass}
                >
                  custom website development
                </button>{' '}
                capabilities help address issues beyond the listing itself.
              </p>
              <p>
                We can recommend improvements to mobile layouts, contact forms, service pages and navigation. Where loading problems affect usability, our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-speed-optimisation')}
                  className={inlineLinkClass}
                >
                  website speed optimisation service
                </button>{' '}
                can support the experience.
              </p>
              <p>
                This connected approach helps customers move from discovery to a meaningful conversation.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-2 text-xs sm:text-sm font-semibold">
              <button
                type="button"
                onClick={() => onNavigate('website-design')}
                className="text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Explore Website Design</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('website-speed-optimisation')}
                className="text-[#38BDF8] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Speed Optimisation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/30 bg-[#0D162C] p-2.5">
              <img
                src={gbpWebsiteSyncImg}
                alt="Synchronised Google Business Profile, Website Conversion & AI Search Discoverability"
                referrerPolicy="no-referrer"
                className="w-full h-52 sm:h-60 object-cover rounded-2xl"
              />
            </div>
            <div className="nexus-pill">
              <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>SEO, AEO &amp; GEO</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Support SEO, AEO and AI Search Discoverability
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                Customers increasingly use detailed questions when researching services. Your website should provide clear answers about what you do, where you work and how your service helps.
              </p>
              <p>
                Answer engine optimisation, or AEO, and generative engine optimisation, or GEO, describe approaches to making information useful within answer-led and AI-assisted search experiences.
              </p>
              <p>
                Our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-search-optimisation')}
                  className={inlineLinkClass}
                >
                  AI search optimisation service
                </button>{' '}
                focuses on practical foundations: accessible content, clear service explanations, consistent business details and credible supporting information.
              </p>
              <p>
                Google says there is no special schema or additional technical requirement for AI Overview inclusion. Relevant pages still need to be indexed and eligible to appear with a search snippet. We approach AI discoverability as part of sound SEO, with no promise of placement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE CHINE DIGITAL */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Gold Coast Digital Agency · Est. 2017</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Why Choose Chine Digital?
              </h2>
              <div className="nexus-title-line !mx-0" />
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="text-xs sm:text-sm font-semibold text-[#38BDF8] hover:underline cursor-pointer"
            >
              Learn more about Chine Digital and our approach.
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2.5">
              <h3 className="text-base font-bold text-white font-['Outfit']">
                Connected Digital Expertise
              </h3>
              <p className="text-xs text-[#8E9EB5] leading-relaxed">
                Our capabilities span custom web design and development using PHP, HTML, CSS and JavaScript, alongside{' '}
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
                  onClick={() => onNavigate('digital-marketing')}
                  className={inlineLinkClass}
                >
                  digital marketing
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('service-ecommerce')}
                  className={inlineLinkClass}
                >
                  E-commerce development
                </button>
                .
              </p>
              <p className="text-xs text-[#8E9EB5] leading-relaxed">
                We also provide AI automation, custom software and mobile app development. This wider perspective helps us identify when an enquiry problem involves your website, booking process or internal systems as well as your profile.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2.5">
              <h3 className="text-base font-bold text-white font-['Outfit']">
                Advice Built Around Your Business
              </h3>
              <p className="text-xs text-[#8E9EB5] leading-relaxed">
                Your priorities should guide the work. A local trades business, retail shop and professional service provider have different customer journeys. We recommend improvements suited to your services, capacity and goals.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2.5">
              <h3 className="text-base font-bold text-white font-['Outfit']">
                Clear Communication
              </h3>
              <p className="text-xs text-[#8E9EB5] leading-relaxed">
                You should understand what is being changed and why. We explain recommendations in practical terms and agree on responsibilities, access and deliverables before implementation.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#060A17]/70 border border-white/10 space-y-2.5">
              <h3 className="text-base font-bold text-white font-['Outfit']">
                Support Beyond the Initial Enquiry
              </h3>
              <p className="text-xs text-[#8E9EB5] leading-relaxed">
                Where required,{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('ai-automation')}
                  className={inlineLinkClass}
                >
                  AI automation
                </button>{' '}
                and software integrations can help organise incoming enquiries and improve follow-up. These services can be scoped separately as your business needs develop.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQs (1-Column Accordion) */}
      <section
        id="gbp-faqs"
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
      >
        <div className="text-center space-y-2">
          <div className="nexus-pill">
            <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Answers &amp; Clarity</span>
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
            <span>Local Presence That Converts</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Make Your Local Presence Work Harder
          </h2>
          <div className="space-y-2 text-xs sm:text-sm text-[#8E9EB5] max-w-2xl mx-auto leading-relaxed">
            <p>
              Give potential customers clear information and a confident next step. Chine Digital can help you improve your Google Business Profile and connect it with a website that supports enquiries.
            </p>
            <p>
              Tell us about your business, the customers you want to reach and the challenges you are experiencing.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onOpenEstimator}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-[#0866FF]/30"
            >
              <span>Request Your Google Business Profile Optimisation Quote</span>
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
              <span>Call: 0485 921 955</span>
            </a>
            <a
              href="mailto:admin@chinedigital.com.au"
              className="flex items-center gap-1.5 text-[#38BDF8] hover:underline font-mono"
            >
              <Mail className="w-4 h-4" />
              <span>Email: admin@chinedigital.com.au</span>
            </a>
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
