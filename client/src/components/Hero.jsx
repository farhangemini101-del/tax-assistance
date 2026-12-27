import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 'advisory',
    tabLabel: 'Advisory',
    categoryTitle: 'Tax & Advisory Services',
    summary: 'Practical Bangladesh and international tax, accounting and business support.',
    image: '/home/hero-advisory.webp',
    target: '/services'
  },
  {
    id: 'audit-support',
    tabLabel: 'Audit',
    categoryTitle: 'Audit Report Coordination',
    summary: 'We help clients obtain statutory audit reports from chartered accountancy firms.',
    image: '/home/hero-audit.webp',
    target: '/services/audit-assurance'
  },
  {
    id: 'global-tax',
    tabLabel: 'Tax',
    categoryTitle: 'U.S. & UK Corporate Tax',
    summary: 'U.S. Corporation Income Tax Return and UK CT 600 Return preparation.',
    image: '/home/hero-global.webp',
    target: '/services/taxation'
  },
  {
    id: 'bookkeeping',
    tabLabel: 'Accounts',
    categoryTitle: 'U.S. & UK Bookkeeping',
    summary: 'U.S. and UK-based bookkeeping with cloud QuickBooks reporting.',
    image: '/home/hero-bookkeeping.webp',
    target: '/services/consulting'
  }
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const current = HERO_SLIDES[active];

  return (
    <section id="home" className="relative min-h-svh flex flex-col bg-night text-white overflow-hidden">
      {/* Fixed photo backdrop: the page content slides up over it */}
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.image}
            alt=""
            fetchPriority={idx === 0 ? 'high' : 'low'}
            className={`absolute inset-0 w-full h-full object-cover transition-[opacity,transform] duration-[1400ms] ease-out motion-reduce:transition-none ${
              idx === active ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.06]'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-night/70 via-night/25 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-transparent to-night/55"></div>
      </div>

      <div className="home-container relative z-10 flex-1 flex flex-col pt-[120px] xl:pt-[150px] pb-[40px]">
        <div className="max-w-[720px] animate-hero-enter">
          <h1 className="font-medium text-white !tracking-[-1px] leading-[1.2] text-[36px] md:text-[42px] lg:text-[46px] xl:text-[52px] 2xl:text-[60px] [text-shadow:0_2px_32px_rgba(0,0,0,0.25)]">
            RHA Advisory &amp; Co.
          </h1>
          <p className="mt-[10px] font-medium leading-[1.35] text-[20px] lg:text-[24px] xl:text-[26px] text-white [font-family:Poppins,sans-serif] [text-shadow:0_1px_16px_rgba(0,0,0,0.4)]">
            Tax Assistance · Tax &amp; Advisory Services
          </p>
          <Link
            to={current.target}
            className="group mt-[28px] inline-flex items-center gap-3 text-[18px] xl:text-[19px] font-semibold text-white hover:text-brand-sky transition-colors"
          >
            Read more
            <ArrowRight className="w-[20px] h-[20px] transition-transform duration-500 group-hover:translate-x-1.5" />
          </Link>
        </div>

        <div className="mt-auto pt-[56px] flex lg:justify-end lg:mr-[56px] xl:mr-[80px] home-hero-rise">
          <div className="flex flex-col sm:flex-row gap-[16px] sm:gap-0 w-full sm:w-auto">
            <div className="sm:pr-[28px] lg:min-w-[380px]">
              <p
                key={`title-${current.id}`}
                className="animate-hero-enter text-[20px] xl:text-[22px] leading-[27px] font-medium [font-family:Poppins,sans-serif] [text-shadow:0_1px_12px_rgba(0,0,0,0.45)]"
              >
                {current.categoryTitle}
              </p>
              <span className="relative mt-[12px] block h-px w-full overflow-hidden bg-white/25">
                <span
                  key={active}
                  onAnimationEnd={() => setActive((active + 1) % HERO_SLIDES.length)}
                  className="home-progress logo-gradient absolute inset-0"
                ></span>
              </span>
              <div className="mt-[6px] flex items-center justify-between gap-[10px] sm:gap-[14px]">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    aria-pressed={idx === active}
                    onClick={() => setActive(idx)}
                    className={`py-[10px] uppercase font-medium whitespace-nowrap cursor-pointer transition-colors duration-500 text-[13px] tracking-[1px] sm:tracking-[2px] lg:text-[15px] [font-family:Poppins,sans-serif] [text-shadow:0_1px_10px_rgba(0,0,0,0.5)] ${
                      idx === active ? 'text-brand-sky' : 'text-white/85 hover:text-white'
                    }`}
                  >
                    {slide.tabLabel}
                  </button>
                ))}
              </div>
            </div>
            <div className="sm:border-l border-white/25 sm:pl-[28px] sm:w-[310px] min-h-[81px]">
              <p
                key={`summary-${current.id}`}
                className="animate-hero-enter text-[18px] leading-[27px] text-white/95 [text-shadow:0_1px_12px_rgba(0,0,0,0.55)]"
              >
                {current.summary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
