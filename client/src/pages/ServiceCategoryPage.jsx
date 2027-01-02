import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import PhotoHero from '../components/PhotoHero';
import BackToTop from '../components/BackToTop';
import { SectionHeading, useInView, ZoomImage } from '../components/MotionReveal';
import { ServiceCta, ServiceTile } from '../components/ServiceBlocks';
import { SERVICE_CATEGORIES, photo } from '../components/serviceCatalog';

function Intro({ category }) {
  const [ref, inView] = useInView(0.2);
  return (
    <section className="bg-white">
      <div className="home-container py-[56px] sm:py-[64px] lg:py-[80px] xl:py-[100px] grid grid-cols-1 lg:grid-cols-2 items-center gap-[36px] lg:gap-[64px]">
        <div ref={ref} className="relative w-full aspect-[4/3] lg:aspect-[6/5] overflow-hidden rounded-[20px]">
          <ZoomImage src={photo(category.image)} inView={inView} />
        </div>
        <div>
          <h2 className="home-title">{category.introTitle}</h2>
          {category.intro.map((paragraph) => (
            <p key={paragraph} className="mt-[20px] text-[18px] lg:text-[19px] leading-[1.7] text-slate-700">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

// /services/:serviceId
export default function ServiceCategoryPage() {
  const { serviceId } = useParams();
  const category = SERVICE_CATEGORIES.find((item) => item.id === serviceId);
  if (!category) return <Navigate to="/services" replace />;

  return (
    <div key={category.id} className="bg-white">
      <PhotoHero title={category.title} subtitle={category.subtitle} image={photo(category.hero)} tall />
      <Intro category={category} />
      <section className="bg-ice">
        <div className="home-container py-[56px] sm:py-[64px] lg:py-[80px] xl:py-[100px]">
          <SectionHeading label="What we do" title={category.gridTitle} />
          <ul className="mt-[32px] lg:mt-[44px] grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-[20px] xl:gap-[24px]">
            {category.pages.map((page, index) => (
              <ServiceTile
                key={page.path}
                title={page.title}
                text={page.short}
                image={page.image}
                to={page.path}
                delay={(index % 3) * 90}
              />
            ))}
          </ul>
        </div>
      </section>
      <div className="h-[56px] sm:h-[64px] lg:h-[80px] xl:h-[100px]"></div>
      <ServiceCta title={category.ctaTitle} service={category.title} />
      <BackToTop />
    </div>
  );
}
