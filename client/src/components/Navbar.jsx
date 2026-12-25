import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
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
    label: 'Audit Support & Assurance',
    heading: 'AUDIT SUPPORT & ASSURANCE',
    path: '/services/audit-assurance',
    featuredImage:
      'https://images.unsplash.com/photo-1755147047167-f957467d0530?auto=format&fit=crop&w=900&q=80',
    featuredCaption:
      'RHA Advisory & Co. helps clients obtain statutory audit reports from chartered accountancy firms.',
    items: [
      { label: 'Statutory Audit Report Coordination', path: '/services/audit-assurance', icon: ShieldCheck },
      { label: 'External Audit Preparation', path: '/services/audit-assurance', icon: FileText },
      { label: 'Project & NGO/NGOB Audit Support', path: '/services/audit-assurance', icon: Landmark },
      { label: 'Provident, Gratuity & WPPF Support', path: '/services/audit-assurance', icon: Award },
      { label: 'Internal Control Review', path: '/services/audit-assurance', icon: CheckCircle2 },
      { label: 'IFRS Compliance Preparation', path: '/services/audit-assurance', icon: BookOpen }
    ]
  },
  {
    id: 'taxation',
    label: 'Taxation & VAT',
    heading: 'TAXATION & VAT',
    path: '/services/taxation',
    featuredImage:
      'https://images.unsplash.com/photo-1760921678729-9658c8b792bb?auto=format&fit=crop&w=900&q=80',
    featuredCaption:
      'Bangladesh Corporate & Personal Tax, VAT, U.S. Corporation Tax & UK CT 600 Returns.',
    items: [
      { label: 'U.S. Corporation Income Tax Return', path: '/services/taxation', icon: Globe },
      { label: 'Corporation Tax Returns - CT 600 Return', path: '/services/taxation', icon: Globe },
      { label: 'Corporate Direct Tax (Sec 177)', path: '/services/taxation', icon: Calculator },
      { label: 'Personal Income Tax Planning', path: '/services/taxation', icon: Users },
      { label: 'Monthly VAT Return (Mushak 9.1)', path: '/services/taxation', icon: FileSpreadsheet },
      { label: 'Taxes Appellate Tribunal & ADR', path: '/services/taxation', icon: Scale }
    ]
  },
  {
    id: 'consulting',
    label: 'Consulting & Accounting',
    heading: 'CONSULTING & ACCOUNTING',
    path: '/services/consulting',
    featuredImage:
      'https://images.unsplash.com/photo-1699549196390-e31bfc88536d?auto=format&fit=crop&w=900&q=80',
    featuredCaption:
      'U.S. & UK Bookkeeping, QuickBooks Cloud Accounting, Payroll & Financial Advisory.',
    items: [
      { label: 'U.S. Based Bookkeeping', path: '/services/consulting', icon: Globe },
      { label: 'UK-based accounting and bookkeeping', path: '/services/consulting', icon: Globe },
      { label: 'QuickBooks & Cloud Accounting', path: '/services/consulting', icon: Sparkles },
      { label: 'Monthly Payroll & Tax Statements', path: '/services/consulting', icon: Briefcase },
      { label: 'Financial Manuals & SOP Development', path: '/services/consulting', icon: BookOpen },
      { label: 'Fixed Asset & Inventory Verification', path: '/services/consulting', icon: TrendingUp }
    ]
  },
  {
    id: 'business-support',
    label: 'Business Support',
    heading: 'BUSINESS SUPPORT SERVICES',
    path: '/services/business-support',
    featuredImage:
      'https://images.unsplash.com/photo-1758789667762-56175fe4601c?auto=format&fit=crop&w=900&q=80',
    featuredCaption:
      'End-to-end RJSC Incorporation, BIDA Work Permits, Trade Licenses & Regulatory Approvals.',
    items: [
      { label: 'RJSC Company Incorporation', path: '/services/business-support', icon: Building2 },
      { label: 'Annual Returns & Share Transfers', path: '/services/business-support', icon: FileText },
      { label: 'BIDA Work Permits & E-Visas', path: '/services/business-support', icon: Globe },
      { label: 'Branch & Liaison Office Renewal', path: '/services/business-support', icon: Landmark },
      { label: 'Trade License, IRC & ERC', path: '/services/business-support', icon: Award },
      { label: 'Trademark & Copyright Services', path: '/services/business-support', icon: ShieldCheck }
    ]
  }
];

