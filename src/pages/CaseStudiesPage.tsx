import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Home,
  Info,
  Minus,
  Phone,
  Plus,
} from 'lucide-react';
import { PageRoute } from '../types';
import caseGoldCoastSmarthomeImg from '../assets/images/case-studies-goldcoastsmarthome.webp';
import casePacePaintingImg from '../assets/images/case-studies-pacepainting.webp';
import caseClaassenMechanicalImg from '../assets/images/case-studies-claassenmechanical.webp';
import portfolioClPoolsImg from '../assets/images/chine-digital-portfolio-clpools.webp';
import portfolioDougsFencingImg from '../assets/images/chine-digital-portfolio-dougsfencing.webp';
import caseAdvanceElectricalImg from '../assets/images/case-studies-advanceelectrical.webp';

interface CaseStudiesPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator?: () => void;
}

interface CaseStudyCardData {
  id: string;
  titleId: string;
  artLabel: string;
  artHeadingLines: [string, string];
  artService: string;
  kicker: string;
  title: string;
  summary: string;
  tags: string[];
  overview: string;
  url?: string;
  urlAriaLabel?: string;
  pendingLabel?: string;
  location: string;
  image?: string;
  imageAlt: string;
  coverVariant: 'pool' | 'paint' | 'mechanic' | 'fence' | 'electric';
}

const HERO_SECTORS = [
  { title: 'Smart Home', location: 'Gold Coast' },
  { title: 'Pool Construction', location: 'Brisbane' },
  { title: 'Painting & Electrical', location: 'Perth' },
  { title: 'Fencing & Automotive', location: 'Geelong / Perth region' },
];

const INSIGHT_ITEMS = [
  { num: '01', text: 'Six selected business projects' },
  { num: '02', text: 'Gold Coast, Brisbane, Perth & Geelong' },
  { num: '03', text: 'Websites, digital marketing & AI-informed marketing' },
];

