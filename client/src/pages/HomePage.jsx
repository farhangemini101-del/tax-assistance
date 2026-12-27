import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp } from 'lucide-react';
import Hero from '../components/Hero';
import LeadershipSection from '../components/LeadershipSection';
import { useInView, MaskReveal, ZoomImage, LightSweep, SectionHeading } from '../components/MotionReveal';

const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';

const STATS = [
  { value: 250, suffix: '+', label: 'Individual Clients' },
  { value: 40, suffix: '+', label: 'Corporate Partners' },
  { value: 12, suffix: '', label: 'Core Specialists' }
];

const SECTORS = [
  {
    title: 'Banking & Finance',
    image: '/home/sector-banking.webp',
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
    image: '/home/sector-ngo.webp',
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
    image: '/home/sector-retail.webp',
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
    image: '/home/sector-rmg.webp',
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
    image: '/home/sector-global.webp',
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
    image: '/home/sector-energy.webp',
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

const SERVICES = [
  {
    id: 'audit-assurance',
    title: 'Audit Support & Assurance',
    description: 'Helping clients obtain statutory audit reports from chartered accountancy firms.',
    image: '/home/service-audit.webp'
  },
  {
    id: 'taxation',
    title: 'Taxation & VAT',
    description: 'Bangladesh, U.S. and UK tax returns, planning and monthly VAT filing.',
    image: '/home/service-tax.webp'
  },
  {
    id: 'consulting',
    title: 'Consulting & Accounting',
    description: 'U.S. and UK bookkeeping, QuickBooks automation, payroll and SOPs.',
    image: '/home/service-consulting.webp'
  },
  {
    id: 'business-support',
    title: 'Business Support Services',
    description: 'RJSC incorporation, BIDA work permits, licences and registrations.',
    image: '/home/service-business.webp'
  }
];

const FOCUS_TILES = [
  {
    title: 'U.S. Corporation Income Tax Return',
    summary: 'Accurate preparation, schedules, and timely compliance for U.S. corporate entities.',
    image: '/home/focus-us-tax.webp',
    span: 'md:col-span-2',
    path: '/services/taxation'
  },
  {
    title: 'Corporation Tax Returns - CT 600 Return',
    summary: 'End-to-end UK company corporation tax computations and CT 600 return filing support.',
    image: '/home/focus-uk-tax.webp',
    span: 'xl:row-span-2 md:max-xl:col-span-2',
    path: '/services/taxation'
  },
  {
    title: 'U.S. Based Bookkeeping',
    summary: 'Structured monthly reconciliations, ledgers, and QuickBooks reporting for U.S. businesses.',
    image: '/home/focus-us-books.webp',
    span: '',
    path: '/services/consulting'
  },
  {
    title: 'UK-based accounting and bookkeeping',
    summary: 'Reliable day-to-day bookkeeping, management accounts, and statutory readiness for UK firms.',
    image: '/home/focus-uk-books.webp',
    span: '',
    path: '/services/consulting'
  }
];

// Each digit rolls up from 0 to its final value.
function RollingNumber({ value, suffix, inView }) {
  return (
    <span className="flex items-center h-[42px] text-[34px] xl:text-[36px] font-semibold leading-none text-brand [font-family:Poppins,sans-serif]">
      <span className="sr-only">{value}{suffix}</span>
      <span aria-hidden="true" className="inline-flex">
        {String(value).split('').map((digit, idx) => (
          <span key={idx} className="relative inline-block h-[1em] overflow-hidden">
            <span className="invisible">{digit}</span>
            <span
              className={`absolute inset-x-0 top-0 flex flex-col items-center transition-transform duration-[1800ms] ${EASE}`}
              style={{
                transform: `translateY(-${inView ? digit : 0}em)`,
                transitionDelay: `${idx * 120}ms`
              }}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                <span key={d} className="block h-[1em] leading-none">{d}</span>
              ))}
            </span>
          </span>
        ))}
        {suffix}
      </span>
    </span>
  );
}

