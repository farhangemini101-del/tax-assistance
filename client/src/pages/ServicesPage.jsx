import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ServicesSection from '../components/ServicesSection';
import { Search, CheckCircle2, ArrowRight, Phone, Mail } from 'lucide-react';

export default function ServicesPage({ services = [] }) {
  const navigate = useNavigate();
  const [globalSearch, setGlobalSearch] = useState('');

  const handleSelectServiceForInquiry = (serviceTitle) => {
    navigate('/contact', { state: { preSelectedService: serviceTitle } });
  };

  const allDeliverables = [];
  services.forEach((pillar) => {
    pillar.subcategories?.forEach((sub) => {
      sub.items?.forEach((item) => {
        allDeliverables.push({
          pillarTitle: pillar.title,
          pillarId: pillar.id,
          subTitle: sub.title,
          itemText: item
        });
      });
    });
  });

  const matchingDeliverables = globalSearch.trim()
    ? allDeliverables.filter(
        (d) =>
          d.itemText.toLowerCase().includes(globalSearch.toLowerCase()) ||
          d.subTitle.toLowerCase().includes(globalSearch.toLowerCase()) ||
          d.pillarTitle.toLowerCase().includes(globalSearch.toLowerCase())
      )
    : [];

  return (
    <div className="bg-white pb-16">
      <PageHeader
        title="Detailed Tax, Audit Support & Advisory Services"
        subtitle="RHA Advisory & Co. helps clients obtain statutory audit reports from chartered accountancy firms, and provides comprehensive Bangladesh tax, U.S. & UK corporate tax and bookkeeping, VAT, and business support services."
        badge="Detailed Practice Areas"
        breadcrumbs={[{ name: 'Services' }]}
        bgVariant="bokeh"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-12">
        {/* Searchable Deliverables Bar */}
        <div className="ice-section rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
            <div>
              <span className="text-xs font-bold text-[#0B4A6F] uppercase tracking-wider">
                Service Finder
              </span>
              <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
                Search Across All Detailed Services &amp; Deliverables
              </h2>
            </div>
            <span className="text-sm text-slate-600">
              Try: &quot;CT 600&quot;, &quot;U.S. Corporation&quot;, &quot;Bookkeeping&quot;, &quot;Mushak 9.1&quot;, &quot;BIDA&quot;
            </span>
          </div>

          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search any tax, audit support, U.S./UK bookkeeping, or legal service..."
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 text-base border border-slate-200 rounded-2xl focus:outline-none focus:border-[#0B4A6F] bg-white"
            />
          </div>

          {globalSearch.trim() && (
            <div className="mt-6 pt-5 border-t border-slate-200/70">
              <div className="flex items-center justify-between mb-3 text-sm font-semibold text-slate-600">
                <span>Matching Deliverables ({matchingDeliverables.length})</span>
                {matchingDeliverables.length > 0 && (
                  <button
                    onClick={() => setGlobalSearch('')}
                    className="text-[#0B4A6F] hover:underline"
                  >
                    Clear Search
                  </button>
                )}
              </div>

              {matchingDeliverables.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {matchingDeliverables.map((match, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-white border border-slate-200 flex items-start justify-between gap-3"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <div className="text-base font-semibold text-slate-900">
                            {match.itemText}
                          </div>
                          <div className="text-sm text-[#0B4A6F] mt-0.5">
                            {match.pillarTitle} · {match.subTitle}
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={() => handleSelectServiceForInquiry(match.itemText)}
                        className="text-sm font-bold text-[#0B4A6F] hover:underline shrink-0"
                      >
                        Inquire
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-base text-slate-500">
                  No matching deliverables found for &quot;{globalSearch}&quot;.
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Full Detailed Services Breakdown */}
      <ServicesSection
        services={services}
        onSelectServiceForInquiry={handleSelectServiceForInquiry}
      />

      {/* Bottom Contact Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="rrh-hero-gradient rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-bold">
              Need Tailored Tax or Advisory Support?
            </h3>
            <p className="text-base sm:text-lg text-slate-200">
              Contact RHA Advisory &amp; Co. for a confidential consultation on Bangladesh, U.S., or UK compliance.
            </p>
            <div className="flex flex-wrap gap-5 pt-2 text-base text-sky-100">
              <a href="tel:+8801767690408" className="inline-flex items-center gap-2 hover:text-white">
                <Phone className="w-4 h-4 text-sky-300" />
                <span>+880 1767-690408</span>
              </a>
              <a href="mailto:info@rha-advisory.com" className="inline-flex items-center gap-2 hover:text-white">
                <Mail className="w-4 h-4 text-sky-300" />
                <span>info@rha-advisory.com</span>
              </a>
            </div>
          </div>

          <Link
            to="/contact"
            className="px-7 py-3.5 rounded-full bg-white text-[#0B4A6F] hover:bg-sky-50 font-bold text-base inline-flex items-center gap-2 shrink-0 transition"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