const MORE_PROJECTS: CaseStudyCardData[] = [
  {
    id: 'cl-pools',
    titleId: 'cl-title',
    artLabel: 'PROJECT 02 / BRISBANE',
    artHeadingLines: ['OUTDOOR LIVING.', 'MADE PERSONAL.'],
    artService: 'CL POOLS · POOL BUILDERS',
    kicker: 'Pool construction · Brisbane, QLD',
    title: 'CL Pools',
    summary:
      'CL Pools specialises in custom concrete swimming pools, plunge pools and pool renovations. Its website introduces the different pool options, explains the building process and gives customers a straightforward path to request a quote.',
    tags: ['Website development', 'Digital marketing', 'AI-driven marketing'],
    overview:
      "For a pool-building business, customers often want to compare designs, understand the construction journey and see whether the team works in their area. This project brings those topics together in a clear online presence. Chine Digital's stated engagement covers website development, digital marketing and AI-driven marketing. No performance figures have been supplied for publication.",
    url: 'https://clpools.com.au/',
    urlAriaLabel: 'Visit CL Pools website, opens in new tab',
    location: 'Brisbane, Queensland',
    image: portfolioClPoolsImg,
    imageAlt: 'Website preview for CL Pools, Brisbane pool construction project',
    coverVariant: 'pool',
  },
  {
    id: 'pace-painting',
    titleId: 'pace-title',
    artLabel: 'PROJECT 03 / PERTH',
    artHeadingLines: ['A FRESH LOOK', 'AT LOCAL PAINTING.'],
    artService: 'PACE PAINTING · PAINTING SERVICES',
    kicker: 'Painting services · Perth, WA',
    title: 'Pace Painting',
    summary:
      'Pace Painting serves Perth customers looking for residential and commercial painting, including interior, exterior and new-house projects. The website presents its painting services and helps people explore relevant options before getting in touch.',
    tags: ['Website development', 'Digital marketing', 'AI-driven marketing'],
    overview:
      "Painting customers need to find the correct service, understand the business's experience and know how to enquire. The live site outlines the team's service categories and Perth focus. Chine Digital has identified the work delivered as website development, digital marketing and AI-driven marketing; specific campaign results have not been provided.",
    url: 'https://pacepainting.com.au/',
    urlAriaLabel: 'Visit Pace Painting website, opens in new tab',
    location: 'Perth, WA',
    image: casePacePaintingImg,
    imageAlt: 'Website preview for Pace Painting, Perth painting services project',
    coverVariant: 'paint',
  },
  {
    id: 'claassen-mechanical',
    titleId: 'claassen-title',
    artLabel: 'PROJECT 04 / PERTH REGION',
    artHeadingLines: ['VEHICLE CARE.', 'CLEARLY EXPLAINED.'],
    artService: 'CLAASSEN MECHANICAL · AUTOMOTIVE',
    kicker: 'Automotive repairs · Rockingham, WA',
    title: 'Claassen Mechanical',
    summary:
      'Claassen Mechanical provides car servicing and mechanical repairs in the Rockingham area. Its website organises information about services such as brakes, air conditioning, logbook servicing and diagnostics, with routes to contact the workshop.',
    tags: ['Website development', 'Digital marketing', 'AI-driven marketing'],
    overview:
      "Automotive customers often arrive with an urgent or specific repair need. Clear service categories help visitors identify the right assistance and contact the business. Chine Digital's supplied project scope includes website development, digital marketing and AI-driven marketing; no independently verified traffic or lead figures are available for this profile.",
    url: 'https://claassenmechanical.com.au/',
    urlAriaLabel: 'Visit Claassen Mechanical website, opens in new tab',
    location: 'Rockingham, WA',
    image: caseClaassenMechanicalImg,
    imageAlt:
      'Website preview for Claassen Mechanical, Rockingham car servicing project',
    coverVariant: 'mechanic',
  },
  {
    id: 'dougs-fencing',
    titleId: 'dougs-title',
    artLabel: 'PROJECT 05 / GEELONG',
    artHeadingLines: ['LOCAL FENCING.', 'BUILT ON CLARITY.'],
    artService: "DOUG'S FENCING · FENCING SERVICES",
    kicker: 'Fencing & retaining walls · Geelong, VIC',
    title: "Doug's Fencing",
    summary:
      "Doug's Fencing supplies and installs fences across Geelong and surrounding areas. The website highlights services including timber and paling fencing, residential fences and retaining walls, alongside examples of completed fencing work.",
    tags: ['Website development', 'Digital marketing', 'AI-driven marketing'],
    overview:
      "For a local fencing contractor, potential customers want to assess service options, the areas covered and how to obtain a quote. The website provides dedicated information for several fencing types and local service areas. Chine Digital's stated services were website development, digital marketing and AI-driven marketing; measurable outcomes are not yet available for publication.",
    url: 'https://dougsfencing.com.au/',
    urlAriaLabel: "Visit Doug's Fencing website, opens in new tab",
    location: 'Geelong, Victoria',
    image: portfolioDougsFencingImg,
    imageAlt: "Website preview for Doug's Fencing, Geelong fencing services project",
    coverVariant: 'fence',
  },
  {
    id: 'advance-electrical',
    titleId: 'advance-title',
    artLabel: 'PROJECT 06 / PERTH',
    artHeadingLines: ['ELECTRICAL WORK.', 'DIGITAL PRESENCE.'],
    artService: 'ADVANCE ELECTRICAL · ELECTRICAL SERVICES',
    kicker: 'Electrical services · Perth, WA',
    title: 'Advance Electrical',
    summary:
      'A Perth electrical services project listed by Chine Digital. The reported engagement includes website development, digital marketing and AI-driven marketing. Further business and website details should be confirmed before this profile is published with an external link.',
    tags: ['Website development', 'Digital marketing', 'AI-driven marketing'],
    overview:
      'For electrician websites, visitors generally need to understand the services provided, coverage areas and how to request help. Chine Digital has confirmed the broad service categories for this client, but the supplied URL currently points to a Tasmanian business. The correct Perth project website and brand name need confirmation.',
    pendingLabel: 'Website link to be confirmed',
    location: 'Perth, WA',
    image: caseAdvanceElectricalImg,
    imageAlt:
      'Website preview for Advance Electrical, Perth electrical services project',
    coverVariant: 'electric',
  },
];

const METHOD_ITEMS = [
  {
    no: '01 / CLARITY',
    title: 'Explain the service',
    description:
      'Help customers quickly understand what a business offers, where it operates and which solution is relevant to them.',
  },
  {
    no: '02 / DISCOVERABILITY',
    title: 'Support search intent',
    description:
      'Structure useful content around real questions, relevant services and local markets rather than repetitive keywords.',
  },
  {
    no: '03 / ENQUIRIES',
    title: 'Make contact easy',
    description:
      'Support enquiries with clear navigation, helpful service information and obvious ways to contact the business.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Does Chine Digital work with Gold Coast businesses?',
    a: 'Yes. Chine Digital is based on the Gold Coast and works with local businesses as well as clients in other parts of Australia.',
  },
  {
    q: 'Can you help businesses outside Queensland?',
    a: 'Yes. The projects on this page include businesses in Brisbane, Perth and Geelong, alongside our Gold Coast work.',
  },
  {
    q: 'What kinds of businesses do you work with?',
    a: 'Our selected projects include smart home technology, pool construction, painting, automotive servicing, fencing and electrical services. We discuss the specific requirements of each new project before recommending a solution.',
  },
  {
    q: 'Do you provide website development and digital marketing together?',
    a: 'Yes. Depending on the agreed scope, Chine Digital can support website development alongside SEO and broader digital marketing services, including appropriate AI-assisted workflows.',
  },
  {
    q: 'Why are there no traffic or revenue numbers in these case studies?',
    a: 'We only publish performance figures when they are available, accurate, appropriately attributed and approved for use. The profiles shown here focus on verified business details and the services we have reported delivering.',
  },
];

