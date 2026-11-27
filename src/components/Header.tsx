import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  ArrowUpRight,
  Home,
  Layers,
  Cpu,
  TrendingUp,
  ShoppingBag,
  Globe,
  Wrench,
  BookOpen,
  FileText,
  Package,
  Sparkles,
  Code2,
  Briefcase,
  Building2,
  Phone,
  Mail,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { ChineLogo } from './ChineLogo';
import { PageRoute, ServiceCategoryRoute } from '../types';
import {
  SERVICE_MENU_TREE,
  ALL_SUB_SERVICE_ROUTES,
  getSubServiceBySlug,
  getServiceCategoryBySlug,
} from '../data/servicesCatalog';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenEstimator: () => void;
  isDarkMode?: boolean;
}

const CATEGORY_ICONS: Record<ServiceCategoryRoute, React.ElementType> = {
  'service-ai': Cpu,
  'service-software': Code2,
  'service-marketing': TrendingUp,
  'service-ecommerce': ShoppingBag,
  'service-web': Globe,
  'service-support': Wrench,
  'service-industries': Building2,
};

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  onNavigate,
  onOpenEstimator,
  isDarkMode = true,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdownKey, setOpenDropdownKey] = useState<string | null>(null);
  const [expandedMobileKey, setExpandedMobileKey] = useState<string | null>(null);
  const [activeHoverCategory, setActiveHoverCategory] =
    useState<ServiceCategoryRoute>('service-software');

  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdownKey(null);
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdownKey(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openDropdown = (key: string) => {
    clearCloseTimer();
    setOpenDropdownKey(key);
  };

  const scheduleCloseDropdown = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdownKey(null);
    }, 180);
  };

  const handleNavClick = (route: PageRoute) => {
    clearCloseTimer();
    onNavigate(route);
    setMobileMenuOpen(false);
    setOpenDropdownKey(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSectionLink = (sectionId: string) => {
    clearCloseTimer();
    setMobileMenuOpen(false);
    setOpenDropdownKey(null);
    if (currentRoute !== 'home') {
      onNavigate('home');
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Filter categories for Services dropdown (AI Solutions, Web Design, E-commerce, Digital Marketing have dedicated top menu items)
  const servicesMenuCategories = SERVICE_MENU_TREE.filter(
    (c) =>
      c.slug !== 'service-ai' &&
      c.slug !== 'service-marketing' &&
      c.slug !== 'service-ecommerce' &&
      c.slug !== 'service-web'
  );

  // Sync active hover category with currentRoute when navigating to any service in Services menu
  useEffect(() => {
    const sub = getSubServiceBySlug(currentRoute);
    const cat = getServiceCategoryBySlug(currentRoute);
    const targetSlug = sub ? sub.categorySlug : cat ? cat.slug : null;
    if (targetSlug && servicesMenuCategories.some((c) => c.slug === targetSlug)) {
      setActiveHoverCategory(targetSlug);
    }
  }, [currentRoute]);

  const activeCategoryObj =
    servicesMenuCategories.find((c) => c.slug === activeHoverCategory) ||
    servicesMenuCategories[0];

  // Extract catalog categories
  const aiCategory = SERVICE_MENU_TREE.find((c) => c.slug === 'service-ai');
  const softwareCategory = SERVICE_MENU_TREE.find((c) => c.slug === 'service-software');
  const webCategory = SERVICE_MENU_TREE.find((c) => c.slug === 'service-web');
  const ecommerceCategory = SERVICE_MENU_TREE.find((c) => c.slug === 'service-ecommerce');
  const marketingCategory = SERVICE_MENU_TREE.find((c) => c.slug === 'service-marketing');

  // Active route helpers
  const isAiActive =
    currentRoute === 'service-ai' ||
    Boolean(aiCategory?.subServices.some((s) => s.slug === currentRoute));

  const isWebActive =
    currentRoute === 'service-web' ||
    Boolean(webCategory?.subServices.some((s) => s.slug === currentRoute));

  const isEcommerceActive =
    currentRoute === 'service-ecommerce' ||
    Boolean(ecommerceCategory?.subServices.some((s) => s.slug === currentRoute));

  const isMarketingActive =
    currentRoute === 'service-marketing' ||
    Boolean(marketingCategory?.subServices.some((s) => s.slug === currentRoute));

  const isServicesActive =
    currentRoute === 'services' ||
    currentRoute === 'service-software' ||
    currentRoute === 'service-support' ||
    currentRoute === 'service-industries' ||
    Boolean(softwareCategory?.subServices.some((s) => s.slug === currentRoute)) ||
    (!isAiActive &&
      !isWebActive &&
      !isEcommerceActive &&
      !isMarketingActive &&
      (currentRoute.startsWith('service-') ||
        (ALL_SUB_SERVICE_ROUTES as string[]).includes(currentRoute)));

  const headerBgClass =
    isScrolled || openDropdownKey !== null || mobileMenuOpen
      ? 'bg-[#070B14]/94 backdrop-blur-xl border-b border-[#1677FF]/20 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.85)] py-2.5'
      : 'bg-transparent border-b border-white/5 py-3.5';

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${headerBgClass}`}
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between gap-3 2xl:gap-6">
          {/* Zone 1: Official Chine Digital Logo */}
          <div className="shrink-0">
            <ChineLogo variant="compact" onClick={() => handleNavClick('home')} />
          </div>

          {/* Zone 2: Center Navigation (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1.5 2xl:gap-3 text-[12.5px] font-medium text-[#AAB5C8]"
          >
            {/* 1. Home */}
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={`transition-colors cursor-pointer py-1.5 px-2 rounded-lg whitespace-nowrap ${
                currentRoute === 'home'
                  ? 'text-white font-semibold bg-white/5'
                  : 'hover:text-white hover:bg-white/5'
              }`}
            >
              Home
            </button>

            {/* 2. About */}
            <button
              type="button"
              onClick={() => handleNavClick('about')}
              className={`transition-colors cursor-pointer py-1.5 px-2 rounded-lg whitespace-nowrap ${
                currentRoute === 'about'
                  ? 'text-white font-semibold bg-white/5'
                  : 'hover:text-white hover:bg-white/5'
              }`}
            >
              About
            </button>

            {/* 3. AI Solutions (Dropdown) */}
            <div
              className="relative"
              onMouseEnter={() => openDropdown('ai')}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                type="button"
                onClick={() => {
                  clearCloseTimer();
                  setOpenDropdownKey((prev) => (prev === 'ai' ? null : 'ai'));
                }}
                className={`flex items-center gap-1 transition-colors cursor-pointer py-1.5 px-2 rounded-lg whitespace-nowrap ${
                  isAiActive || openDropdownKey === 'ai'
                    ? 'text-[#00D4FF] font-semibold bg-[#1677FF]/15'
                    : 'hover:text-white hover:bg-white/5'
                }`}
                aria-expanded={openDropdownKey === 'ai'}
              >
                <span>AI Solutions</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                    openDropdownKey === 'ai' ? 'rotate-180 text-[#00D4FF]' : 'opacity-60'
                  }`}
                />
              </button>

              {openDropdownKey === 'ai' && (
                <div
                  className="absolute top-full left-0 pt-2 z-50 w-[320px]"
                  onMouseEnter={() => openDropdown('ai')}
                  onMouseLeave={scheduleCloseDropdown}
                >
                  <div className="absolute -top-3 left-0 right-0 h-3 bg-transparent" />
                  <div className="rounded-2xl p-3 bg-[#080E1E]/98 border border-[#1677FF]/35 backdrop-blur-2xl shadow-[0_24px_64px_-12px_rgba(0,0,0,0.95)]">
                    <div className="space-y-1">
                      {aiCategory?.subServices.map((sub) => (
                        <button
                          type="button"
                          key={sub.slug}
                          onClick={() => handleNavClick(sub.slug)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer flex items-center justify-between group ${
                            currentRoute === sub.slug
                              ? 'bg-[#1677FF]/25 text-[#00D4FF] font-semibold'
                              : 'text-[#AAB5C8] hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <span className="truncate">{sub.name}</span>
                          <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-[#00D4FF] transition-opacity shrink-0 ml-1" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 4. Web Design (Dropdown - with PHP FIRST and Landing Page LAST!) */}
            <div
              className="relative"
              onMouseEnter={() => openDropdown('web')}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                type="button"
                onClick={() => {
                  clearCloseTimer();
                  setOpenDropdownKey((prev) => (prev === 'web' ? null : 'web'));
                }}
                className={`flex items-center gap-1 transition-colors cursor-pointer py-1.5 px-2 rounded-lg whitespace-nowrap ${
                  isWebActive || openDropdownKey === 'web'
                    ? 'text-[#00D4FF] font-semibold bg-[#1677FF]/15'
                    : 'hover:text-white hover:bg-white/5'
                }`}
                aria-expanded={openDropdownKey === 'web'}
              >
                <span>Web Design</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                    openDropdownKey === 'web' ? 'rotate-180 text-[#00D4FF]' : 'opacity-60'
                  }`}
                />
              </button>

              {openDropdownKey === 'web' && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 w-[360px]"
                  onMouseEnter={() => openDropdown('web')}
                  onMouseLeave={scheduleCloseDropdown}
                >
                  <div className="absolute -top-3 left-0 right-0 h-3 bg-transparent" />
                  <div className="rounded-2xl p-3 bg-[#080E1E]/98 border border-[#1677FF]/35 backdrop-blur-2xl shadow-[0_24px_64px_-12px_rgba(0,0,0,0.95)]">
                    {/* Ordered Sub-Services: PHP first, Web Design, Web Dev ... Landing Page last */}
                    <div className="space-y-1">
                      {webCategory?.subServices.map((sub, idx) => (
                        <button
                          type="button"
                          key={sub.slug}
                          onClick={() => handleNavClick(sub.slug)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer flex items-center justify-between group ${
                            currentRoute === sub.slug
                              ? 'bg-[#1677FF]/25 text-[#00D4FF] font-semibold'
                              : 'text-[#AAB5C8] hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-mono shrink-0 ${
                                idx === 0
                                  ? 'bg-[#00D4FF]/20 text-[#00D4FF] font-bold border border-[#00D4FF]/40'
                                  : idx === (webCategory.subServices.length - 1)
                                    ? 'bg-purple-500/20 text-purple-300 font-bold border border-purple-500/40'
                                    : 'bg-white/5 text-[#AAB5C8]'
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <span className="truncate">{sub.name}</span>
                          </div>
                          <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-[#00D4FF] transition-opacity shrink-0 ml-1" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 5. E-commerce (Dropdown) */}
            <div
              className="relative"
              onMouseEnter={() => openDropdown('ecommerce')}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                type="button"
                onClick={() => {
                  clearCloseTimer();
                  setOpenDropdownKey((prev) => (prev === 'ecommerce' ? null : 'ecommerce'));
                }}
                className={`flex items-center gap-1 transition-colors cursor-pointer py-1.5 px-2 rounded-lg whitespace-nowrap ${
                  isEcommerceActive || openDropdownKey === 'ecommerce'
                    ? 'text-[#00D4FF] font-semibold bg-[#1677FF]/15'
                    : 'hover:text-white hover:bg-white/5'
                }`}
                aria-expanded={openDropdownKey === 'ecommerce'}
              >
                <span>E-commerce</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                    openDropdownKey === 'ecommerce' ? 'rotate-180 text-[#00D4FF]' : 'opacity-60'
                  }`}
                />
              </button>

              {openDropdownKey === 'ecommerce' && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 w-[320px]"
                  onMouseEnter={() => openDropdown('ecommerce')}
                  onMouseLeave={scheduleCloseDropdown}
                >
                  <div className="absolute -top-3 left-0 right-0 h-3 bg-transparent" />
                  <div className="rounded-2xl p-3 bg-[#080E1E]/98 border border-[#1677FF]/35 backdrop-blur-2xl shadow-[0_24px_64px_-12px_rgba(0,0,0,0.95)]">
                    <div className="space-y-1">
                      {ecommerceCategory?.subServices.map((sub) => (
                        <button
                          type="button"
                          key={sub.slug}
                          onClick={() => handleNavClick(sub.slug)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer flex items-center justify-between group ${
                            currentRoute === sub.slug
                              ? 'bg-[#1677FF]/25 text-[#00D4FF] font-semibold'
                              : 'text-[#AAB5C8] hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <span className="truncate">{sub.name}</span>
                          <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-[#00D4FF] transition-opacity shrink-0 ml-1" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 6. Digital Marketing (Dropdown) */}
            <div
              className="relative"
              onMouseEnter={() => openDropdown('marketing')}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                type="button"
                onClick={() => {
                  clearCloseTimer();
                  setOpenDropdownKey((prev) => (prev === 'marketing' ? null : 'marketing'));
                }}
                className={`flex items-center gap-1 transition-colors cursor-pointer py-1.5 px-2 rounded-lg whitespace-nowrap ${
                  isMarketingActive || openDropdownKey === 'marketing'
                    ? 'text-[#00D4FF] font-semibold bg-[#1677FF]/15'
                    : 'hover:text-white hover:bg-white/5'
                }`}
                aria-expanded={openDropdownKey === 'marketing'}
              >
                <span>Digital Marketing</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                    openDropdownKey === 'marketing' ? 'rotate-180 text-[#00D4FF]' : 'opacity-60'
                  }`}
                />
              </button>

              {openDropdownKey === 'marketing' && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50 w-[340px]"
                  onMouseEnter={() => openDropdown('marketing')}
                  onMouseLeave={scheduleCloseDropdown}
                >
                  <div className="absolute -top-3 left-0 right-0 h-3 bg-transparent" />
                  <div className="rounded-2xl p-3 bg-[#080E1E]/98 border border-[#1677FF]/35 backdrop-blur-2xl shadow-[0_24px_64px_-12px_rgba(0,0,0,0.95)]">
                    <div className="space-y-1">
                      {marketingCategory?.subServices.map((sub) => (
                        <button
                          type="button"
                          key={sub.slug}
                          onClick={() => handleNavClick(sub.slug)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer flex items-center justify-between group ${
                            currentRoute === sub.slug
                              ? 'bg-[#1677FF]/25 text-[#00D4FF] font-semibold'
                              : 'text-[#AAB5C8] hover:text-white hover:bg-white/5'
                          }`}
                        >
                          <span className="truncate">{sub.name}</span>
                          <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 text-[#00D4FF] transition-opacity shrink-0 ml-1" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 7. Services (Old-style interactive full split mega-menu) */}
            <div
              className="static"
              onMouseEnter={() => openDropdown('services')}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                type="button"
                onClick={() => {
                  clearCloseTimer();
                  setOpenDropdownKey((prev) => (prev === 'services' ? null : 'services'));
                }}
                className={`flex items-center gap-1 transition-colors cursor-pointer py-1.5 px-2 rounded-lg whitespace-nowrap ${
                  isServicesActive || openDropdownKey === 'services'
                    ? 'text-[#00D4FF] font-semibold bg-[#1677FF]/15'
                    : 'hover:text-white hover:bg-white/5'
                }`}
                aria-expanded={openDropdownKey === 'services'}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                    openDropdownKey === 'services' ? 'rotate-180 text-[#00D4FF]' : 'opacity-60'
                  }`}
                />
              </button>

              {openDropdownKey === 'services' && (
                <div
                  className="absolute top-full left-3 right-3 sm:left-6 sm:right-6 lg:left-8 lg:right-8 pt-2 z-50"
                  onMouseEnter={() => openDropdown('services')}
                  onMouseLeave={scheduleCloseDropdown}
                >
                  {/* Invisible hover bridge eliminating vertical dead-zone */}
                  <div className="absolute -top-4 left-0 right-0 h-4 bg-transparent" />

                  <div className="rounded-2xl p-6 backdrop-blur-2xl max-h-[calc(100vh-96px)] overflow-y-auto border bg-[#0D1424]/98 border-[#1677FF]/35 shadow-[0_24px_64px_-12px_rgba(0,0,0,0.9)]">
                    {/* Top Bar of Mega Menu */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-white/10">
                      <div className="flex items-center gap-2.5 text-xs">
                        <span className="font-semibold text-[#00D4FF]">
                          Services Directory
                        </span>
                        <span aria-hidden="true" className="opacity-35">
                          ·
                        </span>
                        <span className="text-[#AAB5C8]">
                          {servicesMenuCategories.length} Specialist Categories · {servicesMenuCategories.reduce((acc, c) => acc + c.subServices.length, 0)} Specialist Digital Services
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleNavClick('services')}
                        className="px-3.5 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors bg-[#111C30] hover:bg-[#1677FF] border-[#1677FF]/35 text-[#00D4FF] hover:text-white"
                      >
                        <span>View All Services Hub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Interactive Split Mega Menu: Left Categories | Right Sub-Services Grid */}
                    <div className="grid grid-cols-12 gap-6">
                      <div className="col-span-4 space-y-1.5 border-r pr-5 border-white/10">
                        {servicesMenuCategories.map((cat) => {
                          const Icon = CATEGORY_ICONS[cat.slug];
                          const isHovered = activeHoverCategory === cat.slug;
                          const isCurrent = currentRoute === cat.slug;
                          return (
                            <button
                              type="button"
                              key={cat.slug}
                              onMouseEnter={() => {
                                clearCloseTimer();
                                setActiveHoverCategory(cat.slug);
                              }}
                              onFocus={() => setActiveHoverCategory(cat.slug)}
                              onClick={() => handleNavClick(cat.slug)}
                              className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-all cursor-pointer ${
                                isHovered || isCurrent
                                  ? 'bg-[#1677FF]/18 border border-[#00D4FF]/35 text-white'
                                  : 'hover:bg-white/5 border border-transparent text-[#AAB5C8] hover:text-white'
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div
                                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                                    isHovered || isCurrent
                                      ? 'bg-[#1677FF] text-white'
                                      : 'bg-[#111C30] text-[#00D4FF] border border-white/10'
                                  }`}
                                >
                                  {Icon && <Icon className="w-4 h-4" />}
                                </div>
                                <div className="min-w-0">
                                  <div className="text-xs font-bold truncate text-white">
                                    {cat.title}
                                  </div>
                                  <div className="text-[10px] text-[#AAB5C8]">
                                    {cat.subServices.length} specialized pages
                                  </div>
                                </div>
                              </div>
                              <ChevronRight
                                className={`w-4 h-4 shrink-0 transition-transform ${
                                  isHovered
                                    ? 'text-[#00D4FF] translate-x-0.5'
                                    : 'opacity-40'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>

                      <div className="col-span-8 flex flex-col justify-between space-y-4">
                        <div>
                          <div className="flex items-center justify-between gap-4 mb-3">
                            <div className="min-w-0">
                              <h3 className="text-sm font-bold font-['Outfit'] text-white">
                                {activeCategoryObj.title}
                              </h3>
                              <p className="text-[11px] line-clamp-1 text-[#AAB5C8]">
                                {activeCategoryObj.description}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleNavClick(activeCategoryObj.slug)}
                              className="px-3 py-1.5 rounded-lg border text-[11px] font-semibold shrink-0 cursor-pointer transition-colors bg-[#111C30] hover:bg-[#1677FF] border-[#1677FF]/35 text-[#00D4FF] hover:text-white"
                            >
                              Explore Category →
                            </button>
                          </div>

                          <div className="grid grid-cols-2 xl:grid-cols-3 gap-2.5">
                            {activeCategoryObj.subServices.map((sub) => {
                              const isActiveSub = currentRoute === sub.slug;
                              return (
                                <button
                                  type="button"
                                  key={sub.slug}
                                  onClick={() => handleNavClick(sub.slug)}
                                  className={`p-3 rounded-xl text-left border transition-all cursor-pointer group ${
                                    isActiveSub
                                      ? 'bg-[#1677FF]/22 border-[#00D4FF] text-white'
                                      : 'bg-[#111C30]/80 hover:bg-[#162542] border-white/10 hover:border-[#00D4FF]/45 text-[#AAB5C8] hover:text-white'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-xs font-semibold transition-colors truncate text-white group-hover:text-[#00D4FF]">
                                      {sub.name}
                                    </span>
                                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 shrink-0 text-[#00D4FF]" />
                                  </div>
                                  <div className="text-[10px] line-clamp-1 mt-0.5 text-[#AAB5C8]">
                                    {sub.tagline}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px]">
                          <span className="text-[#AAB5C8]">
                            Need guidance selecting the right digital architecture?
                          </span>

                          <button
                            type="button"
                            onClick={() => {
                              setOpenDropdownKey(null);
                              onOpenEstimator();
                            }}
                            className="font-semibold cursor-pointer text-[#00D4FF] hover:text-white transition-colors"
                          >
                            Launch Scope Estimator →
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 8. Portfolio */}
            <button
              type="button"
              onClick={() => handleNavClick('portfolio')}
              className={`transition-colors cursor-pointer py-1.5 px-2 rounded-lg whitespace-nowrap ${
                currentRoute === 'portfolio'
                  ? 'text-white font-semibold bg-white/5'
                  : 'hover:text-white hover:bg-white/5'
              }`}
            >
              Portfolio
            </button>

            {/* 9. Case Studies */}
            <button
              type="button"
              onClick={() => handleNavClick('case-studies')}
              className={`transition-colors cursor-pointer py-1.5 px-2 rounded-lg whitespace-nowrap ${
                currentRoute === 'case-studies'
                  ? 'text-white font-semibold bg-white/5'
                  : 'hover:text-white hover:bg-white/5'
              }`}
            >
              Case Studies
            </button>

            {/* 10. Blog */}
            <button
              type="button"
              onClick={() => handleSectionLink('insights-section')}
              className="transition-colors cursor-pointer py-1.5 px-2 rounded-lg whitespace-nowrap hover:text-white hover:bg-white/5"
            >
              Blog
            </button>

            {/* 11. Contact */}
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={`transition-colors cursor-pointer py-1.5 px-2 rounded-lg whitespace-nowrap ${
                currentRoute === 'contact'
                  ? 'text-white font-semibold bg-white/5'
                  : 'hover:text-white hover:bg-white/5'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: Right Primary Gradient CTA ("Let's Talk") */}
          <div className="hidden xl:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleSectionLink('contact-section')}
              className="chine-btn-primary px-4 py-2 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>

          {/* Mobile Menu Hamburger Trigger */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => handleSectionLink('contact-section')}
              className="chine-btn-primary px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap cursor-pointer"
            >
              Let&apos;s Talk
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center cursor-pointer text-[#AAB5C8] hover:text-white bg-[#111C30]"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* =========================================================================
            MOBILE NAVIGATION DRAWER (Responsive with Clean Accordions)
           ========================================================================= */}
        {mobileMenuOpen && (
          <div className="xl:hidden mt-3 pt-3 pb-5 border border-[#38BDF8]/30 rounded-2xl p-4 shadow-2xl space-y-2 max-h-[82vh] overflow-y-auto bg-[#070C1D]">
            <div className="space-y-1 text-xs">
              {/* Home */}
              <button
                type="button"
                onClick={() => handleNavClick('home')}
                className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-2 cursor-pointer ${
                  currentRoute === 'home'
                    ? 'bg-[#1677FF]/20 text-[#00D4FF] font-semibold'
                    : 'text-white hover:bg-white/5'
                }`}
              >
                <Home className="w-4 h-4 text-[#00D4FF]" />
                <span>Home</span>
              </button>

              {/* About */}
              <button
                type="button"
                onClick={() => handleNavClick('about')}
                className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-2 cursor-pointer ${
                  currentRoute === 'about'
                    ? 'bg-[#1677FF]/20 text-[#00D4FF] font-semibold'
                    : 'text-white hover:bg-white/5'
                }`}
              >
                <FileText className="w-4 h-4 text-[#00D4FF]" />
                <span>About</span>
              </button>

              {/* Mobile Accordion: AI Solutions */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setExpandedMobileKey(expandedMobileKey === 'ai' ? null : 'ai')
                  }
                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between cursor-pointer font-semibold ${
                    expandedMobileKey === 'ai' || isAiActive
                      ? 'bg-white/5 text-[#38BDF8]'
                      : 'text-white hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-[#00D4FF]" />
                    <span>AI Solutions</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedMobileKey === 'ai' ? 'rotate-180 text-[#00D4FF]' : 'opacity-60'
                    }`}
                  />
                </button>
                {expandedMobileKey === 'ai' && (
                  <div className="pl-6 py-1 space-y-1 border-l border-[#00D4FF]/30 ml-4">
                    {aiCategory?.subServices.map((sub) => (
                      <button
                        type="button"
                        key={sub.slug}
                        onClick={() => handleNavClick(sub.slug)}
                        className={`w-full text-left px-2 py-1 rounded text-[11px] cursor-pointer block truncate ${
                          currentRoute === sub.slug
                            ? 'text-[#00D4FF] font-semibold'
                            : 'text-[#AAB5C8] hover:text-white'
                        }`}
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Accordion: Web Design (PHP first, Landing Page last!) */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setExpandedMobileKey(expandedMobileKey === 'web' ? null : 'web')
                  }
                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between cursor-pointer font-semibold ${
                    expandedMobileKey === 'web' || isWebActive
                      ? 'bg-white/5 text-[#38BDF8]'
                      : 'text-white hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#00D4FF]" />
                    <span>Web Design</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedMobileKey === 'web' ? 'rotate-180 text-[#00D4FF]' : 'opacity-60'
                    }`}
                  />
                </button>
                {expandedMobileKey === 'web' && (
                  <div className="pl-6 py-1 space-y-1 border-l border-[#00D4FF]/30 ml-4">
                    {webCategory?.subServices.map((sub) => (
                      <button
                        type="button"
                        key={sub.slug}
                        onClick={() => handleNavClick(sub.slug)}
                        className={`w-full text-left px-2 py-1 rounded text-[11px] cursor-pointer block truncate ${
                          currentRoute === sub.slug
                            ? 'text-[#00D4FF] font-semibold'
                            : 'text-[#AAB5C8] hover:text-white'
                        }`}
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Accordion: E-commerce */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setExpandedMobileKey(expandedMobileKey === 'ecommerce' ? null : 'ecommerce')
                  }
                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between cursor-pointer font-semibold ${
                    expandedMobileKey === 'ecommerce' || isEcommerceActive
                      ? 'bg-white/5 text-[#38BDF8]'
                      : 'text-white hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-[#00D4FF]" />
                    <span>E-commerce</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedMobileKey === 'ecommerce' ? 'rotate-180 text-[#00D4FF]' : 'opacity-60'
                    }`}
                  />
                </button>
                {expandedMobileKey === 'ecommerce' && (
                  <div className="pl-6 py-1 space-y-1 border-l border-[#00D4FF]/30 ml-4">
                    {ecommerceCategory?.subServices.map((sub) => (
                      <button
                        type="button"
                        key={sub.slug}
                        onClick={() => handleNavClick(sub.slug)}
                        className={`w-full text-left px-2 py-1 rounded text-[11px] cursor-pointer block truncate ${
                          currentRoute === sub.slug
                            ? 'text-[#00D4FF] font-semibold'
                            : 'text-[#AAB5C8] hover:text-white'
                        }`}
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Accordion: Digital Marketing */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setExpandedMobileKey(expandedMobileKey === 'marketing' ? null : 'marketing')
                  }
                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between cursor-pointer font-semibold ${
                    expandedMobileKey === 'marketing' || isMarketingActive
                      ? 'bg-white/5 text-[#38BDF8]'
                      : 'text-white hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#00D4FF]" />
                    <span>Digital Marketing</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedMobileKey === 'marketing' ? 'rotate-180 text-[#00D4FF]' : 'opacity-60'
                    }`}
                  />
                </button>
                {expandedMobileKey === 'marketing' && (
                  <div className="pl-6 py-1 space-y-1 border-l border-[#00D4FF]/30 ml-4">
                    {marketingCategory?.subServices.map((sub) => (
                      <button
                        type="button"
                        key={sub.slug}
                        onClick={() => handleNavClick(sub.slug)}
                        className={`w-full text-left px-2 py-1 rounded text-[11px] cursor-pointer block truncate ${
                          currentRoute === sub.slug
                            ? 'text-[#00D4FF] font-semibold'
                            : 'text-[#AAB5C8] hover:text-white'
                        }`}
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Accordion: Services Directory */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setExpandedMobileKey(expandedMobileKey === 'services' ? null : 'services')
                  }
                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between cursor-pointer font-semibold ${
                    expandedMobileKey === 'services' || isServicesActive
                      ? 'bg-white/5 text-[#38BDF8]'
                      : 'text-white hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#00D4FF]" />
                    <span>All Services Directory</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      expandedMobileKey === 'services' ? 'rotate-180 text-[#00D4FF]' : 'opacity-60'
                    }`}
                  />
                </button>
                {expandedMobileKey === 'services' && (
                  <div className="pl-6 py-1 space-y-2 border-l border-[#00D4FF]/30 ml-4">
                    <button
                      type="button"
                      onClick={() => handleNavClick('services')}
                      className="w-full text-left px-2 py-1 text-[11px] font-semibold text-[#00D4FF] flex items-center justify-between cursor-pointer"
                    >
                      <span>View All Services Hub</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                    {servicesMenuCategories.map((cat) => (
                      <div key={cat.slug} className="space-y-1">
                        <button
                          type="button"
                          onClick={() => handleNavClick(cat.slug)}
                          className="w-full text-left px-2 py-1 text-[11px] font-bold text-white hover:text-[#00D4FF] flex items-center justify-between cursor-pointer"
                        >
                          <span>{cat.title}</span>
                          <ArrowUpRight className="w-3 h-3 opacity-60" />
                        </button>
                        <div className="pl-2 space-y-0.5">
                          {cat.subServices.map((sub) => (
                            <button
                              type="button"
                              key={sub.slug}
                              onClick={() => handleNavClick(sub.slug)}
                              className={`w-full text-left px-2 py-0.5 rounded text-[10.5px] cursor-pointer block truncate ${
                                currentRoute === sub.slug
                                  ? 'text-[#00D4FF] font-semibold'
                                  : 'text-[#AAB5C8] hover:text-white'
                              }`}
                            >
                              {sub.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Portfolio */}
              <button
                type="button"
                onClick={() => handleNavClick('portfolio')}
                className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-2 cursor-pointer ${
                  currentRoute === 'portfolio'
                    ? 'bg-[#1677FF]/20 text-[#00D4FF] font-semibold'
                    : 'text-white hover:bg-white/5'
                }`}
              >
                <Package className="w-4 h-4 text-[#00D4FF]" />
                <span>Portfolio</span>
              </button>

              {/* Case Studies */}
              <button
                type="button"
                onClick={() => handleNavClick('case-studies')}
                className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-2 cursor-pointer ${
                  currentRoute === 'case-studies'
                    ? 'bg-[#1677FF]/20 text-[#00D4FF] font-semibold'
                    : 'text-white hover:bg-white/5'
                }`}
              >
                <BookOpen className="w-4 h-4 text-[#00D4FF]" />
                <span>Case Studies</span>
              </button>

              {/* Blog */}
              <button
                type="button"
                onClick={() => handleSectionLink('insights-section')}
                className="w-full text-left px-3 py-2 rounded-lg flex items-center gap-2 cursor-pointer text-white hover:bg-white/5"
              >
                <Briefcase className="w-4 h-4 text-[#00D4FF]" />
                <span>Blog</span>
              </button>

              {/* Contact */}
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-2 cursor-pointer ${
                  currentRoute === 'contact'
                    ? 'bg-[#1677FF]/20 text-[#00D4FF] font-semibold'
                    : 'text-white hover:bg-white/5'
                }`}
              >
                <Mail className="w-4 h-4 text-[#00D4FF]" />
                <span>Contact</span>
              </button>
            </div>

            {/* Bottom Modal CTA */}
            <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEstimator();
                }}
                className="w-full py-2.5 text-center text-xs font-semibold rounded-xl border text-[#00D4FF] bg-[#0D1424] border-[#00D4FF]/30 cursor-pointer"
              >
                Calculate Project Scope
              </button>
              <button
                type="button"
                onClick={() => handleSectionLink('contact-section')}
                className="chine-btn-primary w-full py-2.5 text-center text-xs font-semibold text-white rounded-xl cursor-pointer"
              >
                Let&apos;s Talk
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
