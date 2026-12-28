import React from 'react';
import AboutSection from '../components/AboutSection';
import BackToTop from '../components/BackToTop';

export default function AboutPage({ team }) {
  return (
    <div className="bg-white">
      <section className="relative min-h-[400px] lg:min-h-[625px] flex flex-col justify-center bg-brand-dark text-white overflow-hidden">
        <img
          src="/about/hero-waves.webp"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-right-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/60 via-[42%] to-transparent to-[70%]"></div>
        <div className="absolute inset-x-0 top-0 h-[140px] sm:h-[180px] lg:h-[249px] bg-gradient-to-b from-brand-dark to-transparent"></div>

        <div className="home-container relative z-10 pt-[112px] pb-[56px] lg:pt-[128px] lg:pb-[64px] xl:pb-[80px]">
          <div className="home-hero-rise max-w-[803px]">
            <h1 className="font-medium text-[32px] leading-[40px] sm:text-[40px] sm:leading-[48px] lg:text-[44px] lg:leading-[52px] xl:text-[48px] xl:leading-[56px]">
              Practical advice for businesses that want to grow
            </h1>
            <p className="mt-[20px] sm:mt-[24px] max-w-[760px] text-[18px] leading-[1.5] lg:text-[20px] xl:text-[24px]">
              RHA Advisory &amp; Co. is an independent tax and advisory firm in Dhaka, built on integrity, technical
              knowledge and close partnership with every client.
            </p>
          </div>
        </div>
      </section>

      <AboutSection team={team} />
      <BackToTop />
    </div>
  );
}
