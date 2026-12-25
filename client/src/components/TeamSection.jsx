import React, { useState, useEffect } from 'react';
import {
  Users,
  Award,
  ShieldCheck,
  Sparkles,
  Mail,
  BookOpen,
  Scale,
  Layers,
  MessageSquare,
  FileCheck,
  CheckCircle2,
  UserCheck,
  Briefcase,
  Building2,
  ArrowRight,
  X
} from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

export default function TeamSection({ team = [], onBookConsultation }) {
  const [selectedMember, setSelectedMember] = useState(null);
  const [activeLeaderTab, setActiveLeaderTab] = useState('expertise');

  const leader = team.find((m) => m.id === 'mehedi-hasan') || team[0];
  const secretary = team.find((m) => m.id === 'rahatul-jannat-anni') || team[1];

  const managementMembers = [leader, secretary].filter(Boolean);

  // Close modal on Escape & lock scroll
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedMember(null);
    };
    if (selectedMember) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedMember]);

  const coreTeamStats = [
    { count: '4', label: 'Head of Advisory & Consultant', icon: UserCheck },
    { count: '3', label: 'Review Manager', icon: Briefcase },
    { count: '5', label: 'Associate & Executive', icon: Users },
    { count: '12', label: 'Total Staff', icon: Building2 }
  ];

  const philosophyPillars = [
    {
      title: 'Continuous Professional Learning',
      desc: 'Regular technical updates on ICAB, CPA, and Dhaka Taxes Bar Association jurisprudence to give clients actionable legal advantage.',
      icon: BookOpen,
      badge: 'Knowledge R&D'
    },
    {
      title: 'Collaborative Multi-Disciplinary Teams',
      desc: 'Harmonizing tax specialists, auditors, corporate secretarial experts, and cloud accountants for comprehensive coverage.',
      icon: Layers,
      badge: 'Integrated Synergy'
    },
    {
      title: 'Strict Ethical Practice & Confidentiality',
      desc: 'Absolute compliance with professional secrecy codes, conflict-of-interest checks, and statutory transparency.',
      icon: Scale,
      badge: 'Fiduciary Trust'
    },
    {
      title: 'Responsive Value Creation',
      desc: 'Going beyond routine compliance to formulate practical strategies that reduce risk, optimize deductions, and drive growth.',
      icon: Sparkles,
      badge: 'Client Impact'
    }
  ];

  const isLeaderModal = selectedMember && leader && selectedMember.id === leader.id;

  return (
    <>
      {/* 1. rrh.com.bd-style Leadership Portrait Grid Section */}
      <section id="team" className="bg-white py-14 sm:py-16 lg:py-20 xl:py-[100px] border-b border-slate-200">
        <div className="max-w-[1760px] mx-auto px-4 md:px-10 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
            {/* Left Intro Column */}
            <RevealOnScroll mode="left" className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider border border-blue-200">
                <Users className="w-3.5 h-3.5 text-blue-700" />
                <span>Senior Management Team</span>
              </div>

              <h2
                className="max-w-[631px] text-[28px] sm:text-[34px] lg:text-[38px] xl:text-[40px] leading-[1.2] font-medium tracking-[-0.0273em] text-[#102D41]"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Meet Our Leadership Team
              </h2>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Our Senior Management Team — <strong>Mehedi Hasan</strong> and <strong>Rahatul Jannat Anni</strong> — guides RHA Advisory &amp; Co. (Tax Assistance) with technical rigor, ethical discipline, and dedicated client partnership.
              </p>

              <p className="text-sm sm:text-base text-slate-500">
                Click any portrait card to view their full executive profile, credentials, and direct contact options.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onBookConsultation && onBookConsultation('Executive Leadership Consultation')}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-md transition inline-flex items-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Book Leadership Consultation</span>
                </button>
              </div>
            </RevealOnScroll>

            {/* Right Portrait Cards (Exact rrh.com.bd aspect-[307/417] rounded-[20px] design + original team accent colors) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {managementMembers.map((member, idx) => {
                const isFounder = leader && member.id === leader.id;
                return (
                  <article
                    key={member.id || idx}
                    className={`group relative aspect-[307/417] w-full overflow-hidden rounded-[20px] bg-[#102D41] shadow-[0_10px_30px_rgba(16,45,65,0.16)] ${
                      isFounder ? 'border-2 border-amber-500/45' : 'border border-slate-200'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedMember(member);
                        setActiveLeaderTab('expertise');
                      }}
                      className="absolute inset-0 z-10 cursor-pointer"
                      aria-label={`View profile of ${member.name}`}
                    />

                    {/* Full-bleed Portrait with rrh.com.bd resting scale-[1.02] -> hover scale-[1.06] */}
                    <div className="absolute inset-0 overflow-hidden">
                      <img
                        src={member.photo}
                        alt={member.name}
                        className="absolute inset-0 w-full h-full scale-[1.02] object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                    </div>

                    {/* Exact rrh.com.bd bottom dark gradient scrim */}
                    <div className="pointer-events-none absolute inset-0 rounded-[20px] bg-[linear-gradient(0deg,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0.35)_42%,rgba(0,0,0,0.06)_100%)]" />

                    {/* Subtle Top-Right Badge */}
                    {isFounder && (
                      <div className="pointer-events-none absolute top-4 right-4 z-[2]">
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-3 py-1 rounded-full bg-blue-950/90 text-amber-300 border border-amber-500/40 backdrop-blur-md shadow">
                          <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                          <span>Dhaka Taxes Bar</span>
                        </span>
                      </div>
                    )}

                    {/* Bottom Name + Italic Role Overlay (Exact rrh.com.bd style) */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex flex-col justify-end px-5 pb-7">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-amber-400 mb-1">
                        {isFounder ? 'Founder & CEO' : 'Corporate Secretarial'}
                      </span>
                      <h3
                        className="text-[20px] sm:text-[22px] font-medium leading-[1.25] text-white"
                        style={{ fontFamily: "'Poppins', sans-serif" }}
                      >
                        {member.name}
                      </h3>
                      <p className="mt-1 text-[14px] italic text-white/90">
                        {isFounder
                          ? 'CPA · ITP · RHA Advisory & Co.'
                          : `${member.role} · RHA Advisory & Co.`}
                      </p>

                      {/* Smooth hover prompt */}
                      <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]">
                        <div className="overflow-hidden">
                          <div className="pt-3 mt-3 border-t border-white/20 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
                            <span>View Full Profile</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* 2. Core Team 4-Stat Menu (Feedback Page 4 Blue Style) */}
          <div className="mt-20 lg:mt-24">
            <RevealOnScroll mode="up">
              <div className="text-center max-w-2xl mx-auto mb-8">
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                  Team Structure
                </span>
                <h3
                  className="text-2xl sm:text-3xl font-semibold text-[#102D41] mt-1"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Core Team
                </h3>
              </div>

              <div className="rounded-[20px] bg-gradient-to-r from-[#1e2f8f] via-[#24379e] to-[#1a2778] text-white p-8 sm:p-12 shadow-xl">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                  {coreTeamStats.map((stat, idx) => {
                    const Icon = stat.icon;
                    return (
                      <div key={idx} className="flex flex-col items-center space-y-2">
                        <Icon className="w-10 h-10 text-sky-200 stroke-[1.5] mb-1" />
                        <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                          {stat.count}
                        </div>
                        <div className="text-sm sm:text-base font-medium text-sky-100 leading-snug">
                          {stat.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* 3. Our People, Our Strength (4 Fiduciary Cards) */}
          <div className="mt-20 lg:mt-24">
            <RevealOnScroll mode="up">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">
                  Our Fiduciary Standard
                </span>
                <h3
                  className="text-2xl sm:text-3xl font-semibold text-[#102D41] mt-1"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  Our People, Our Strength
                </h3>
                <p className="text-base text-slate-600 mt-2">
                  Four institutional values that drive our professionals&apos; conduct and deliver consistent client results.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {philosophyPillars.map((p, idx) => {
                  const Icon = p.icon;
                  return (
                    <div
                      key={idx}
                      className="p-6 rounded-[20px] bg-white border border-slate-200 shadow-xs hover:shadow-lg hover:border-blue-400 transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 group-hover:bg-blue-600 group-hover:text-white transition flex items-center justify-center">
                            <Icon className="w-6 h-6" />
                          </div>
                          <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                            {p.badge}
                          </span>
                        </div>

                        <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-900 transition mb-2">
                          {p.title}
                        </h4>

                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                          {p.desc}
                        </p>
                      </div>

                      <div className="mt-6 pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-600 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Active Team Standard</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 4. EXACT rrh.com.bd Full-Viewport Split-Screen Profile Modal Dialog */}
      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedMember.name}
          className="fixed inset-0 z-[70] flex h-dvh w-full flex-col overflow-hidden bg-[#091b30] animate-in fade-in duration-300"
        >
          {/* Circular White Close Button (X) — Exact rrh.com.bd position & size */}
          <button
            type="button"
            onClick={() => setSelectedMember(null)}
            aria-label="Close profile"
            className="absolute top-3 right-3 z-30 flex w-9 h-9 sm:top-5 sm:right-5 sm:w-[46px] sm:h-[46px] lg:top-6 lg:right-6 items-center justify-center rounded-full bg-white text-[#091b30] shadow-xl hover:opacity-85 transition-opacity cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* 940fr : 1116fr Split Layout */}
          <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-x-hidden overflow-y-auto lg:grid lg:h-full lg:grid-cols-[minmax(0,940fr)_minmax(0,1116fr)] lg:overflow-hidden">
            {/* Left / Top Full-bleed Portrait Photo */}
            <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden sm:aspect-[3/4] lg:aspect-auto lg:h-full lg:min-h-0 bg-slate-950">
              <img
                src={selectedMember.photo}
                alt={selectedMember.name}
                className="absolute inset-0 w-full h-full object-cover object-top"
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
                    {selectedMember.name}
                  </h2>
                  <p className="text-[16px] sm:text-[18px] lg:text-[20px] italic text-blue-200">
                    {selectedMember.role} · RHA Advisory &amp; Co. (Tax Assistance)
                  </p>
                </div>

                {/* Leader-specific Quote + Interactive Tabs */}
                {isLeaderModal ? (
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
                            onClick={() => setActiveLeaderTab(tab.id)}
                            className={`px-4 py-2 rounded-lg text-sm font-bold transition cursor-pointer ${
                              activeLeaderTab === tab.id
                                ? 'bg-amber-500 text-slate-950 shadow'
                                : 'text-slate-200 hover:text-white hover:bg-white/10'
                            }`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                      <div className="pt-4">
                        {activeLeaderTab === 'expertise' && (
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

                        {activeLeaderTab === 'credentials' && (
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

                        {activeLeaderTab === 'bio' && (
                          <p className="text-[16px] lg:text-[18px] leading-[1.65] text-white/90">
                            {selectedMember.bio}
                          </p>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="space-y-6">
                    <p className="max-w-[623px] text-[16px] lg:text-[18px] leading-[1.65] text-white/90">
                      {selectedMember.bio}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const name = selectedMember.name;
                      setSelectedMember(null);
                      onBookConsultation && onBookConsultation(`Consultation with ${name}`);
                    }}
                    className="px-6 py-3.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Request Consultation</span>
                  </button>

                  <a
                    href={
                      isLeaderModal
                        ? 'mailto:mehedi@rha-advisory.com?subject=Consultation%20Inquiry%20for%20Mehedi%20Hasan,%20CPA'
                        : 'mailto:info@rha-advisory.com?subject=Secretarial%20Inquiry'
                    }
                    className="px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 text-center transition inline-flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{isLeaderModal ? 'mehedi@rha-advisory.com' : 'info@rha-advisory.com'}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
