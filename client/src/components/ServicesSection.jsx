import React, { useState } from 'react';
import {
  ShieldCheck,
  Receipt,
  TrendingUp,
  Building2,
  ArrowRight,
  CheckCircle2,
  Layers,
  ChevronRight
} from 'lucide-react';

export default function ServicesSection({ services = [], onSelectServiceForInquiry }) {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const currentService = services[activeCategoryIndex] || services[0];

  const getIcon = (id) => {
    switch (id) {
      case 'audit-assurance':
        return ShieldCheck;
      case 'taxation':
        return Receipt;
      case 'consulting':
        return TrendingUp;
      case 'business-support':
        return Building2;
      default:
        return Layers;
    }
  };

  return (
    <section id="services" className="py-14 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Pillar Category Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {services.map((svc, idx) => {
            const Icon = getIcon(svc.id);
            const isActive = activeCategoryIndex === idx;
            return (
              <button
                key={svc.id}
                onClick={() => setActiveCategoryIndex(idx)}
                className={`p-5 rounded-2xl text-left transition-all flex flex-col justify-between border cursor-pointer ${
                  isActive
                    ? 'bg-[#0B4A6F] text-white border-[#0B4A6F] shadow-md'
                    : 'bg-[#EFF6FA] text-slate-800 border-slate-200/80 hover:border-[#0B4A6F]/40'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isActive ? 'bg-white/15 text-white' : 'bg-white text-[#0B4A6F]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                      isActive ? 'bg-white/15 text-sky-100' : 'bg-white text-[#0B4A6F]'
                    }`}
                  >
                    {svc.subcategories?.length || 0} Areas
                  </span>
                </div>
                <div>
                  <h3 className={`text-base font-bold leading-snug ${isActive ? 'text-white' : 'text-slate-900'}`}>
                    {svc.title}
                  </h3>
                  <p className={`text-sm mt-1 line-clamp-1 ${isActive ? 'text-sky-100' : 'text-slate-600'}`}>
                    {svc.category}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Service Detailed Breakdown */}
        {currentService && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200">
              <div className="max-w-3xl">
                <span className="text-xs font-bold text-[#0B4A6F] uppercase tracking-wider">
                  Detailed Practice Scope
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                  {currentService.title}
                </h3>
                <p className="text-slate-700 text-lg mt-2 leading-relaxed">
                  {currentService.summary}
                </p>
              </div>

              <button
                onClick={() => onSelectServiceForInquiry(currentService.title)}
                className="w-full md:w-auto px-6 py-3 bg-[#0B4A6F] hover:bg-[#083352] text-white text-base font-semibold rounded-full shadow-sm transition flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                <span>Inquire Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Subcategories Grid (Detailed) */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentService.subcategories?.map((sub, sIdx) => (
                <div
                  key={sIdx}
                  className="rounded-2xl border border-slate-200/90 ice-section p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-slate-200/80">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#0B4A6F]"></div>
                      <h4 className="text-lg font-bold text-slate-900">
                        {sub.title}
                      </h4>
                    </div>

                    <ul className="space-y-3">
                      {sub.items.map((item, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-2.5 text-base text-slate-800">
                          <CheckCircle2 className="w-5 h-5 text-[#0B4A6F] shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/70">
                    <button
                      onClick={() => onSelectServiceForInquiry(`${currentService.title} - ${sub.title}`)}
                      className="text-base font-semibold text-[#0B4A6F] hover:underline flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Request assistance for {sub.title}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
