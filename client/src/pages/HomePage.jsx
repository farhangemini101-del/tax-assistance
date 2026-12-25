import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import RevealOnScroll from '../components/RevealOnScroll';
import {
  ShieldCheck,
  ArrowRight,
  ArrowUp,
  Building2,
  Receipt,
  TrendingUp,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';

// Odometer digit-strip counter inspired by rrh.com.bd
function OdometerCounter({ target, suffix = '', isVisible }) {
  const digits = String(target).split('');
  return (
    <span className="inline-flex items-baseline font-bold text-4xl sm:text-5xl text-[#0E5070] tracking-tight leading-none">
      {digits.map((char, idx) => {
        const num = parseInt(char, 10);
        if (Number.isNaN(num)) {
          return <span key={idx}>{char}</span>;
        }
        return (
          <span
            key={idx}
            className="inline-block h-[1em] overflow-hidden align-top"
          >
            <span
              className="flex flex-col transition-transform duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: isVisible ? `translateY(-${num}em)` : 'translateY(0em)'
              }}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                <span key={d} className="h-[1em] leading-[1em] block">
                  {d}
                </span>
              ))}
            </span>
          </span>
        );
      })}
      {suffix && <span>{suffix}</span>}
    </span>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [preloaderFading, setPreloaderFading] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const statsRef = useRef(null);

  // Brief rrh.com.bd-style preloader reveal
  useEffect(() => {
    const fadeTimer = setTimeout(() => setPreloaderFading(true), 380);
    const hideTimer = setTimeout(() => setPreloaderVisible(false), 780);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  // Odometer scroll trigger
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Floating "Top" button visibility
  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 450);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const presenceSectors = [
    {
      title: 'Banking & Finance',
      tag: 'FINANCIAL SECTOR',
      image: 'https://images.unsplash.com/photo-1755147047167-f957467d0530?auto=format&fit=crop&w=1200&q=80',
      items: [
        'Commercial Banks & NBFIs',
        'Corporate Direct Taxation',
        'AIT & Withholding Reconciliations',
        'Taxes Appellate Tribunal Defense',
        'Monthly VAT Mushak 9.1 Filing',
        'Statutory Audit Report Coordination'
      ]
    },
    {
      title: 'Development & NGOs',
      tag: 'INGO & SOCIAL',
      image: 'https://images.unsplash.com/photo-1787063757757-6609756ad14f?auto=format&fit=crop&w=1200&q=80',
      items: [
        'International Development NGOs',
        'NGO Affairs Bureau Compliance',
        'Donor Grant Tax Exemptions',
        'Expatriate Tax Filings',
        'Provident & Gratuity Fund Advisory',
        'Project Audit Coordination'
      ]
    },
    {
      title: 'Consumer & Retail',
      tag: 'FMCG & RETAIL',
      image: 'https://images.unsplash.com/photo-1699549196390-e31bfc88536d?auto=format&fit=crop&w=1200&q=80',
      items: [
        'Fast-Moving Consumer Goods',
        'Mushak 4.3 Input-Output Coefficients',
        'Distributor TDS & VDS Compliance',
        'Inventory & Asset Verification',
        'Corporate Tax Return (Sec 177)',
        'ERP & QuickBooks Integration'
      ]
    },
    {
      title: 'Textiles & RMG',
      tag: 'MANUFACTURING',
      image: 'https://images.unsplash.com/photo-1758789667762-56175fe4601c?auto=format&fit=crop&w=1200&q=80',
      items: [
        'Apparel & Export Manufacturing',
        'Export Tax & SRO Optimization',
        'Bonded Warehouse Advisory',
        'Payroll & WPPF Management',
        'Cash Incentive Documentation',
        'Physical Stock & Asset Audits'
      ]
    },
    {
      title: 'U.S. & UK Businesses',
      tag: 'GLOBAL TAX',
      image: 'https://images.unsplash.com/photo-1760921678729-9658c8b792bb?auto=format&fit=crop&w=1200&q=80',
      items: [
        'U.S. Corporation Income Tax Return',
        'U.S. Based Bookkeeping',
        'UK-based accounting and bookkeeping',
        'Corporation Tax Returns - CT 600 Return',
        'Cloud QuickBooks & Xero Reporting',
        'Cross-Border Financial Advisory'
      ]
    },
    {
      title: 'Energy & Pharma',
      tag: 'INFRASTRUCTURE',
      image: 'https://images.unsplash.com/photo-1786913507428-9e29d6514619?auto=format&fit=crop&w=1200&q=80',
      items: [
        'Power & Infrastructure Projects',
        'Pharmaceuticals & Healthcare',
        'BIDA Work Permits & E-Visas',
        'RJSC Secretarial & Filings',
        'Transfer Pricing Documentation',
        'Outward Remittance Approvals'
      ]
    }
  ];

  const briefServices = [
    {
      id: 'audit-assurance',
      title: 'Audit Support & Assurance',
      description:
        'RHA Advisory & Co. helps clients obtain statutory audit reports from chartered accountancy firms, alongside internal control reviews.',
      icon: ShieldCheck,
      bg: 'from-[#081d2c] via-[#0E5070]/85 to-[#061923]'
    },
    {
      id: 'taxation',
      title: 'Taxation & VAT',
      description:
        'Bangladesh corporate & personal tax, Mushak 9.1 VAT, U.S. Corporation Income Tax Return, and UK CT 600 Return.',
      icon: Receipt,
      bg: 'from-[#0a2236] via-[#14557a]/85 to-[#061923]'
    },
    {
      id: 'consulting',
      title: 'Consulting & Accounting',
      description:
        'U.S. Based Bookkeeping, UK-based accounting and bookkeeping, QuickBooks cloud automation, payroll, and SOPs.',
      icon: TrendingUp,
      bg: 'from-[#07262e] via-[#0f6470]/85 to-[#061923]'
    },
    {
      id: 'business-support',
      title: 'Business Support Services',
      description:
        'RJSC company incorporation and secretarial compliance, BIDA work permits, trade licenses, and government registrations.',
      icon: Building2,
      bg: 'from-[#0d1f3a] via-[#1b4675]/85 to-[#061923]'
    }
  ];

  const bentoFocus = [
    {
      title: 'U.S. Corporation Income Tax Return',
      tag: 'U.S. FEDERAL TAX',
      summary: 'Accurate preparation, schedules, and timely compliance for U.S. corporate entities.',
      span: 'xl:col-span-2 xl:row-span-1',
      gradient: 'from-[#082438] via-[#0E5070] to-[#0a3652]',
      path: '/services/taxation'
    },
    {
      title: 'Corporation Tax Returns - CT 600 Return',
      tag: 'UK HMRC COMPLIANCE',
      summary: 'End-to-end UK company corporation tax computations and CT 600 return filing support.',
      span: 'xl:col-span-1 xl:row-span-2',
      gradient: 'from-[#0a1d36] via-[#173f6e] to-[#07192b]',
      path: '/services/taxation'
    },
    {
      title: 'U.S. Based Bookkeeping',
      tag: 'U.S. ACCOUNTING',
      summary: 'Structured monthly reconciliations, ledgers, and QuickBooks reporting for U.S. businesses.',
      span: 'xl:col-span-1 xl:row-span-1',
      gradient: 'from-[#072a33] via-[#0e5a6b] to-[#061f26]',
      path: '/services/consulting'
    },
    {
      title: 'UK-based accounting and bookkeeping',
      tag: 'UK ACCOUNTING',
      summary: 'Reliable day-to-day bookkeeping, management accounts, and statutory readiness for UK firms.',
      span: 'xl:col-span-1 xl:row-span-1',
      gradient: 'from-[#0c253b] via-[#144c75] to-[#081c2e]',
      path: '/services/consulting'
    }
  ];

  return (
    <div className="relative">
      {/* Brief rrh.com.bd Preloader Overlay */}
      {preloaderVisible && (
        <div
          role="status"
          aria-label="Loading"
          className={`fixed inset-0 z-[100] bg-[#061923] flex flex-col items-center justify-center transition-opacity duration-400 pointer-events-none ${
            preloaderFading ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="w-20 h-20 rounded-2xl bg-white p-2 shadow-2xl animate-pulse flex items-center justify-center">
            <img
              src="/logo.webp"
              alt="RHA Advisory & Co."
              className="w-full h-full object-contain"
            />
          </div>
          <p className="mt-4 text-sm font-semibold tracking-widest uppercase text-sky-200">
            RHA Advisory &amp; Co.
          </p>
        </div>
      )}

      {/* Full-Bleed Rotating Hero */}
      <Hero onNavigate={(target) => navigate(`/${target}`)} />

      {/* Curtain Scroll Content Wrapper sliding up over the fixed Hero */}
      <div className="relative z-10 bg-white">
        {/* SECTION 1: Editorial Intro + Shimmer Visual + Odometer Counters ("Who we are") */}
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Left Shimmer Media Frame */}
              <div className="lg:col-span-5">
                <div className="relative rounded-[20px] overflow-hidden bg-[#061923] aspect-[4/4.3] shadow-xl group">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0E5070] via-[#062436] to-[#04121c] transition-transform duration-700 group-hover:scale-105"></div>

                  {/* Diagonal Skewed Light-Sweep Shimmer */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent blur-[3px] mix-blend-screen rrh-shimmer-sweep"></div>
                  </div>

                  <div className="relative z-10 h-full p-8 flex flex-col justify-between text-white">
                    <div className="w-16 h-16 rounded-2xl bg-white p-2 shadow-lg">
                      <img
                        src="/logo.webp"
                        alt="RHA Advisory & Co. Logo"
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="space-y-3">
                      <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#3EC3A4]">
                        rha-advisory.com
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold leading-snug">
                        RHA Advisory &amp; Co.
                      </h3>
                      <p className="text-base text-sky-100 leading-relaxed">
                        Tax Assistance · Tax &amp; Advisory Services. Independent member of the Dhaka Taxes Bar Association.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Statement + Odometer Metrics + Pill CTA */}
              <div className="lg:col-span-7 space-y-7" ref={statsRef}>
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#0E5070] block">
                    Who We Are
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-semibold text-[#0E5070] leading-tight">
                    Practical Advice, Ethical Leadership &amp; Global Tax Precision
                  </h2>
                  <p className="text-lg text-slate-700 leading-relaxed">
                    RHA Advisory &amp; Co. (Tax Assistance) helps clients obtain statutory audit reports from chartered accountancy firms, and delivers Bangladesh, U.S. &amp; UK tax, bookkeeping, and business support services.
                  </p>
                </div>

                {/* 3 Odometer Rolling Counters */}
                <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-4 border-t border-slate-200">
                  <div>
                    <OdometerCounter target={250} suffix="+" isVisible={statsVisible} />
                    <p className="text-sm sm:text-base font-medium text-slate-600 mt-1.5">
                      Individual Clients
                    </p>
                  </div>
                  <div>
                    <OdometerCounter target={40} suffix="+" isVisible={statsVisible} />
                    <p className="text-sm sm:text-base font-medium text-slate-600 mt-1.5">
                      Corporate Partners
                    </p>
                  </div>
                  <div>
                    <OdometerCounter target={12} isVisible={statsVisible} />
                    <p className="text-sm sm:text-base font-medium text-slate-600 mt-1.5">
                      Core Specialists
                    </p>
                  </div>
                </div>

                {/* Dark-Teal Pill CTA with Circular Arrow Badge */}
                <div className="pt-2">
                  <Link
                    to="/about"
                    className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#0E5070] hover:bg-[#083352] text-white font-semibold text-base shadow-md transition"
                  >
                    <span>About Us</span>
                    <span className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Expanding Sector Accordion ("Our Presence" — bg-[#F0F7FC]) */}
        <section className="py-16 sm:py-24 ice-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <RevealOnScroll mode="left">
              <div className="max-w-2xl space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#0E5070] block">
                  Our Presence
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900">
                  Industries &amp; Jurisdictions We Serve
                </h2>
              </div>
            </RevealOnScroll>

            {/* Desktop Horizontal Expanding Accordion with Realistic Editorial Photography */}
            <div className="hidden lg:flex gap-3 h-[430px]">
              {presenceSectors.map((sector, idx) => {
                const isActive = idx === activeAccordion;
                return (
                  <div
                    key={idx}
                    onClick={() => setActiveAccordion(idx)}
                    onMouseEnter={() => setActiveAccordion(idx)}
                    className={`group relative rounded-[20px] overflow-hidden cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_8px_28px_rgba(15,23,42,0.14)] bg-slate-900 ${
                      isActive ? 'flex-[4.5]' : 'flex-[0.75] hover:flex-[0.9]'
                    }`}
                  >
                    {/* Real Editorial Background Photograph */}
                    <img
                      src={sector.image}
                      alt={sector.title}
                      loading="lazy"
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                        isActive
                          ? 'scale-105 filter brightness-90 contrast-105'
                          : 'scale-100 filter grayscale-[40%] brightness-75 group-hover:grayscale-0 group-hover:brightness-90'
                      }`}
                    />

                    {/* Realistic Dark Architectural Scrim for Crisp Readability */}
                    <div
                      className={`absolute inset-0 transition-colors duration-500 ${
                        isActive
                          ? 'bg-gradient-to-t from-slate-950/92 via-slate-950/65 to-slate-900/40'
                          : 'bg-slate-950/55 group-hover:bg-slate-950/40'
                      }`}
                    ></div>

                    {/* Collapsed Vertical Label */}
                    {!isActive && (
                      <div className="relative z-10 h-full flex items-center justify-center p-2">
                        <span
                          className="text-xs font-bold uppercase tracking-widest text-white/85 group-hover:text-white whitespace-nowrap drop-shadow"
                          style={{
                            writingMode: 'vertical-rl',
                            transform: 'rotate(180deg)'
                          }}
                        >
                          {sector.title}
                        </span>
                      </div>
                    )}

                    {/* Expanded Content + Vertical Marquee */}
                    {isActive && (
                      <div className="relative z-10 h-full p-8 flex flex-col justify-between text-white">
                        <div>
                          <span className="text-xs font-bold uppercase tracking-widest text-amber-300 drop-shadow-sm">
                            {sector.tag}
                          </span>
                          <h3 className="text-2xl sm:text-3xl font-bold mt-1 pb-4 border-b border-white/25 drop-shadow-sm">
                            {sector.title}
                          </h3>
                        </div>

                        {/* Continuous Vertical Marquee */}
                        <div className="relative h-56 overflow-hidden my-3">
                          <div className="presence-brand-marquee">
                            {[...sector.items, ...sector.items].map((item, iIdx) => (
                              <div
                                key={iIdx}
                                className="py-2.5 border-b border-white/15 text-base font-medium text-slate-100"
                              >
                                {item}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mobile/Tablet Stackable Cards with Photography */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
              {presenceSectors.map((sector, idx) => (
                <div
                  key={idx}
                  className="relative rounded-2xl overflow-hidden p-6 text-white bg-slate-900 shadow-md"
                >
                  <img
                    src={sector.image}
                    alt={sector.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover brightness-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/70 to-slate-900/50"></div>
                  <div className="relative z-10">
                    <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
                      {sector.tag}
                    </span>
                    <h3 className="text-xl font-bold mt-1 mb-3">{sector.title}</h3>
                    <ul className="space-y-1.5 text-sm text-slate-100">
                      {sector.items.slice(0, 4).map((item, i) => (
                        <li key={i}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: Brief Service Cards with grid-rows-[0fr -> 1fr] Hover Reveal ("Our Services") */}
        <section className="py-16 sm:py-24 ice-section border-t border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <RevealOnScroll mode="left">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#0E5070] block">
                    Our Services
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 mt-1">
                    Core Practice Pillars
                  </h2>
                </div>

                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2 text-base font-semibold text-[#0E5070]"
                >
                  <span>View Detailed Services</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </RevealOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {briefServices.map((svc) => {
                const Icon = svc.icon;
                return (
                  <Link
                    key={svc.id}
                    to={`/services/${svc.id}`}
                    className={`group relative rounded-[20px] overflow-hidden min-h-[340px] p-7 flex flex-col justify-between text-white bg-gradient-to-br ${svc.bg} shadow-lg`}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center text-[#3EC3A4]">
                      <Icon className="w-6 h-6" />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">
                        {svc.title}
                      </h3>
                      <p className="text-sm sm:text-base text-sky-100 leading-relaxed">
                        {svc.description}
                      </p>

                      {/* rrh.com.bd grid-rows-[0fr -> 1fr] hover reveal */}
                      <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                        <div className="overflow-hidden">
                          <div className="pt-4 mt-4 border-t border-white/20 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#3EC3A4]">
                            <span>Explore Service</span>
                            <ArrowRight className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4: Asymmetric Bento Grid ("International Tax & Bookkeeping") */}
        <section className="py-16 sm:py-24 ice-section border-t border-slate-200/70">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <RevealOnScroll mode="left">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#0E5070] block">
                    Global Compliance
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 mt-1">
                    U.S. &amp; UK Tax and Bookkeeping
                  </h2>
                </div>

                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0E5070] text-[#0E5070] hover:bg-[#0E5070] hover:text-white font-semibold text-sm transition"
                >
                  <span>See All Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </RevealOnScroll>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 xl:grid-rows-2 gap-5 xl:h-[520px]">
              {bentoFocus.map((card, idx) => (
                <Link
                  key={idx}
                  to={card.path}
                  className={`group relative rounded-[16px] overflow-hidden p-7 flex flex-col justify-end text-white bg-gradient-to-br ${card.gradient} shadow-md min-h-[240px] ${card.span}`}
                >
                  {/* Hover Tint Overlay */}
                  <div className="absolute inset-0 bg-[#145072]/0 group-hover:bg-[#145072]/25 transition-colors duration-500"></div>

                  <div className="relative z-10 space-y-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#3EC3A4]">
                      {card.tag}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                      <span className="rrh-underline-draw pb-0.5">{card.title}</span>
                    </h3>

                    {/* Hover Summary Reveal */}
                    <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                      <div className="overflow-hidden">
                        <p className="pt-2 text-base text-sky-100 leading-relaxed">
                          {card.summary}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: Clear Contact CTA Banner */}
        <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rrh-hero-gradient rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-xl">
              <div className="space-y-3 max-w-2xl">
                <span className="text-xs font-bold text-[#3EC3A4] uppercase tracking-widest">
                  Get In Touch
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white">
                  Speak With RHA Advisory &amp; Co.
                </h2>
                <p className="text-lg text-slate-200 leading-relaxed">
                  Direct, confidential guidance for Bangladesh tax, U.S. &amp; UK bookkeeping and corporate tax, statutory audit report coordination, and business support.
                </p>
                <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-base text-sky-100">
                  <a href="tel:+8801767690408" className="inline-flex items-center gap-2 hover:text-[#3EC3A4] transition">
                    <Phone className="w-4 h-4 text-[#3EC3A4]" />
                    <span>+880 1767-690408</span>
                  </a>
                  <a href="mailto:info@rha-advisory.com" className="inline-flex items-center gap-2 hover:text-[#3EC3A4] transition">
                    <Mail className="w-4 h-4 text-[#3EC3A4]" />
                    <span>info@rha-advisory.com</span>
                  </a>
                  <span className="inline-flex items-center gap-2 text-slate-200">
                    <MapPin className="w-4 h-4 text-[#3EC3A4]" />
                    <span>Road No. 11, Dhaka 1213</span>
                  </span>
                </div>
              </div>

              <Link
                to="/contact"
                className="px-7 py-3.5 rounded-full bg-white hover:bg-sky-50 text-[#0E5070] font-bold text-base shadow-lg transition inline-flex items-center gap-2 shrink-0"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Persistent Floating Circular "Top" Button (56x56px white circle, rrh.com.bd style) */}
      {showTopBtn && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 w-14 h-14 rounded-full bg-white text-[#0E5070] shadow-[0_8px_32px_rgba(10,30,53,0.18)] hover:shadow-[0_12px_36px_rgba(10,30,53,0.28)] border border-slate-200 flex flex-col items-center justify-center transition-all duration-300 cursor-pointer"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
          <span className="text-[10px] font-bold uppercase tracking-wider leading-none mt-0.5">
            Top
          </span>
        </button>
      )}
    </div>
  );
}