const ABOUT_DROPDOWN_LINKS = [
  { label: 'Firm Overview', path: '/about' },
  { label: 'Our Team', path: '/team' },
  { label: 'Our Clients', path: '/clients' }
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
  { title: 'Mehedi Hasan, CPA, ITP & Rahatul Jannat Anni', category: 'Our Team', path: '/team' },
  { title: 'About RHA Advisory & Co.', category: 'About Us', path: '/about' },
  { title: 'Contact RHA Advisory & Co. (+880 1767-690408)', category: 'Contact', path: '/contact' }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'services' | 'about' | null
  const [activeMegaCatIdx, setActiveMegaCatIdx] = useState(0);

  // Desktop inline expandable search pill (rrh.com.bd exact behavior)
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Mobile / <1200px full-screen drill-down drawer
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerPanel, setDrawerPanel] = useState('root'); // 'root' | 'services' | 'about'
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
          <div className="max-w-[1760px] mx-auto px-10 h-[30px] flex items-center justify-end gap-1">
            <a
              href="tel:+8801767690408"
              className={`group relative px-2.5 py-1 text-[10.5px] font-medium leading-tight tracking-[0.06em] uppercase transition-colors ${
                isSolid ? 'text-[#1C2B4A]/70 hover:text-[#145072]' : 'text-white/90 hover:text-white'
              }`}
            >
              <span>+880 1767-690408</span>
              <span
                className={`absolute bottom-0 left-2.5 right-2.5 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                  isSolid ? 'bg-[#145072]' : 'bg-white/50'
                }`}
              />
            </a>

            <a
              href="mailto:info@rha-advisory.com"
              className={`group relative px-2.5 py-1 text-[10.5px] font-medium leading-tight tracking-[0.06em] uppercase transition-colors ${
                isSolid ? 'text-[#1C2B4A]/70 hover:text-[#145072]' : 'text-white/90 hover:text-white'
              }`}
            >
              <span>info@rha-advisory.com</span>
              <span
                className={`absolute bottom-0 left-2.5 right-2.5 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                  isSolid ? 'bg-[#145072]' : 'bg-white/50'
                }`}
              />
            </a>

            <a
              href="https://rha-advisory.com"
              className={`group relative px-2.5 py-1 text-[10.5px] font-medium leading-tight tracking-[0.06em] uppercase transition-colors ${
                isSolid ? 'text-[#1C2B4A]/70 hover:text-[#145072]' : 'text-white/90 hover:text-white'
              }`}
            >
              <span>rha-advisory.com</span>
              <span
                className={`absolute bottom-0 left-2.5 right-2.5 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                  isSolid ? 'bg-[#145072]' : 'bg-white/50'
                }`}
              />
            </a>
          </div>
        </div>

        {/* 2. Main Navigation Row (exact rrh.com.bd 72px + 1px bottom border) */}
        <div
          className={`border-b transition-colors duration-300 ${
            isSolid ? 'border-black/[0.08]' : 'border-white/10'
          }`}
        >
          <div className="max-w-[1760px] mx-auto px-4 md:px-10 xl:px-16 h-[72px] flex items-center justify-between gap-3">
            {/* Brand Logo + RHA Advisory & Co. Heading */}
            <Link
              to="/"
              className="flex items-center gap-2.5 sm:gap-3 shrink-0 min-w-0 max-w-[235px] sm:max-w-[320px] group"
            >
              <div className="w-10 h-10 xl:w-[46px] xl:h-[46px] rounded-lg overflow-hidden bg-white p-0.5 shadow-sm shrink-0 border border-black/5">
                <img
                  src="/logo.webp"
                  alt="RHA Advisory & Co. — Tax Assistance"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <div
                  className={`text-[15px] sm:text-[17px] xl:text-[19px] font-semibold tracking-[-0.01em] leading-tight truncate transition-colors duration-300 ${
                    isSolid ? 'text-[#145072]' : 'text-white'
                  }`}
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  RHA Advisory &amp; Co.
                </div>
                <div
                  className={`text-[10.5px] sm:text-[11px] font-medium leading-tight truncate transition-colors duration-300 ${
                    isSolid ? 'text-[#1C2B4A]/70' : 'text-white/85'
                  }`}
                >
                  Tax Assistance · Tax &amp; Advisory Services
                </div>
                <div
                  className={`text-[10px] font-medium leading-tight truncate transition-colors duration-300 ${
                    isSolid ? 'text-[#145072]/75' : 'text-[#3EC3A4]'
                  }`}
                >
                  rha-advisory.com
                </div>
              </div>
            </Link>

            {/* Primary Desktop Nav (>=1200px / xl) — Exact 4-link rrh.com.bd rhythm + Contact Us pill CTA on right */}
            <nav className="hidden xl:flex items-center flex-1 min-w-0 ml-8 2xl:ml-[96px]">
              {/* Home */}
              <NavLink
                to="/"
                onMouseEnter={() => setOpenDropdown(null)}
                className={({ isActive }) =>
                  `group relative py-5 px-3 2xl:px-4 text-[15px] tracking-[0.025em] whitespace-nowrap transition-colors duration-200 ${
                    isActive ? 'font-semibold' : 'font-medium hover:font-semibold'
                  } ${
                    isSolid
                      ? isActive
                        ? 'text-[#145072]'
                        : 'text-[#1C2B4A]/70 hover:text-[#145072]'
                      : isActive
                        ? 'text-white'
                        : 'text-white/90 hover:text-white'
                  }`
                }
              >
                <span>Home</span>
                <span
                  className={`absolute bottom-4 left-3 right-3 2xl:left-4 2xl:right-4 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                    isSolid ? 'bg-[#145072]' : 'bg-white/50'
                  }`}
                />
              </NavLink>

              {/* Services (Mega-Menu Trigger) */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown('services')}
              >
                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  className={`group relative flex items-center gap-1 py-5 px-3 2xl:px-4 text-[15px] tracking-[0.025em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                    openDropdown === 'services' || location.pathname.startsWith('/services')
                      ? 'font-semibold'
                      : 'font-medium hover:font-semibold'
                  } ${
                    isSolid
                      ? openDropdown === 'services' || location.pathname.startsWith('/services')
                        ? 'text-[#145072]'
                        : 'text-[#1C2B4A]/70 hover:text-[#145072]'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-[18px] h-[18px] stroke-[2] transition-transform duration-200 ${
                      openDropdown === 'services' ? 'rotate-180' : ''
                    }`}
                  />
                  <span
                    className={`absolute bottom-4 left-3 right-3 2xl:left-4 2xl:right-4 h-px origin-left transition-transform duration-300 ${
                      openDropdown === 'services' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    } ${isSolid ? 'bg-[#145072]' : 'bg-white/50'}`}
                  />
                </button>
              </div>

              {/* About Us (Standard Dropdown Trigger) */}
              <div
                className="relative"
                onMouseEnter={() => setOpenDropdown('about')}
              >
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className={`group relative flex items-center gap-1 py-5 px-3 2xl:px-4 text-[15px] tracking-[0.025em] whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                    openDropdown === 'about' || location.pathname === '/about'
                      ? 'font-semibold'
                      : 'font-medium hover:font-semibold'
                  } ${
                    isSolid
                      ? openDropdown === 'about' || location.pathname === '/about'
                        ? 'text-[#145072]'
                        : 'text-[#1C2B4A]/70 hover:text-[#145072]'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  <span>About Us</span>
                  <ChevronDown
                    className={`w-[18px] h-[18px] stroke-[2] transition-transform duration-200 ${
                      openDropdown === 'about' ? 'rotate-180' : ''
                    }`}
                  />
                  <span
                    className={`absolute bottom-4 left-3 right-3 2xl:left-4 2xl:right-4 h-px origin-left transition-transform duration-300 ${
                      openDropdown === 'about' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    } ${isSolid ? 'bg-[#145072]' : 'bg-white/50'}`}
                  />
                </button>

                {/* Standard Dropdown Panel (exact rrh.com.bd 240px rounded-xl panel) */}
                {openDropdown === 'about' && (
                  <div className="absolute top-full left-0 pt-2 z-50">
                    <div className="min-w-[240px] bg-white rounded-xl border border-black/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.12)] py-2">
                      <div className="px-2 flex flex-col gap-1">
                        {ABOUT_DROPDOWN_LINKS.map((item) => (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setOpenDropdown(null)}
                            className="rounded-lg p-3 text-[16px] leading-[24px] font-medium text-[#1C2B4A] hover:bg-[#EBF8FF] hover:text-[#145072] transition-colors"
                            style={{ fontFamily: "'Poppins', sans-serif" }}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Our Team */}
              <NavLink
                to="/team"
                onMouseEnter={() => setOpenDropdown(null)}
                className={({ isActive }) =>
                  `group relative py-5 px-3 2xl:px-4 text-[15px] tracking-[0.025em] whitespace-nowrap transition-colors duration-200 ${
                    isActive ? 'font-semibold' : 'font-medium hover:font-semibold'
                  } ${
                    isSolid
                      ? isActive
                        ? 'text-[#145072]'
                        : 'text-[#1C2B4A]/70 hover:text-[#145072]'
                      : isActive
                        ? 'text-white'
                        : 'text-white/90 hover:text-white'
                  }`
                }
              >
                <span>Our Team</span>
                <span
                  className={`absolute bottom-4 left-3 right-3 2xl:left-4 2xl:right-4 h-px origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                    isSolid ? 'bg-[#145072]' : 'bg-white/50'
                  }`}
                />
              </NavLink>
            </nav>

            {/* Right Control Cluster (Search Pill + Contact Us Pill on Desktop; Search + Hamburger < 1200px) */}
            <div className="flex items-center gap-1.5 xl:gap-4 shrink-0">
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
                    className={`w-[190px] 2xl:w-[200px] h-[43px] rounded-full px-3.5 py-2.5 flex items-center gap-2.5 text-[14px] transition-all duration-300 cursor-pointer ${
                      isSolid
                        ? 'bg-transparent border border-black/[0.08] text-black/40 hover:border-[#145072]/40'
                        : 'bg-white/[0.07] border border-white/15 backdrop-blur-[8px] text-white/60 hover:bg-white/[0.12]'
                    }`}
                  >
                    <Search
                      className={`w-5 h-5 stroke-[1.5] shrink-0 ${
                        isSolid ? 'text-black/40' : 'text-white/80'
                      }`}
                    />
                    <span className="truncate">Search</span>
                  </button>
                ) : (
                  <form
                    onSubmit={handleSearchSubmit}
                    className="w-[320px] 2xl:w-[340px] h-[43px] rounded-full px-3.5 bg-[#145072]/[0.05] border-[1.5px] border-[#145072] flex items-center gap-2.5"
                  >
                    <Search className="w-4 h-4 text-[#145072] shrink-0" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search services, U.S./UK tax..."
                      className="flex-1 min-w-0 bg-transparent text-[14px] text-[#1C2B4A] placeholder:text-[#1C2B4A]/50 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setSearchExpanded(false);
                        setSearchQuery('');
                      }}
                      aria-label="Close search"
                      className="text-[#145072] hover:opacity-70 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    {/* Instant Search Results Dropdown */}
                    <div className="absolute top-full right-0 mt-2 w-[360px] bg-white rounded-xl border border-black/[0.08] shadow-[0_12px_28px_rgba(16,24,40,0.14)] overflow-hidden z-50">
                      <div className="max-h-72 overflow-y-auto py-2">
                        {searchResults.map((res, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              navigate(res.path);
                              setSearchExpanded(false);
                              setSearchQuery('');
                            }}
                            className="w-full text-left px-4 py-2.5 hover:bg-[#EBF8FF] flex items-center justify-between gap-3 transition-colors cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="text-[14px] font-semibold text-[#1C2B4A] truncate">
                                {res.title}
                              </div>
                              <div className="text-[11px] font-medium text-[#145072]">
                                {res.category}
                              </div>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#145072]/60 shrink-0" />
                          </button>
                        ))}
                        {searchResults.length === 0 && (
                          <div className="px-4 py-6 text-center text-[13px] text-slate-500">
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
                className={`hidden xl:inline-flex items-center justify-center gap-2 min-w-[140px] h-[45px] rounded-full py-3 px-4 2xl:px-5 text-[14px] font-semibold tracking-[0.12em] whitespace-nowrap transition-all duration-300 ${
                  isSolid
                    ? 'bg-[#145072] hover:bg-[#0E3C56] text-white'
                    : 'bg-white hover:bg-[#EBF8FF] text-[#145072]'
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
                className={`xl:hidden w-10 h-10 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                  isSolid ? 'text-[#145072]' : 'text-white'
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
                className={`xl:hidden w-10 h-10 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                  isSolid ? 'text-[#145072]' : 'text-white'
                }`}
              >
                <Menu className="w-6 h-6 stroke-[1.75]" />
              </button>
            </div>
          </div>
        </div>

        {/* 3. Exact rrh.com.bd 3-Column Services Mega Menu (1280px × 440px centered) */}
        {openDropdown === 'services' && (
          <div className="hidden xl:flex justify-center absolute top-full left-0 right-0 z-50 pt-1 px-4">
            <div className="w-full max-w-[1280px] h-[440px] bg-white rounded-[10px] shadow-[0_12px_16px_-4px_rgba(16,24,40,0.08),0_4px_6px_-2px_rgba(16,24,40,0.03)] flex overflow-hidden">
              {/* Left Column: Category Switcher (w-[265px], bg-[#EBF8FF]) */}
              <div className="w-[265px] h-full bg-[#EBF8FF] rounded-l-[10px] pt-8 px-5 pb-5 shrink-0 flex flex-col">
                <div
                  className="text-[14px] leading-[20px] font-normal uppercase tracking-wider text-black mb-4 px-3"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Services
                </div>
                <div className="flex flex-col gap-1">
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
                        className={`relative w-[225px] text-left p-3 rounded-[8px] text-[16px] leading-[24px] transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#BDE8FF] font-semibold text-[#145072]'
                            : 'bg-transparent font-medium text-[#1C2B4A] hover:bg-[#BDE8FF]/50'
                        }`}
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {isActive && (
                          <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r bg-[#145072]" />
                        )}
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                <Link
                  to="/services"
                  onClick={() => setOpenDropdown(null)}
                  className="mt-auto px-3 py-2 text-[14px] font-semibold text-[#145072] hover:underline flex items-center gap-1.5"
                >
                  <span>View All Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Middle Column: 2-Column Sub-link Grid */}
              <div className="flex-1 py-8 px-6 min-w-0 flex flex-col">
                <div
                  className="text-[14px] leading-[20px] font-normal uppercase tracking-wider text-black/60 mb-5 px-3"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {activeCategory.heading}
                </div>

                <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                  {activeCategory.items.map((item, iIdx) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={iIdx}
                        to={item.path}
                        onClick={() => setOpenDropdown(null)}
                        className="group flex items-center gap-3 px-3 py-2 rounded-[8px] hover:bg-[#EBF8FF] transition-colors"
                      >
                        <div className="w-9 h-9 rounded-full bg-[#145072]/10 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-[#145072] stroke-[1.75]" />
                        </div>
                        <span className="text-[14px] leading-[20px] font-semibold text-black group-hover:text-[#145072] line-clamp-2">
                          {item.label}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Featured Photo Card (w-[318px] inside p-5 pl-0) */}
              <div className="py-5 pr-5 shrink-0">
                <Link
                  to={activeCategory.path}
                  onClick={() => setOpenDropdown(null)}
                  className="block w-[318px] h-[400px] bg-[#EBF8FF] rounded-[9px] p-5 group"
                >
                  <div className="relative w-full h-[360px] rounded-[6px] overflow-hidden bg-slate-900">
                    <img
                      src={activeCategory.featuredImage}
                      alt={activeCategory.label}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#145072] via-[#145072]/40 to-transparent" />
                    <span className="absolute top-3 right-3 w-[14px] h-[5px] rounded-full bg-white" />
                    <p
                      className="absolute inset-x-4 bottom-4 text-[16px] leading-[24px] font-semibold text-white"
                      style={{ fontFamily: "'Inter', sans-serif" }}
                    >
                      {activeCategory.featuredCaption}
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* 4. Exact rrh.com.bd Full-Screen Mobile / <1200px Drill-Down Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[60] bg-white flex flex-col xl:hidden overflow-y-auto">
          {/* Top Bar */}
          <div className="h-[72px] px-4 border-b border-black/[0.08] flex items-center justify-between shrink-0">
            <Link
              to="/"
              onClick={() => setDrawerOpen(false)}
              className="flex items-center gap-2.5 min-w-0"
            >
              <img
                src="/logo.webp"
                alt="RHA Advisory & Co."
                className="w-10 h-10 object-contain rounded-md"
              />
              <div className="min-w-0">
                <div className="text-[15px] font-bold text-[#145072] leading-tight truncate">
                  RHA Advisory &amp; Co.
                </div>
                <div className="text-[10.5px] text-[#1C2B4A]/70 truncate">
                  Tax Assistance · rha-advisory.com
                </div>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
              className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-[#145072] cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body: ROOT */}
          {drawerPanel === 'root' && (
            <div className="flex-1 flex flex-col">
              {/* Search Bar */}
              <div className="px-4 pt-4 pb-2">
                <form
                  onSubmit={handleSearchSubmit}
                  className="w-full rounded-full bg-[#F3F4F6] px-4 py-3 flex items-center gap-2.5"
                >
                  <Search className="w-5 h-5 text-black/40 shrink-0" />
                  <input
                    ref={drawerSearchRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search"
                    className="w-full bg-transparent text-[14px] text-[#1C2B4A] focus:outline-none"
                  />
                </form>

                {searchQuery.trim() && (
                  <div className="mt-2 border border-black/10 rounded-xl overflow-hidden divide-y divide-black/5">
                    {searchResults.slice(0, 5).map((res, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          navigate(res.path);
                          setDrawerOpen(false);
                          setSearchQuery('');
                        }}
                        className="w-full text-left px-4 py-3 text-[14px] font-medium text-[#145072] hover:bg-[#EBF8FF]"
                      >
                        {res.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Primary Nav */}
              <div className="px-4 pt-2">
                <Link
                  to="/"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-between py-4 border-b border-black/10 text-[16px] font-semibold text-[#145072]"
                >
                  <span>Home</span>
                </Link>

                <button
                  type="button"
                  onClick={() => setDrawerPanel('services')}
                  className="w-full flex items-center justify-between py-4 border-b border-black/10 text-[16px] font-semibold text-[#145072] cursor-pointer"
                >
                  <span>Services</span>
                  <ChevronRight className="w-[18px] h-[18px] text-[#145072]" />
                </button>

                <button
                  type="button"
                  onClick={() => setDrawerPanel('about')}
                  className="w-full flex items-center justify-between py-4 border-b border-black/10 text-[16px] font-semibold text-[#145072] cursor-pointer"
                >
                  <span>About Us</span>
                  <ChevronRight className="w-[18px] h-[18px] text-[#145072]" />
                </button>

                <Link
                  to="/team"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center justify-between py-4 border-b border-black/10 text-[16px] font-semibold text-[#145072]"
                >
                  <span>Our Team</span>
                </Link>
              </div>

              {/* Secondary Utility Links */}
              <div className="px-4 pt-4 pb-2 flex flex-col">
                <a
                  href="tel:+8801767690408"
                  className="py-3 text-[15px] font-medium text-[#145072] flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>+880 1767-690408</span>
                </a>
                <a
                  href="mailto:info@rha-advisory.com"
                  className="py-3 text-[15px] font-medium text-[#145072] flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  <span>info@rha-advisory.com</span>
                </a>
              </div>

              {/* Bottom Pinned CTA */}
              <div className="mt-auto px-4 pb-6 pt-4">
                <Link
                  to="/contact"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full py-3.5 rounded-full bg-[#145072] text-white font-semibold text-[14px] tracking-widest flex items-center justify-center gap-2"
                >
                  <Mail className="w-5 h-5" />
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>
          )}

          {/* Drawer Body: SERVICES Drill-Down Panel */}
          {drawerPanel === 'services' && (
            <div className="flex-1 flex flex-col">
              <div className="px-4 pt-5 pb-3">
                <button
                  type="button"
                  onClick={() => setDrawerPanel('root')}
                  className="inline-flex items-center gap-1 text-[12px] font-medium uppercase tracking-[0.08em] text-[#145072] mb-3 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back to menu</span>
                </button>
                <h2 className="text-[28px] font-bold leading-[1.2] text-[#145072]">
                  Services
                </h2>
              </div>

              <div className="px-4 flex-1">
                {SERVICE_CATEGORIES.map((cat, idx) => {
                  const isOpen = expandedDrawerCat === idx;
                  return (
                    <div key={cat.id} className="border-b border-black/10">
                      <div className="flex items-center justify-between">
                        <Link
                          to={cat.path}
                          onClick={() => setDrawerOpen(false)}
                          className="py-4 text-[16px] font-semibold text-[#145072] flex-1"
                        >
                          {cat.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setExpandedDrawerCat(isOpen ? -1 : idx)}
                          className="w-10 h-10 flex items-center justify-center text-[#145072] cursor-pointer"
                          aria-label={`Toggle ${cat.label}`}
                        >
                          <ChevronDown
                            className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                      </div>

                      {isOpen && (
                        <div className="pb-4 space-y-2">
                          {cat.items.map((item, iIdx) => {
                            const Icon = item.icon;
                            return (
                              <Link
                                key={iIdx}
                                to={item.path}
                                onClick={() => setDrawerOpen(false)}
                                className="flex items-center gap-3 py-1.5"
                              >
                                <div className="w-9 h-9 rounded-full bg-[#145072]/10 flex items-center justify-center shrink-0">
                                  <Icon className="w-4 h-4 text-[#145072]" />
                                </div>
                                <span className="text-[14px] font-medium text-[#145072]">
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
              <div className="mt-auto bg-[#EBF8FF] px-4 py-6 space-y-3">
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900">
                  <img
                    src={SERVICE_CATEGORIES[0].featuredImage}
                    alt="RHA Advisory & Co."
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-[#145072]/92 px-4 py-2.5 text-[14px] font-semibold text-white">
                    {SERVICE_CATEGORIES[0].featuredCaption}
                  </div>
                </div>
                <Link
                  to="/contact"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#145072]"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}

          {/* Drawer Body: ABOUT US Drill-Down Panel */}
          {drawerPanel === 'about' && (
            <div className="flex-1 flex flex-col">
              <div className="px-4 pt-5 pb-3">
                <button
                  type="button"
                  onClick={() => setDrawerPanel('root')}
                  className="inline-flex items-center gap-1 text-[12px] font-medium uppercase tracking-[0.08em] text-[#145072] mb-3 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back to menu</span>
                </button>
                <h2 className="text-[28px] font-bold leading-[1.2] text-[#145072]">
                  About Us
                </h2>
              </div>

              <div className="px-4">
                {ABOUT_DROPDOWN_LINKS.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setDrawerOpen(false)}
                    className="flex items-center justify-between py-4 border-b border-black/10 text-[16px] font-semibold text-[#145072]"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-[18px] h-[18px] text-[#145072]" />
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
