import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Send,
  ShieldCheck,
  X,
  Youtube,
} from 'lucide-react';
import { PageRoute, PortfolioProject } from '../types';
import { BRAND_INFO } from '../data/brandInfo';
import {
  PORTFOLIO_PROJECTS,
  WHY_CHOOSE_US,
  WORKING_PROCESS,
} from '../data/chineContent';
import { TESTIMONIAL_VIDEOS } from '../data/reviewsAndVideos';
import {
  CORE_SERVICES_6,
  webDesignWorkImg,
  aiAutomationWorkImg,
  seoMarketingWorkImg,
} from '../data/coreServices';
import { GoogleReviewsSection } from './GoogleReviewsSection';
import { HeroTechShowcase } from './HeroTechShowcase';
import { Spatial3DStage } from './Spatial3DStage';
import { YouTubeVideoCard } from './YouTubeVideoCard';
import { sendEnquiryMail } from '../services/mailClient';

const loadSolutions3DViewport = () =>
  import('./Solutions3DViewport').then((m) => ({
    default: m.Solutions3DViewport,
  }));

const Solutions3DViewport = React.lazy(loadSolutions3DViewport);

export interface HomeBelowFoldSectionsProps {
  onNavigate: (route: PageRoute) => void;
  onSelectProject: (project: PortfolioProject) => void;
  onOpenEstimator: () => void;
}

interface SolutionTabSpec {
  id: 'web' | 'ecommerce' | 'seo' | 'crm' | 'ai' | 'cloud';
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  route: PageRoute;
  ctaLabel: string;
}

interface InsightGuide {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  route: PageRoute;
  body: string[];
}

const SITE_CONTAINER = 'max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8';

const SOLUTION_TABS: SolutionTabSpec[] = [
  {
    id: 'web',
    label: 'Web Platforms',
    eyebrow: 'Experience Layer',
    title: 'High-Speed Custom Websites & Web Applications',
    description:
      'From custom WordPress and PHP websites to interactive React web apps, we engineer responsive digital front-ends built to turn visitors into enquiries.',
    bullets: [
      'Clean semantic HTML, structured Schema markup & Core Web Vitals tuning',
      'Responsive desktop, tablet, and smartphone layouts tested end-to-end',
      'Direct quote, booking, and call conversion paths above the fold',
    ],
    route: 'website-development',
    ctaLabel: 'Explore Web Development',
  },
  {
    id: 'ecommerce',
    label: 'E-commerce',
    eyebrow: 'Commerce & API Engine',
    title: 'Scalable Online Stores Built for Smooth Checkout',
    description:
      'Purpose-built Shopify, WooCommerce, and custom E-commerce stores connecting product catalogues, Australian shipping rules, and payment gateways.',
    bullets: [
      'Streamlined product filtering, bundle offers, and mobile cart UX',
      'Stripe, PayPal, Afterpay, and accounting or inventory integrations',
      'Category and product page SEO foundations for organic shoppers',
    ],
    route: 'custom-ecommerce-development',
    ctaLabel: 'Explore E-commerce Builds',
  },
  {
    id: 'seo',
    label: 'SEO & Growth',
    eyebrow: 'Discovery & Acquisition',
    title: 'Technical SEO, Local Maps & Performance Ads',
    description:
      'Align your website architecture with what Gold Coast and Australian buyers search for across Google Search, Google Maps, and modern AI answers.',
    bullets: [
      'Local SEO, suburb landing structures & Google Business Profile optimisation',
      'Targeted Google Ads PPC campaigns paired with dedicated landing pages',
      'Transparent conversion tracking across calls, forms, and checkouts',
    ],
    route: 'seo',
    ctaLabel: 'Explore SEO & Marketing',
  },
  {
    id: 'crm',
    label: 'CRM & Software',
    eyebrow: 'Operations Core',
    title: 'Custom Business Management, CRM & API Systems',
    description:
      'Replace fragmented spreadsheets with tailored software connecting quotes, jobs, invoicing, customer portals, and third-party business APIs.',
    bullets: [
      'Custom CRM pipelines, billing modules, and staff permission controls',
      'Bi-directional API integrations across Xero, booking tools, and websites',
      'Scalable PostgreSQL and MySQL database architecture you own outright',
    ],
    route: 'custom-software-development',
    ctaLabel: 'Explore Custom Software',
  },
  {
    id: 'ai',
    label: 'AI Automation',
    eyebrow: 'Intelligence Core',
    title: 'Practical AI Agents, Chatbots & Workflow Automation',
    description:
      'Automate lead qualification, appointment bookings, and internal admin workflows using secure AI assistants grounded in your business knowledge.',
    bullets: [
      '24/7 website AI assistants with clean handover to your local team',
      'Automated enquiry routing, CRM logging, and follow-up sequences',
      'Guardrails, privacy awareness, and full operational visibility',
    ],
    route: 'ai-solutions',
    ctaLabel: 'Explore AI Solutions',
  },
  {
    id: 'cloud',
    label: 'Cloud & Security',
    eyebrow: 'Infrastructure Foundation',
    title: 'Managed Hosting, Domains & Ongoing Website Care',
    description:
      'Keep your websites and applications fast, backed up, and protected with proactive updates, DNS management, and direct Gold Coast support.',
    bullets: [
      '.com.au domain renewals, DNS records, and SPF/DKIM/DMARC email setup',
      'Proactive software patches, uptime monitoring, and daily backups',
      'Direct phone assistance on 0485 921 955 when you need quick changes',
    ],
    route: 'website-maintenance',
    ctaLabel: 'Explore Hosting & Care',
  },
];

