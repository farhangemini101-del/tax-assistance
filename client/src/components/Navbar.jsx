import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Mail,
  Phone,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Search,
  ShieldCheck,
  FileText,
  Calculator,
  Globe,
  BookOpen,
  Building2,
  Briefcase,
  Scale,
  Users,
  CheckCircle2,
  ArrowRight,
  Landmark,
  FileSpreadsheet,
  Award,
  Sparkles,
  TrendingUp
} from 'lucide-react';

// Complete RHA Advisory & Co. Services Mega-Menu Data (matching rrh.com.bd 3-column mega menu structure)
const SERVICE_CATEGORIES = [
  {
    id: 'audit-assurance',
    label: 'Audit and Assurance',
    heading: 'Audit & Assurance',
    path: '/services/audit-assurance',
    featuredImage: '/home/service-audit.webp',
    featuredCaption: 'We help clients obtain statutory audit reports from chartered accountancy firms.',
    items: [
      { label: 'Statutory Audit Report Support', path: '/services/audit-assurance', icon: ShieldCheck },
      { label: 'Certification Support', path: '/services/taxation', icon: Award },
      { label: 'Internal Control & Compliance Review', path: '/services/audit-assurance', icon: CheckCircle2 },
      { label: 'Special Audit Support', path: '/services/audit-assurance', icon: FileText },
      { label: 'Review Engagement', path: '/services/audit-assurance', icon: BookOpen },
      { label: 'Asset & Inventory Verification', path: '/services/audit-assurance', icon: Landmark }
    ]
  },
  {
    id: 'taxation',
    label: 'Tax',
    heading: 'Tax',
    path: '/services/taxation',
    featuredImage: '/home/service-tax.webp',
    featuredCaption: 'Bangladesh, U.S. and UK tax returns, planning and VAT filing.',
    items: [
      { label: 'Corporate Tax Services', path: '/services/taxation', icon: Calculator },
      { label: 'Tax Advisory', path: '/services/taxation', icon: Users },
      { label: 'Transfer Pricing Services', path: '/services/taxation', icon: Scale },
      { label: 'VAT Services', path: '/services/taxation', icon: FileSpreadsheet },
      { label: 'U.S. Corporation Income Tax Return', path: '/services/taxation', icon: Globe },
      { label: 'Corporation Tax Returns - CT 600 Return', path: '/services/taxation', icon: Globe }
    ]
  },
  {
    id: 'consulting',
    label: 'Advisory',
    heading: 'Advisory Services',
    path: '/services/consulting',
    featuredImage: '/home/service-consulting.webp',
    featuredCaption: 'Practical advice for better controlled, better run businesses.',
    items: [
      { label: 'Risk Consulting', path: '/services/audit-assurance', icon: ShieldCheck },
      { label: 'Due Diligence & Valuation', path: '/services/consulting', icon: Scale },
      { label: 'Internal Control and Compliance Review', path: '/services/audit-assurance', icon: CheckCircle2 },
      { label: 'IT & AI Automation', path: '/services/consulting', icon: Sparkles },
      { label: 'SOP & Policy Development', path: '/services/consulting', icon: BookOpen },
      { label: 'Management Consultancy', path: '/services/consulting', icon: TrendingUp }
    ]
  },
  {
    id: 'business-support',
    label: 'Business Services & Outsourcing (BSO)',
    heading: 'Business Services & Outsourcing (BSO)',
    path: '/services/business-support',
    featuredImage: '/home/service-business.webp',
    featuredCaption: 'Company set-up, bookkeeping, payroll and compliance support.',
    items: [
      { label: 'Accounting and Book-keeping Services', path: '/services/consulting', icon: Calculator },
      { label: 'Business Set-up Services', path: '/services/business-support', icon: Building2 },
      { label: 'Global Mobility Services', path: '/services/business-support', icon: Globe },
      { label: 'Licenses & Registrations', path: '/services/business-support', icon: Award },
      { label: 'Payroll & Fund Management', path: '/services/consulting', icon: Briefcase },
      { label: 'Secretarial Compliances', path: '/services/business-support', icon: FileText },
      { label: 'U.S. & UK Bookkeeping', path: '/services/consulting', icon: FileSpreadsheet }
    ]
  }
];

