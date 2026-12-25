import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Clock,
  Phone,
  Mail,
  ArrowRight,
  Zap
} from 'lucide-react';

export default function StatutoryCommandWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [daysToVat, setDaysToVat] = useState(15);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsVisible(window.scrollY > 450);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const now = new Date();
    const currentDay = now.getDate();
    if (currentDay <= 15) {
      setDaysToVat(15 - currentDay);
    } else {
      const daysInCurrentMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
      setDaysToVat((daysInCurrentMonth - currentDay) + 15);
    }
  }, []);

  if (!isVisible && !isOpen) return null;

  return (
    <>
      {/* Floating Contact & Compliance Trigger Pill (bottom-left when scrolled so it never overlaps hero or Top button) */}
      <div className="fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full bg-[#0B4A6F] hover:bg-[#083352] text-white border border-white/20 shadow-2xl transition-all duration-300 cursor-pointer"
          title="Quick Contact & Compliance Desk"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-300"></span>
          </span>
          <span className="text-xs sm:text-sm font-bold tracking-wide text-white">
            Compliance Desk
          </span>
        </button>
      </div>

      {/* Floating Drawer */}
      {isOpen && (
        <div className="fixed bottom-20 left-4 right-4 sm:right-auto sm:left-6 z-50 w-auto sm:w-96 bg-white rounded-3xl border border-slate-200 shadow-2xl text-slate-900 overflow-hidden">
          <div className="p-5 rrh-hero-gradient text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-sky-200">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">
                  RHA Advisory &amp; Co.
                </h4>
                <p className="text-xs text-sky-200">
                  Tax Assistance · rha-advisory.com
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto text-sm">
            <div className="p-3.5 rounded-2xl ice-section border border-[#0B4A6F]/15 flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#0B4A6F] shrink-0 mt-1" />
              <div>
                <div className="font-bold text-slate-900">
                  Monthly Mushak 9.1 VAT Return
                </div>
                <div className="text-xs text-slate-700 mt-0.5">
                  Due on or before the 15th of the month. <strong>{daysToVat} days</strong> remaining.
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <a
                href="tel:+8801767690408"
                className="p-3 rounded-xl bg-slate-50 hover:bg-[#EFF6FA] border border-slate-200 text-slate-900 flex items-center justify-between transition"
              >
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#0B4A6F]" />
                  <span className="font-semibold">+880 1767-690408</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </a>

              <a
                href="mailto:info@rha-advisory.com"
                className="p-3 rounded-xl bg-slate-50 hover:bg-[#EFF6FA] border border-slate-200 text-slate-900 flex items-center justify-between transition"
              >
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#0B4A6F]" />
                  <span className="font-semibold">info@rha-advisory.com</span>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400" />
              </a>

              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="p-3.5 rounded-full bg-[#0B4A6F] hover:bg-[#083352] text-white font-bold text-sm text-center block transition"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