function WhoWeAre() {
  const [photoRef, photoInView] = useInView(0.25);
  const [statsRef, statsInView] = useInView(0.3);

  return (
    <section className="bg-white overflow-hidden">
      <div className="home-container py-[56px] lg:py-[64px] xl:py-[80px] flex flex-col lg:flex-row gap-[32px] lg:gap-[40px] xl:gap-[48px]">
        <div
          ref={photoRef}
          className="group relative shrink-0 w-full aspect-square max-h-[520px] lg:aspect-auto lg:w-[440px] xl:w-[520px] lg:min-h-[520px] rounded-[20px] overflow-hidden bg-ice"
        >
          <ZoomImage src="/home/who-we-are.webp" alt="Three colleagues looking out over a city" inView={photoInView} />
          <LightSweep inView={photoInView} />
        </div>

        <div className="flex-1 min-w-0 flex flex-col">
          <MaskReveal>
            <p className="home-label">Who we are</p>
          </MaskReveal>
          <MaskReveal delay={100} className="mt-[12px]">
            <h2 className="font-medium text-brand !tracking-normal text-[25px] leading-[35px] lg:text-[29px] lg:leading-[41px] xl:text-[34px] xl:leading-[48px]">
              RHA Advisory &amp; Co. helps clients obtain statutory audit reports from chartered accountancy firms, and
              delivers Bangladesh, U.S. &amp; UK tax, bookkeeping, and business support services.
            </h2>
          </MaskReveal>

          <div ref={statsRef} className="mt-[40px] xl:mt-[52px] flex flex-col sm:flex-row gap-[24px]">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex-1 transition duration-700 ${EASE} ${
                  idx > 0 ? 'sm:border-l-2 sm:border-[#D9D9D9] sm:pl-[24px]' : ''
                } ${statsInView ? '' : 'opacity-0 translate-y-[48px]'}`}
                style={{ transitionDelay: `${idx * 120}ms` }}
              >
                <RollingNumber value={stat.value} suffix={stat.suffix} inView={statsInView} />
                <p className="mt-[10px] text-[16px] leading-[22px] text-[#0F172B]/80">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-[36px] lg:mt-auto lg:pt-[32px]">
            <Link
              to="/about"
              className="group relative flex items-center w-[232px] h-[56px] rounded-full overflow-hidden brand-gradient text-[18px] text-white"
            >
              <span className="pl-[24px]">Learn more</span>
              <span
                className={`absolute top-[8px] right-[8px] w-[52px] h-[40px] rounded-full bg-white text-night flex items-center justify-center transition-transform duration-[1100ms] delay-300 ${EASE} ${
                  statsInView ? '' : '-translate-x-[164px]'
                }`}
              >
                <ArrowRight className="w-[20px] h-[20px] transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// Names roll upward like a drum: largest in the middle, fading at both ends.
function NameDrum({ items }) {
  const [step, setStep] = useState(0);
  const rows = [...items, ...items];
  const count = rows.length;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setStep((s) => s + 1), 1700);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="relative block h-[230px] xl:h-[260px] overflow-hidden">
      {rows.map((item, idx) => {
        const half = count / 2;
        const offset = ((((idx - step + half) % count) + count) % count) - half;
        const distance = Math.abs(offset);
        return (
          <span
            key={idx}
            aria-hidden={idx >= items.length}
            className={`absolute inset-x-0 top-1/2 -mt-[26px] h-[52px] flex items-center justify-center text-center border-b border-white/15 text-[15px] sm:text-[20px] xl:text-[23px] leading-tight text-white [font-family:Poppins,sans-serif] transition duration-700 ${EASE}`}
            style={{
              transform: `translateY(${offset * 52}px) scale(${Math.max(1 - distance * 0.12, 0.6)})`,
              opacity: [1, 0.8, 0.35][distance] ?? 0
            }}
          >
            {item}
          </span>
        );
      })}
    </span>
  );
}

function Presence() {
  const [active, setActive] = useState(0);
  const [ref, inView] = useInView(0.15);

  return (
    <section aria-label="Our presence" className="bg-ice overflow-hidden">
      <div className="home-container py-[56px] lg:py-[64px] xl:py-[80px]">
        <SectionHeading label="Our presence" title="Industries & Jurisdictions We Serve" className="max-w-[560px]" />

        <div
          ref={ref}
          className="mt-[32px] xl:mt-[48px] flex gap-[10px] h-[360px] xl:h-[400px] overflow-x-auto xl:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SECTORS.map((sector, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={sector.title}
                type="button"
                aria-expanded={isActive}
                aria-label={sector.title}
                onClick={() => setActive(idx)}
                onMouseEnter={() => setActive(idx)}
                onFocus={() => setActive(idx)}
                className={`group relative h-full shrink-0 rounded-[20px] overflow-hidden text-left cursor-pointer shadow-[0_6px_20px_rgba(10,34,64,0.12)] transition-all duration-700 ${EASE} ${
                  isActive ? 'grow basis-[290px] sm:basis-[340px]' : 'grow-0 basis-[56px] sm:basis-[72px] xl:basis-[80px]'
                } ${inView ? '' : 'opacity-0 translate-y-[72px] scale-[0.94]'}`}
                style={{ transitionDelay: inView ? '0ms' : `${idx * 70}ms` }}
              >
                <ZoomImage src={sector.image} inView={inView} />
                <span
                  className={`absolute inset-0 transition-colors duration-500 ${
                    isActive ? 'bg-[#04111A]/70' : 'bg-black/45 group-hover:bg-black/30'
                  }`}
                ></span>

                {isActive ? (
                  <span className="home-fade-in absolute inset-0 z-10 flex flex-col px-[20px] py-[24px] sm:p-[28px]">
                    <span className="block pb-[16px] border-b border-white/25 text-[20px] xl:text-[24px] leading-[30px] font-medium text-white whitespace-nowrap [font-family:Poppins,sans-serif]">
                      {sector.title}
                    </span>
                    <span className="block my-auto w-full max-w-[520px] mx-auto">
                      <NameDrum items={sector.items} />
                    </span>
                  </span>
                ) : (
                  <span className="absolute inset-0 z-10 flex items-center justify-center">
                    <span className="[writing-mode:vertical-rl] rotate-180 whitespace-nowrap uppercase font-semibold text-[13px] xl:text-[14px] tracking-[0.08em] text-white [font-family:Poppins,sans-serif]">
                      {sector.title}
                    </span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ServiceCards() {
  const [ref, inView] = useInView(0.15);

  return (
    <section className="bg-ice overflow-hidden">
      <div className="home-container py-[56px] lg:py-[64px] xl:py-[80px]">
        <SectionHeading from="left" label="Our services" title="Core Practice Pillars" />

        <div ref={ref} className="mt-[40px] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-[24px]">
          {SERVICES.map((service, idx) => (
            <Link
              key={service.id}
              to={`/services/${service.id}`}
              className={`group relative flex flex-col justify-end h-[360px] xl:h-[380px] rounded-[20px] overflow-hidden transition duration-[1000ms] ${EASE} ${
                inView ? '' : 'opacity-0 max-xl:translate-y-[48px] xl:translate-x-[var(--fan)]'
              }`}
              style={{ '--fan': `${(1.5 - idx) * 70}%` }}
            >
              <ZoomImage src={service.image} inView={inView} />
              <span className="absolute inset-0 bg-gradient-to-t from-night/95 via-night/60 to-night/5"></span>
              <LightSweep inView={inView} />
              <span className="relative z-10 block p-[24px]">
                <h3 className="font-medium text-white !tracking-normal text-[22px] leading-[29px]">{service.title}</h3>
                <p className="mt-[10px] text-[18px] leading-[26px] text-white/95">{service.description}</p>
                <span className={`grid grid-rows-[1fr] xl:grid-rows-[0fr] xl:group-hover:grid-rows-[1fr] xl:group-focus-visible:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ${EASE}`}>
                  <span className="overflow-hidden">
                    <span className="flex items-center gap-2 pt-[18px] text-[14px] uppercase tracking-wide text-white">
                      Explore Service
                      <ArrowRight className="w-[16px] h-[16px]" />
                    </span>
                  </span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function FocusTiles() {
  const [ref, inView] = useInView(0.1);

  return (
    <section className="bg-ice overflow-hidden">
      <div className="home-container py-[56px] sm:py-[64px] lg:py-[80px] xl:py-[100px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[24px]">
          <SectionHeading from="left" label="Global compliance" title="U.S. & UK Tax and Bookkeeping" />
          <Link
            to="/services"
            className="self-start md:self-auto shrink-0 inline-flex items-center h-[50px] px-[28px] rounded-full border border-brand text-[16px] font-medium text-brand hover:bg-brand hover:text-white transition-colors"
          >
            See more
          </Link>
        </div>

        <div ref={ref} className="mt-[40px] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 xl:grid-rows-2 gap-[24px] xl:h-[760px]">
          {FOCUS_TILES.map((tile, idx) => (
            <Link
              key={tile.title}
              to={tile.path}
              className={`group relative flex flex-col justify-end min-h-[300px] rounded-[16px] overflow-hidden transition duration-[900ms] ${EASE} ${tile.span} ${
                inView ? '' : 'opacity-0 translate-y-[56px]'
              }`}
              style={{ transitionDelay: `${idx * 110}ms` }}
            >
              <ZoomImage src={tile.image} inView={inView} />
              <span className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/30 to-transparent"></span>
              <span className="absolute inset-0 bg-brand/0 group-hover:bg-brand/40 transition-colors duration-500"></span>
              <span className="relative z-10 block p-[28px]">
                <h3 className="font-semibold text-white !tracking-normal text-[22px] leading-[30px]">
                  <span className="rrh-underline-draw pb-0.5">{tile.title}</span>
                </h3>
                <span className={`grid grid-rows-[1fr] xl:grid-rows-[0fr] xl:group-hover:grid-rows-[1fr] xl:group-focus-visible:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ${EASE}`}>
                  <span className="overflow-hidden">
                    <span className="block pt-[10px] text-[18px] leading-[27px] text-white/95">{tile.summary}</span>
                  </span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage({ team = [] }) {
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [preloaderFading, setPreloaderFading] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  // Brief rrh.com.bd-style preloader reveal
  useEffect(() => {
    const fadeTimer = setTimeout(() => setPreloaderFading(true), 380);
    const hideTimer = setTimeout(() => setPreloaderVisible(false), 780);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  // Floating "Top" button visibility
  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 450);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative">
      {/* Brief rrh.com.bd Preloader Overlay */}
      {preloaderVisible && (
        <div
          role="status"
          aria-label="Loading"
          className={`fixed inset-0 z-[100] bg-night flex flex-col items-center justify-center transition-opacity duration-400 pointer-events-none ${
            preloaderFading ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <img src="/logo-light.webp" alt="RHA Advisory & Co." className="w-[240px] h-auto animate-pulse" />
        </div>
      )}

      <Hero />

      {/* Page content slides up over the fixed hero photo */}
      <div className="relative z-10 bg-white">
        <WhoWeAre />
        <Presence />
        <ServiceCards />
        <FocusTiles />
        <LeadershipSection team={team} />
      </div>

      {/* Persistent Floating Circular "Top" Button (56x56px white circle, rrh.com.bd style) */}
      {showTopBtn && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 w-14 h-14 rounded-full bg-white text-brand shadow-[0_8px_32px_rgba(10,30,53,0.18)] hover:shadow-[0_12px_36px_rgba(10,30,53,0.28)] border border-slate-200 flex flex-col items-center justify-center transition-all duration-300 cursor-pointer"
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
