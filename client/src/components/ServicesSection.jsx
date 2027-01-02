import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CircleCheck } from 'lucide-react';
import { useInView, SectionHeading, ZoomImage } from './MotionReveal';
import { OutlineLink } from './ServiceBlocks';
import { SERVICE_CATEGORIES, photo } from './serviceCatalog';

const STATS = [
  { value: '250+', label: 'Individual clients' },
  { value: '40+', label: 'Corporate partners' },
  { value: '10+', label: 'Sectors covered' }
];

function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-brand-dark text-white">
      <img src="/home/hero-global.webp" alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" />
      <div className="absolute inset-x-0 top-0 h-[200px] bg-gradient-to-b from-brand-dark to-transparent"></div>
      <div className="home-container relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-[32px] lg:gap-[80px] pt-[112px] pb-[56px] lg:pt-[136px] lg:pb-[80px]">
        <img
          src={photo('signing')}
          alt="A hand filling in a form with a pen"
          className="home-hero-rise w-full aspect-[16/10] lg:aspect-[5/4] max-h-[430px] rounded-[20px] object-cover max-lg:order-2"
        />
        <div className="home-hero-rise">
          <h1 className="text-[34px] leading-[1.2] sm:text-[42px] xl:text-[50px] font-medium">
            Audit support, tax, advisory and business services
          </h1>
          <p className="mt-[20px] max-w-[600px] text-[18px] lg:text-[20px] leading-[1.6] text-white/90">
            One team for the returns, records, permits and decisions that keep your business moving, in Bangladesh, the
            U.S. and the UK.
          </p>
        </div>
      </div>
    </section>
  );
}

function CategoryCards() {
  return (
    <section className="bg-white">
      <ul className="home-container py-[56px] lg:py-[64px] xl:py-[80px] grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[20px] xl:gap-[24px]">
        {SERVICE_CATEGORIES.map((category) => (
          <li key={category.id}>
            <Link
              to={category.path}
              className="group flex h-full flex-col rounded-[20px] bg-ice p-[22px] transition-colors hover:bg-ice-strong focus-visible:outline-2 focus-visible:outline-brand-sky"
            >
              <h2 className="text-[22px] leading-[1.3] font-medium !tracking-normal text-brand">{category.title}</h2>
              <span className="mt-[10px] mb-[20px] block text-[18px] leading-[1.5] text-slate-700">{category.caption}</span>
              <span className="mt-auto block aspect-[4/3] overflow-hidden rounded-[14px]">
                <img
                  src={photo(category.image)}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CategoryFeature({ category, index }) {
  const [ref, inView] = useInView(0.2);
  const flipped = index % 2 === 1;
  return (
    <section className={flipped ? 'bg-white' : 'bg-ice'}>
      <div className="home-container py-[56px] sm:py-[64px] lg:py-[80px] xl:py-[100px] grid grid-cols-1 lg:grid-cols-2 items-center gap-[36px] lg:gap-[80px]">
        <div className="flex flex-col">
          <SectionHeading label={category.label} title={category.introTitle} />
          <p className="mt-[16px] text-[18px] leading-[1.65] text-slate-700">{category.intro[0]}</p>
          <ul className="mt-[24px] mb-[32px] grid grid-cols-1 sm:grid-cols-2 gap-x-[24px] gap-y-[4px]">
            {category.pages.map((page) => (
              <li key={page.path}>
                <Link
                  to={page.path}
                  className="flex items-start gap-[12px] py-[8px] text-[18px] leading-[1.4] text-ink hover:text-brand hover:underline underline-offset-4"
                >
                  <CircleCheck className="mt-[2px] shrink-0 w-[21px] h-[21px] text-brand" aria-hidden="true" />
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
          <OutlineLink to={category.path}>Explore {category.shortName}</OutlineLink>
        </div>
        <div ref={ref} className={`relative w-full aspect-[4/3] lg:aspect-[6/5] overflow-hidden rounded-[20px] ${flipped ? 'lg:-order-1' : ''}`}>
          <ZoomImage src={photo(category.hero)} inView={inView} />
        </div>
      </div>
    </section>
  );
}

function StatsBand() {
  return (
    <section className="relative overflow-hidden bg-night text-white">
      <img src={photo('meeting-room')} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-20" />
      <dl className="home-container relative z-10 py-[56px] lg:py-[88px] grid grid-cols-1 sm:grid-cols-3 gap-[32px] text-center">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse">
            <dt className="mt-[8px] text-[18px]">{stat.label}</dt>
            <dd className="text-[40px] lg:text-[48px] leading-[1.1] font-medium [font-family:Poppins,sans-serif]">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function ContactBand() {
  return (
    <section className="bg-white">
      <div className="home-container py-[56px] lg:py-[80px] flex flex-col lg:flex-row lg:items-center justify-between gap-[28px]">
        <div className="max-w-[720px]">
          <h2 className="home-title">Not sure which service you need?</h2>
          <p className="mt-[14px] text-[18px] leading-[1.6] text-slate-700">
            Describe your situation in a few lines. We will tell you what applies and where to start.
          </p>
        </div>
        <Link
          to="/contact"
          className="group inline-flex h-[54px] shrink-0 self-start lg:self-auto items-center gap-[10px] rounded-full bg-brand px-[30px] text-[17px] font-medium text-white transition-colors hover:bg-brand-dark"
        >
          Contact us
          <ArrowRight className="w-[17px] h-[17px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

export default function ServicesSection() {
  return (
    <>
      <ServicesHero />
      <CategoryCards />
      {SERVICE_CATEGORIES.map((category, index) => (
        <CategoryFeature key={category.id} category={category} index={index} />
      ))}
      <StatsBand />
      <ContactBand />
    </>
  );
}