const INSIGHT_GUIDES: InsightGuide[] = [
  {
    id: 'speed-conversion',
    category: 'Web Engineering',
    readTime: '4 min read',
    title: 'Why Fast Mobile Performance Directly Lifts Local Enquiries',
    excerpt:
      'How clean code, compressed imagery, and clear above-the-fold contact actions reduce bounce rates on mobile connections.',
    image: webDesignWorkImg,
    route: 'website-speed-optimisation',
    body: [
      'Most local service searches on the Gold Coast happen on smartphones while customers are comparing two or three providers side by side. When a page stalls on heavy scripts or unoptimised media, prospective buyers rarely wait.',
      'By pairing lean front-end code with properly sized visuals, structured headings, and immediate click-to-call or quote buttons, your website removes friction at the exact moment a customer is ready to enquire.',
      'Core Web Vitals improvements also strengthen technical SEO signals, helping both paid and organic campaigns convert more efficiently over time.',
    ],
  },
  {
    id: 'ai-workflows',
    category: 'AI & Automation',
    readTime: '5 min read',
    title: 'Practical AI Workflows Australian Businesses Deploy First',
    excerpt:
      'Where AI chatbots, lead triage, and CRM automation save the most administrative hours without sacrificing personal service.',
    image: aiAutomationWorkImg,
    route: 'ai-automation',
    body: [
      'The most reliable AI deployments start with high-frequency operational bottlenecks: answering common pre-sale questions after hours, qualifying quote details, and syncing form enquiries directly into a CRM or job system.',
      'Instead of replacing human relationships, well-scoped AI workflows give your team structured context before they pick up the phone—cutting response delays while preserving clear human sign-off.',
      'Chine Digital builds practical automation pipelines connected directly to your existing website, calendar, and accounting tools.',
    ],
  },
  {
    id: 'local-seo-ai',
    category: 'SEO & Search',
    readTime: '4 min read',
    title: 'Structuring Service Pages for Google Maps & AI Search',
    excerpt:
      'Clear service architecture, authentic location signals, and structured data that help search engines and buyers trust your brand.',
    image: seoMarketingWorkImg,
    route: 'local-seo',
    body: [
      'Modern search engines reward websites that answer real customer questions clearly—covering what you deliver, where you operate, what the process involves, and how to get started.',
      'Connecting dedicated service pages with an accurate Google Business Profile, consistent Australian contact details, and clean Schema markup creates a durable foundation for both Maps visibility and AI-assisted search summaries.',
      'Every Chine Digital website build incorporates these technical SEO fundamentals from day one rather than bolting them on later.',
    ],
  },
];

