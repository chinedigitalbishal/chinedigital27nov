import React, { useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  LayoutTemplate,
  Mail,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  Smartphone,
  Target,
} from 'lucide-react';
import { PageRoute } from '../types';
import heroShowcaseImg from '../assets/images/landing-page-design-cinematic-hero.webp';
import desktopMobileImg from '../assets/images/landing-page-design-desktop-mobile-showcase.webp';
import visitorJourneyImg from '../assets/images/landing-page-design-visitor-journey-flow.webp';
import adsSeoAiImg from '../assets/images/landing-page-design-ads-seo-ai-workstation.webp';

interface LandingPageDesignPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

export const LandingPageDesignPage: React.FC<LandingPageDesignPageProps> = ({
  onNavigate,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [splitImgFailed, setSplitImgFailed] = useState(false);
  const [journeyImgFailed, setJourneyImgFailed] = useState(false);
  const [workstationImgFailed, setWorkstationImgFailed] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const inlineLinkClass =
    'text-[#38BDF8] hover:text-[#18C8FF] underline decoration-[#38BDF8]/40 hover:decoration-[#18C8FF] underline-offset-4 font-semibold cursor-pointer inline transition-colors';
  const extLinkClass =
    'text-[#38BDF8] hover:text-[#18C8FF] underline decoration-[#38BDF8]/40 hover:decoration-[#18C8FF] underline-offset-4 font-medium inline-flex items-baseline gap-1 transition-colors';

  const effectiveLandingPagePanels: {
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    paragraphs: React.ReactNode[];
  }[] = [
    {
      icon: Target,
      title: 'Clear Messaging and a Relevant Offer',
      paragraphs: [
        'Your page should quickly explain what you do, who you help and why someone should enquire. We shape the content around your audience, service and campaign objectives, with descriptive headings and practical answers.',
        'Calls to action should be specific and appropriate to the offer. “Request a Quote” or “Discuss Your Project” tells visitors more than a vague button label.',
      ],
    },
    {
      icon: Smartphone,
      title: 'Mobile-Friendly Design and Usability',
      paragraphs: [
        'Customers need to read your content, use your forms and contact you comfortably on their phones. Page layouts should adapt to different screens, with readable text, clear buttons and sensible spacing.',
        <React.Fragment key="ui-ux-services">
          Our{' '}
          <button
            type="button"
            onClick={() => onNavigate('ui-ux-design')}
            className={inlineLinkClass}
          >
            UI and UX design services
          </button>{' '}
          support this focus on usability. Images, page structure and loading
          performance also deserve attention, particularly when visitors arrive
          from mobile advertising.
        </React.Fragment>,
      ],
    },
    {
      icon: ShieldCheck,
      title: 'Credible Content and Simple Enquiry Paths',
      paragraphs: [
        'Trust comes from accurate information. Relevant project examples, genuine customer feedback supplied by your business and clear contact details can help visitors assess your offer.',
        'Enquiry forms should ask for information that helps you respond without creating unnecessary effort. Where required, we can discuss connections with booking tools, customer management software or other business systems.',
      ],
    },
  ];

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: 'How much does landing page design cost?',
      a: 'Pricing depends on the content, design, platform and functionality required. A straightforward enquiry page has different requirements from a page with booking tools or custom integrations. Share your brief with Chine Digital for a quote based on your project.',
    },
    {
      q: 'Can a landing page rank on Google?',
      a: 'Yes, an indexable landing page can appear in organic search. Its visibility depends on factors including relevance, content quality, competition and technical accessibility. Publishing a page does not guarantee rankings.',
    },
    {
      q: 'Do I need a landing page if I already have a website?',
      a: 'A dedicated page can be useful when you want to promote one service or offer. Your main website can explain the wider business, while the landing page gives campaign visitors a focused next step.',
    },
    {
      q: 'Can you work with my existing website?',
      a: (
        <>
          We can discuss options based on your current platform and
          requirements. Chine Digital provides{' '}
          <button
            type="button"
            onClick={() => onNavigate('wordpress-website-development')}
            className={inlineLinkClass}
          >
            WordPress
          </button>{' '}
          and{' '}
          <button
            type="button"
            onClick={() => onNavigate('website-development')}
            className={inlineLinkClass}
          >
            custom website development
          </button>
          , allowing the proposed approach to reflect your existing setup.
        </>
      ),
    },
    {
      q: 'Do you work with businesses outside the Gold Coast?',
      a: 'Yes. Chine Digital is based on the Gold Coast, Queensland, and provides digital services to businesses across Australia.',
    },
  ];

  return (
    <div className="relative z-10 overflow-x-clip">
      {/* =================================================================== */}
      {/* SECTION 01 — CINEMATIC HERO                                         */}
      {/* =================================================================== */}
      <section className="relative pt-10 pb-16 sm:pt-14 sm:pb-24">
        {/* Controlled Blue & Cyan Ambient Lighting + Subtle Architectural Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-24 left-1/4 w-[520px] h-[340px] rounded-full bg-[#176BFF]/14 blur-[120px]" />
          <div className="absolute top-16 right-[10%] w-[420px] h-[300px] rounded-full bg-[#18C8FF]/10 blur-[110px]" />
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(77,151,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(77,151,255,0.45) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
              maskImage:
                'radial-gradient(ellipse 80% 70% at 50% 35%, black 25%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 80% 70% at 50% 35%, black 25%, transparent 100%)',
            }}
          />
        </div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Locked H1, Opening Sentence, Intro Copy & CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-4">
                <h1
                  className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-white font-['Outfit'] tracking-tight leading-[1.06]"
                  style={{ textWrap: 'balance' }}
                >
                  Landing Page Design Gold Coast
                </h1>

                <p className="text-lg sm:text-xl font-semibold text-[#38BDF8] font-['Outfit'] leading-snug max-w-xl">
                  Give your next campaign a clear message, a focused destination
                  and an easier path to enquiry.
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed max-w-xl">
                Chine Digital creates custom landing pages for Gold Coast
                businesses that want to turn interest into meaningful customer
                enquiries. Whether you are promoting a service, launching an
                offer or supporting an advertising campaign, we help visitors
                understand your business and take the next step.
              </p>

              <div className="space-y-3.5 pt-1">
                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="https://chinedigital.com.au/get-a-quote/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#176BFF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2.5 transition-all duration-200 shadow-lg shadow-[#176BFF]/30 whitespace-nowrap shrink-0"
                  >
                    <span>Request a Landing Page Quote</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </a>

                  <a
                    href="tel:0485921955"
                    className="px-5 py-3.5 rounded-xl bg-[#0D162C]/80 border border-[rgba(77,151,255,0.32)] hover:border-[#18C8FF] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-200 whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                    <span>0485 921 955</span>
                  </a>
                </div>

                <p className="text-xs sm:text-sm text-[#8E9EB5]">
                  Or call{' '}
                  <a
                    href="tel:0485921955"
                    className="text-white hover:text-[#38BDF8] font-semibold tabular-nums transition-colors"
                  >
                    0485 921 955
                  </a>{' '}
                  to discuss your project.
                </p>
              </div>
            </div>

            {/* Right Column: Cinematic Illuminated Visual Frame */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#176BFF]/25 via-transparent to-[#18C8FF]/20 blur-xl opacity-75"
                />
                <div className="relative hologram-frame p-2 bg-[#0D162C]/80 border border-[rgba(77,151,255,0.35)] shadow-2xl shadow-[#176BFF]/20">
                  <div className="rounded-xl overflow-hidden aspect-[16/10] w-full bg-[#060A17]">
                    {!heroImgFailed ? (
                      <img
                        src={heroShowcaseImg}
                        alt="Futuristic custom landing page design showcase created by Chine Digital Gold Coast"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgFailed(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0D162C] to-[#060A17] space-y-2">
                        <LayoutTemplate className="w-10 h-10 text-[#38BDF8]" />
                        <span className="text-sm font-semibold text-white font-['Outfit']">
                          Landing Page Design Gold Coast
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 02 — CUSTOM LANDING PAGES (EDITORIAL SPLIT-SCREEN)          */}
      {/* =================================================================== */}
      <section className="relative py-16 sm:py-22 border-t border-[rgba(77,151,255,0.18)] bg-[#090E20]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Side: Editorial Prose */}
            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-3">
                <h2
                  className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Custom Landing Pages for Gold Coast Businesses
                </h2>
                <div className="w-14 h-[3px] rounded-full bg-gradient-to-r from-[#176BFF] to-[#18C8FF]" />
              </div>

              <div className="space-y-4 text-sm sm:text-[15px] text-[#8E9EB5] leading-[1.75]">
                <p className="text-white/95 font-medium">
                  A landing page is a dedicated web page built around a
                  particular service, offer or campaign. Its purpose is to guide
                  visitors towards a clear action, such as requesting a quote,
                  making a booking or contacting your team.
                </p>
                <p>
                  Chine Digital is a Gold Coast digital agency established in
                  2017, supporting businesses across Queensland and Australia.
                  Our landing page design service brings together website
                  design, development and digital marketing to create pages with
                  a clear commercial purpose.
                </p>
                <p>
                  For small and medium-sized businesses, that means explaining
                  what you offer, answering the questions that matter and making
                  it straightforward to get in touch.
                </p>
              </div>
            </div>

            {/* Right Side: Gold Coast Desktop & Mobile Responsive Showcase */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-[rgba(77,151,255,0.28)] bg-[#0D162C]/80 p-2 shadow-2xl shadow-[#176BFF]/15">
                <div className="rounded-xl overflow-hidden aspect-[16/10] w-full bg-[#060A17]">
                  {!splitImgFailed ? (
                    <img
                      src={desktopMobileImg}
                      alt="Modern custom landing page displayed across desktop monitor and mobile smartphone in a Gold Coast office"
                      referrerPolicy="no-referrer"
                      onError={() => setSplitImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#0D162C]">
                      <Smartphone className="w-10 h-10 text-[#38BDF8]" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 03 — MAKE EVERY VISIT EASIER TO ACT ON (ASYMMETRIC LAYOUT)  */}
      {/* =================================================================== */}
      <section className="relative py-16 sm:py-22 border-t border-[rgba(77,151,255,0.18)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 left-0 w-[360px] h-[300px] rounded-full bg-[#176BFF]/10 blur-[110px] -z-10"
        />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left 5 Cols: Futuristic Conversion Flow Visual */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 -left-3 right-6 top-6 rounded-2xl border border-[rgba(24,200,255,0.22)] -z-10"
                />
                <div className="rounded-2xl overflow-hidden border border-[rgba(77,151,255,0.3)] bg-[#0D162C]/80 p-1.5 shadow-xl shadow-[#176BFF]/15">
                  <div className="rounded-xl overflow-hidden aspect-[16/10] w-full bg-[#060A17]">
                    {!journeyImgFailed ? (
                      <img
                        src={visitorJourneyImg}
                        alt="Illuminated translucent architectural flow showing a direct visitor path to enquiry"
                        referrerPolicy="no-referrer"
                        onError={() => setJourneyImgFailed(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#0D162C]">
                        <Target className="w-10 h-10 text-[#38BDF8]" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Editorial Asymmetric Content */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-5">
              <div className="space-y-3">
                <h2
                  className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Make Every Visit Easier to Act On
                </h2>
                <div className="w-14 h-[3px] rounded-full bg-gradient-to-r from-[#18C8FF] to-[#176BFF]" />
              </div>

              <div className="space-y-4 text-sm sm:text-[15px] text-[#8E9EB5] leading-[1.75]">
                <p>
                  Sending every visitor to a general homepage can leave them
                  searching for the offer that first caught their attention. A
                  dedicated landing page provides a more direct journey.
                </p>
                <p>
                  Someone clicking an advertisement for a specific service
                  should immediately recognise that service on the page. The
                  headline, supporting information and enquiry form should work
                  together to explain the offer and what happens next.
                </p>
                <p className="text-white/95 font-medium">
                  We focus on a useful sequence: establish relevance, explain
                  the benefits, address concerns and invite action. This gives
                  prospective customers the information they need without
                  overwhelming them with unrelated services.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 04 — WHAT GOES INTO AN EFFECTIVE LANDING PAGE? (3 PANELS)   */}
      {/* =================================================================== */}
      <section className="relative py-16 sm:py-22 border-t border-[rgba(77,151,255,0.18)] bg-[#090E20]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              What Goes into an Effective Landing Page?
            </h2>
            <div className="nexus-title-line" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {effectiveLandingPagePanels.map((panel) => {
              const Icon = panel.icon;
              return (
                <article
                  key={panel.title}
                  className="nexus-card rounded-2xl p-6 sm:p-8 flex flex-col space-y-5 border border-[rgba(77,151,255,0.22)] hover:border-[#18C8FF]/55 transition-all duration-200"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#176BFF]/15 border border-[rgba(77,151,255,0.32)] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#38BDF8]" />
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit'] leading-snug">
                    {panel.title}
                  </h3>

                  <div className="space-y-3.5 text-sm text-[#8E9EB5] leading-relaxed">
                    {panel.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 05 — LANDING PAGES FOR GOOGLE ADS, SEO AND AI SEARCH        */}
      {/* =================================================================== */}
      <section className="relative py-16 sm:py-22 border-t border-[rgba(77,151,255,0.18)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 right-0 w-[400px] h-[300px] rounded-full bg-[#18C8FF]/10 blur-[120px] -z-10"
        />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left 6 Cols: Verbatim Paid, SEO & AI Search Strategy Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-3">
                <h2
                  className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Landing Pages for Google Ads, SEO and AI Search
                </h2>
                <div className="w-14 h-[3px] rounded-full bg-gradient-to-r from-[#176BFF] to-[#18C8FF]" />
              </div>

              <div className="space-y-4 text-sm sm:text-[15px] text-[#8E9EB5] leading-[1.75]">
                <p>
                  Different traffic sources call for different page decisions. A
                  Google Ads landing page usually centres on one campaign and a
                  direct enquiry path. A page intended for organic search may
                  need more detailed explanations and links to related
                  information.
                </p>
                <p>
                  Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('google-ads')}
                    className={inlineLinkClass}
                  >
                    pay-per-click services
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('local-seo')}
                    className={inlineLinkClass}
                  >
                    local SEO services
                  </button>{' '}
                  can support the wider strategy around your landing page.
                </p>
                <p>
                  For search visibility, the priorities include relevant
                  content, descriptive titles, logical headings and pages that
                  search engines can access. Local details should accurately
                  explain your service area and business offering.
                </p>
                <p>
                  Answer engine optimisation, often called AEO, involves making
                  information easy to understand and useful when people ask
                  questions. Concise answers and clear service descriptions help
                  readers find what they need.
                </p>
                <p>
                  <a
                    href="https://developers.google.com/search/docs/appearance/ai-features"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={extLinkClass}
                  >
                    <span>Google’s guidance on AI search features</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
                  </a>{' '}
                  confirms that established SEO practices remain relevant to AI
                  Overviews and AI Mode. No agency can guarantee inclusion. Our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('ai-search-optimisation')}
                    className={inlineLinkClass}
                  >
                    AI search optimisation services
                  </button>{' '}
                  support a broader approach to discoverability.
                </p>
              </div>
            </div>

            {/* Right 6 Cols: Digital Marketing Workstation Visual */}
            <div className="lg:col-span-6">
              <div className="hologram-frame p-2 bg-[#0D162C]/80 border border-[rgba(77,151,255,0.3)] shadow-2xl shadow-[#176BFF]/15">
                <div className="rounded-xl overflow-hidden aspect-[16/10] w-full bg-[#060A17]">
                  {!workstationImgFailed ? (
                    <img
                      src={adsSeoAiImg}
                      alt="Digital marketing workstation showing paid search, organic SEO discovery and AI search performance analytics"
                      referrerPolicy="no-referrer"
                      onError={() => setWorkstationImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#0D162C]">
                      <LayoutTemplate className="w-10 h-10 text-[#38BDF8]" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 06 — PLAN YOUR LANDING PAGE (EDITORIAL TWO-COLUMN BAND)     */}
      {/* =================================================================== */}
      <section className="relative py-16 sm:py-22 border-t border-[rgba(77,151,255,0.18)] bg-[#0D162C]/50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Plan Your Landing Page Around Your Business
            </h2>
            <div className="w-14 h-[3px] rounded-full bg-gradient-to-r from-[#176BFF] to-[#18C8FF]" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 pt-6 border-t border-[rgba(77,151,255,0.2)] text-sm sm:text-[15px] text-[#8E9EB5] leading-[1.75]">
            <div className="space-y-4">
              <p className="text-white/95 font-medium">
                A useful project brief starts with your audience, offer and
                desired outcome. Are you looking for quote requests, bookings,
                product enquiries or registrations?
              </p>
              <p>
                From there, the page structure should reflect the information
                customers need before acting. Design and development choices
                depend on your existing website, preferred platform and any
                required integrations.
              </p>
            </div>

            <div className="space-y-4 md:pl-8 md:border-l md:border-[rgba(77,151,255,0.2)]">
              <p>
                Before launch, important checks include mobile layouts, enquiry
                forms, contact links and page performance. Measurement should
                focus on meaningful actions, such as completed enquiries, rather
                than traffic alone. Discuss tracking requirements when scoping
                your project.
              </p>
              <p>
                If your business needs a broader online presence, explore our{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('website-design')}
                  className={inlineLinkClass}
                >
                  website design services on the Gold Coast
                </button>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 07 — FREQUENTLY ASKED QUESTIONS (SINGLE-COLUMN ACCORDION)   */}
      {/* =================================================================== */}
      <section
        id="landing-page-faqs"
        className="relative py-16 sm:py-22 border-t border-[rgba(77,151,255,0.18)]"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-3">
            <h2
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-['Outfit'] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Frequently Asked Questions
            </h2>
            <div className="nexus-title-line" />
          </div>

          <div className="divide-y divide-[rgba(77,151,255,0.22)] border-t border-b border-[rgba(77,151,255,0.22)]">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              const panelId = `lp-faq-panel-${idx}`;
              const triggerId = `lp-faq-trigger-${idx}`;
              return (
                <div key={faq.q} className="transition-colors">
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18C8FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07090F] rounded-lg"
                    >
                      <span
                        className={`text-base sm:text-lg font-bold font-['Outfit'] leading-snug transition-colors ${
                          isOpen
                            ? 'text-[#38BDF8]'
                            : 'text-white group-hover:text-[#38BDF8]'
                        }`}
                      >
                        {faq.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors duration-200 ${
                          isOpen
                            ? 'bg-gradient-to-r from-[#176BFF] to-[#2563EB] border-[#18C8FF] text-white'
                            : 'bg-[#0D162C]/80 border-[rgba(77,151,255,0.28)] text-[#38BDF8] group-hover:border-[#18C8FF]'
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

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-10 text-sm sm:text-[15px] text-[#8E9EB5] leading-[1.75]">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 08 — LARGE PREMIUM CTA SECTION                              */}
      {/* =================================================================== */}
      <section className="relative pt-8 pb-20 sm:pb-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden nexus-card-active border border-[rgba(77,151,255,0.34)] px-6 py-12 sm:px-12 sm:py-16 lg:py-20 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[260px] rounded-full bg-[#176BFF]/22 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-1/4 w-[360px] h-[220px] rounded-full bg-[#18C8FF]/14 blur-[90px]"
            />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <div className="space-y-3">
                <h2
                  className="text-2xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-white font-['Outfit'] tracking-tight leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Let’s Discuss Your Landing Page
                </h2>
                <div className="nexus-title-line" />
              </div>

              <p className="text-sm sm:text-base text-[#8E9EB5] leading-relaxed">
                Tell us what you are promoting, who you want to reach and what
                you want visitors to do. We can discuss a landing page that
                supports your business goals.
              </p>

              <div className="pt-2">
                <a
                  href="https://chinedigital.com.au/get-a-quote/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-4 rounded-xl bg-gradient-to-r from-[#176BFF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#18C8FF] text-white text-sm sm:text-base font-semibold inline-flex items-center gap-2.5 transition-all duration-200 shadow-lg shadow-[#176BFF]/35 whitespace-nowrap"
                >
                  <span>Request Your Landing Page Quote</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>

              <div className="pt-4 border-t border-[rgba(77,151,255,0.2)] flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-[#8E9EB5]">
                <span className="inline-flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>
                    Phone:{' '}
                    <a
                      href="tel:0485921955"
                      className="text-white hover:text-[#38BDF8] font-semibold tabular-nums transition-colors"
                    >
                      0485 921 955
                    </a>
                  </span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#38BDF8] shrink-0" />
                  <span>
                    Email:{' '}
                    <a
                      href="mailto:admin@chinedigital.com.au"
                      className="text-[#38BDF8] hover:text-[#18C8FF] hover:underline underline-offset-4 font-medium transition-colors"
                    >
                      admin@chinedigital.com.au
                    </a>
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
