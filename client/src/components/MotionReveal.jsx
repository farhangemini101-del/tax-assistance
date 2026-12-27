import React, { useEffect, useRef, useState } from 'react';

const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';

// Reports once when the element first scrolls into view.
export function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

// Text slides out from behind an invisible edge. from: 'bottom' | 'left'
export function MaskReveal({ children, from = 'bottom', delay = 0, className = '' }) {
  const [ref, inView] = useInView(0.1);
  const hidden = from === 'left' ? '-translate-x-full opacity-0' : 'translate-y-full opacity-0';
  return (
    <div ref={ref} className={`overflow-hidden pt-[0.32em] pb-[0.2em] ${className}`}>
      <div
        className={`transition duration-[900ms] ${EASE} ${inView ? '' : hidden}`}
        style={{ transitionDelay: `${delay}ms` }}
      >
        {children}
      </div>
    </div>
  );
}

// Photo that settles from a slight zoom.
export function ZoomImage({ src, alt = '', inView, className = '' }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ${EASE} ${
        inView ? 'scale-100' : 'scale-[1.22]'
      } ${className}`}
    />
  );
}

// One diagonal light sweep, replayed on hover of the parent `group`.
export function LightSweep({ inView }) {
  return (
    <span className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden="true">
      <span className={`home-sweep ${inView ? 'home-sweep-run' : ''}`}></span>
    </span>
  );
}

export function SectionHeading({ label, title, from = 'bottom', className = '' }) {
  return (
    <div className={className}>
      <MaskReveal from={from}>
        <p className="home-label">{label}</p>
      </MaskReveal>
      <MaskReveal from={from} delay={100} className="mt-3 lg:mt-4">
        <h2 className="home-title">{title}</h2>
      </MaskReveal>
    </div>
  );
}