const ABOUT_DROPDOWN_LINKS = [
  { label: 'Who We Are', path: '/firm-profile' },
  { label: 'About Us', path: '/about' }
];

const INSIGHTS_DROPDOWN_LINKS = [
  { label: 'Tax Insights', path: '/tax-insights' },
  { label: 'Regulatory Insights', path: '/regulatory-insights' },
  { label: 'Firm Profile', path: '/firm-profile' }
];

// Same menu order as rrh.com.bd. `menu` opens a dropdown, `links` are its
// entries, and `match` lists the routes that highlight the item.
const NAV_ITEMS = [
  { label: 'Services', path: '/services', menu: 'services', match: ['/services'] },
  { label: 'Industries', path: '/clients', match: ['/clients'] },
  { label: 'Insights', path: '/library', menu: 'insights', links: INSIGHTS_DROPDOWN_LINKS, match: ['/library', '/tax-insights', '/regulatory-insights'] },
  { label: 'About', path: '/about', menu: 'about', links: ABOUT_DROPDOWN_LINKS, match: ['/about', '/firm-profile', '/team'] }
];

const SEARCHABLE_ITEMS = [
  { title: 'U.S. Corporation Income Tax Return', category: 'Taxation & VAT', path: '/services/taxation' },
  { title: 'Corporation Tax Returns - CT 600 Return', category: 'Taxation & VAT', path: '/services/taxation' },
  { title: 'U.S. Based Bookkeeping', category: 'Consulting & Accounting', path: '/services/consulting' },
  { title: 'UK-based accounting and bookkeeping', category: 'Consulting & Accounting', path: '/services/consulting' },
  { title: 'Statutory Audit Report Coordination (Chartered Accountancy Firms)', category: 'Audit Support', path: '/services/audit-assurance' },
  { title: 'Corporate Direct Tax & Section 177 Filing', category: 'Taxation & VAT', path: '/services/taxation' },
  { title: 'Monthly VAT Return (Mushak 9.1)', category: 'Taxation & VAT', path: '/services/taxation' },
  { title: 'RJSC Incorporation & BIDA Work Permits', category: 'Business Support', path: '/services/business-support' },
  { title: 'Abu Hanif, Mehedi Hasan & Rahatul Jannat Anni', category: 'Our Team', path: '/team' },
  { title: 'About RHA Advisory & Co.', category: 'About Us', path: '/about' },
  { title: 'Industries & Clients', category: 'Industries', path: '/clients' },
  { title: 'Insights & Publications', category: 'Insights', path: '/library' },
  { title: 'Tax Insights', category: 'Insights', path: '/tax-insights' },
  { title: 'Regulatory Insights', category: 'Insights', path: '/regulatory-insights' },
  { title: 'Who We Are: Firm Profile', category: 'About Us', path: '/firm-profile' },
  { title: 'Careers', category: 'Careers', path: '/career' },
  { title: 'Contact RHA Advisory & Co. (+880 1767-690408)', category: 'Contact', path: '/contact' }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'services' | 'about' | 'insights' | null
  const [activeMegaCatIdx, setActiveMegaCatIdx] = useState(0);

  // Desktop inline expandable search pill (rrh.com.bd exact behavior)
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Mobile / <1200px full-screen drill-down drawer
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerPanel, setDrawerPanel] = useState('root'); // 'root' | 'services' | 'about' | 'insights'
  const [expandedDrawerCat, setExpandedDrawerCat] = useState(0);

  const headerRef = useRef(null);
  const searchInputRef = useRef(null);
  const drawerSearchRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Header turns solid white on scroll, dropdown open, OR search expanded (exact rrh.com.bd spec)
  const isSolid = isScrolled || openDropdown !== null || searchExpanded;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpenDropdown(null);
    setSearchExpanded(false);
    setDrawerOpen(false);
    setDrawerPanel('root');
  }, [location.pathname]);

  // Close dropdowns/search on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenDropdown(null);
        setSearchExpanded(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setSearchExpanded(false);
        setDrawerOpen(false);
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (window.innerWidth >= 1200) {
          setSearchExpanded(true);
          setTimeout(() => searchInputRef.current?.focus(), 60);
        } else {
          setDrawerOpen(true);
          setDrawerPanel('root');
          setTimeout(() => drawerSearchRef.current?.focus(), 100);
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  // Lock body scroll when full-screen drawer is open
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const activeCategory = SERVICE_CATEGORIES[activeMegaCatIdx] || SERVICE_CATEGORIES[0];

  const searchResults = searchQuery.trim()
    ? SEARCHABLE_ITEMS.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : SEARCHABLE_ITEMS.slice(0, 6);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      navigate(searchResults[0].path);
      setSearchExpanded(false);
      setDrawerOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={() => setOpenDropdown(null)}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isSolid
            ? 'bg-white shadow-[0_1px_16px_rgba(0,0,0,0.08)]'
            : 'bg-transparent shadow-none'
        }`}
      >
        {/* 1. Top Utility Row (exact rrh.com.bd 30px right-aligned row, visible >=1200px when y=0) */}
        <div
          className={`hidden xl:block overflow-hidden transition-all duration-300 ${
            isScrolled ? 'h-0 opacity-0' : 'h-[30px] opacity-100'
          }`}
        >
          <div className="max-w-[1760px] mx-auto px-[40px] h-[30px] flex items-center justify-end gap-[4px]">
            <a
              href="tel:+8801767690408"
              className={`group relative px-[10px] py-[4px] text-[10.5px] font-medium leading-tight tracking-[0.06em] uppercase transition-colors ${
                isSolid ? 'text-ink/70 hover:text-brand' : 'text-white/90 hover:text-white'
              }`}
            >
              <span>+880 1767-690408</span>
              <span
                className={`absolute bottom-0 left-[10px] right-[10px] h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                  isSolid ? 'bg-brand' : 'bg-white/50'
                }`}
              />
            </a>

            <a
              href="mailto:info@rha-advisory.com"
              className={`group relative px-[10px] py-[4px] text-[10.5px] font-medium leading-tight tracking-[0.06em] uppercase transition-colors ${
                isSolid ? 'text-ink/70 hover:text-brand' : 'text-white/90 hover:text-white'
              }`}
            >
              <span>info@rha-advisory.com</span>
              <span
                className={`absolute bottom-0 left-[10px] right-[10px] h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                  isSolid ? 'bg-brand' : 'bg-white/50'
                }`}
              />
            </a>

            <Link
              to="/career"
              className={`group relative px-[10px] py-[4px] text-[10.5px] font-medium leading-tight tracking-[0.06em] uppercase transition-colors ${
                isSolid ? 'text-ink/70 hover:text-brand' : 'text-white/90 hover:text-white'
              }`}
            >
              <span>Careers</span>
              <span
                className={`absolute bottom-0 left-[10px] right-[10px] h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                  isSolid ? 'bg-brand' : 'bg-white/50'
                }`}
              />
            </Link>
          </div>
        </div>

        {/* 2. Main Navigation Row (exact rrh.com.bd 72px + 1px bottom border) */}
        <div
          className={`border-b transition-colors duration-300 ${
            isSolid ? 'border-black/[0.08]' : 'border-white/10'
          }`}
        >
          <div className="max-w-[1760px] mx-auto px-[16px] md:px-[40px] xl:px-[64px] h-[72px] flex items-center justify-between gap-[6px] min-[390px]:gap-[12px]">
            {/* Brand Logo + RHA Advisory & Co. Heading */}
            <Link
              to="/"
              className="flex items-center gap-[8px] min-[390px]:gap-[10px] sm:gap-[12px] shrink-0"
            >
              <img
                src={isSolid ? '/logo.webp' : '/logo-light.webp'}
                alt="RHA Advisory & Co."
                width="730"
                height="239"
                className="h-[30px] min-[390px]:h-[38px] xl:h-[46px] w-auto shrink-0"
              />
              <span
                className={`max-[351px]:hidden border-l pl-[8px] min-[390px]:pl-[10px] sm:pl-[12px] text-[10.5px] leading-[14px] font-medium whitespace-nowrap transition-colors duration-300 ${
                  isSolid ? 'border-black/15 text-ink/80' : 'border-white/30 text-white/90'
                }`}
              >
                <span className="block">Tax Assistance</span>
                <span className="block">Tax &amp; Advisory Services</span>
                <span className={`block ${isSolid ? 'text-brand-green' : 'text-brand-sky'}`}>rha-advisory.com</span>
              </span>
            </Link>

            {/* Primary desktop nav (>=1280px) */}
            <nav className="hidden xl:flex items-center justify-center flex-1 min-w-0" aria-label="Main">
              {NAV_ITEMS.map((item) => {
                const isOpen = Boolean(item.menu) && openDropdown === item.menu;
                const isCurrent = item.match.some((route) => location.pathname.startsWith(route));
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.menu || null)}
                    onFocus={() => setOpenDropdown(item.menu || null)}
                  >
                    <Link
                      to={item.path}
                      aria-current={isCurrent ? 'page' : undefined}
                      aria-expanded={item.menu ? isOpen : undefined}
                      onClick={() => setOpenDropdown(null)}
                      className={`group relative flex items-center gap-[4px] h-[63px] px-[12px] 2xl:px-[16px] text-[15px] tracking-[0.025em] whitespace-nowrap transition-colors duration-200 ${
                        isCurrent ? 'font-semibold' : 'font-medium'
                      } ${
                        isSolid
                          ? isCurrent || isOpen
                            ? 'text-brand'
                            : 'text-ink/70 hover:text-brand'
                          : 'text-white/90 hover:text-white'
                      }`}
                    >
                      {item.label}
                      {item.menu && <ChevronDown className="w-[18px] h-[18px] stroke-[2]" />}
                      <span
                        className={`absolute bottom-[16px] left-[12px] right-[12px] 2xl:left-[16px] 2xl:right-[16px] h-px origin-left transition-transform duration-300 ${
                          isOpen ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        } ${isSolid ? 'bg-brand' : 'bg-white/50'}`}
                      />
                    </Link>

                    {item.links && (
                      <div
                        className={`absolute top-full left-0 pt-[8px] z-50 transition-[opacity,transform,visibility] duration-300 ease-out ${
                          isOpen ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 translate-y-2'
                        }`}
                      >
                        <div className="min-w-[240px] bg-white rounded-xl border border-black/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.12)] p-[8px] flex flex-col gap-[4px]">
                          {item.links.map((link) => (
                            <Link
                              key={link.path}
                              to={link.path}
                              onClick={() => setOpenDropdown(null)}
                              className="rounded-lg p-[12px] text-[16px] leading-[24px] font-medium text-ink hover:bg-ice hover:text-brand transition-colors"
                              style={{ fontFamily: "'Poppins', sans-serif" }}
                            >
                              {link.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Right Control Cluster (Search Pill + Contact Us Pill on Desktop; Search + Hamburger < 1200px) */}
            <div className="flex items-center gap-[6px] xl:gap-[16px] shrink-0">
              {/* Desktop Inline Expandable Search Pill (exact rrh.com.bd spec) */}
              <div className="hidden xl:block relative">
                {!searchExpanded ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchExpanded(true);
                      setOpenDropdown(null);
                      setTimeout(() => searchInputRef.current?.focus(), 60);
                    }}
                    aria-label="Search site"
                    className={`w-[190px] 2xl:w-[200px] h-[43px] rounded-full px-[14px] py-[10px] flex items-center gap-[10px] text-[14px] transition-all duration-300 cursor-pointer ${
                      isSolid
                        ? 'bg-transparent border border-black/[0.08] text-black/40 hover:border-brand/40'
                        : 'bg-white/[0.07] border border-white/15 backdrop-blur-[8px] text-white/60 hover:bg-white/[0.12]'
                    }`}
                  >
                    <Search
                      className={`w-[20px] h-[20px] stroke-[1.5] shrink-0 ${
                        isSolid ? 'text-black/40' : 'text-white/80'
                      }`}
                    />
                    <span className="truncate">Search</span>
                  </button>
                ) : (
                  <form
                    onSubmit={handleSearchSubmit}
                    className="w-[320px] 2xl:w-[340px] h-[43px] rounded-full px-[14px] bg-brand/[0.05] border-[1.5px] border-brand flex items-center gap-[10px]"
                  >
                    <Search className="w-[16px] h-[16px] text-brand shrink-0" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search services, U.S./UK tax..."
                      className="flex-1 min-w-0 bg-transparent text-[14px] text-ink placeholder:text-ink/50 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setSearchExpanded(false);
                        setSearchQuery('');
                      }}
                      aria-label="Close search"
                      className="text-brand hover:opacity-70 cursor-pointer"
                    >
                      <X className="w-[16px] h-[16px]" />
                    </button>

                    {/* Instant Search Results Dropdown */}
                    <div className="absolute top-full right-0 mt-[8px] w-[360px] bg-white rounded-xl border border-black/[0.08] shadow-[0_12px_28px_rgba(16,24,40,0.14)] overflow-hidden z-50">
                      <div className="max-h-72 overflow-y-auto py-[8px]">
                        {searchResults.map((res, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              navigate(res.path);
                              setSearchExpanded(false);
                              setSearchQuery('');
                            }}
                            className="w-full text-left px-[16px] py-[10px] hover:bg-ice flex items-center justify-between gap-[12px] transition-colors cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="text-[14px] font-semibold text-ink truncate">
                                {res.title}
                              </div>
                              <div className="text-[11px] font-medium text-brand">
                                {res.category}
                              </div>
                            </div>
                            <ArrowRight className="w-[16px] h-[16px] text-brand/60 shrink-0" />
                          </button>
                        ))}
                        {searchResults.length === 0 && (
                          <div className="px-[16px] py-[24px] text-center text-[13px] text-slate-500">
                            No matching services found.
                          </div>
                        )}
                      </div>
                    </div>
                  </form>
                )}
              </div>

              {/* Desktop Contact Us CTA Pill (exact rrh.com.bd spec) */}
              <Link
                to="/contact"
                className={`hidden xl:inline-flex items-center justify-center gap-[8px] min-w-[140px] h-[45px] rounded-full py-[12px] px-[16px] 2xl:px-[20px] text-[14px] font-semibold tracking-[0.12em] whitespace-nowrap transition-all duration-300 ${
                  isSolid
                    ? 'brand-gradient text-white'
                    : 'bg-white hover:bg-ice text-brand'
                }`}
              >
                <Mail className="w-[18px] h-[18px] stroke-[2] shrink-0" />
                <span>Contact Us</span>
              </Link>

              {/* Mobile / Tablet (<1200px) Search Icon Button */}
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(true);
                  setDrawerPanel('root');
                  setTimeout(() => drawerSearchRef.current?.focus(), 120);
                }}
                aria-label="Search site"
                className={`xl:hidden w-[40px] h-[40px] flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                  isSolid ? 'text-brand' : 'text-white'
                }`}
              >
                <Search className="w-[22px] h-[22px] stroke-[1.75]" />
              </button>

              {/* Mobile / Tablet (<1200px) Hamburger Menu Button */}
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(true);
                  setDrawerPanel('root');
                }}
                aria-label="Toggle Menu"
                className={`xl:hidden w-[40px] h-[40px] flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                  isSolid ? 'text-brand' : 'text-white'
                }`}
              >
                <Menu className="w-[24px] h-[24px] stroke-[1.75]" />
              </button>
            </div>
          </div>
        </div>

        {/* 3. Exact rrh.com.bd 3-Column Services Mega Menu (1280px × 440px centered) */}
        <div
          className={`hidden xl:flex justify-center absolute top-full left-0 right-0 z-50 pt-[4px] px-[16px] transition-[opacity,transform,visibility] duration-300 ease-out ${
            openDropdown === 'services' ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 translate-y-2'
          }`}
        >
            <div className="w-full max-w-[1280px] h-[440px] bg-white rounded-[10px] shadow-[0_12px_16px_-4px_rgba(16,24,40,0.08),0_4px_6px_-2px_rgba(16,24,40,0.03)] flex overflow-hidden">
              {/* Left Column: Category Switcher (w-[265px], bg-ice) */}
              <div className="w-[265px] h-full bg-ice rounded-l-[10px] pt-[32px] px-[20px] pb-[20px] shrink-0 flex flex-col">
                <div
                  className="text-[14px] leading-[20px] font-normal uppercase tracking-wider text-black mb-[16px] px-[12px]"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Service Categories
                </div>
                <div className="flex flex-col gap-[4px]">
                  {SERVICE_CATEGORIES.map((cat, idx) => {
                    const isActive = idx === activeMegaCatIdx;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onMouseEnter={() => setActiveMegaCatIdx(idx)}
                        onClick={() => {
                          navigate(cat.path);
                          setOpenDropdown(null);
                        }}
                        className={`relative w-[225px] text-left p-[12px] rounded-[8px] text-[16px] leading-[24px] transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-ice-strong font-semibold text-brand'
                            : 'bg-transparent font-medium text-ink hover:bg-ice-strong/50'
                        }`}
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {isActive && (
                          <span className="absolute left-0 top-[8px] bottom-[8px] w-[3px] rounded-r bg-brand" />
                        )}
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                <Link
                  to="/services"
                  onClick={() => setOpenDropdown(null)}
                  className="mt-auto px-[12px] py-[8px] text-[14px] font-semibold text-brand hover:underline flex items-center gap-[6px]"
                >
                  <span>View All Services</span>
                  <ArrowRight className="w-[16px] h-[16px]" />
                </Link>
              </div>

              {/* Middle Column: 2-Column Sub-link Grid */}
              <div className="flex-1 py-[32px] px-[24px] min-w-0 flex flex-col">
                <div
                  className="text-[14px] leading-[20px] font-normal uppercase tracking-wider text-black/60 mb-[20px] px-[12px]"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {activeCategory.heading}
                </div>

                <div className="grid grid-cols-2 gap-x-[24px] gap-y-[8px]">
                  {activeCategory.items.map((item, iIdx) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={iIdx}
                        to={item.path}
                        onClick={() => setOpenDropdown(null)}
                        className="group flex items-start gap-[12px] px-[12px] py-[8px] rounded-[8px] hover:bg-ice transition-colors"
                      >
                        <div className="w-[36px] h-[36px] rounded-full bg-brand/10 flex items-center justify-center shrink-0">
                          <Icon className="w-[20px] h-[20px] text-brand stroke-[1.75]" />
                        </div>
                        <span className="block">
                          <span className="block text-[14px] leading-[20px] font-semibold text-black group-hover:text-brand">
                            {item.label}
                          </span>
                          <span className="mt-[4px] inline-flex items-center gap-[8px] text-[13px] leading-[20px] font-medium text-brand-green">
                            <ArrowRight className="w-[14px] h-[14px] transition-transform duration-300 group-hover:translate-x-1" />
                            Learn More
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Featured Photo Card (w-[318px] inside p-[20px] pl-0) */}
              <div className="py-[20px] pr-[20px] shrink-0">
                <Link
                  to={activeCategory.path}
                  onClick={() => setOpenDropdown(null)}
                  className="block w-[318px] h-[400px] bg-ice rounded-[9px] p-[20px] group"
                >
                  <div className="relative w-full h-[360px] rounded-[6px] overflow-hidden bg-slate-900">
                    <img
                      key={activeCategory.id}
                      src={activeCategory.featuredImage}
                      alt={activeCategory.label}
                      className="home-fade-in w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand via-brand/40 to-transparent" />
                    <span className="absolute top-[12px] right-[12px] w-[14px] h-[5px] rounded-full bg-white" />
                    <p
                      className="absolute inset-x-[16px] bottom-[16px] text-[16px] leading-[24px] font-semibold text-white"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {activeCategory.featuredCaption}
                    </p>
                  </div>
                </Link>
              </div>
            </div>
        </div>
      </header>

      {/* 4. Exact rrh.com.bd Full-Screen Mobile / <1200px Drill-Down Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[60] bg-white flex flex-col xl:hidden overflow-y-auto">
          {/* Top Bar */}
          <div className="h-[72px] px-[16px] border-b border-black/[0.08] flex items-center justify-between shrink-0">
            <Link
              to="/"
              onClick={() => setDrawerOpen(false)}
              className="flex items-center gap-[10px] min-w-0"
            >
              <img src="/logo.webp" alt="RHA Advisory & Co." width="730" height="239" className="h-[38px] w-auto" />
              <span className="border-l border-black/15 pl-[10px] text-[10.5px] leading-[14px] font-medium text-ink/80">
                <span className="block">Tax Assistance</span>
                <span className="block text-brand-green">rha-advisory.com</span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
              className="w-[40px] h-[40px] rounded-full border border-black/10 flex items-center justify-center text-brand cursor-pointer shrink-0"
            >
              <X className="w-[20px] h-[20px]" />
            </button>
          </div>

          {/* Drawer Body: ROOT */}
          {drawerPanel === 'root' && (
            <div className="flex-1 flex flex-col">
              {/* Search Bar */}
              <div className="px-[16px] pt-[16px] pb-[8px]">
                <form
                  onSubmit={handleSearchSubmit}
                  className="w-full rounded-full bg-[#F3F4F6] px-[16px] py-[12px] flex items-center gap-[10px]"
                >
                  <Search className="w-[20px] h-[20px] text-black/40 shrink-0" />
                  <input
                    ref={drawerSearchRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search"
                    className="w-full bg-transparent text-[14px] text-ink focus:outline-none"
                  />
                </form>

                {searchQuery.trim() && (
                  <div className="mt-[8px] border border-black/10 rounded-xl overflow-hidden divide-y divide-black/5">
                    {searchResults.slice(0, 5).map((res, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          navigate(res.path);
                          setDrawerOpen(false);
                          setSearchQuery('');
                        }}
                        className="w-full text-left px-[16px] py-[12px] text-[14px] font-medium text-brand hover:bg-ice"
                      >
                        {res.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Primary Nav */}
              <div className="px-[16px] pt-[8px]">
                {NAV_ITEMS.map((item) =>
                  item.menu ? (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setDrawerPanel(item.menu)}
                      className="w-full flex items-center justify-between py-[16px] border-b border-black/10 text-[16px] font-semibold text-brand cursor-pointer"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-[18px] h-[18px] text-brand" />
                    </button>
                  ) : (
                    <Link
                      key={item.label}
                      to={item.path}
                      onClick={() => setDrawerOpen(false)}
                      className="block py-[16px] border-b border-black/10 text-[16px] font-semibold text-brand"
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </div>

              {/* Secondary Utility Links */}
              <div className="px-[16px] pt-[16px] pb-[8px] flex flex-col">
                <Link
                  to="/career"
                  onClick={() => setDrawerOpen(false)}
                  className="py-[12px] text-[15px] font-medium text-brand flex items-center gap-[8px]"
                >
                  <Briefcase className="w-[16px] h-[16px]" />
                  <span>Careers</span>
                </Link>
                <a
                  href="tel:+8801767690408"
                  className="py-[12px] text-[15px] font-medium text-brand flex items-center gap-[8px]"
                >
                  <Phone className="w-[16px] h-[16px]" />
                  <span>+880 1767-690408</span>
                </a>
                <a
                  href="mailto:info@rha-advisory.com"
                  className="py-[12px] text-[15px] font-medium text-brand flex items-center gap-[8px]"
                >
                  <Mail className="w-[16px] h-[16px]" />
                  <span>info@rha-advisory.com</span>
                </a>
              </div>

              {/* Bottom Pinned CTA */}
              <div className="mt-auto px-[16px] pb-[24px] pt-[16px]">
                <Link
                  to="/contact"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full py-[14px] rounded-full brand-gradient text-white font-semibold text-[14px] tracking-widest flex items-center justify-center gap-[8px]"
                >
                  <Mail className="w-[20px] h-[20px]" />
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>
          )}

          {/* Drawer Body: SERVICES Drill-Down Panel */}
          {drawerPanel === 'services' && (
            <div className="flex-1 flex flex-col">
              <div className="px-[16px] pt-[20px] pb-[12px]">
                <button
                  type="button"
                  onClick={() => setDrawerPanel('root')}
                  className="inline-flex items-center gap-[4px] text-[12px] font-medium uppercase tracking-[0.08em] text-brand mb-[12px] cursor-pointer"
                >
                  <ChevronLeft className="w-[16px] h-[16px]" />
                  <span>Back to menu</span>
                </button>
                <h2 className="text-[28px] font-bold leading-[1.2] text-brand">
                  Services
                </h2>
              </div>

              <div className="px-[16px] flex-1">
                {SERVICE_CATEGORIES.map((cat, idx) => {
                  const isOpen = expandedDrawerCat === idx;
                  return (
                    <div key={cat.id} className="border-b border-black/10">
                      <div className="flex items-center justify-between">
                        <Link
                          to={cat.path}
                          onClick={() => setDrawerOpen(false)}
                          className="py-[16px] text-[16px] font-semibold text-brand flex-1"
                        >
                          {cat.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setExpandedDrawerCat(isOpen ? -1 : idx)}
                          className="w-[40px] h-[40px] flex items-center justify-center text-brand cursor-pointer"
                          aria-label={`Toggle ${cat.label}`}
                        >
                          <ChevronDown
                            className={`w-[20px] h-[20px] transition-transform ${isOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                      </div>

                      {isOpen && (
                        <div className="pb-[16px] space-y-[8px]">
                          {cat.items.map((item, iIdx) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={iIdx}
                                to={item.path}
                                onClick={() => setDrawerOpen(false)}
                                className="flex items-center gap-[12px] py-[6px]"
                              >
                                <div className="w-[36px] h-[36px] rounded-full bg-brand/10 flex items-center justify-center shrink-0">
                                  <Icon className="w-[16px] h-[16px] text-brand" />
                                </div>
                                <span className="text-[14px] font-medium text-brand">
                                  {item.label}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Featured Card (exact rrh.com.bd spec) */}
              <div className="mt-auto bg-ice px-[16px] py-[24px] space-y-[12px]">
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900">
                  <img
                    src={SERVICE_CATEGORIES[0].featuredImage}
                    alt="RHA Advisory & Co."
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-brand/92 px-[16px] py-[10px] text-[14px] font-semibold text-white">
                    {SERVICE_CATEGORIES[0].featuredCaption}
                  </div>
                </div>
                <Link
                  to="/contact"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex items-center gap-[6px] text-[14px] font-semibold text-brand"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-[16px] h-[16px]" />
                </Link>
              </div>
            </div>
          )}

          {/* Drawer Body: ABOUT US / INSIGHTS Drill-Down Panel */}
          {(drawerPanel === 'about' || drawerPanel === 'insights') && (
            <div className="flex-1 flex flex-col">
              <div className="px-[16px] pt-[20px] pb-[12px]">
                <button
                  type="button"
                  onClick={() => setDrawerPanel('root')}
                  className="inline-flex items-center gap-[4px] text-[12px] font-medium uppercase tracking-[0.08em] text-brand mb-[12px] cursor-pointer"
                >
                  <ChevronLeft className="w-[16px] h-[16px]" />
                  <span>Back to menu</span>
                </button>
                <h2 className="text-[28px] font-bold leading-[1.2] text-brand">
                  {drawerPanel === 'about' ? 'About' : 'Insights'}
                </h2>
              </div>

              <div className="px-[16px]">
                {(drawerPanel === 'about' ? ABOUT_DROPDOWN_LINKS : INSIGHTS_DROPDOWN_LINKS).map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between py-[16px] border-b border-black/10 text-[16px] font-semibold text-brand"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-[18px] h-[18px] text-brand" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