export const CaseStudiesPage: React.FC<CaseStudiesPageProps> = ({
  onNavigate,
}) => {
  const [openProjectIds, setOpenProjectIds] = useState<Record<string, boolean>>(
    {}
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleProjectOverview = (id: string) => {
    setOpenProjectIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Exact CollectionPage JSON-LD from provided specification
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Web Design and Digital Marketing Case Studies',
    description:
      'Selected website and marketing projects by Chine Digital for Australian businesses.',
    url: 'https://chinedigital.com.au/case-studies/',
    inLanguage: 'en-AU',
    isPartOf: {
      '@type': 'WebSite',
      name: 'Chine Digital',
      url: 'https://chinedigital.com.au/',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Chine Digital',
      url: 'https://chinedigital.com.au/',
    },
  };

  return (
    <div id="cd-case-studies" className="w-full relative overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* ========================================================================
          HERO SECTION (2-Column Split matching .cdcs .hero in Chine Digital Theme)
          ======================================================================== */}
      <section
        aria-labelledby="hero-title"
        className="sb-photo-band relative overflow-hidden py-16 sm:py-20 lg:py-24 border-b border-[#38BDF8]/15"
        style={{
          background:
            'radial-gradient(circle at 82% 24%, rgba(8, 102, 255, 0.28) 0%, transparent 42%), radial-gradient(circle at 18% 82%, rgba(56, 189, 248, 0.16) 0%, transparent 38%), linear-gradient(135deg, #05070B 0%, #070F26 52%, #0A1736 100%)',
        }}
      >
        {/* Subtle Architectural Grid Overlay (Matching .hero:before) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(56, 189, 248, 0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.22) 1px, transparent 1px)',
            backgroundSize: '70px 70px',
            maskImage: 'linear-gradient(90deg, transparent 22%, #000 100%)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent 22%, #000 100%)',
          }}
        />

        <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-6 lg:px-8">
          {/* Site Theme Breadcrumb Capsule (single instance, no duplicates) */}
          <nav
            aria-label="Breadcrumb"
            className="mb-7 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] bg-[#0D162C]/75 border border-[#38BDF8]/25 text-[#A8B3C7] backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1 hover:text-[#38BDF8] transition-colors cursor-pointer font-medium focus-visible:outline-2 focus-visible:outline-[#38BDF8] focus-visible:outline-offset-2 rounded"
            >
              <Home className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>Home</span>
            </button>
            <ChevronRight className="w-3 h-3 shrink-0 opacity-55" aria-hidden="true" />
            <span className="text-[#38BDF8] font-semibold" aria-current="page">
              Case Studies
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[1.06fr_0.94fr] gap-10 lg:gap-11 items-center">
            {/* Hero Left Copy */}
            <div>
              <div className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#38BDF8]">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]"
                />
                <span>CHINE DIGITAL / SELECTED CLIENT WORK</span>
              </div>

              <h1
                id="hero-title"
                className="mt-5 mb-5 text-4xl sm:text-5xl lg:text-[4rem] font-extrabold font-['Outfit'] tracking-[-0.035em] leading-[1.08]"
              >
                <span className="text-white">
                  Web Design &amp; Digital Marketing{' '}
                </span>
                <span className="text-[#38BDF8]">Case Studies</span>
              </h1>

              <p className="text-base sm:text-[1.06rem] text-[#CBD5E1] leading-[1.7] max-w-[610px] mb-7">
                Explore real client projects delivered by Chine Digital for
                businesses across the Gold Coast and Australia. From smart home
                technology to local trades and specialist services, our work
                brings website development, digital marketing and AI-informed
                marketing together.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToProjects}
                  className="min-h-[48px] px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white font-bold text-sm inline-flex items-center justify-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#0866FF]/30 cursor-pointer"
                >
                  <span>Explore the Projects</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="min-h-[48px] px-6 py-3 rounded-xl border border-white/25 hover:border-[#38BDF8]/70 bg-white/[0.04] hover:bg-white/[0.1] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Discuss Your Project</span>
                </button>
              </div>

              <p className="mt-6 flex items-center gap-2.5 text-xs sm:text-sm text-[#A8B3C7]">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#38BDF8] shrink-0"
                />
                <span>
                  Gold Coast-based agency &middot; Working with businesses
                  Australia-wide
                </span>
              </p>
            </div>

            {/* Hero Right Architectural Card (.hero-art) */}
            <div
              aria-label="Illustrated overview of selected client sectors; not website screenshots"
              className="relative min-h-[360px] sm:min-h-[415px] rounded-[26px] border border-[#38BDF8]/25 p-6 sm:p-7 overflow-hidden flex flex-col justify-between bg-gradient-to-br from-[#0D1A36]/90 via-[#091229]/85 to-[#060A17]/95 shadow-[0_28px_80px_-16px_rgba(8,102,255,0.32)] backdrop-blur-xl"
            >
              {/* Concentric Orbital Rings (Matching .hero-art:before / :after) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-40 -right-28 w-[370px] h-[370px] rounded-full border border-[#38BDF8]/25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 -right-16 w-[265px] h-[265px] rounded-full border border-[#0866FF]/35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-10 w-56 h-56 rounded-full bg-[#0866FF]/20 blur-[70px]"
              />

              <div className="relative z-10 flex items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#A8B3C7]">
                <span>Work that fits the business</span>
                <span className="text-[#38BDF8]">2026 / SELECTED</span>
              </div>

              <div className="relative z-10 mt-12 sm:mt-16 mb-6">
                <div className="text-3xl sm:text-[2.45rem] font-extrabold font-['Outfit'] leading-[1.1] tracking-[-0.04em] text-white max-w-[340px]">
                  Different industries.
                  <br />
                  <span className="text-[#38BDF8]">One digital partner.</span>
                </div>
              </div>

              <div className="relative z-10 grid grid-cols-2 gap-3">
                {HERO_SECTORS.map((sector) => (
                  <div
                    key={sector.title}
                    className="min-h-[78px] rounded-2xl p-3.5 sm:p-4 bg-[#0D162C]/85 border border-[#38BDF8]/20 hover:border-[#38BDF8]/50 transition-colors flex flex-col justify-center"
                  >
                    <strong className="text-xs sm:text-sm font-bold text-white leading-snug">
                      {sector.title}
                    </strong>
                    <small className="text-[11px] sm:text-xs text-[#A8B3C7] mt-1">
                      {sector.location}
                    </small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================
          INSIGHT BAND (3-Column Strip matching .insight-band)
          ======================================================================== */}
      <div
        aria-label="Case study overview"
        className="bg-[#090E20] border-b border-white/10"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {INSIGHT_ITEMS.map((item) => (
              <div
                key={item.num}
                className="flex items-center gap-3.5 text-sm font-bold text-white"
              >
                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-xl bg-[#0866FF]/18 border border-[#38BDF8]/30 text-[#38BDF8] font-['Outfit'] font-extrabold text-sm flex items-center justify-center shrink-0"
                >
                  {item.num}
                </span>
                <span className="leading-snug">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ========================================================================
          FEATURED GOLD COAST PROJECT (Matching .section.featured & .feature-panel)
          ======================================================================== */}
      <section
        aria-labelledby="featured-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#060A17] border-b border-white/10"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-[750px] mb-9 sm:mb-10">
            <div className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.13em] text-[#38BDF8]">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#38BDF8]"
              />
              <span>GOLD COAST FEATURE</span>
            </div>
            <h2
              id="featured-heading"
              className="mt-3 mb-3 text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold font-['Outfit'] tracking-[-0.035em] leading-[1.12]"
            >
              <span className="text-white">A local project with </span>
              <span className="text-[#38BDF8]">a connected focus.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-[1.7] max-w-[650px]">
              Our Gold Coast case study highlights a service business working at
              the intersection of home technology, security and smart living.
            </p>
          </div>

          <article className="rounded-[28px] overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_1.04fr] bg-[#0D162C] border border-[#38BDF8]/20 shadow-[0_24px_64px_-16px_rgba(8,102,255,0.22)]">
            {/* Left Copy Panel (.feature-copy) */}
            <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.13em] text-[#38BDF8]">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#38BDF8]"
                />
                <span>SMART HOME TECHNOLOGY / GOLD COAST</span>
              </div>

              <h3 className="mt-4 mb-3.5 text-2xl sm:text-4xl font-extrabold font-['Outfit'] tracking-[-0.03em] leading-[1.12] text-white">
                Gold Coast Smarthome Solutions
              </h3>

              <p className="text-base text-white/90 leading-[1.7] mb-3">
                A digital presence for a local smart home provider offering
                connected security, lighting, home entertainment and automation
                services.
              </p>

              <p className="text-sm sm:text-[0.96rem] text-[#8E9EB5] leading-[1.7] mb-5">
                With a wide range of technical services, the website needs to
                help visitors find the right solution and make an enquiry. The
                live site presents distinct service categories and consultation
                pathways for homeowners and businesses.
              </p>

              <div
                aria-label="Services provided"
                className="flex flex-wrap gap-2 mb-5"
              >
                {[
                  'Website development',
                  'Digital marketing',
                  'AI-driven marketing',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-[#0866FF]/15 border border-[#38BDF8]/30 text-[#38BDF8]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <ul className="space-y-2.5 mb-7 text-sm text-[#A8B3C7]">
                {[
                  'Gold Coast-focused service presentation.',
                  'Content covering smart home systems, security and connected living.',
                  'Accessible service information and clear consultation links.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      aria-hidden="true"
                      className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                <a
                  href="https://goldcoastsmarthomesolutions.com.au/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Gold Coast Smarthome Solutions website, opens in new tab"
                  className="min-h-[48px] px-5 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white font-bold text-sm inline-flex items-center gap-2 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#0866FF]/25"
                >
                  <span>Visit Client Website</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer"
                >
                  <span>Build a similar project</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Visual Showcase Panel (.feature-visual) with Real HD Screenshot + Exact Editorial Lockup */}
            <div
              className="sb-photo-band relative min-h-[380px] sm:min-h-[490px] overflow-hidden flex flex-col justify-between p-6 sm:p-9 lg:p-10"
              style={{
                background:
                  'radial-gradient(circle at 72% 24%, rgba(56, 189, 248, 0.3) 0%, transparent 45%), linear-gradient(140deg, #0A1D42 0%, #071026 60%, #05070B 100%)',
              }}
            >
              {/* Concentric Decorative Geometry */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-[28%] w-[440px] h-[440px] rounded-full border border-[#38BDF8]/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-14 right-10 w-44 h-44 rounded-3xl border border-white/15 rotate-12 bg-white/[0.03]"
              />

              {/* Top Index + Crisp Framed Live HD Screenshot */}
              <div className="relative z-10 space-y-5">
                <span className="inline-block px-3 py-1 rounded-full border border-[#38BDF8]/40 bg-[#060A17]/60 backdrop-blur-md text-[11px] font-extrabold uppercase tracking-[0.12em] text-white">
                  SELECTED PROJECT / 01
                </span>

                <div className="rounded-2xl overflow-hidden border border-[#38BDF8]/30 bg-[#060A17] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.65)]">
                  <div className="flex items-center justify-between px-3.5 py-2 bg-[#090E20] border-b border-white/10">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-rose-400/75" />
                      <span className="w-2 h-2 rounded-full bg-amber-400/75" />
                      <span className="w-2 h-2 rounded-full bg-emerald-400/75" />
                    </div>
                    <span className="text-[10px] font-mono text-[#A8B3C7] truncate">
                      goldcoastsmarthomesolutions.com.au
                    </span>
                    <span className="w-8" />
                  </div>
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={caseGoldCoastSmarthomeImg}
                      alt="Gold Coast Smarthome Solutions live website screenshot"
                      width={1440}
                      height={900}
                      sizes="(max-width: 1024px) 100vw, 560px"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Exact Editorial Typography Lockup from Reference */}
              <div className="relative z-10 pt-6">
                <strong className="block text-2xl sm:text-3xl lg:text-[2.5rem] font-extrabold font-['Outfit'] leading-[1.04] tracking-[-0.04em] text-white">
                  CONNECTED EVERYDAY LIVING.
                </strong>
                <span className="block mt-2.5 text-xs sm:text-sm font-bold text-[#38BDF8]">
                  Home automation &middot; Security &middot; Smart systems
                </span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ========================================================================
          MORE PROJECTS / AUSTRALIA-WIDE (2-Column Cards matching .section.cases)
          ======================================================================== */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="py-16 sm:py-20 lg:py-24 bg-[#05070B] border-b border-white/10 scroll-mt-24"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-[750px] mb-9 sm:mb-10">
            <div className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.13em] text-[#38BDF8]">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#38BDF8]"
              />
              <span>MORE PROJECTS / AUSTRALIA-WIDE</span>
            </div>
            <h2
              id="projects-heading"
              className="mt-3 mb-3 text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold font-['Outfit'] tracking-[-0.035em] leading-[1.12]"
            >
              <span className="text-white">Work across industries </span>
              <span className="text-[#38BDF8]">and locations.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-[1.7] max-w-[650px]">
              Every business speaks to a different audience. These selected
              projects show the range of sectors supported by Chine Digital,
              from home services and construction to automotive and electrical
              services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MORE_PROJECTS.map((project) => {
              const isOverviewOpen = !!openProjectIds[project.id];
              return (
                <article
                  key={project.id}
                  aria-labelledby={project.titleId}
                  className="nexus-card rounded-[22px] overflow-hidden flex flex-col"
                >
                  {/* Card Cover (.case-cover): HD Live Screenshot for Verified Sites, Architectural Concept Cover for Advance Electrical */}
                  {project.image ? (
                    <div className="sb-photo-band relative bg-[#071024] border-b border-white/10 overflow-hidden">
                      {/* Crisp Top Bar */}
                      <div className="flex items-center justify-between gap-2 px-5 py-3 bg-[#090E20] border-b border-white/10">
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#38BDF8]">
                          {project.artLabel}
                        </span>
                        <span className="text-[11px] font-bold tracking-[0.05em] text-[#A8B3C7] truncate">
                          {project.artService}
                        </span>
                      </div>

                      {/* HD Live Website Screenshot */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060A17]">
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          width={1440}
                          height={900}
                          sizes="(max-width: 768px) 100vw, 560px"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060A17]/95 via-[#060A17]/55 to-transparent" />
                        <div className="absolute left-5 right-5 bottom-3.5">
                          <div className="text-lg sm:text-xl font-extrabold font-['Outfit'] leading-tight tracking-[-0.025em] text-white drop-shadow">
                            {project.artHeadingLines[0]}{' '}
                            <span className="text-[#38BDF8]">
                              {project.artHeadingLines[1]}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Honest Illustrated Cover for Advance Electrical (Pending Perth URL Confirmation) */
                    <div
                      role="img"
                      aria-label={project.imageAlt}
                      className="sb-photo-band relative min-h-[250px] sm:min-h-[275px] p-6 sm:p-7 flex flex-col justify-between overflow-hidden border-b border-white/10"
                      style={{
                        background:
                          'radial-gradient(circle at 82% 20%, rgba(56, 189, 248, 0.25) 0%, transparent 45%), linear-gradient(132deg, #0A1B3F 0%, #102A63 55%, #071024 100%)',
                      }}
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-14 -bottom-36 w-[280px] h-[280px] rounded-[36px] border border-[#38BDF8]/30 -rotate-[27deg] shadow-[0_0_0_46px_rgba(56,189,248,0.05),0_0_0_100px_rgba(8,102,255,0.04)]"
                      />
                      <span className="relative z-10 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#38BDF8]">
                        {project.artLabel}
                      </span>
                      <div className="relative z-10 text-2xl sm:text-3xl font-extrabold font-['Outfit'] leading-[1.08] tracking-[-0.035em] text-white max-w-[330px] my-4">
                        {project.artHeadingLines[0]}
                        <br />
                        <span className="text-[#38BDF8]">
                          {project.artHeadingLines[1]}
                        </span>
                      </div>
                      <span className="relative z-10 text-xs font-bold tracking-[0.06em] text-[#CBD5E1]">
                        {project.artService}
                      </span>
                    </div>
                  )}

                  {/* Card Content (.case-content) */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col">
                    <div className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#38BDF8]">
                      {project.kicker}
                    </div>

                    <h3
                      id={project.titleId}
                      className="mt-2 mb-2.5 text-2xl font-extrabold font-['Outfit'] tracking-[-0.025em] text-white leading-snug"
                    >
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-[0.95rem] text-[#8E9EB5] leading-[1.7] mb-4">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-[#0866FF]/12 border border-[#38BDF8]/20 text-[#38BDF8]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Expandable Overview (.case-details) */}
                    <div className="mt-auto pt-3.5 border-t border-white/10">
                      <button
                        type="button"
                        aria-expanded={isOverviewOpen}
                        onClick={() => toggleProjectOverview(project.id)}
                        className="w-full py-1 flex items-center justify-between gap-3 text-left text-sm font-bold text-white hover:text-[#38BDF8] transition-colors cursor-pointer"
                      >
                        <span>Read project overview</span>
                        {isOverviewOpen ? (
                          <Minus
                            className="w-4 h-4 text-[#38BDF8] shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <Plus
                            className="w-4 h-4 text-[#38BDF8] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </button>

                      {isOverviewOpen && (
                        <p className="mt-2.5 mb-1 text-sm text-[#A8B3C7] leading-[1.7]">
                          {project.overview}
                        </p>
                      )}
                    </div>

                    {/* Card Footer (.case-end) */}
                    <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                      {project.url ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={project.urlAriaLabel}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#38BDF8] hover:underline underline-offset-4"
                        >
                          <span>Visit Website</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-xs sm:text-sm font-bold text-[#A8B3C7]">
                          {project.pendingLabel}
                        </span>
                      )}

                      <span className="text-xs font-bold text-[#8E9EB5] text-right">
                        {project.location}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Note Box (.note-box) */}
          <div className="mt-7 flex items-start gap-4 p-5 sm:p-6 rounded-2xl bg-[#0D162C] border border-[#38BDF8]/20">
            <span
              aria-hidden="true"
              className="w-9 h-9 rounded-xl bg-[#0866FF]/18 border border-[#38BDF8]/30 text-[#38BDF8] flex items-center justify-center shrink-0"
            >
              <Info className="w-4 h-4" />
            </span>
            <p className="text-sm text-[#8E9EB5] leading-[1.7]">
              <strong className="text-white">A note on project results:</strong>{' '}
              These profiles describe the businesses and the services Chine
              Digital has reported providing. Performance statistics and
              campaign outcomes are intentionally not shown because verified
              figures were not supplied.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================
          THE THINKING BEHIND THE WORK (3-Column Method Grid matching .section.method)
          ======================================================================== */}
      <section
        aria-labelledby="method-title"
        className="py-16 sm:py-20 lg:py-24 bg-[#060A17] border-b border-white/10"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-[750px] mb-9 sm:mb-10">
            <div className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.13em] text-[#38BDF8]">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#38BDF8]"
              />
              <span>THE THINKING BEHIND THE WORK</span>
            </div>
            <h2
              id="method-title"
              className="mt-3 mb-3 text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold font-['Outfit'] tracking-[-0.035em] leading-[1.12]"
            >
              <span className="text-white">Different industries. </span>
              <span className="text-[#38BDF8]">
                The same practical priorities.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#8E9EB5] leading-[1.7] max-w-[650px]">
              Each business has its own customers, terminology and competitive
              environment. Our approach starts by understanding what visitors
              need to know and making the next step clear.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {METHOD_ITEMS.map((item) => (
              <div
                key={item.no}
                className="nexus-card rounded-[20px] p-7 flex flex-col"
              >
                <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#38BDF8]">
                  {item.no}
                </span>
                <h3 className="mt-4 mb-2.5 text-xl sm:text-2xl font-extrabold font-['Outfit'] tracking-[-0.025em] text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-[#8E9EB5] leading-[1.7]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================
          WHAT WE CAN HELP WITH (Asymmetric 2-Col matching .section.expertise)
          ======================================================================== */}
      <section
        aria-labelledby="expertise-title"
        className="py-16 sm:py-20 lg:py-24 bg-[#090E20] border-b border-white/10"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.78fr_1.22fr] gap-10 lg:gap-14 items-start">
            <div>
              <div className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.13em] text-[#38BDF8]">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#38BDF8]"
                />
                <span>WHAT WE CAN HELP WITH</span>
              </div>
              <h2
                id="expertise-title"
                className="mt-3 mb-4 text-3xl sm:text-4xl lg:text-[2.95rem] font-extrabold font-['Outfit'] tracking-[-0.035em] leading-[1.12]"
              >
                <span className="text-white">Digital services that </span>
                <span className="text-[#38BDF8]">work together.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#8E9EB5] leading-[1.7] mb-5">
                Chine Digital combines website development and marketing support
                with practical AI-related capabilities. Your next project can be
                scoped around what your business actually needs.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer"
              >
                <span>Talk through your requirements</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3.5">
              {/* Item 01 */}
              <div className="nexus-card rounded-2xl p-5 sm:p-6 grid grid-cols-[44px_1fr] gap-4 items-start">
                <span className="w-11 h-11 rounded-xl bg-[#0866FF]/18 border border-[#38BDF8]/30 text-[#38BDF8] font-['Outfit'] font-extrabold text-sm flex items-center justify-center">
                  01
                </span>
                <div>
                  <h3 className="text-lg font-extrabold font-['Outfit'] text-white mb-1.5">
                    Web design &amp; development
                  </h3>
                  <p className="text-sm text-[#8E9EB5] leading-[1.7]">
                    Business websites, service pages, responsive experiences and
                    clear enquiry paths.{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('website-design')}
                      className="inline-flex items-center gap-1 font-bold text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer"
                    >
                      <span>Explore web design</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </p>
                </div>
              </div>

              {/* Item 02 */}
              <div className="nexus-card rounded-2xl p-5 sm:p-6 grid grid-cols-[44px_1fr] gap-4 items-start">
                <span className="w-11 h-11 rounded-xl bg-[#0866FF]/18 border border-[#38BDF8]/30 text-[#38BDF8] font-['Outfit'] font-extrabold text-sm flex items-center justify-center">
                  02
                </span>
                <div>
                  <h3 className="text-lg font-extrabold font-['Outfit'] text-white mb-1.5">
                    SEO &amp; digital marketing
                  </h3>
                  <p className="text-sm text-[#8E9EB5] leading-[1.7]">
                    Search-focused content, local visibility and marketing
                    activity that aligns with business objectives.{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('seo')}
                      className="inline-flex items-center gap-1 font-bold text-[#38BDF8] hover:underline underline-offset-4 cursor-pointer"
                    >
                      <span>Explore SEO</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </p>
                </div>
              </div>

              {/* Item 03 */}
              <div className="nexus-card rounded-2xl p-5 sm:p-6 grid grid-cols-[44px_1fr] gap-4 items-start">
                <span className="w-11 h-11 rounded-xl bg-[#0866FF]/18 border border-[#38BDF8]/30 text-[#38BDF8] font-['Outfit'] font-extrabold text-sm flex items-center justify-center">
                  03
                </span>
                <div>
                  <h3 className="text-lg font-extrabold font-['Outfit'] text-white mb-1.5">
                    AI-informed marketing support
                  </h3>
                  <p className="text-sm text-[#8E9EB5] leading-[1.7]">
                    Where appropriate, AI tools and automation can support
                    research, workflows and campaign operations, with human
                    oversight and clear business goals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================
          COMMON QUESTIONS (Asymmetric 2-Col FAQ matching .section.faq)
          ======================================================================== */}
      <section
        aria-labelledby="faq-title"
        className="py-16 sm:py-20 lg:py-24 bg-[#060A17] border-b border-white/10"
      >
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.77fr_1.23fr] gap-10 lg:gap-14 items-start">
            <div>
              <div className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.13em] text-[#38BDF8]">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#38BDF8]"
                />
                <span>COMMON QUESTIONS</span>
              </div>
              <h2
                id="faq-title"
                className="mt-3 mb-4 text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold font-['Outfit'] tracking-[-0.035em] leading-[1.12]"
              >
                <span className="text-white">Questions about </span>
                <span className="text-[#38BDF8]">our projects.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#8E9EB5] leading-[1.7]">
                Looking for a similar website or digital marketing engagement?
                Here are answers to common questions from Australian business
                owners.
              </p>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.q} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left font-bold text-base text-white hover:text-[#38BDF8] transition-colors leading-snug cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <Minus
                          className="w-5 h-5 text-[#38BDF8] shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <Plus
                          className="w-5 h-5 text-[#38BDF8] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    {isOpen && (
                      <p className="mt-3 text-sm sm:text-[0.95rem] text-[#8E9EB5] leading-[1.7] pr-6">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================
          BOTTOM CTA BAND (Horizontal Split matching .section.cta)
          ======================================================================== */}
      <section
        aria-labelledby="cta-title"
        className="sb-photo-band py-16 sm:py-20 relative overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 80% 20%, rgba(8, 102, 255, 0.28) 0%, transparent 44%), radial-gradient(circle at 18% 85%, rgba(56, 189, 248, 0.16) 0%, transparent 40%), linear-gradient(115deg, #070E22 0%, #0B1B40 100%)',
        }}
      >
        <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-[610px]">
              <div className="inline-flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.13em] text-[#38BDF8]">
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-[#38BDF8]"
                />
                <span>HAVE A PROJECT IN MIND?</span>
              </div>
              <h2
                id="cta-title"
                className="mt-3 mb-3 text-3xl sm:text-4xl lg:text-[3.25rem] font-extrabold font-['Outfit'] tracking-[-0.035em] leading-[1.1]"
              >
                <span className="text-white">Let&apos;s build </span>
                <span className="text-[#38BDF8]">what&apos;s next.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-[1.7]">
                Need a website, better digital visibility or support with
                AI-informed marketing? Tell us about your business. We&apos;re
                based on the Gold Coast and work with clients Australia-wide.
              </p>
            </div>

            <div className="flex flex-wrap items-center lg:justify-end gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="min-h-[48px] px-6 py-3 rounded-xl bg-gradient-to-r from-[#0866FF] to-[#2563EB] hover:from-[#2563EB] hover:to-[#38BDF8] text-white font-bold text-sm inline-flex items-center justify-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-[#0866FF]/30 cursor-pointer"
              >
                <span>Request a Consultation</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="tel:+61485921955"
                className="min-h-[48px] px-6 py-3 rounded-xl border border-white/30 hover:border-[#38BDF8] bg-white/[0.05] hover:bg-white/[0.12] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                <span>Call 0485 921 955</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
