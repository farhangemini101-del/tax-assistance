import React, { useEffect, useRef, useState } from 'react';

/**
 * Scroll-triggered reveal animation inspired by rrh.com.bd.
 * Modes: 'up' | 'left' | 'blur'
 */
export default function RevealOnScroll({
  children,
  mode = 'up',
  delay = 0,
  className = ''
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const initialTransform =
    mode === 'left'
      ? '-translate-x-6'
      : mode === 'blur'
        ? 'translate-y-4 blur-[6px]'
        : 'translate-y-6';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible
          ? 'opacity-100 translate-x-0 translate-y-0 blur-0'
          : `opacity-0 ${initialTransform}`
      } ${className}`}
    >
      {children}
    </div>
  );
}
