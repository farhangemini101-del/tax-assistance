import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import BackToTop from '../components/BackToTop';
import { SectionHeading } from '../components/MotionReveal';
import { OutlineLink, ServiceCta, ServiceTile } from '../components/ServiceBlocks';
import { SERVICE_CATEGORIES, SERVICE_PAGES, photo } from '../components/serviceCatalog';

// Photo banner with a card that overlaps the section below it
function CardHero({ page, category }) {
  return (
    <section className="relative bg-ice pt-[220px] lg:pt-[272px] pb-[40px] lg:pb-[56px]">
      <div className="absolute inset-x-0 top-0 h-[400px] lg:h-[488px] overflow-hidden bg-brand-dark">
        <img src={photo(page.image)} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/50 via-[45%] to-brand-dark/10"></div>
        <div className="absolute inset-x-0 top-0 h-[220px] bg-gradient-to-b from-brand-dark to-transparent"></div>
      </div>
      <div className="home-container relative z-10">
        <div className="home-hero-rise max-w-[872px] rounded-[20px] bg-white px-[22px] py-[28px] sm:px-[40px] sm:py-[40px] shadow-[0_24px_80px_rgba(6,27,41,0.14)]">
          <Link to={category.path} className="text-[18px] font-medium text-brand-green hover:underline underline-offset-4">
            {category.title}
          </Link>
          <h1 className="mt-[8px] text-[30px] leading-[1.2] sm:text-[38px] xl:text-[46px] font-medium text-brand">{page.title}</h1>
          <span className="logo-gradient mt-[18px] block h-[4px] w-[44px] rounded-full" aria-hidden="true"></span>
          <p className="mt-[20px] max-w-[720px] text-[18px] lg:text-[21px] leading-[1.6] text-slate-700">{page.summary}</p>
        </div>
      </div>
    </section>
  );
}

function Offers({ page, category }) {
  return (
    <section className="bg-white">
      <div className="home-container py-[56px] sm:py-[64px] lg:py-[80px] xl:py-[100px]">
        <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-[20px] xl:gap-[24px]">
          <li className="max-sm:pb-[8px] xl:pr-[24px]">
            <SectionHeading label="What we offer" title={page.heading} />
          </li>
          {page.offers.map(([title, image, text], index) => (
            <ServiceTile key={title} title={title} image={image} text={text} delay={((index + 1) % 3) * 90} />
          ))}
          <li className="flex flex-col justify-center gap-[20px] py-[12px]">
            <p className="text-[18px] leading-[1.6] text-slate-700">Looking for something else?</p>
            <OutlineLink to={category.path}>See all {category.shortName}</OutlineLink>
          </li>
        </ul>

        {page.more && (
          <div className="mt-[48px] lg:mt-[72px]">
            <h2 className="text-[24px] lg:text-[28px] font-medium text-brand">Also included</h2>
            <ul className="mt-[20px] grid grid-cols-1 lg:grid-cols-2 gap-x-[48px] border-t border-ice-strong">
              {page.more.map((item) => (
                <li key={item} className="flex items-start gap-[12px] border-b border-ice-strong py-[16px] text-[18px] leading-[1.5] text-ink">
                  <Check className="mt-[4px] shrink-0 w-[19px] h-[19px] text-brand-green" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

function RelatedServices({ page, category }) {
  const position = category.pages.indexOf(page);
  const related = [1, 2, 3, 4].map((step) => category.pages[(position + step) % category.pages.length]);
  return (
    <section className="bg-ice">
      <div className="home-container py-[56px] sm:py-[64px] lg:py-[80px]">
        <h2 className="home-title">Related services</h2>
        <ul className="mt-[28px] lg:mt-[36px] grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[16px] xl:gap-[20px]">
          {related.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className="group flex h-full items-center sm:items-start sm:flex-col gap-[16px] rounded-[16px] bg-white p-[20px] sm:p-[24px] transition-shadow hover:shadow-[0_12px_36px_rgba(6,27,41,0.12)] focus-visible:outline-2 focus-visible:outline-brand-sky"
              >
                <span className="flex w-[48px] h-[48px] shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <item.icon className="w-[22px] h-[22px]" aria-hidden="true" />
                </span>
                <span className="text-[19px] leading-[1.35] font-medium text-brand [font-family:Poppins,sans-serif]">{item.title}</span>
                <ArrowRight className="ml-auto sm:ml-0 sm:mt-auto shrink-0 w-[20px] h-[20px] text-brand transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// /services/:serviceId/:slug
export default function ServiceDetailPage() {
  const { serviceId, slug } = useParams();
  const page = SERVICE_PAGES.find((item) => item.categoryId === serviceId && item.slug === slug);
  if (!page) return <Navigate to={`/services/${serviceId}`} replace />;
  const category = SERVICE_CATEGORIES.find((item) => item.id === serviceId);

  return (
    <div key={page.path} className="bg-white">
      <CardHero page={page} category={category} />
      <Offers page={page} category={category} />
      <RelatedServices page={page} category={category} />
      <div className="h-[56px] sm:h-[64px] lg:h-[80px] xl:h-[100px]"></div>
      <ServiceCta title={category.ctaTitle} service={page.title} />
      <BackToTop />
    </div>
  );
}
