import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Eye,
  Globe,
  Layers,
  MapPin,
  MousePointerClick,
  Palette,
  Phone,
  Smartphone,
  SlidersHorizontal,
} from 'lucide-react';
import { BRAND_INFO, PORTFOLIO_PROJECTS } from '../data/chineContent';
import { PageRoute, PortfolioProject } from '../types';

interface PortfolioPageProps {
  onSelectProject: (project: PortfolioProject) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
}

type PortfolioFilter =
  | 'All Projects'
  | 'Gold Coast'
  | 'Business Website'
  | 'Online Store'
  | 'Custom Website';

const GUIDING_PRINCIPLES = [
  {
    number: '01',
    title: 'Design That Reflects Your Business',
    description:
      'We develop website layouts around your brand, services and audience, helping visitors understand who you are and what you offer.',
    icon: Palette,
  },
  {
    number: '02',
    title: 'Clear Paths to Enquire or Buy',
    description:
      'We consider what customers need before taking action, from useful service information and product details to accessible contact options.',
    icon: MousePointerClick,
  },
  {
    number: '03',
    title: 'Usability Across Screen Sizes',
    description:
      'Our approach considers how people browse on mobile, tablet and desktop, with attention to readable content, navigation and practical interactions.',
    icon: Smartphone,
  },
  {
    number: '04',
    title: 'Functionality That Fits Your Requirements',
    description:
      'We select platforms and features around the project scope. Where relevant, this can include online stores, booking tools, custom integrations and business automation.',
    icon: SlidersHorizontal,
  },
];

const PORTFOLIO_FAQS = [
  {
    q: 'What types of projects are included in your portfolio?',
    a: 'Our portfolio showcases selected website projects completed by Chine Digital. Each project identifies the business, the type of website and the work we delivered, so you can explore examples relevant to your needs.',
  },
  {
    q: 'Can you create a website similar to a project shown here?',
    a: 'Yes. Let us know which project you like and what appeals to you, such as its layout, navigation or functionality. We can use that discussion to plan a website suited to your own brand, content and business requirements.',
  },
  {
    q: 'Do you work with businesses outside the Gold Coast?',
    a: 'Yes. Chine Digital is based on the Gold Coast and works with businesses across Australia. We can collaborate remotely to discuss requirements, review designs and coordinate your project.',
  },
  {
    q: 'Can you redesign our existing website?',
    a: 'Yes. We can review your current website and discuss improvements to its design, content, usability and functionality. The recommended scope will depend on your existing platform and what you want to achieve.',
  },
  {
    q: 'How do we request a quote for a website?',
    a: 'Send us your current website address, if you have one, along with a brief outline of your requirements. Include any portfolio examples you like, essential features and your preferred timeframe so we can discuss a suitable scope.',
  },
];

