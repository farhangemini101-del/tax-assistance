import React from 'react';

// Full-width photo banner that sits under the transparent header (rrh.com.bd inner pages).
export default function PhotoHero({ title, subtitle, image, tall = false }) {
  return (
    <section
      className={`relative min-h-[424px] flex flex-col justify-center bg-brand-dark text-white overflow-hidden ${
        tall ? 'lg:min-h-[625px]' : 'lg:min-h-[560px]'
      }`}
    >
      <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-brand-dark/45 lg:bg-transparent lg:bg-gradient-to-r from-brand-dark via-brand-dark/70 via-[42%] to-transparent to-[85%]"></div>
      <div className="absolute inset-x-0 top-0 h-[180px] lg:h-[249px] bg-gradient-to-b from-brand-dark to-transparent"></div>

      <div className="home-container relative z-10 pt-[128px] pb-[56px]">
        <div className="home-hero-rise max-w-[803px]">
          <h1 className="font-medium text-[32px] leading-[40px] sm:text-[40px] sm:leading-[48px] xl:text-[48px] xl:leading-[56px]">
            {title}
          </h1>
          <p className="mt-[16px] sm:mt-[20px] max-w-[760px] text-[18px] leading-[1.5] lg:text-[20px] xl:text-[24px]">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
