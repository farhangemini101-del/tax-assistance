import React from 'react';
import {
  Target,
  Users2,
  Lightbulb,
  Scale,
  CheckCircle,
  Building2,
  CheckCircle2,
  XCircle
} from 'lucide-react';

export default function AboutSection() {
  const coreValues = [
    {
      title: 'Service',
      desc: 'Delivering responsive, practical, and high-quality professional services tailored to immediate statutory needs and long-term goals.',
      icon: Lightbulb,
      badge: 'Responsive'
    },
    {
      title: 'Collaboration',
      desc: 'Partnering closely with corporate leadership and finance teams to solve complex tax hurdles and strengthen operations.',
      icon: Users2,
      badge: 'Partnership'
    },
    {
      title: 'Leadership',
      desc: 'Leading with technical rigor, sector mastery, modern cloud accounting tools, and responsible decision-making.',
      icon: Target,
      badge: 'Foresight'
    },
    {
      title: 'Integrity',
      desc: 'Upholding unwavering honesty, client confidentiality, objectivity, and the Dhaka Taxes Bar Association code of ethics.',
      icon: Scale,
      badge: 'Fiduciary Trust'
    }
  ];

  const approaches = [
    'Comprehensive review of business operations, tax posture, and regulatory risks',
    'Tailored financial modeling, allowable tax deductions, and statutory optimization',
    'Zero-default statutory filing discipline across Section 177 returns and Mushak 9.1 VAT',
    'Direct representation before DCT, Commissioner (Appeals), and Taxes Appellate Tribunal',
    'Cross-border support for U.S. & UK corporate tax returns and bookkeeping',
    'Coordinating with chartered accountancy firms so clients obtain statutory audit reports smoothly'
  ];

  const comparisonPoints = [
    {
      criteria: 'Statutory Filing Approach',
      firm: 'Proactive, multi-tier review with disciplined statutory compliance',
      traditional: 'Reactive year-end filing with risk of default penalties'
    },
    {
      criteria: 'Senior Partner Involvement',
      firm: 'Direct leadership by Mehedi Hasan, CPA, ITP & specialist advisors',
      traditional: 'Delegated to junior staff without senior review'
    },
    {
      criteria: 'Local & Global Accounting',
      firm: 'Bangladesh compliance plus U.S. & UK bookkeeping, CT 600 & QuickBooks',
      traditional: 'Limited to manual desktop spreadsheets'
    },
    {
      criteria: 'Audit Report Coordination',
      firm: 'RHA Advisory & Co. helps clients obtain statutory audit reports from chartered accountancy firms',
      traditional: 'Disconnected handoffs with external auditors'
    },
    {
      criteria: 'Ethics & Confidentiality',
      firm: 'Strict confidentiality and Dhaka Taxes Bar fiduciary standards',
      traditional: 'Generic, non-specialized precautions'
    }
  ];

  return (
    <section id="about" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* Summary Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFF6FA] text-[#0B4A6F] text-sm font-bold uppercase tracking-wider">
              <Building2 className="w-4 h-4" />
              <span>Firm Overview</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              RHA Advisory &amp; Co. — Tax Assistance · Tax &amp; Advisory Services
            </h2>

            <p className="text-slate-700 text-lg leading-relaxed">
              RHA Advisory &amp; Co. (Tax Assistance) is an independent professional services firm and member of the <strong>Dhaka Taxes Bar Association</strong>. We advise commercial enterprises, international NGOs, private family offices, and cross-border U.S. and UK businesses.
            </p>

            <p className="text-slate-700 text-lg leading-relaxed">
              RHA Advisory &amp; Co. helps clients obtain statutory audit reports from chartered accountancy firms, while our own specialists deliver corporate and personal taxation, VAT compliance, U.S. &amp; UK accounting and tax returns, and RJSC/BIDA corporate support.
            </p>
          </div>

          <div className="lg:col-span-5 ice-section rounded-3xl p-7 sm:p-8 border border-slate-200/80 space-y-4">
            <h3 className="text-xl font-bold text-slate-900">Our Approach</h3>
            <ul className="space-y-3">
              {approaches.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-base text-slate-700 leading-relaxed">
                  <CheckCircle className="w-5 h-5 text-[#0B4A6F] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4 Core Values */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-sm font-bold text-[#0B4A6F] uppercase tracking-wider">
              Institutional Values
            </span>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">Our Four Core Values</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-3xl ice-section border border-slate-200/80 flex flex-col justify-between card-hover"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#0B4A6F] text-white flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white text-[#0B4A6F] border border-slate-200">
                        {val.badge}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">{val.title}</h4>
                    <p className="text-base text-slate-700 leading-relaxed">{val.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="rrh-hero-gradient rounded-3xl p-6 sm:p-10 text-white shadow-xl space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-sm font-bold text-sky-300 uppercase tracking-wider">
              The Advisory Advantage
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Why Businesses Choose RHA Advisory &amp; Co.
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-base border-collapse">
              <thead>
                <tr className="border-b border-white/20 text-sky-200 uppercase text-xs font-bold tracking-wider">
                  <th className="py-3 px-4">Evaluation Dimension</th>
                  <th className="py-3 px-4 bg-white/10 rounded-t-xl text-white">RHA Advisory &amp; Co.</th>
                  <th className="py-3 px-4 text-slate-300">Traditional Firms</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {comparisonPoints.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/5 transition">
                    <td className="py-4 px-4 font-semibold text-white">{row.criteria}</td>
                    <td className="py-4 px-4 bg-white/5 text-sky-100">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{row.firm}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-slate-300">
                      <div className="flex items-start gap-2">
                        <XCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                        <span>{row.traditional}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
