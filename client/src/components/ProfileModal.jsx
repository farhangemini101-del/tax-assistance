import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Users, Award, ShieldCheck, Mail, Scale, MessageSquare, FileCheck, CheckCircle2, X } from 'lucide-react';

// Full-screen team profile, used on the homepage and the Team page.
// Rendered into <body> so the fixed header never covers it.
export default function ProfileModal({ member, onClose, onBookConsultation }) {
  const [activeTab, setActiveTab] = useState('expertise');
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const isLeader = member.id === 'mehedi-hasan';
  const isSecretary = member.id === 'rahatul-jannat-anni';

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Escape to close, lock page scroll, and return focus afterwards
  useEffect(() => {
    const opener = document.activeElement;
    const onKey = (e) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={member.name}
      className="fixed inset-0 z-[70] flex h-dvh w-full flex-col overflow-hidden bg-night animate-in fade-in duration-300"
    >
      {/* Circular White Close Button (X) — Exact rrh.com.bd position & size */}
      <button
        type="button"
        ref={closeRef}
        onClick={onClose}
        aria-label="Close profile"
        className="absolute top-3 right-3 z-30 flex w-9 h-9 sm:top-5 sm:right-5 sm:w-[46px] sm:h-[46px] lg:top-6 lg:right-6 items-center justify-center rounded-full bg-white text-night shadow-xl hover:opacity-85 transition-opacity cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      {/* 940fr : 1116fr Split Layout */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto lg:grid lg:h-full lg:grid-cols-[minmax(0,940fr)_minmax(0,1116fr)] lg:overflow-hidden">
        {/* Left / Top Full-bleed Portrait Photo */}
        <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden sm:aspect-[3/4] max-lg:landscape:aspect-auto max-lg:landscape:h-[85dvh] lg:aspect-auto lg:h-full lg:min-h-0 bg-slate-950">
          <img
            src={member.photo}
            alt={member.name}
            className="absolute inset-0 w-full h-full object-cover object-top max-lg:landscape:object-contain"
          />
        </div>

        {/* Right / Bottom Blurred Navy Panel (Keeping original team color palette) */}
        <div className="bg-[rgba(9,27,48,0.97)] backdrop-blur-[30px] px-5 pt-8 pb-16 sm:px-10 sm:pt-12 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:px-14 lg:py-16 xl:px-[72px] xl:py-20 text-white">
          <div className="max-w-[669px] flex flex-col gap-6 sm:gap-8">
            {/* Header */}
            <div className="space-y-1.5 pr-10 lg:pr-0">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-400">
                Senior Management Team
              </span>
              <h2
                className="text-[28px] sm:text-[36px] lg:text-[46px] font-medium leading-[1.15] text-white"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                {member.name}
              </h2>
              <p className="text-[16px] sm:text-[18px] lg:text-[20px] italic text-blue-200">
                {member.role} · RHA Advisory &amp; Co. (Tax Assistance)
              </p>
            </div>

            {/* Leader-specific Quote + Interactive Tabs */}
            {isLeader ? (
              <>
                <blockquote className="border-l-4 border-amber-400 pl-4 italic text-[16px] lg:text-[18px] text-white/90 leading-relaxed">
                  &quot;At RHA Advisory &amp; Co., our standard of care is defined not merely by filing compliance forms, but by understanding our clients&apos; businesses, identifying their challenges, and delivering practical solutions that create sustainable value.&quot;
                </blockquote>

                <div>
                  <div className="flex flex-wrap gap-2 pb-3 border-b border-white/15">
                    {[
                      { id: 'expertise', label: 'Core Practice Mastery' },
                      { id: 'credentials', label: 'Accreditations & Bar' },
                      { id: 'bio', label: 'Overview' }
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-2 rounded-lg text-sm font-bold transition cursor-pointer ${
                          activeTab === tab.id
                            ? 'bg-amber-500 text-slate-950 shadow'
                            : 'text-slate-200 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="pt-4">
                    {activeTab === 'expertise' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                          <div>
                            <h5 className="text-sm font-bold text-white">Corporate Direct Taxation</h5>
                            <p className="text-xs text-slate-300 mt-0.5">Section 177 returns, U.S. &amp; UK corporate tax, and group assessments</p>
                          </div>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                          <div>
                            <h5 className="text-sm font-bold text-white">Taxes Appellate Tribunal</h5>
                            <p className="text-xs text-slate-300 mt-0.5">Appeals against DCT orders &amp; ADR representation</p>
                          </div>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                          <div>
                            <h5 className="text-sm font-bold text-white">Audit Support &amp; IFRS Compliance</h5>
                            <p className="text-xs text-slate-300 mt-0.5">Helping clients obtain statutory audit reports from CA firms</p>
                          </div>
                        </div>
                        <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                          <div>
                            <h5 className="text-sm font-bold text-white">FDI &amp; BIDA Consultancy</h5>
                            <p className="text-xs text-slate-300 mt-0.5">Cross-border inward investment &amp; outward remittances</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'credentials' && (
                      <div className="space-y-3">
                        <div className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <Award className="w-5 h-5 text-amber-400 shrink-0" />
                            <div>
                              <h5 className="text-sm font-bold text-white">Certified Public Accountant (CPA)</h5>
                              <p className="text-xs text-slate-300">Professional accounting &amp; corporate governance</p>
                            </div>
                          </div>
                          <span className="text-xs px-2.5 py-0.5 rounded bg-blue-950 text-blue-300 font-bold border border-blue-800">Verified</span>
                        </div>

                        <div className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <Scale className="w-5 h-5 text-amber-400 shrink-0" />
                            <div>
                              <h5 className="text-sm font-bold text-white">Income Tax Practitioner (ITP)</h5>
                              <p className="text-xs text-slate-300">Authorized statutory tax representative before NBR</p>
                            </div>
                          </div>
                          <span className="text-xs px-2.5 py-0.5 rounded bg-blue-950 text-blue-300 font-bold border border-blue-800">Authorized</span>
                        </div>

                        <div className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-700 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                            <div>
                              <h5 className="text-sm font-bold text-white">Dhaka Taxes Bar Association</h5>
                              <p className="text-xs text-slate-300">Official independent member advocate</p>
                            </div>
                          </div>
                          <span className="text-xs px-2.5 py-0.5 rounded bg-emerald-950 text-emerald-300 font-bold border border-emerald-800">Standing Member</span>
                        </div>
                      </div>
                    )}

                    {activeTab === 'bio' && (
                      <p className="text-[16px] lg:text-[18px] leading-[1.65] text-white/90">
                        {member.bio}
                      </p>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-6">
                <p className="max-w-[623px] whitespace-pre-line text-[16px] lg:text-[18px] leading-[1.65] text-white/90">
                  {member.bio}
                </p>

                {isSecretary && <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/70 flex items-start gap-3">
                    <FileCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-sm font-bold text-white">Governance &amp; RJSC Filing Oversight</h5>
                      <p className="text-xs text-slate-300 mt-1">Ensuring timely statutory filings, AGM minutes, and Schedule X compliance.</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/70 flex items-start gap-3">
                    <Users className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-sm font-bold text-white">Client Liaison &amp; Assignment Tracking</h5>
                      <p className="text-xs text-slate-300 mt-1">Continuous communication channel between clients and senior partners.</p>
                    </div>
                  </div>
                </div>}
              </div>
            )}

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const name = member.name;
                  onClose();
                  onBookConsultation && onBookConsultation(`Consultation with ${name}`);
                }}
                className="px-6 py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Request Consultation</span>
              </button>

              <a
                href={
                  isLeader
                    ? 'mailto:mehedi@rha-advisory.com?subject=Consultation%20Inquiry%20for%20Mehedi%20Hasan,%20CPA'
                    : `mailto:info@rha-advisory.com?subject=${isSecretary ? 'Secretarial%20Inquiry' : `Inquiry%20for%20${encodeURIComponent(member.name)}`}`
                }
                className="px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 text-center transition inline-flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>{isLeader ? 'mehedi@rha-advisory.com' : 'info@rha-advisory.com'}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
