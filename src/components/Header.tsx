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
  Phone,
  Mail,
  Moon,
  Sun,
  FileText,
  Package,
  Sparkles,
  Code2,
  Briefcase,
  Building2,
} from 'lucide-react';
import { ChineLogo } from './ChineLogo';
import { PageRoute, ServiceCategoryRoute } from '../types';
import { BRAND_INFO } from '../data/chineContent';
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
  onToggleTheme?: () => void;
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
  onToggleTheme,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [activeHoverCategory, setActiveHoverCategory] =
    useState<ServiceCategoryRoute>('service-ai');
  const [expandedMobileCategory, setExpandedMobileCategory] = useState<string | null>(
    null
  );

  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync active mega-menu & mobile accordion category to the active route
  useEffect(() => {
    const sub = getSubServiceBySlug(currentRoute);
    const cat = getServiceCategoryBySlug(currentRoute);
    if (sub) {
      setActiveHoverCategory(sub.categorySlug);
      setExpandedMobileCategory(sub.categorySlug);
    } else if (cat) {
      setActiveHoverCategory(cat.slug);
      setExpandedMobileCategory(cat.slug);
    }
  }, [currentRoute]);

  // Close Mega Menu on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setServicesDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesDropdownOpen(false);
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

  const openServicesMenu = () => {
    clearCloseTimer();
    setServicesDropdownOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 180);
  };

  const isServicesRouteActive =
    currentRoute === 'services' ||
    currentRoute.startsWith('service-') ||
    (ALL_SUB_SERVICE_ROUTES as string[]).includes(currentRoute);

  const handleNavClick = (route: PageRoute) => {
    clearCloseTimer();
    onNavigate(route);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeCategoryObj =
    SERVICE_MENU_TREE.find((c) => c.slug === activeHoverCategory) ||
    SERVICE_MENU_TREE[0];

  const handleSectionLink = (sectionId: string) => {
    clearCloseTimer();
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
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

  const headerBgClass = isDarkMode
    ? isScrolled || servicesDropdownOpen || mobileMenuOpen
      ? 'bg-[#070B14]/92 backdrop-blur-xl border-b border-[#1677FF]/20 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.85)] py-3'
      : 'bg-transparent border-b border-white/5 py-4'
    : isScrolled || servicesDropdownOpen || mobileMenuOpen
      ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-lg py-3'
      : 'bg-white/85 backdrop-blur-md py-4 border-b border-slate-200/70';

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${headerBgClass}`}
    >
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between gap-4 xl:gap-8">
          {/* Zone 1: Official Original Chine Digital Logo */}
          <div className="shrink-0">
            <ChineLogo
              variant="compact"
              onClick={() => handleNavClick('home')}
            />
          </div>

          {/* Zone 2: Center Navigation */}
          <nav
            aria-label="Primary navigation"
            className={`hidden lg:flex items-center gap-6 xl:gap-8 text-[13px] font-medium ${
              isDarkMode ? 'text-[#AAB5C8]' : 'text-slate-600'
            }`}
          >
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={`transition-colors cursor-pointer py-2 whitespace-nowrap ${
                currentRoute === 'home'
                  ? isDarkMode
                    ? 'text-white font-semibold'
                    : 'text-[#1677FF] font-semibold'
                  : isDarkMode
                    ? 'hover:text-white'
                    : 'hover:text-[#1677FF]'
              }`}
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('about')}
              className={`transition-colors cursor-pointer py-2 whitespace-nowrap ${
                currentRoute === 'about'
                  ? isDarkMode
                    ? 'text-white font-semibold'
                    : 'text-[#1677FF] font-semibold'
                  : isDarkMode
                    ? 'hover:text-white'
                    : 'hover:text-[#1677FF]'
              }`}
            >
              About
            </button>

            {/* Services Mega Menu Trigger */}
            <div
              className="static"
              onMouseEnter={openServicesMenu}
              onMouseLeave={scheduleCloseServicesMenu}
            >
              <button
                type="button"
                onClick={() => {
                  clearCloseTimer();
                  setServicesDropdownOpen((prev) => !prev);
                }}
                className={`flex items-center gap-1 transition-colors cursor-pointer py-2 whitespace-nowrap ${
                  isServicesRouteActive || servicesDropdownOpen
                    ? isDarkMode
                      ? 'text-[#00D4FF] font-semibold'
                      : 'text-[#1677FF] font-semibold'
                    : isDarkMode
                      ? 'hover:text-white'
                      : 'hover:text-[#1677FF]'
                }`}
                aria-expanded={servicesDropdownOpen}
                aria-haspopup="true"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                    servicesDropdownOpen
                      ? isDarkMode
                        ? 'rotate-180 text-[#00D4FF]'
                        : 'rotate-180 text-[#1677FF]'
                      : ''
                  }`}
                />
              </button>

              {servicesDropdownOpen && (
                <div
                  className="absolute top-full left-3 right-3 sm:left-6 sm:right-6 lg:left-8 lg:right-8 pt-2 z-50"
                  onMouseEnter={openServicesMenu}
                  onMouseLeave={scheduleCloseServicesMenu}
                >
                  {/* Invisible hover bridge eliminating any vertical dead-zone */}
                  <div className="absolute -top-6 left-0 right-0 h-6 bg-transparent" />

                  <div
                    className={`rounded-2xl p-6 backdrop-blur-2xl max-h-[calc(100vh-96px)] overflow-y-auto border ${
                      isDarkMode
                        ? 'bg-[#0D1424]/98 border-[#1677FF]/35 shadow-[0_24px_64px_-12px_rgba(0,0,0,0.9)]'
                        : 'bg-white border-slate-200 shadow-[0_24px_64px_-12px_rgba(15,23,42,0.18)]'
                    }`}
                  >
                    {/* Top Bar of Mega Menu */}
                    <div
                      className={`flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b ${
                        isDarkMode ? 'border-white/10' : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 text-xs">
                        <span
                          className={`font-semibold ${
                            isDarkMode ? 'text-[#00D4FF]' : 'text-[#1677FF]'
                          }`}
                        >
                          Services Directory
                        </span>
                        <span aria-hidden="true" className="opacity-35">
                          ·
                        </span>
                        <span
                          className={
                            isDarkMode ? 'text-[#AAB5C8]' : 'text-slate-600'
                          }
                        >
                          {SERVICE_MENU_TREE.length} Core Categories · {ALL_SUB_SERVICE_ROUTES.length} Specialist Digital Services
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleNavClick('services')}
                        className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                          isDarkMode
                            ? 'bg-[#111C30] hover:bg-[#1677FF] border-[#1677FF]/35 text-[#00D4FF] hover:text-white'
                            : 'bg-blue-50 hover:bg-[#1677FF] border-blue-200 text-[#1677FF] hover:text-white'
                        }`}
                      >
                        <span>View All Services Hub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Interactive Split Mega Menu: Left Categories | Right Sub-Services Grid */}
                    <div className="grid grid-cols-12 gap-6">
                      <div
                        className={`col-span-4 space-y-1.5 border-r pr-5 ${
                          isDarkMode ? 'border-white/10' : 'border-slate-200'
                        }`}
                      >
                        {SERVICE_MENU_TREE.map((cat) => {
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
                                  ? isDarkMode
                                    ? 'bg-[#1677FF]/18 border border-[#00D4FF]/35 text-white'
                                    : 'bg-blue-50 border border-blue-300 text-slate-900'
                                  : isDarkMode
                                    ? 'hover:bg-white/5 border border-transparent text-[#AAB5C8] hover:text-white'
                                    : 'hover:bg-slate-50 border border-transparent text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div
                                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                                    isHovered || isCurrent
                                      ? 'bg-[#1677FF] text-white'
                                      : isDarkMode
                                        ? 'bg-[#111C30] text-[#00D4FF] border border-white/10'
                                        : 'bg-slate-100 text-[#1677FF] border border-slate-200'
                                  }`}
                                >
                                  <Icon className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                  <div
                                    className={`text-xs font-bold truncate ${
                                      isDarkMode ? 'text-white' : 'text-slate-900'
                                    }`}
                                  >
                                    {cat.title}
                                  </div>
                                  <div
                                    className={`text-[10px] ${
                                      isDarkMode ? 'text-[#AAB5C8]' : 'text-slate-500'
                                    }`}
                                  >
                                    {cat.subServices.length} specialized pages
                                  </div>
                                </div>
                              </div>
                              <ChevronRight
                                className={`w-4 h-4 shrink-0 transition-transform ${
                                  isHovered
                                    ? isDarkMode
                                      ? 'text-[#00D4FF] translate-x-0.5'
                                      : 'text-[#1677FF] translate-x-0.5'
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
                              <h3
                                className={`text-sm font-bold font-['Outfit'] ${
                                  isDarkMode ? 'text-white' : 'text-slate-900'
                                }`}
                              >
                                {activeCategoryObj.title}
                              </h3>
                              <p
                                className={`text-[11px] line-clamp-1 ${
                                  isDarkMode ? 'text-[#AAB5C8]' : 'text-slate-600'
                                }`}
                              >
                                {activeCategoryObj.description}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleNavClick(activeCategoryObj.slug)}
                              className={`px-3 py-1.5 rounded-lg border text-[11px] font-semibold shrink-0 cursor-pointer transition-colors ${
                                isDarkMode
                                  ? 'bg-[#111C30] hover:bg-[#1677FF] border-[#1677FF]/35 text-[#00D4FF] hover:text-white'
                                  : 'bg-blue-50 hover:bg-[#1677FF] border-blue-200 text-[#1677FF] hover:text-white'
                              }`}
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
                                      ? isDarkMode
                                        ? 'bg-[#1677FF]/22 border-[#00D4FF] text-white'
                                        : 'bg-blue-50 border-[#1677FF] text-slate-900'
                                      : isDarkMode
                                        ? 'bg-[#111C30]/80 hover:bg-[#162542] border-white/10 hover:border-[#00D4FF]/45 text-[#AAB5C8] hover:text-white'
                                        : 'bg-slate-50 hover:bg-blue-50/70 border-slate-200 hover:border-[#1677FF]/50 text-slate-600 hover:text-slate-900'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span
                                      className={`text-xs font-semibold transition-colors truncate ${
                                        isDarkMode
                                          ? 'text-white group-hover:text-[#00D4FF]'
                                          : 'text-slate-900 group-hover:text-[#1677FF]'
                                      }`}
                                    >
                                      {sub.name}
                                    </span>
                                    <ArrowUpRight
                                      className={`w-3.5 h-3.5 opacity-70 group-hover:opacity-100 shrink-0 ${
                                        isDarkMode ? 'text-[#00D4FF]' : 'text-[#1677FF]'
                                      }`}
                                    />
                                  </div>
                                  <div
                                    className={`text-[10px] line-clamp-1 mt-0.5 ${
                                      isDarkMode ? 'text-[#AAB5C8]' : 'text-slate-500'
                                    }`}
                                  >
                                    {sub.tagline}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div
                          className={`pt-3 border-t flex flex-wrap items-center justify-between gap-3 text-[11px] ${
                            isDarkMode ? 'border-white/10' : 'border-slate-200'
                          }`}
                        >
                          <span
                            className={
                              isDarkMode ? 'text-[#AAB5C8]' : 'text-slate-600'
                            }
                          >
                            Need guidance selecting the right digital architecture?
                          </span>

                          <button
                            type="button"
                            onClick={() => {
                              setServicesDropdownOpen(false);
                              onOpenEstimator();
                            }}
                            className={`font-semibold cursor-pointer ${
                              isDarkMode
                                ? 'text-[#00D4FF] hover:text-white'
                                : 'text-[#1677FF] hover:text-blue-800'
                            }`}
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

            <button
              type="button"
              onClick={() => handleSectionLink('solutions-section')}
              className={`transition-colors cursor-pointer py-2 whitespace-nowrap ${
                isDarkMode ? 'hover:text-white' : 'hover:text-[#1677FF]'
              }`}
            >
              Solutions
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('portfolio')}
              className={`transition-colors cursor-pointer py-2 whitespace-nowrap ${
                currentRoute === 'portfolio'
                  ? isDarkMode
                    ? 'text-white font-semibold'
                    : 'text-[#1677FF] font-semibold'
                  : isDarkMode
                    ? 'hover:text-white'
                    : 'hover:text-[#1677FF]'
              }`}
            >
              Portfolio
            </button>

            <button
              type="button"
              onClick={() => handleSectionLink('insights-section')}
              className={`transition-colors cursor-pointer py-2 whitespace-nowrap ${
                currentRoute === 'case-studies'
                  ? isDarkMode
                    ? 'text-white font-semibold'
                    : 'text-[#1677FF] font-semibold'
                  : isDarkMode
                    ? 'hover:text-white'
                    : 'hover:text-[#1677FF]'
              }`}
            >
              Blog
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={`transition-colors cursor-pointer py-2 whitespace-nowrap ${
                currentRoute === 'contact'
                  ? isDarkMode
                    ? 'text-white font-semibold'
                    : 'text-[#1677FF] font-semibold'
                  : isDarkMode
                    ? 'hover:text-white'
                    : 'hover:text-[#1677FF]'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Zone 3: Right Primary Gradient CTA ("Let's Talk") + Compact Theme Switch */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                  isDarkMode
                    ? 'bg-[#111C30]/80 border-white/10 text-[#AAB5C8] hover:text-white hover:border-[#00D4FF]/50'
                    : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-[#1677FF]'
                }`}
              >
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            )}

            <button
              type="button"
              onClick={() => handleSectionLink('contact-section')}
              className="chine-btn-primary px-5 py-2.5 text-[13px] font-semibold rounded-lg inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                  isDarkMode
                    ? 'bg-[#111C30] border-white/10 text-[#00D4FF]'
                    : 'bg-slate-100 border-slate-200 text-slate-700'
                }`}
                aria-label="Toggle color theme"
              >
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => handleSectionLink('contact-section')}
              className="chine-btn-primary px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap cursor-pointer"
            >
              Let&apos;s Talk
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`w-10 h-10 rounded-lg border flex items-center justify-center cursor-pointer ${
                isDarkMode
                  ? 'text-[#AAB5C8] hover:text-white bg-[#111C30] border-white/10'
                  : 'text-slate-700 hover:text-slate-900 bg-slate-100 border-slate-200'
              }`}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer with Full Accordion Services + White/Dark Switch */}
        {mobileMenuOpen && (
          <div
            className={`lg:hidden mt-3 pt-3 pb-5 border rounded-2xl p-4 shadow-2xl space-y-3 max-h-[82vh] overflow-y-auto ${
              isDarkMode
                ? 'border-[#38BDF8]/30 bg-[#070C1D]'
                : 'border-slate-200 bg-white'
            }`}
          >
            {/* White / Dark Mode Switch inside Mobile Menu */}
            {onToggleTheme && (
              <div
                className={`flex items-center justify-between p-2.5 rounded-xl border ${
                  isDarkMode
                    ? 'bg-[#0D162C] border-white/10'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <span
                  className={`text-xs font-semibold ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  Theme Mode
                </span>
                <div
                  className={`inline-flex items-center p-1 rounded-lg border ${
                    isDarkMode
                      ? 'bg-[#060A17] border-white/10'
                      : 'bg-slate-200/70 border-slate-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (isDarkMode) onToggleTheme();
                    }}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1 cursor-pointer ${
                      !isDarkMode
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-[#8E9EB5]'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5 text-amber-500" />
                    <span>White Mode</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!isDarkMode) onToggleTheme();
                    }}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1 cursor-pointer ${
                      isDarkMode
                        ? 'bg-[#0866FF] text-white shadow-sm'
                        : 'text-slate-600'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                    <span>Dark Mode</span>
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-1 text-xs">
              <button
                type="button"
                onClick={() => handleNavClick('home')}
                className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer ${
                  currentRoute === 'home'
                    ? isDarkMode
                      ? 'bg-[#1677FF]/20 text-[#00D4FF] font-semibold'
                      : 'bg-blue-50 text-[#1677FF] font-semibold'
                    : isDarkMode
                      ? 'text-white hover:bg-white/5'
                      : 'text-slate-800 hover:bg-slate-100'
                }`}
              >
                <Home className="w-4 h-4 text-[#00D4FF]" />
                <span>Home</span>
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('about')}
                className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer ${
                  currentRoute === 'about'
                    ? isDarkMode
                      ? 'bg-[#1677FF]/20 text-[#00D4FF] font-semibold'
                      : 'bg-blue-50 text-[#1677FF] font-semibold'
                    : isDarkMode
                      ? 'text-white hover:bg-white/5'
                      : 'text-slate-800 hover:bg-slate-100'
                }`}
              >
                <FileText className="w-4 h-4 text-[#00D4FF]" />
                <span>About</span>
              </button>

              {/* Mobile Our Services Directory */}
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => handleNavClick('services')}
                  className={`w-full text-left px-3 py-2.5 font-semibold rounded-lg flex items-center justify-between cursor-pointer ${
                    isDarkMode
                      ? 'text-[#38BDF8] hover:bg-white/5'
                      : 'text-[#0866FF] hover:bg-blue-50'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    <span>Our Services (All {SERVICE_MENU_TREE.length} Categories)</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <div className="pl-2 space-y-1 border-l border-[#38BDF8]/25 ml-4">
                  {SERVICE_MENU_TREE.map((cat) => {
                    const Icon = CATEGORY_ICONS[cat.slug];
                    const isExpanded = expandedMobileCategory === cat.slug;
                    return (
                      <div key={cat.slug} className="space-y-1">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedMobileCategory(isExpanded ? null : cat.slug)
                          }
                          className={`w-full text-left px-2.5 py-2 rounded-lg flex items-center justify-between gap-2 font-semibold cursor-pointer ${
                            isExpanded || currentRoute === cat.slug
                              ? isDarkMode
                                ? 'bg-white/5 text-[#38BDF8]'
                                : 'bg-blue-50 text-[#0866FF]'
                              : isDarkMode
                                ? 'text-white hover:bg-white/5'
                                : 'text-slate-800 hover:bg-slate-100'
                          }`}
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <Icon
                              className={`w-3.5 h-3.5 shrink-0 ${
                                isDarkMode ? 'text-[#38BDF8]' : 'text-[#0866FF]'
                              }`}
                            />
                            <span className="truncate">{cat.title}</span>
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform ${
                              isExpanded
                                ? isDarkMode
                                  ? 'rotate-180 text-[#38BDF8]'
                                  : 'rotate-180 text-[#0866FF]'
                                : 'opacity-60'
                            }`}
                          />
                        </button>

                        {isExpanded && (
                          <div className="pl-6 pb-2 space-y-1">
                            <button
                              type="button"
                              onClick={() => handleNavClick(cat.slug)}
                              className={`w-full text-left px-2.5 py-1.5 rounded-md text-[11px] font-semibold flex items-center justify-between cursor-pointer ${
                                isDarkMode
                                  ? 'text-[#38BDF8] hover:bg-white/5'
                                  : 'text-[#0866FF] hover:bg-blue-50'
                              }`}
                            >
                              <span>All {cat.title}</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </button>
                            {cat.subServices.map((sub) => (
                              <button
                                type="button"
                                key={sub.slug}
                                onClick={() => handleNavClick(sub.slug)}
                                className={`w-full text-left px-2.5 py-1.5 rounded-md text-[11px] transition-colors cursor-pointer ${
                                  currentRoute === sub.slug
                                    ? isDarkMode
                                      ? 'bg-[#0866FF]/20 text-[#38BDF8] font-semibold'
                                      : 'bg-blue-50 text-[#0866FF] font-semibold'
                                    : isDarkMode
                                      ? 'text-[#8E9EB5] hover:text-white hover:bg-white/5'
                                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                                }`}
                              >
                                {sub.name}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleSectionLink('solutions-section')}
                className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer ${
                  isDarkMode
                    ? 'text-white hover:bg-white/5'
                    : 'text-slate-800 hover:bg-slate-100'
                }`}
              >
                <Cpu className="w-4 h-4 text-[#00D4FF]" />
                <span>Solutions</span>
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('portfolio')}
                className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer ${
                  currentRoute === 'portfolio'
                    ? isDarkMode
                      ? 'bg-[#1677FF]/20 text-[#00D4FF] font-semibold'
                      : 'bg-blue-50 text-[#1677FF] font-semibold'
                    : isDarkMode
                      ? 'text-white hover:bg-white/5'
                      : 'text-slate-800 hover:bg-slate-100'
                }`}
              >
                <Package className="w-4 h-4 text-[#00D4FF]" />
                <span>Portfolio</span>
              </button>

              <button
                type="button"
                onClick={() => handleSectionLink('insights-section')}
                className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer ${
                  isDarkMode
                    ? 'text-white hover:bg-white/5'
                    : 'text-slate-800 hover:bg-slate-100'
                }`}
              >
                <Briefcase className="w-4 h-4 text-[#00D4FF]" />
                <span>Blog</span>
              </button>

              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer ${
                  currentRoute === 'contact'
                    ? isDarkMode
                      ? 'bg-[#1677FF]/20 text-[#00D4FF] font-semibold'
                      : 'bg-blue-50 text-[#1677FF] font-semibold'
                    : isDarkMode
                      ? 'text-white hover:bg-white/5'
                      : 'text-slate-800 hover:bg-slate-100'
                }`}
              >
                <Mail className="w-4 h-4 text-[#00D4FF]" />
                <span>Contact</span>
              </button>
            </div>

            <div
              className={`pt-2 border-t flex flex-col gap-2 ${
                isDarkMode ? 'border-white/10' : 'border-slate-200'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEstimator();
                }}
                className={`w-full py-2.5 text-center text-xs font-semibold rounded-xl border cursor-pointer ${
                  isDarkMode
                    ? 'text-[#00D4FF] bg-[#0D1424] border-[#00D4FF]/30'
                    : 'text-[#1677FF] bg-blue-50 border-blue-200'
                }`}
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
