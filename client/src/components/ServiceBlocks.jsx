import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { useInView, ZoomImage, LightSweep } from './MotionReveal';
import { photo } from './serviceCatalog';

// Shared pieces of the Services pages (layout modelled on rrh.com.bd). Sizes are in px
// because the root font size is 18px.
const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';

// Photo tile with its text at the bottom. Becomes a link when `to` is given.
export function ServiceTile({ title, text, image, to, delay = 0 }) {
  const [ref, inView] = useInView(0.1);
  const Tag = to ? Link : 'div';
  return (
    <li
      ref={ref}
      className={`transition duration-[900ms] ${EASE} ${inView ? '' : 'opacity-0 translate-y-[40px]'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <Tag
        {...(to ? { to } : {})}
        className="group relative flex h-full min-h-[340px] lg:min-h-[400px] flex-col justify-end overflow-hidden rounded-[20px] bg-night focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-sky"
      >
        <ZoomImage src={photo(image)} inView={inView} />
        <span className="absolute inset-0 bg-gradient-to-t from-night via-night/70 via-[38%] to-night/5"></span>
        <LightSweep inView={inView} />
        <span className="relative z-10 block p-[22px] lg:p-[26px]">
          <h3 className="text-[21px] lg:text-[23px] leading-[1.3] font-medium !tracking-normal text-white">{title}</h3>
          <span className="mt-[8px] block text-[18px] leading-[1.45] text-white/90">{text}</span>
          {to && (
            <span className="mt-[14px] flex items-center gap-[8px] text-[16px] font-medium text-white">
              Learn more
              <ArrowRight className="w-[17px] h-[17px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </span>
          )}
        </span>
      </Tag>
    </li>
  );
}

export function OutlineLink({ to, children }) {
  return (
    <Link
      to={to}
      className="group inline-flex min-h-[50px] items-center gap-[10px] self-start rounded-full border border-brand px-[26px] py-[8px] text-[17px] leading-[1.3] font-medium text-brand transition-colors hover:bg-brand hover:text-white"
    >
      {children}
      <ArrowRight className="shrink-0 w-[17px] h-[17px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}

// Closing panel. `service` preselects the topic in the contact form.
export function ServiceCta({ title, service }) {
  return (
    <section className="bg-white">
      <div className="home-container pb-[56px] sm:pb-[64px] lg:pb-[80px] xl:pb-[100px]">
        <div className="brand-gradient rounded-[20px] px-[20px] py-[56px] lg:py-[80px] text-center text-white">
          <h2 className="home-title mx-auto max-w-[720px] text-white!">{title}</h2>
          <p className="mx-auto mt-[16px] max-w-[560px] text-[18px] leading-[1.6]">
            Tell us what you need and we will explain the next steps. Everything you share stays confidential.
          </p>
          <Link
            to="/contact"
            state={{ preSelectedService: service }}
            className="mt-[28px] inline-flex h-[54px] items-center gap-[10px] rounded-full bg-white px-[30px] text-[17px] font-medium text-brand transition-colors hover:bg-ice-strong"
          >
            <Mail className="w-[18px] h-[18px]" aria-hidden="true" />
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
