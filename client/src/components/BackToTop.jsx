import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

// Floating circular "Top" button, shown after scrolling (rrh.com.bd style)
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 w-14 h-14 rounded-full bg-white text-brand shadow-[0_8px_32px_rgba(10,30,53,0.18)] hover:shadow-[0_12px_36px_rgba(10,30,53,0.28)] border border-slate-200 flex flex-col items-center justify-center transition-all duration-300 cursor-pointer"
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-4 h-4" />
      <span className="text-[10px] font-bold uppercase tracking-wider leading-none mt-0.5">Top</span>
    </button>
  );
}
