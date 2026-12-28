import React from 'react';
import BackToTop from '../components/BackToTop';
import Flipbook from '../components/Flipbook';

// Images and PDF are generated from "Firm Profile/firm-profile.html" by its build.js.
const PAGE_COUNT = 16;
const PAGES = Array.from({ length: PAGE_COUNT }, (_, i) => ({
  src: `/booklet/p${String(i + 1).padStart(2, '0')}.webp`,
  alt: i === 0 ? 'RHA Advisory & Co. Firm Profile, cover' : `Firm Profile, page ${i + 1}`
}));

// Layout modelled on rrh.com.bd/firm-profile. Sizes are in px because the root font size is 18px.
export default function FirmProfilePage() {
  return (
    <div className="bg-navy">
      <section className="bg-gradient-to-b from-brand-dark to-brand text-white overflow-hidden">
        <div className="home-container home-hero-rise pt-[150px] md:pt-[192px] xl:pt-[222px] pb-[40px] lg:pb-[56px]">
          <p className="mb-[12px] text-[16px] font-medium uppercase tracking-[0.18em] text-white/85 [font-family:Poppins,sans-serif]">
            Firm Profile
          </p>
          <h1 className="max-w-[768px] font-medium !tracking-normal text-[36px] md:text-[48px] lg:text-[60px] leading-[1.25]">
            RHA Advisory &amp; Co.
          </h1>
          <p className="mt-[16px] max-w-[672px] text-[18px] leading-[1.6]">
            A page-by-page look at who we are, what we do, and the people behind our tax and advisory services.
          </p>
        </div>
      </section>

      <section className="pt-[16px] bg-[linear-gradient(180deg,var(--color-brand)_0%,var(--color-brand-dark)_28%,var(--color-navy)_100%)]">
        <Flipbook
          pages={PAGES}
          title="RHA Advisory & Co. Firm Profile"
          pdfUrl="/booklet/rha-firm-profile.pdf"
          pdfName="RHA Advisory - Firm Profile.pdf"
        />
      </section>
      <BackToTop />
    </div>
  );
}
