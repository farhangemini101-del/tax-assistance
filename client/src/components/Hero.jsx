import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Phone,
  Mail
} from 'lucide-react';
import Hero3DCanvas from './Hero3DCanvas';
import VideoMotionBg from './VideoMotionBg';

const HERO_SLIDES = [
  {
    id: 'advisory',
    tabLabel: 'TAX & ADVISORY',
    categoryTitle: 'Tax Assistance · Tax & Advisory Services',
    summary:
      'Independent member of the Dhaka Taxes Bar Association delivering practical Bangladesh & international tax, accounting, and business support.',
    gradient: 'from-[#061923] via-[#0B4A6F]/85 to-[#04141e]',
    orbColor: 'bg-[#3EC3A4]/20',
    bgVariant: 'aurora',
    target: 'services'
  },
  {
    id: 'audit-support',
    tabLabel: 'AUDIT SUPPORT',
    categoryTitle: 'Statutory Audit Report Coordination',
    summary:
      'RHA Advisory & Co. helps clients obtain statutory audit reports from chartered accountancy firms with complete preparation and internal review.',
    gradient: 'from-[#071828] via-[#134E6F]/85 to-[#05121d]',
    orbColor: 'bg-sky-400/20',
    bgVariant: 'waves',
    target: 'services/audit-assurance'
  },
  {
    id: 'global-tax',
    tabLabel: 'U.S. & UK TAX',
    categoryTitle: 'Cross-Border Corporate Tax',
    summary:
      'Dedicated preparation and compliance for U.S. Corporation Income Tax Return and UK Corporation Tax Returns - CT 600 Return.',
    gradient: 'from-[#0c1429] via-[#1e3a6d]/80 to-[#061923]',
    orbColor: 'bg-purple-500/20',
    bgVariant: 'bokeh',
    target: 'services/taxation'
  },
  {
    id: 'bookkeeping',
    tabLabel: 'BOOKKEEPING',
    categoryTitle: 'U.S. & UK Accounting Services',
    summary:
      'Accurate U.S. Based Bookkeeping, UK-based accounting and bookkeeping, and cloud QuickBooks financial reporting.',
    gradient: 'from-[#061f26] via-[#0E5070]/85 to-[#041118]',
    orbColor: 'bg-emerald-400/20',
    bgVariant: 'particles',
    target: 'services/consulting'
  }
];

const SLIDE_DURATION = 5500;

export default function Hero({ onNavigate }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
    const stepMs = 50;
    const increment = (stepMs / SLIDE_DURATION) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev + increment >= 100) {
          setActiveSlide((s) => (s + 1) % HERO_SLIDES.length);
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);

    return () => clearInterval(timer);
  }, [activeSlide]);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between bg-[#061923] text-white overflow-hidden"
    >
      {/* Fixed Backdrop Layer for rrh.com.bd Curtain Scroll Effect */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${current.gradient} transition-all duration-1000`}
        ></div>

        {/* Atmospheric Animated Orbs */}
        <div
          className={`absolute -top-32 -right-32 w-[620px] h-[620px] ${current.orbColor} rounded-full blur-[130px] transition-colors duration-1000`}
        ></div>
        <div className="absolute -bottom-40 -left-32 w-[520px] h-[520px] bg-[#0E5070]/35 rounded-full blur-[130px]"></div>

        {/* Custom Video-Style Motion Backdrop + 3D Particle Canvas */}
        <VideoMotionBg variant={current.bgVariant} className="opacity-85" />
        <div className="absolute inset-0 opacity-40">
          <Hero3DCanvas />
        </div>

        {/* Dark Scrim for High Contrast Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#04111a]/90 via-[#061923]/40 to-[#061923]/60"></div>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-40 sm:pt-48 pb-10 flex-grow flex flex-col justify-center">
        <div key={current.id} className="max-w-4xl space-y-5 animate-hero-enter">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-sky-200 text-xs sm:text-sm font-semibold backdrop-blur-sm">
            <span>Dhaka Taxes Bar Association Member · rha-advisory.com</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-semibold tracking-[-1px] text-white leading-[1.1] drop-shadow-sm">
              RHA Advisory &amp; Co.
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl font-medium text-sky-200 leading-snug">
              Tax Assistance · Tax &amp; Advisory Services
            </p>
          </div>

          <p className="text-slate-100 text-lg sm:text-xl leading-relaxed max-w-3xl font-normal">
            RHA Advisory &amp; Co. helps clients obtain statutory audit reports from chartered accountancy firms, and provides Bangladesh, U.S. &amp; UK tax, bookkeeping, and advisory services.
          </p>

          {/* Animated "Read more ->" Link + Pill Contact Button */}
          <div className="pt-2 flex flex-wrap items-center gap-6">
            <button
              onClick={() => onNavigate('contact')}
              className="px-7 py-3.5 rounded-full bg-white hover:bg-sky-50 text-[#0E5070] font-bold text-base shadow-lg transition cursor-pointer"
            >
              Contact Us
            </button>

            <button
              onClick={() => onNavigate(current.target)}
              className="group inline-flex items-center gap-2.5 text-lg font-medium text-white hover:text-[#3EC3A4] transition-colors duration-300 cursor-pointer"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-500 ease-out" />
            </button>
          </div>

          {/* Direct Contact Info */}
          <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-base text-sky-100/90">
            <a href="tel:+8801767690408" className="inline-flex items-center gap-2 hover:text-[#3EC3A4] transition">
              <Phone className="w-4 h-4 text-[#3EC3A4]" />
              <span>+880 1767-690408</span>
            </a>
            <a href="mailto:info@rha-advisory.com" className="inline-flex items-center gap-2 hover:text-[#3EC3A4] transition">
              <Mail className="w-4 h-4 text-[#3EC3A4]" />
              <span>info@rha-advisory.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Split Control Bar (rrh.com.bd style) */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-8 sm:pb-10">
        <div className="border-t border-white/15 pt-6 flex flex-col lg:flex-row lg:items-start lg:justify-end gap-6 lg:gap-10">
          {/* Left: Active Category + Progress Bar + 4 Tabs */}
          <div className="lg:w-[540px] space-y-3">
            <div className="text-sm font-semibold text-white">
              {current.categoryTitle}
            </div>

            {/* Thin Horizontal Progress Bar */}
            <div className="w-full h-[2px] bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#3EC3A4] transition-all duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            {/* 4 Switcher Tabs */}
            <div className="flex flex-wrap lg:flex-nowrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs font-bold tracking-wider uppercase whitespace-nowrap">
              {HERO_SLIDES.map((slide, idx) => (
                <React.Fragment key={slide.id}>
                  <button
                    onClick={() => {
                      setActiveSlide(idx);
                      setProgress(0);
                    }}
                    className={`transition-colors duration-300 cursor-pointer ${
                      idx === activeSlide
                        ? 'text-[#3EC3A4]'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {slide.tabLabel}
                  </button>
                  {idx < HERO_SLIDES.length - 1 && (
                    <span className="text-white/30">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Vertical Hairline Divider */}
          <div className="hidden lg:block w-px self-stretch bg-white/20"></div>

          {/* Right: 2-line Slide Summary */}
          <div className="lg:w-[360px]">
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              {current.summary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
