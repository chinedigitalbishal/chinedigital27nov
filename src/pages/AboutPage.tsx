import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Cpu,
  ExternalLink,
  HelpCircle,
  Layers,
  Mail,
  MapPin,
  Phone,
  Play,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  Video,
} from 'lucide-react';
import { BRAND_INFO } from '../data/brandInfo';
import { PageRoute } from '../types';
import aboutAgencyHqImg from '../assets/images/about-goldcoast-agency-hq.webp';
import aboutVideoReviewImg from '../assets/images/about-client-video-review.webp';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenEstimator,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [videoThumbSrc, setVideoThumbSrc] = useState(
    BRAND_INFO.featuredYoutubeVideo.thumbnailUrl
  );

  const whyChoosePillars = [
    {
      number: '01',
      title: 'AI Solutions Built Around Real Business Needs',
      desc: 'We help you identify where artificial intelligence can make a useful difference—from answering common customer questions to organising information and supporting enquiry follow-ups. Our approach starts with your business processes, then considers suitable AI tools, integrations and human oversight. Every recommendation should have a clear purpose and a practical benefit.',
    },
    {
      number: '02',
      title: 'Custom Websites Built for Your Business',
      desc: 'Your website should reflect your brand and make it easy for customers to take the next step. We combine custom design with PHP, HTML, CSS, JavaScript and suitable platforms to develop websites around your requirements. Mobile usability, clear navigation and straightforward enquiry pathways guide our approach.',
    },
    {
      number: '03',
      title: 'SEO and AI Search Visibility Working Together',
      desc: 'We bring SEO, Answer Engine Optimisation (AEO) and Generative Engine Optimisation (GEO) into a coordinated content strategy. Our focus is helping customers and search systems understand your business through useful information, clear service descriptions and sound technical foundations. We work towards stronger discoverability across traditional and AI-powered search without promising rankings or placements.',
    },
    {
      number: '04',
      title: 'Connected Websites, Marketing and Business Systems',
      desc: 'A customer enquiry should be easy to act on. We consider how your website, online store, marketing and internal systems connect, helping you identify gaps between attracting interest and responding to it. Where suitable, integrations and automation can reduce duplicate data entry, organise enquiries and make everyday workflows easier to manage.',
    },
    {
      number: '05',
      title: 'Gold Coast Knowledge with Australia-Wide Reach',
      desc: 'Based on the Gold Coast, we focus on helping businesses connect with customers in the areas they actually serve. We welcome enquiries from Southport, Broadbeach, Robina, Nerang, Burleigh Heads and surrounding suburbs. For businesses operating nationally, we adapt the strategy to support wider audiences and service areas across Australia.',
    },
    {
      number: '06',
      title: 'Technology Selected Around Your Priorities',
      desc: 'We consider your goals, budget, existing systems and ongoing management needs before recommending a solution. Whether you need WordPress, Shopify, WooCommerce, custom software or a mobile app, the choice should suit your business. We help you distinguish essential features from future additions so you can plan your investment with greater confidence.',
    },
    {
      number: '07',
      title: 'Clear Communication and Defined Project Scope',
      desc: 'You deserve to understand what you are investing in. We explain recommendations in plain language and work with you to define deliverables, responsibilities and project priorities. Clear discussions about functionality, integrations and ongoing requirements help you make informed decisions throughout the project.',
    },
    {
      number: '08',
      title: 'A Focus on Enquiries, Sales and Operational Value',
      desc: 'We connect digital work to meaningful business objectives. Depending on your project, these may include qualified enquiries, completed purchases, simpler bookings or less manual administration. By agreeing on relevant goals early, we create a clearer basis for assessing progress and deciding what to improve next.',
    },
  ];

  const whatWeDoList = [
    {
      icon: Code2,
      title: 'Custom Website Design and Development',
      badge: 'Web & Applications',
      desc: 'We create websites around your business, audience and required functionality. Our development capabilities include PHP, HTML, CSS, JavaScript and modern web technologies, alongside WordPress where a content management platform suits the project. Our website design services consider page structure, mobile usability, navigation and clear enquiry pathways. From business websites to more complex web applications, we aim to make the experience straightforward for customers and practical for the people managing it.',
      route: 'service-web' as PageRoute,
    },
    {
      icon: Search,
      title: 'SEO and Local Search Visibility',
      badge: 'Local Search & Google Business',
      desc: 'Our SEO services help businesses improve how their websites communicate with customers and search engines. This includes keyword research, useful content, on-page optimisation and technical improvements. For Gold Coast businesses, local SEO also involves clearly explaining service areas and maintaining accurate business information. Google Business Profile optimisation forms part of our local search offering, helping customers understand what you do, where you operate and how to contact you.',
      route: 'service-marketing' as PageRoute,
    },
    {
      icon: Bot,
      title: 'AEO, GEO and AI Search Discoverability',
      badge: 'Next-Gen AI Search',
      desc: 'Answer Engine Optimisation (AEO) and Generative Engine Optimisation (GEO) focus on helping content become easier to find, understand and reference in search experiences that provide direct or AI-generated answers. Our approach centres on clear service descriptions, useful answers, consistent business details and sound technical SEO. We help you explain your expertise in accessible language while keeping information relevant to your customers. (These services support discoverability; they do not guarantee a citation or placement in Google AI Overviews or other AI platforms.)',
      route: 'service-marketing' as PageRoute,
    },
    {
      icon: Sparkles,
      title: 'Digital Marketing',
      badge: 'Social & Paid Advertising',
      desc: 'We help businesses connect their online presence with their marketing objectives through digital marketing, social media marketing and paid advertising. The starting point is your audience: who you want to reach, what they need and what action you want them to take. From there, we consider how your messaging, website and selected channels can work together to encourage relevant enquiries and sales.',
      route: 'service-marketing' as PageRoute,
    },
    {
      icon: ShoppingBag,
      title: 'E-commerce Development',
      badge: 'Shopify & WooCommerce',
      desc: 'We develop E-commerce websites using Shopify, WooCommerce and custom solutions where appropriate. Our focus includes product presentation, navigation and the steps customers take towards making a purchase. We also consider how you will manage the store, including product updates and required integrations. The platform should suit your catalogue, operating needs and plans for future development.',
      route: 'service-ecommerce' as PageRoute,
    },
    {
      icon: Cpu,
      title: 'AI Automation and Business Integrations',
      badge: 'Intelligent Workflows',
      desc: 'We help businesses explore practical uses for artificial intelligence and automation. Depending on your requirements, these may include enquiry handling, customer support tools, document workflows and connections between business systems. We start with the task you want to improve, then assess whether automation is suitable. Data access, accuracy and human oversight are part of that discussion, particularly when tools interact with customers or business information.',
      route: 'service-ai' as PageRoute,
    },
    {
      icon: Layers,
      title: 'Custom Software and Mobile App Development',
      badge: 'Portals & Mobile Apps',
      desc: 'Our software and mobile app development services support businesses with requirements beyond a standard website. Projects may involve customer portals, booking workflows, management systems or applications that help staff and customers complete specific tasks. We work through the required features, user experience and integrations to define a practical scope for development.',
      route: 'service-ai' as PageRoute,
    },
  ];

  const googleReviews = [
    {
      name: 'Brendan Taylor',
      business: 'Gold Coast Trade & Services',
      text: 'Chine Digital redesigned our website from scratch and set up our local SEO. We started getting genuine enquiries within two weeks. Honest advice and great communication.',
      stars: 5,
    },
    {
      name: 'Samantha Hughes',
      business: 'Queensland Retail & E-commerce',
      text: 'Neil and the Chine Digital team built our custom Shopify store. Product navigation is fast, clean and checkout conversions increased immediately. Highly recommended!',
      stars: 5,
    },
    {
      name: 'Mark Henderson',
      business: 'Hospitality Management Group',
      text: 'Outstanding software integration and digital marketing. They automated our customer booking pipeline and simplified daily operations. 5-star service all the way.',
      stars: 5,
    },
  ];

  const aboutFaqs = [
    {
      q: 'When was Chine Digital established?',
      a: 'Chine Digital was established in 2017. Based on the Gold Coast, Queensland, we provide website design, development, digital marketing, AI automation and custom technology solutions for businesses across Australia.',
    },
    {
      q: 'What types of businesses does Chine Digital work with?',
      a: 'We work with small and medium-sized businesses, including start-ups, local service providers, retailers and growing companies. Our recommendations take your goals, budget, existing systems and day-to-day requirements into account.',
    },
    {
      q: 'Do you only work with businesses on the Gold Coast?',
      a: 'The Gold Coast is our primary service area, including Southport, Broadbeach, Robina, Nerang, Burleigh Heads and surrounding suburbs. We also work with businesses Australia-wide, collaborating remotely to plan and deliver projects.',
    },
    {
      q: 'Can you improve our existing website?',
      a: 'Yes. We can review your current website and recommend improvements to its design, mobile usability, content, search visibility and functionality. Depending on its condition and your requirements, we may suggest targeted updates or a more comprehensive redesign.',
    },
    {
      q: 'Can you help our business use AI and automation?',
      a: 'Yes. We help businesses explore AI tools and automation for tasks such as customer enquiries, information management and repetitive administration. We assess your processes and integration requirements to identify suitable opportunities, with attention to accuracy, data handling and human oversight.',
    },
    {
      q: 'How do we get started with Chine Digital?',
      a: 'Contact us with a brief outline of your business, your current challenges and what you would like to achieve. You do not need to know which technology or services you require—we can help you identify a practical starting point.',
    },
  ];

  return (
    <div className="pt-6 pb-16 relative z-10 space-y-12 sm:space-y-16">
      {/* OVERVIEW HERO */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <div className="nexus-pill">
                <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Digital Agency Gold Coast</span>
              </div>
              <div className="nexus-pill nexus-pill-purple">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span>Established 2017 · Australia-Wide</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight">
              About Chine Digital – Your Digital Agency on the Gold Coast
            </h1>

            <div className="text-lg sm:text-xl font-semibold text-[#38BDF8] font-['Outfit'] leading-snug">
              Your one-stop solution for your business’s digital needs.
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              <p>
                Chine Digital is a Gold Coast digital agency established in 2017, providing custom website design, development, SEO, digital marketing and business technology solutions. We help small and medium-sized businesses build a professional online presence, attract relevant customers and simplify everyday operations.
              </p>
              <p>
                Based on the Gold Coast, Queensland, we work with local businesses and clients across Australia. Our services bring together creative design, technical development and digital strategy, giving you one place to discuss your website, marketing, E-commerce, artificial intelligence and software requirements.
              </p>
              <p>
                Whether you are starting a business, improving an existing website or planning a custom application, we focus on understanding what you need and how technology can help.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {BRAND_INFO.supportingKeywords.map((kw, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg bg-[#0D162C]/80 border border-white/10 text-xs text-[#8E9EB5]"
                >
                  {kw}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Discuss Your Project with Chine Digital</span>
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
            <div className="rounded-3xl overflow-hidden border border-[#38BDF8]/40 bg-[#0D162C] p-2.5 nexus-card-active space-y-3">
              <img
                src={aboutAgencyHqImg}
                alt="Chine Digital Agency Gold Coast Headquarters"
                referrerPolicy="no-referrer"
                className="w-full h-56 sm:h-64 lg:h-[280px] object-cover rounded-2xl"
              />
              <div className="p-3 space-y-1.5">
                <div className="flex items-center justify-between text-xs text-[#8E9EB5]">
                  <span className="font-semibold text-[#38BDF8]">Gold Coast, Queensland</span>
                  <span className="font-mono">Since 2017</span>
                </div>
                <div className="text-base font-bold text-white font-['Outfit']">
                  A House of Global Digital Needs
                </div>
                <div className="text-xs text-[#8E9EB5]">
                  Serving Southport, Broadbeach, Robina, Nerang, Burleigh Heads &amp; Businesses Australia-wide.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE & OUR PURPOSE */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="nexus-card p-8 sm:p-10 rounded-3xl flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Our Heritage &amp; Philosophy · Client-Focused Approach</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Who We Are
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                <p>
                  We believe business owners should feel confident about the technology they invest in. A website, marketing campaign or software platform should have a clear purpose and make sense for the people using it.
                </p>
                <p>
                  Since our establishment in 2017, that belief has shaped our approach to digital services. We combine website development and marketing with the technical capabilities needed to connect systems, automate processes and create custom business tools.
                </p>
                <p>
                  Our role begins with listening. We want to understand your customers, how your business operates and what you would like to improve. Those conversations help us recommend a suitable direction, whether your immediate priority is more enquiries, easier online sales or less manual administration.
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#8E9EB5]">
              <span className="text-[#38BDF8] font-semibold">Client-Focused Approach</span>
              <span>Est. 2017</span>
            </div>
          </div>

          <div className="nexus-card p-8 sm:p-10 rounded-3xl flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="nexus-pill nexus-pill-purple">
                <Award className="w-3.5 h-3.5 text-purple-400" />
                <span>Our Mission &amp; Impact · Purpose-Driven Engineering</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Our Purpose: Helping Businesses Move Forward
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                <p>
                  Our objective is to help businesses establish credibility online, reach potential customers and make better use of modern technology.
                </p>
                <p>
                  For a local service business, that might mean a website that clearly explains its services and makes requesting a quote straightforward. For a retailer, it could mean an online store with easier product navigation. For a growing company, it may involve software that keeps customer information and daily tasks organised.
                </p>
                <p>
                  We bring these needs into the same conversation, so your digital decisions support your broader business goals.
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-emerald-400 font-semibold">Purpose-Driven Engineering</span>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-[#38BDF8] hover:underline font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="nexus-pill">
            <Layers className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Full-Spectrum Solutions · Digital Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            What We Do
          </h2>
          <div className="nexus-title-line" />
          <p className="text-xs sm:text-sm text-[#8E9EB5] pt-1">
            Bringing together custom design, engineering, SEO, AI search discoverability, and software integrations under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whatWeDoList.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`nexus-card p-6 sm:p-7 rounded-3xl flex flex-col justify-between space-y-4 ${
                  idx === 6 ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-bold text-[#38BDF8] uppercase">
                      {item.badge}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-[#0866FF]/20 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white font-['Outfit']">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="text-[#38BDF8] hover:underline font-semibold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="text-xs text-[#8E9EB5] hover:text-white cursor-pointer"
                  >
                    Request Quote →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* WHY CHOOSE CHINE DIGITAL (8 PILLARS) */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-8 sm:p-12 rounded-3xl border border-[#1E3A8A]/60 space-y-8">
          <div className="text-center space-y-2 max-w-3xl mx-auto">
            <div className="nexus-pill">
              <Award className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Our Value Proposition · Gold Coast &amp; Australia-Wide</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
              Why Choose Chine Digital?
            </h2>
            <div className="nexus-title-line" />
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed pt-1">
              Choosing a digital agency means finding a team that understands your business and can turn ideas into practical solutions. At Chine Digital, we bring together AI automation, custom development and digital marketing to help Gold Coast businesses attract customers and improve how they operate.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyChoosePillars.map((pillar) => (
              <div
                key={pillar.number}
                className="p-6 rounded-2xl bg-[#060A17] border border-white/10 space-y-2.5"
              >
                <div className="text-xs font-extrabold text-[#38BDF8] font-mono">
                  {pillar.number}.
                </div>
                <h3 className="text-base font-bold text-white font-['Outfit'] leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#8E9EB5] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFICIAL YOUTUBE VIDEO REVIEWS & 5★ GOOGLE REVIEWS */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="nexus-card p-6 sm:p-10 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[380px] aspect-[4/5] rounded-2xl overflow-hidden border border-white/15 bg-black shadow-2xl">
              {isPlayingVideo ? (
                <iframe
                  src={`${BRAND_INFO.featuredYoutubeVideo.embedUrl}?autoplay=1&rel=0`}
                  title={BRAND_INFO.featuredYoutubeVideo.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlayingVideo(true)}
                  aria-label={`Play video: ${BRAND_INFO.featuredYoutubeVideo.title}`}
                  className="relative w-full h-full block group cursor-pointer text-left"
                >
                  <img
                    src={videoThumbSrc}
                    alt={BRAND_INFO.featuredYoutubeVideo.title}
                    referrerPolicy="no-referrer"
                    onError={() => {
                      if (videoThumbSrc === BRAND_INFO.featuredYoutubeVideo.thumbnailUrl) {
                        setVideoThumbSrc(BRAND_INFO.featuredYoutubeVideo.fallbackThumbnailUrl);
                      } else if (videoThumbSrc !== aboutVideoReviewImg) {
                        setVideoThumbSrc(aboutVideoReviewImg);
                      }
                    }}
                    className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/20" />
                  <div className="absolute top-3.5 left-3.5">
                    <span className="px-2.5 py-1 rounded-md bg-black/75 border border-white/15 text-[10px] font-mono uppercase tracking-wider text-white">
                      YouTube Short
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-red-600/95 group-hover:bg-red-500 group-hover:scale-105 transition-all text-white flex items-center justify-center shadow-[0_0_30px_rgba(220,38,38,0.5)]">
                      <Play className="w-7 h-7 fill-white ml-0.5 text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 space-y-1">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#38BDF8]">
                      CHINE DIGITAL · Featured Video
                    </p>
                    <p className="text-xs sm:text-sm font-bold font-['Outfit'] text-white line-clamp-2 leading-snug">
                      {BRAND_INFO.featuredYoutubeVideo.title}
                    </p>
                  </div>
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="nexus-pill">
              <Video className="w-3.5 h-3.5 text-red-400" />
              <span>Official YouTube Video Reviews</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">
              Watch Real Client Reviews on Our Official YouTube Channel
            </h2>
            <p className="text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
              Explore in-depth video walkthroughs, client interview testimonials, and see firsthand how Chine Digital drives real commercial results across the Gold Coast and Australia. Watch our clients discuss their journeys—from custom web application development and high-converting E-commerce builds to AI process automation that eliminates repetitive work.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-white">
              {[
                'E-Commerce & High-Conversion Storefront Case Studies',
                'Custom Management Software & AI Automation Walkthroughs',
                'Gold Coast Local Business Transformation Stories',
              ].map((highlight, idx) => (
                <li key={idx} className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={BRAND_INFO.featuredYoutubeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold inline-flex items-center gap-2 transition-colors"
              >
                <Video className="w-4 h-4" />
                <span>Watch Video on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={BRAND_INFO.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-4 rounded-xl bg-[#060A17] border border-white/10 hover:border-red-400/50 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Subscribe on YouTube</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-red-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Google Reviews */}
        <div className="space-y-6">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <div className="nexus-pill">
              <Star className="w-3.5 h-3.5 text-amber-400" />
              <span>5.0 Star Rating on Google · Verified Client Reviews</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">
              Rated 5 Stars on Google by Gold Coast Businesses
            </h2>
            <div className="nexus-title-line" />
            <p className="text-xs sm:text-sm text-[#8E9EB5]">
              Read verified client reviews on our Google Business Profile or submit your own review to share your experience with Chine Digital.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {googleReviews.map((rev, i) => (
              <div
                key={i}
                className="nexus-card p-6 sm:p-7 rounded-2xl flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(rev.stars)].map((_, s) => (
                        <Star key={s} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[11px] font-bold text-[#8E9EB5]">Google</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#8E9EB5] italic leading-relaxed">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>
                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">{rev.name}</div>
                    <div className="text-[11px] text-[#8E9EB5]">{rev.business}</div>
                  </div>
                  <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="nexus-card p-5 sm:p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-base font-bold text-white font-['Outfit']">
                See All 8+ Reviews on Our Google Business Profile
              </div>
              <div className="text-xs text-[#8E9EB5]">
                Rated 5.0 ★★★★★ across client feedback on Google Maps &amp; Local Search.
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={BRAND_INFO.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <span>Read All Google Reviews</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={BRAND_INFO.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-[#060A17] border border-white/10 text-white text-xs font-medium inline-flex items-center gap-1.5"
              >
                <span>Write a Google Review</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#38BDF8]" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECTOR'S MESSAGE */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-8 sm:p-12 rounded-3xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="nexus-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Leadership &amp; Vision</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight pt-1">
                A Message from Our Director
              </h2>
            </div>
            <span className="text-xs text-[#8E9EB5] font-mono">
              CHINE DIGITAL · LEADERSHIP NOTE
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-[#8E9EB5] leading-relaxed">
            <div className="space-y-3">
              <p>
                At Chine Digital, I believe technology should make running your business easier and create better experiences for your customers.
              </p>
              <p>
                When you invest in a website, digital marketing or an AI solution, you deserve to understand how it supports your business. That starts with us listening, learning about your goals, understanding your challenges and recommending a practical way forward.
              </p>
            </div>
            <div className="space-y-3">
              <p>
                I’m particularly interested in how AI and automation can help businesses reduce repetitive work, respond to enquiries and organise information. These tools work best when they serve a clear purpose, with thoughtful implementation and people involved where their judgement matters.
              </p>
              <p>
                Our commitment is straightforward: clear communication, considered advice and digital solutions built around your needs. Whether you run a local Gold Coast business or serve customers across Australia, we want you to feel informed and confident about your next step.
              </p>
            </div>
          </div>

          <div className="pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#0866FF] to-[#38BDF8] flex items-center justify-center font-bold text-white text-sm shrink-0">
                NS
              </div>
              <div>
                <div className="text-base font-bold text-white font-['Outfit']">
                  Nilamani Saikia (Neil) · Director, Chine Digital
                </div>
                <div className="text-xs text-[#8E9EB5]">
                  I look forward to learning about your business and exploring what we can build together.
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer shrink-0"
            >
              <span>Let&apos;s Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* FAQS (1-COLUMN) */}
      <section id="about-faqs" className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="nexus-pill">
            <HelpCircle className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Frequently Asked Questions
          </h2>
          <div className="nexus-title-line" />
          <p className="text-xs sm:text-sm text-[#8E9EB5] pt-1">
            Clear answers about our services, service areas, AI automation, and project processes.
          </p>
        </div>

        <div className="space-y-3">
          {aboutFaqs.map((faq, idx) => {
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

      {/* CLOSING CTA */}
      <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="nexus-card p-8 sm:p-12 lg:p-16 rounded-3xl border border-[#38BDF8]/40 text-center space-y-6">
          <div className="nexus-pill">
            <Sparkles className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Gold Coast Agency &amp; Australia-Wide · Get Started with Confidence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Let’s Discuss Your Next Step
          </h2>
          <p className="text-xs sm:text-sm text-[#8E9EB5] max-w-2xl mx-auto leading-relaxed">
            Looking for a digital agency on the Gold Coast that can support your website, marketing and technology needs? Tell Chine Digital what you want to achieve. We will help you explore the options and define a practical starting point. Ready to explore what better technology could do for your business?
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto pt-2 text-left">
            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
              className="p-4 rounded-2xl bg-[#060A17]/80 border border-white/10 hover:border-[#38BDF8] transition-colors flex items-center gap-3"
            >
              <Phone className="w-5 h-5 text-[#38BDF8] shrink-0" />
              <div>
                <div className="text-[10px] uppercase font-bold text-[#8E9EB5]">CALL US DAILY</div>
                <div className="text-sm font-bold text-white font-mono">{BRAND_INFO.phone}</div>
              </div>
            </a>

            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="p-4 rounded-2xl bg-[#060A17]/80 border border-white/10 hover:border-[#38BDF8] transition-colors flex items-center gap-3"
            >
              <Mail className="w-5 h-5 text-[#38BDF8] shrink-0" />
              <div>
                <div className="text-[10px] uppercase font-bold text-[#8E9EB5]">DIRECT EMAIL</div>
                <div className="text-xs font-bold text-[#38BDF8] font-mono break-all">
                  {BRAND_INFO.email}
                </div>
              </div>
            </a>

            <button
              type="button"
              onClick={onOpenEstimator}
              className="p-4 rounded-2xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white flex items-center justify-between cursor-pointer shadow-lg"
            >
              <div>
                <div className="text-[10px] uppercase font-bold text-white/80">INSTANT QUOTE</div>
                <div className="text-sm font-bold text-white font-['Outfit']">Request a Quote</div>
              </div>
              <ArrowRight className="w-5 h-5 text-white shrink-0" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