/**
 * Below-the-fold homepage sections (Services, 3D Solutions Explorer,
 * Portfolio Showcase, Delivery Process, Google Reviews & Insights, Contact).
 * Code-split out of the critical homepage entry so the hero paints immediately.
 */
export const HomeBelowFoldSections: React.FC<HomeBelowFoldSectionsProps> = ({
  onNavigate,
  onSelectProject,
  onOpenEstimator,
}) => {
  const [activeSolutionTab, setActiveSolutionTab] =
    useState<SolutionTabSpec['id']>('web');
  const [portfolioFilter, setPortfolioFilter] = useState<'all' | 'Website Design' | 'E-commerce'>(
    'all'
  );
  const [activeInsight, setActiveInsight] = useState<InsightGuide | null>(null);
  const [shouldLoad3DStack, setShouldLoad3DStack] = useState(false);
  const solutionsViewportAnchorRef = useRef<HTMLDivElement | null>(null);

  // Load the heavy Three.js 3D viewport chunk only when scrolling near #solutions-section
  useEffect(() => {
    if (shouldLoad3DStack) return;

    const anchorEl = solutionsViewportAnchorRef.current;
    if (anchorEl && typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setShouldLoad3DStack(true);
            observer.disconnect();
          }
        },
        { rootMargin: '500px 0px' }
      );
      observer.observe(anchorEl);
      return () => observer.disconnect();
    }

    setShouldLoad3DStack(true);
  }, [shouldLoad3DStack]);

  const [leadName, setLeadName] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadService, setLeadService] = useState('Website Design & Development');
  const [leadNotes, setLeadNotes] = useState('');
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadError, setLeadError] = useState<string | null>(null);

  const currentSolution =
    SOLUTION_TABS.find((t) => t.id === activeSolutionTab) || SOLUTION_TABS[0];

  const filteredPortfolio = useMemo(() => {
    const list =
      portfolioFilter === 'all'
        ? PORTFOLIO_PROJECTS
        : PORTFOLIO_PROJECTS.filter((p) => p.category === portfolioFilter);
    return list.slice(0, 6);
  }, [portfolioFilter]);

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadEmail.trim() || !leadPhone.trim() || !leadNotes.trim() || leadSubmitting) {
      return;
    }
    setLeadError(null);
    setLeadSubmitting(true);
    try {
      await sendEnquiryMail({
        name: leadName,
        email: leadEmail,
        phone: leadPhone,
        service: leadService,
        message: leadNotes,
        source: 'home-quick-brief',
      });
      setLeadSubmitted(true);
    } catch (err) {
      setLeadError(
        err instanceof Error
          ? err.message
          : 'Unable to send your consultation request right now. Please try again.'
      );
    } finally {
      setLeadSubmitting(false);
    }
  };

  return (
    <>
      {/* =====================================================================
          3. CORE 3D DIGITAL SERVICES SHOWCASE (#services-section)
         ===================================================================== */}
      <section
        id="services-section"
        className="chine-defer-section py-20 sm:py-24 chine-section-obsidian overflow-hidden w-full max-w-full"
      >
        <div className={SITE_CONTAINER}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#00D4FF]">
                Full-Spectrum Digital Capabilities
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-['Outfit'] tracking-tight leading-[1.08] text-white">
                Our <span className="chine-gradient-text">Services</span>
              </h2>
              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                Chine Digital is a Gold Coast web design and digital agency, established in 2017.
                We build custom websites, eCommerce stores, mobile apps, bespoke software and AI
                automation, backed by SEO that gets you found on Google and in AI search. Local
                support, with clients across Australia.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="self-start lg:self-end inline-flex items-center gap-2 text-sm font-semibold text-[#00D4FF] hover:text-white transition-colors cursor-pointer"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {CORE_SERVICES_6.map((service) => {
              const Icon = service.icon;
              return (
                <Spatial3DStage
                  key={service.id}
                  maxTilt={6}
                  showPlinthShadow={false}
                  className="h-full"
                >
                  <article className="chine-3d-monolith rounded-2xl overflow-hidden h-full flex flex-col group">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#070B14] border-b border-white/10">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        fetchPriority="low"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1222] via-transparent to-transparent"
                      />
                      <div className="absolute top-3.5 left-3.5 w-10 h-10 rounded-xl bg-[#070B14]/85 border border-[#00D4FF]/35 flex items-center justify-center text-[#00D4FF]">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="text-xs font-medium text-[#00D4FF]">
                          {service.subtitle}
                        </div>
                        <h3 className="text-xl font-bold font-['Outfit'] text-white group-hover:text-[#00D4FF] transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-sm text-[#AAB5C8] leading-relaxed">
                          {service.description}
                        </p>
                      </div>

                      <div className="space-y-4 pt-4 border-t border-white/10">
                        <ul className="space-y-1.5">
                          {service.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 text-xs text-white/85"
                            >
                              <Check className="w-3.5 h-3.5 text-[#00D4FF] shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <button
                          type="button"
                          onClick={() => onNavigate(service.route)}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#00D4FF] hover:text-white transition-colors cursor-pointer"
                        >
                          <span>Explore Service</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                </Spatial3DStage>
              );
            })}
          </div>
        </div>
      </section>

      <div className="chine-hairline-glow" aria-hidden="true" />

      {/* =====================================================================
          4. INTERACTIVE 3D ARCHITECTURAL SOLUTIONS EXPLORER (#solutions-section)
         ===================================================================== */}
      <section
        id="solutions-section"
        className="chine-defer-section py-20 sm:py-24 bg-[#070B14] overflow-hidden w-full max-w-full"
      >
        <div className={SITE_CONTAINER}>
          <div className="max-w-3xl space-y-3 mb-10">
            <div className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#00D4FF]">
              Interactive 3D System Stack
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-['Outfit'] tracking-tight leading-[1.08] text-white">
              Inspect How Our{' '}
              <span className="chine-gradient-text">Digital Layers</span> Work Together
            </h2>
            <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
              Select a solution layer below to inspect how front-end interfaces, commerce engines,
              AI workflows, and cloud security fit into one cohesive platform.
            </p>
          </div>

          {/* Horizontal Tab Switcher */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {SOLUTION_TABS.map((tab) => {
              const active = tab.id === activeSolutionTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSolutionTab(tab.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${active
                    ? 'bg-gradient-to-r from-[#1677FF] to-[#00B4FF] text-white border-[#00D4FF]/60 shadow-[0_10px_24px_-8px_rgba(0,212,255,0.5)]'
                    : 'bg-[#0D1424] text-[#AAB5C8] border-white/10 hover:text-white hover:border-[#1677FF]/45'
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Interactive 3D Exploded Layer Stack */}
            <div ref={solutionsViewportAnchorRef} className="lg:col-span-7">
              {shouldLoad3DStack ? (
                <React.Suspense
                  fallback={
                    <div className="rounded-2xl border border-white/12 bg-[#060B16] h-[476px] sm:h-[541px] flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full border-2 border-[#1677FF]/30 border-t-[#00D4FF] animate-spin" />
                    </div>
                  }
                >
                  <Solutions3DViewport
                    activeTabId={activeSolutionTab}
                    onSelectTab={(id) => setActiveSolutionTab(id as SolutionTabSpec['id'])}
                  />
                </React.Suspense>
              ) : (
                <div
                  className="rounded-2xl border border-white/12 bg-[#060B16] h-[476px] sm:h-[541px] flex flex-col items-center justify-center gap-3"
                  style={{
                    background:
                      'radial-gradient(ellipse 78% 72% at 50% 44%, #10203E 0%, #081022 56%, #04070F 100%)',
                  }}
                >
                  <div className="w-10 h-10 rounded-full border-2 border-[#1677FF]/30 border-t-[#00D4FF] animate-spin" />
                  <span className="text-xs font-mono uppercase tracking-wider text-[#8FA0BA]">
                    Interactive 3D Architecture Stack
                  </span>
                </div>
              )}
            </div>

            {/* Synchronized Technical Brief */}
            <div className="lg:col-span-5 chine-3d-monolith rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-[#00D4FF]">
                  {currentSolution.eyebrow}
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold font-['Outfit'] text-white leading-tight">
                  {currentSolution.title}
                </h3>
                <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                  {currentSolution.description}
                </p>
              </div>

              <ul className="space-y-3 pt-4 border-t border-white/10">
                {currentSolution.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm text-white/90 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#00D4FF] shrink-0 mt-1" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate(currentSolution.route)}
                  className="chine-btn-primary px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>{currentSolution.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="px-4 py-3 rounded-xl border border-white/15 hover:border-[#00D4FF] text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  Estimate Scope
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="chine-hairline-glow" aria-hidden="true" />

      {/* =====================================================================
          5. LIVE INTERACTIVE BUILD PREVIEW & PORTFOLIO SHOWCASE
         ===================================================================== */}
      <section className="chine-defer-section py-20 sm:py-24 bg-[#0B1120] overflow-hidden w-full max-w-full">
        <div className={SITE_CONTAINER}>
          {/* Interactive Featured Preview Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
            <div className="lg:col-span-5 space-y-5">
              <div className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#00D4FF]">
                Live Client Architecture
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight leading-[1.1] text-white">
                Responsive Websites Built for{' '}
                <span className="chine-gradient-text">Australian Businesses</span>
              </h2>
              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                Switch between desktop and mobile previews to inspect live client platforms built by
                our Gold Coast team—spanning local service businesses, E-commerce stores, and custom
                PHP builds.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('portfolio')}
                  className="chine-btn-primary px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Browse Full Portfolio</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('case-studies')}
                  className="text-sm font-semibold text-[#00D4FF] hover:text-white transition-colors cursor-pointer"
                >
                  View Case Studies →
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Spatial3DStage maxTilt={5}>
                <HeroTechShowcase onSelectProject={onSelectProject} />
              </Spatial3DStage>
            </div>
          </div>

          {/* Filterable Recent Projects Grid */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pt-10 border-t border-white/10">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold font-['Outfit'] text-white">
                Selected Client Projects
              </h3>
              <p className="text-sm text-[#AAB5C8] mt-1">
                Real websites and online stores designed and engineered across Queensland and
                Australia.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {(['all', 'Website Design', 'E-commerce'] as const).map((tab) => {
                const active = portfolioFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setPortfolioFilter(tab)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${active
                      ? 'bg-[#1677FF]/20 border-[#00D4FF]/55 text-white'
                      : 'bg-[#070B14] border-white/10 text-[#AAB5C8] hover:text-white'
                      }`}
                  >
                    {tab === 'all' ? 'All Work' : tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPortfolio.map((project) => (
              <article
                key={project.id}
                className="group rounded-2xl overflow-hidden chine-3d-monolith flex flex-col hover:border-[#00D4FF]/50 transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="block w-full aspect-[16/10] overflow-hidden bg-[#070B14] border-b border-white/10 cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={`${project.title} built by Chine Digital`}
                    loading="lazy"
                    fetchPriority="low"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#00D4FF]">{project.category}</span>
                      <span className="font-mono text-[#AAB5C8]">{project.platform}</span>
                    </div>
                    <h4 className="text-lg font-bold font-['Outfit'] text-white group-hover:text-[#00D4FF] transition-colors">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h4>
                    <p className="text-xs sm:text-sm text-[#AAB5C8] leading-relaxed line-clamp-2">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1 text-[#00D4FF] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Project Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#AAB5C8] hover:text-white transition-colors"
                      >
                        <span>Live Site</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="chine-hairline-glow" aria-hidden="true" />

      {/* =====================================================================
          6. DELIVERY PROCESS & WHY CHOOSE CHINE DIGITAL
         ===================================================================== */}
      <section className="chine-defer-section py-20 sm:py-24 bg-[#070B14] relative overflow-hidden w-full max-w-full">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 chine-tech-grid opacity-30"
        />
        <div className={`${SITE_CONTAINER} relative z-10 space-y-20`}>
          {/* 5-Stage Engineering Workflow */}
          <div>
            <div className="max-w-2xl space-y-3 mb-12">
              <div className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#00D4FF]">
                Structured Delivery Methodology
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight text-white">
                How We Take Projects From{' '}
                <span className="chine-gradient-text">Brief to Launch</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
              {WORKING_PROCESS.map((stage) => (
                <div
                  key={stage.step}
                  className="chine-3d-monolith rounded-2xl p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-2xl font-extrabold text-[#00D4FF]">
                        {stage.step}
                      </span>
                      <Rocket className="w-4 h-4 text-[#1677FF]" />
                    </div>
                    <h3 className="text-base font-bold font-['Outfit'] text-white leading-snug">
                      {stage.title}
                    </h3>
                    <p className="text-xs text-[#AAB5C8] leading-relaxed">
                      {stage.points[0]}
                    </p>
                  </div>
                  <div className="text-[11px] font-mono text-[#60B8FF] pt-3 border-t border-white/10">
                    {stage.keyFocus}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Why Businesses Partner With Chine Digital */}
          <div>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="space-y-2 max-w-2xl">
                <div className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#00D4FF]">
                  Why Chine Digital
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight text-white">
                  Built on Quality, Clarity &amp; Local Accountability
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="self-start lg:self-end text-sm font-semibold text-[#00D4FF] hover:text-white transition-colors cursor-pointer"
              >
                About Our Gold Coast Team →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.number}
                  className="rounded-2xl p-6 bg-[#0D1424]/85 border border-white/10 hover:border-[#1677FF]/45 transition-colors space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#00D4FF]">
                      {item.number}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-[#1677FF]" />
                  </div>
                  <h3 className="text-lg font-bold font-['Outfit'] text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#AAB5C8] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="chine-hairline-glow" aria-hidden="true" />

      {/* =====================================================================
          7. CLIENT FEEDBACK & STRATEGIC INSIGHTS (#insights-section)
         ===================================================================== */}
      <section
        id="insights-section"
        className="chine-defer-section py-20 sm:py-24 bg-[#0B1120] overflow-hidden w-full max-w-full"
      >
        <div className={`${SITE_CONTAINER} space-y-20`}>
          {/* Our Satisfied Clients — Google Reviews Carousel */}
          <GoogleReviewsSection
            onNavigate={onNavigate}
            variant="strip"
            sectionId="reviews-section"
            className="!border-t-0 !bg-transparent !py-0 [&>div]:!px-0"
          />

          {/* 4 Featured Client Video Reviews */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#00D4FF]">
                  <Youtube className="w-4 h-4 text-[#FF0000]" />
                  <span>Our Testimonials</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] text-white">
                  Watch Our <span className="chine-gradient-text">Satisfied Client</span> Video Reviews
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('testimonials')}
                className="self-start sm:self-end inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#00D4FF] hover:text-white transition-colors cursor-pointer"
              >
                <span>Watch All Video Testimonials</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TESTIMONIAL_VIDEOS.slice(0, 4).map((video) => (
                <YouTubeVideoCard key={video.id} video={video} />
              ))}
            </div>
          </div>

          {/* Insights & Practical Digital Guides */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <div className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#00D4FF]">
                  Digital Insights
                </div>
                <h2 className="text-3xl font-extrabold font-['Outfit'] text-white">
                  Practical Guides for Website &amp; AI Growth
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {INSIGHT_GUIDES.map((guide) => (
                <article
                  key={guide.id}
                  className="rounded-2xl overflow-hidden bg-[#0D1424] border border-white/10 hover:border-[#00D4FF]/45 transition-colors flex flex-col group"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#070B14] border-b border-white/10">
                    <img
                      src={guide.image}
                      alt={guide.title}
                      loading="lazy"
                      fetchPriority="low"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-xs text-[#AAB5C8]">
                        <span className="font-semibold text-[#00D4FF]">{guide.category}</span>
                        <span>{guide.readTime}</span>
                      </div>
                      <h3 className="text-lg font-bold font-['Outfit'] text-white leading-snug">
                        {guide.title}
                      </h3>
                      <p className="text-sm text-[#AAB5C8] leading-relaxed">{guide.excerpt}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveInsight(guide)}
                      className="self-start inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#00D4FF] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="chine-hairline-glow" aria-hidden="true" />

      {/* =====================================================================
          8. FINAL CONVERSION & CONSULTATION SECTION (#contact-section)
         ===================================================================== */}
      <section
        id="contact-section"
        className="chine-defer-section py-20 sm:py-24 bg-[#070B14] relative overflow-hidden w-full max-w-full"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 20% 20%, rgba(22,119,255,0.22), transparent 65%), radial-gradient(ellipse 50% 45% at 85% 80%, rgba(0,212,255,0.16), transparent 65%)',
          }}
        />

        <div className={`${SITE_CONTAINER} relative z-10`}>
          <div className="chine-3d-monolith rounded-3xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left — Direct Contact Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#00D4FF]">
                Start a Conversation
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight leading-[1.1] text-white">
                Ready to Build Your Next{' '}
                <span className="chine-gradient-text">Digital Platform</span>?
              </h2>
              <p className="text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
                Tell us what you are planning—whether it&apos;s a custom business website, an
                E-commerce store, SEO growth, or bespoke software and AI automation.
              </p>

              <div className="space-y-4 pt-2 text-sm">
                <a
                  href="tel:0485921955"
                  className="flex items-center gap-3 text-white hover:text-[#00D4FF] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#00D4FF] shrink-0" />
                  <span className="font-semibold">{BRAND_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="flex items-center gap-3 text-white hover:text-[#00D4FF] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#00D4FF] shrink-0" />
                  <span>{BRAND_INFO.email}</span>
                </a>
                <div className="flex items-center gap-3 text-[#AAB5C8]">
                  <MapPin className="w-4 h-4 text-[#00D4FF] shrink-0" />
                  <span>{BRAND_INFO.hq}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="px-5 py-2.5 rounded-xl border border-[#1677FF]/45 bg-[#0D1424] hover:border-[#00D4FF] text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  Get a Free Quote
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-5 py-2.5 rounded-xl border border-white/15 hover:border-white/40 text-xs sm:text-sm font-semibold text-[#AAB5C8] hover:text-white transition-colors cursor-pointer"
                >
                  Full Contact Page
                </button>
              </div>
            </div>

            {/* Right — Quick Project Brief Form */}
            <div className="lg:col-span-7 rounded-2xl bg-[#070B14]/85 border border-white/10 p-6 sm:p-8">
              {leadSubmitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#00D4FF]/15 border border-[#00D4FF]/40 flex items-center justify-center text-[#00D4FF] mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold font-['Outfit'] text-white">
                    Enquiry Ready for Our Team
                  </h3>
                  <p className="text-sm text-[#AAB5C8] max-w-md mx-auto leading-relaxed">
                    Thank you, {leadName}. You can also call our Gold Coast team directly on{' '}
                    <a href="tel:0485921955" className="text-[#00D4FF] font-semibold">
                      {BRAND_INFO.phoneDisplay}
                    </a>{' '}
                    for an immediate discussion.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setLeadSubmitted(false);
                      setLeadError(null);
                      setLeadName('');
                      setLeadEmail('');
                      setLeadPhone('');
                      setLeadNotes('');
                    }}
                    className="px-5 py-2.5 rounded-xl border border-white/15 text-xs font-semibold text-white hover:border-[#00D4FF] transition-colors cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="home-lead-name"
                        className="block text-xs font-semibold text-[#AAB5C8] mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="home-lead-name"
                        type="text"
                        required
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        placeholder="Jane Smith"
                        className="w-full px-4 py-3 rounded-xl bg-[#0D1424] border border-white/15 text-sm text-white placeholder-[#AAB5C8]/50 focus:outline-none focus:border-[#00D4FF]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="home-lead-email"
                        className="block text-xs font-semibold text-[#AAB5C8] mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="home-lead-email"
                        type="email"
                        required
                        value={leadEmail}
                        onChange={(e) => setLeadEmail(e.target.value)}
                        placeholder="jane@company.com.au"
                        className="w-full px-4 py-3 rounded-xl bg-[#0D1424] border border-white/15 text-sm text-white placeholder-[#AAB5C8]/50 focus:outline-none focus:border-[#00D4FF]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="home-lead-phone"
                        className="block text-xs font-semibold text-[#AAB5C8] mb-1.5"
                      >
                        Phone No *
                      </label>
                      <input
                        id="home-lead-phone"
                        type="tel"
                        required
                        value={leadPhone}
                        onChange={(e) => setLeadPhone(e.target.value)}
                        placeholder="0485 921 955"
                        className="w-full px-4 py-3 rounded-xl bg-[#0D1424] border border-white/15 text-sm text-white placeholder-[#AAB5C8]/50 focus:outline-none focus:border-[#00D4FF]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="home-lead-service"
                        className="block text-xs font-semibold text-[#AAB5C8] mb-1.5"
                      >
                        Service Required *
                      </label>
                      <select
                        id="home-lead-service"
                        value={leadService}
                        onChange={(e) => setLeadService(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#0D1424] border border-white/15 text-sm text-white focus:outline-none focus:border-[#00D4FF]"
                      >
                        <option value="Website Design & Development">
                          Website Design &amp; Development
                        </option>
                        <option value="E-commerce Online Store">E-commerce Online Store</option>
                        <option value="AI Automation & Chatbots">AI Automation &amp; Chatbots</option>
                        <option value="Custom Software / Mobile App">
                          Custom Software / Mobile App
                        </option>
                        <option value="SEO & Google Ads">SEO &amp; Google Ads</option>
                        <option value="Hosting, Domains & Maintenance">
                          Hosting, Domains &amp; Maintenance
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="home-lead-notes"
                      className="block text-xs font-semibold text-[#AAB5C8] mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="home-lead-notes"
                      required
                      rows={3}
                      value={leadNotes}
                      onChange={(e) => setLeadNotes(e.target.value)}
                      placeholder="Share your goals, requirements, timeline, or current website URL..."
                      className="w-full px-4 py-3 rounded-xl bg-[#0D1424] border border-white/15 text-sm text-white placeholder-[#AAB5C8]/50 focus:outline-none focus:border-[#00D4FF] resize-none"
                    />
                  </div>

                  {leadError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs sm:text-sm text-red-200"
                    >
                      {leadError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={leadSubmitting}
                    className="chine-btn-primary w-full py-3.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <span>{leadSubmitting ? 'Sending Request...' : 'Request Free Consultation'}</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          INSIGHT GUIDE READER MODAL
         ===================================================================== */}
      {activeInsight && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeInsight.title}
          onClick={() => setActiveInsight(null)}
        >
          <div
            className="chine-3d-monolith rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[#00D4FF]">
                  {activeInsight.category} · {activeInsight.readTime}
                </div>
                <h3 className="text-2xl font-bold font-['Outfit'] text-white">
                  {activeInsight.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveInsight(null)}
                aria-label="Close guide"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-[#AAB5C8] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-[#AAB5C8] leading-relaxed">
              {activeInsight.body.map((paragraph, pIdx) => (
                <p key={pIdx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  const route = activeInsight.route;
                  setActiveInsight(null);
                  onNavigate(route);
                }}
                className="chine-btn-primary px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Explore Related Service</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveInsight(null)}
                className="text-xs font-semibold text-[#AAB5C8] hover:text-white cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HomeBelowFoldSections;