const FILTERS: { id: PortfolioFilter; label: string }[] = [
  { id: 'All Projects', label: 'All Projects' },
  { id: 'Gold Coast', label: 'Gold Coast' },
  { id: 'Business Website', label: 'Business Websites' },
  { id: 'Online Store', label: 'Online Stores' },
  { id: 'Custom Website', label: 'Custom Websites' },
];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onSelectProject,
  onNavigate,
  onOpenEstimator,
}) => {
  const [selectedFilter, setSelectedFilter] =
    useState<PortfolioFilter>('All Projects');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const filteredProjects = PORTFOLIO_PROJECTS.filter((project) => {
    if (selectedFilter === 'All Projects') return true;
    if (selectedFilter === 'Gold Coast') {
      return (project.location || '').toLowerCase().includes('gold coast');
    }
    return project.websiteType === selectedFilter;
  });

  const scrollToGallery = () => {
    const el = document.getElementById('portfolio-gallery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const formatDomain = (url?: string) =>
    url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Web Design Portfolio Gold Coast | Chine Digital',
        url: 'https://chinedigital.com.au/portfolio/',
        description:
          'Explore Chine Digital’s web design portfolio. View business websites, online stores and custom website projects for Gold Coast and Australian businesses.',
        publisher: {
          '@type': 'Organization',
          name: 'Chine Digital',
          url: 'https://chinedigital.com.au/',
        },
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: PORTFOLIO_PROJECTS.length,
          itemListElement: PORTFOLIO_PROJECTS.map((project, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: project.title,
            url: project.url || 'https://chinedigital.com.au/portfolio/',
            description: project.description,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://chinedigital.com.au/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Portfolio',
            item: 'https://chinedigital.com.au/portfolio/',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: PORTFOLIO_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };

  const featuredShowcase = PORTFOLIO_PROJECTS.slice(0, 3);

  return (
    <div className="php-page-typography pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* SECTION 1 — Intro Copy & Hero Action Buttons (Banner shows Title Only) */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14 pb-12 lg:pb-16">
        <div className="sb-photo-band rounded-3xl border border-[#38BDF8]/20 bg-[#0A1326]/90 p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Exact Requested CTA Buttons */}
            <div className="lg:col-span-6 space-y-6">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8] font-['Space_Grotesk']">
                Gold Coast &amp; Australia-Wide Website Projects
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold font-['Space_Grotesk'] tracking-tight leading-[1.15]">
                <span className="text-white">Custom Design, Practical Functionality </span>
                <span className="text-[#38BDF8]">and Clear Content</span>
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                <p>
                  Explore website projects by Chine Digital, a Gold Coast digital agency serving
                  businesses across Australia. Discover how we bring together custom design,
                  practical functionality and clear content to help businesses present their
                  services and connect with customers.
                </p>
                <p>
                  From business websites to online stores, our approach considers each client’s
                  brand, audience and day-to-day requirements.
                </p>
              </div>

              {/* Exact Primary & Secondary Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={scrollToGallery}
                  className="px-6 py-3.5 rounded-xl bg-[#0866FF] hover:bg-[#168BFF] text-white text-sm font-semibold inline-flex items-center gap-2 transition-all duration-200 shadow-lg shadow-[#0866FF]/25 cursor-pointer"
                >
                  <span>Explore Our Work</span>
                  <ArrowDown className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3.5 rounded-xl border border-[#38BDF8]/35 bg-[#0D1A33]/80 hover:border-[#38BDF8] hover:bg-[#122446] text-white text-sm font-semibold inline-flex items-center gap-2 transition-all duration-200 cursor-pointer"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
                </button>
              </div>

              {/* Subtle Factual Scope Row */}
              <div className="pt-5 border-t border-white/10 grid grid-cols-3 gap-4">
                <div>
                  <div className="text-lg sm:text-xl font-extrabold text-white font-['Space_Grotesk']">
                    {PORTFOLIO_PROJECTS.length} Featured
                  </div>
                  <div className="text-xs text-[#94A3B8]">Live Australian websites</div>
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-extrabold text-[#38BDF8] font-['Space_Grotesk']">
                    Since 2017
                  </div>
                  <div className="text-xs text-[#94A3B8]">Gold Coast agency</div>
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-extrabold text-white font-['Space_Grotesk']">
                    Multi-Platform
                  </div>
                  <div className="text-xs text-[#94A3B8]">WordPress, PHP &amp; Web Apps</div>
                </div>
              </div>
            </div>

            {/* Right Clean Visual Preview Grid of 3 Genuine Client Websites */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4">
                {/* Primary Featured Preview */}
                {featuredShowcase[0] && (
                  <div className="col-span-2 rounded-2xl overflow-hidden border border-white/12 bg-[#070E1D] shadow-xl group">
                    <div className="flex items-center justify-between px-3.5 py-2 bg-[#0D182F] border-b border-white/10">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-white/25" />
                        <span className="w-2 h-2 rounded-full bg-white/25" />
                        <span className="w-2 h-2 rounded-full bg-white/25" />
                      </div>
                      <span className="text-[11px] font-mono text-[#94A3B8] truncate">
                        {formatDomain(featuredShowcase[0].url)}
                      </span>
                      <a
                        href={featuredShowcase[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${featuredShowcase[0].title}`}
                        className="text-[#38BDF8] hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#05070B]">
                      <img
                        src={featuredShowcase[0].image}
                        alt={`${featuredShowcase[0].title} — ${featuredShowcase[0].location}`}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    </div>
                  </div>
                )}

                {/* Secondary Dual Previews */}
                {featuredShowcase.slice(1, 3).map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl overflow-hidden border border-white/12 bg-[#070E1D] shadow-lg group"
                  >
                    <div className="flex items-center justify-between px-3 py-1.5 bg-[#0D182F] border-b border-white/10">
                      <span className="text-[10px] font-mono text-[#94A3B8] truncate">
                        {formatDomain(item.url)}
                      </span>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${item.title}`}
                        className="text-[#38BDF8] hover:text-white transition-colors shrink-0 ml-2"
                      >
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#05070B]">
                      <img
                        src={item.image}
                        alt={`${item.title} — ${item.location}`}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Portfolio Gallery (9 Genuine Live Websites, Consistent 16:10 Cards) */}
      <section
        id="portfolio-gallery"
        className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 scroll-mt-24"
      >
        {/* Header + Clean Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8] font-['Space_Grotesk']">
              Portfolio Gallery
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] tracking-tight">
              <span className="text-white">Selected Client </span>
              <span className="text-[#38BDF8]">Website Projects</span>
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              Browse live business websites, online stores and custom website builds delivered for
              Gold Coast and Australian businesses.
            </p>
          </div>

          {/* Crisp Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter portfolio projects"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((filter) => {
              const isActive = selectedFilter === filter.id;
              const count = PORTFOLIO_PROJECTS.filter((project) => {
                if (filter.id === 'All Projects') return true;
                if (filter.id === 'Gold Coast') {
                  return (project.location || '').toLowerCase().includes('gold coast');
                }
                return project.websiteType === filter.id;
              }).length;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedFilter(filter.id)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#0866FF] border-[#38BDF8]/60 text-white shadow-md shadow-[#0866FF]/25'
                      : 'bg-[#0A1326]/75 border-white/12 text-[#CBD5E1] hover:border-[#38BDF8]/45 hover:text-white'
                  }`}
                >
                  <span>{filter.label}</span>
                  <span
                    className={`text-[11px] font-mono ${
                      isActive ? 'text-white/85' : 'text-[#38BDF8]'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Uniform 3-Column Portfolio Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => {
            const domain = formatDomain(project.url);
            return (
              <article
                key={project.id}
                className="group flex flex-col rounded-2xl overflow-hidden border border-white/12 bg-[#0A1326]/90 hover:border-[#38BDF8]/50 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-[#0866FF]/10"
              >
                {/* Consistent Browser Top Bar + 16:10 Original Website Screenshot */}
                <div className="bg-[#070E1D] border-b border-white/10">
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#0D182F] border-b border-white/10">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2 h-2 rounded-full bg-white/25" />
                      <span className="w-2 h-2 rounded-full bg-white/25" />
                      <span className="w-2 h-2 rounded-full bg-white/25" />
                    </div>
                    <span className="text-[11px] font-mono text-[#94A3B8] truncate px-3 flex items-center gap-1.5">
                      <Globe className="w-3 h-3 text-[#38BDF8] shrink-0" />
                      <span className="truncate">{domain}</span>
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#38BDF8] shrink-0">
                      {project.platform}
                    </span>
                  </div>

                  <div
                    onClick={() => onSelectProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    aria-label={`Preview ${project.title} project details`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#05070B] cursor-pointer"
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.websiteType || project.category} screenshot`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Uniform Card Body */}
                <div className="p-6 flex-1 flex flex-col">
                  {/* Typographic Meta Row (Zero Pill Clutter) */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2.5">
                    <span className="font-semibold text-[#38BDF8]">
                      {project.websiteType || project.category}
                    </span>
                    {project.location && (
                      <span className="inline-flex items-center gap-1 text-[#94A3B8]">
                        <MapPin className="w-3.5 h-3.5 text-[#38BDF8]/80 shrink-0" />
                        <span>{project.location}</span>
                      </span>
                    )}
                  </div>

                  {/* Single-Color White H3 */}
                  <h3 className="text-xl font-bold text-white font-['Space_Grotesk'] tracking-tight mb-2">
                    {project.title}
                  </h3>

                  <p className="text-sm text-[#CBD5E1] leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Two Explicit Uniform Action Buttons: View Project | Visit Website */}
                  <div className="mt-auto pt-4 border-t border-white/10 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="px-4 py-2.5 rounded-xl bg-[#0866FF] hover:bg-[#168BFF] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4 shrink-0" />
                      <span>View Project</span>
                    </button>

                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-xl border border-[#38BDF8]/35 bg-[#0D1A33]/80 hover:border-[#38BDF8] hover:bg-[#122446] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span>Visit Website</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onNavigate('contact')}
                        className="px-4 py-2.5 rounded-xl border border-white/15 bg-[#0D1A33]/60 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Enquire</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#38BDF8]" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 3 — What Guides Our Website Projects */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="rounded-3xl border border-white/10 bg-[#081022]/85 p-6 sm:p-10 lg:p-14">
          <div className="max-w-3xl space-y-3 mb-10">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8] font-['Space_Grotesk']">
              Our Design Approach
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] tracking-tight">
              <span className="text-white">What Guides Our </span>
              <span className="text-[#38BDF8]">Website Projects</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GUIDING_PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="p-6 sm:p-8 rounded-2xl border border-white/10 bg-[#0C172E]/85 hover:border-[#38BDF8]/40 transition-colors flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#0866FF]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-bold tracking-widest text-[#38BDF8]/75">
                      {item.number}
                    </span>
                  </div>

                  {/* Single-Color White H3 */}
                  <h3 className="text-lg sm:text-xl font-bold text-white font-['Space_Grotesk']">
                    {item.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4 — Frequently Asked Questions */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Left Heading Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8] font-['Space_Grotesk']">
              Common Questions
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] tracking-tight">
              <span className="text-white">Frequently Asked </span>
              <span className="text-[#38BDF8]">Questions</span>
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              Have a particular layout, feature or redesign goal in mind? Reach out to our Gold
              Coast team to talk through your website scope.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="px-5 py-2.5 rounded-xl bg-[#0866FF] hover:bg-[#168BFF] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                className="px-4 py-2.5 rounded-xl border border-[#38BDF8]/30 bg-[#0A1326]/80 hover:border-[#38BDF8] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>{BRAND_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Right Accordion Column */}
          <div className="lg:col-span-8 space-y-3.5">
            {PORTFOLIO_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#38BDF8]/45 bg-[#0D1A33]/90'
                      : 'border-white/10 bg-[#0A1326]/80 hover:border-white/25'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <h3 className="text-base sm:text-lg font-bold text-white font-['Space_Grotesk'] leading-snug">
                      {faq.q}
                    </h3>
                    <ChevronDown
                      className={`w-5 h-5 text-[#38BDF8] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#CBD5E1] leading-relaxed border-t border-white/5">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5 — Contained Closing CTA Band */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
        <div className="rounded-3xl border border-[#38BDF8]/25 bg-gradient-to-br from-[#0A162D] via-[#0B1B3A] to-[#081226] p-8 sm:p-12 text-center space-y-6 shadow-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#38BDF8] font-['Space_Grotesk']">
            <Layers className="w-4 h-4" />
            <span>Start Your Website Project</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Space_Grotesk'] tracking-tight max-w-3xl mx-auto">
            <span className="text-white">Planning a New Website or Redesign </span>
            <span className="text-[#38BDF8]">on the Gold Coast?</span>
          </h2>

          <p className="text-sm sm:text-base text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
            Share your current website address, any portfolio examples you like, and your preferred
            timeframe. Our Gold Coast team supports businesses locally and across Australia.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-7 py-3.5 rounded-xl bg-[#0866FF] hover:bg-[#168BFF] text-white text-sm font-semibold inline-flex items-center gap-2 transition-all shadow-lg shadow-[#0866FF]/30 cursor-pointer"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
              className="px-6 py-3.5 rounded-xl border border-[#38BDF8]/35 bg-[#0D1A33]/80 hover:border-[#38BDF8] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#38BDF8]" />
              <span>Call {BRAND_INFO.phone}</span>
            </a>

            <button
              type="button"
              onClick={onOpenEstimator}
              className="px-6 py-3.5 rounded-xl border border-white/15 bg-white/5 hover:border-[#38BDF8]/50 text-[#E2E8F0] hover:text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Estimate Project Scope
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
