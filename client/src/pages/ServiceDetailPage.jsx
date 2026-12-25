import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import {
  ShieldCheck,
  Receipt,
  TrendingUp,
  Building2,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Phone,
  Mail,
  MessageSquare
} from 'lucide-react';

export default function ServiceDetailPage({ services = [] }) {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  const service = services.find((s) => s.id === serviceId) || services[0];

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
        return ShieldCheck;
    }
  };

  const Icon = getIcon(service?.id);

  if (!service) {
    return (
      <div className="py-36 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Service Not Found</h2>
        <Link to="/services" className="text-[#0B4A6F] underline text-base mt-3 block">
          Return to Services Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <PageHeader
        title={service.title}
        subtitle={service.summary}
        badge={service.category}
        breadcrumbs={[
          { name: 'Services', path: '/services' },
          { name: service.title }
        ]}
      />

      <div className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-8 space-y-8">
              <div className="ice-section rounded-3xl border border-slate-200 p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#0B4A6F] text-white flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#0B4A6F] uppercase tracking-wider">Practice Scope</span>
                    <h2 className="text-2xl font-bold text-slate-900">{service.title}</h2>
                  </div>
                </div>

                <p className="text-slate-700 text-lg leading-relaxed">
                  {service.summary}
                </p>
              </div>

              {/* Subcategories Detailed Breakdown */}
              <div className="space-y-6">
                {service.subcategories?.map((sub, sIdx) => (
                  <div
                    key={sIdx}
                    className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs"
                  >
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#0B4A6F]"></span>
                        <h3 className="text-xl font-bold text-slate-900">{sub.title}</h3>
                      </div>
                      <span className="text-sm font-semibold text-slate-500">
                        {sub.items?.length || 0} Services
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {sub.items?.map((item, iIdx) => (
                        <div key={iIdx} className="flex items-start gap-2.5 p-3.5 rounded-xl ice-section border border-slate-200/70">
                          <CheckCircle2 className="w-5 h-5 text-[#0B4A6F] shrink-0 mt-0.5" />
                          <span className="text-base text-slate-800 font-medium leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
                      <button
                        onClick={() => navigate('/contact', { state: { preSelectedService: `${service.title} - ${sub.title}` } })}
                        className="text-base font-semibold text-[#0B4A6F] hover:underline flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>Request Assistance for {sub.title}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="rrh-hero-gradient rounded-3xl p-7 text-white shadow-xl space-y-5">
                <h3 className="text-2xl font-bold">Engage RHA Advisory &amp; Co.</h3>
                <p className="text-base text-slate-200 leading-relaxed">
                  Speak directly with our advisory team regarding {service.title}.
                </p>

                <div className="space-y-3 text-base">
                  <a href="tel:+8801767690408" className="flex items-center gap-2.5 text-sky-100 hover:text-white">
                    <Phone className="w-4 h-4 text-sky-300" />
                    <span>+880 1767-690408</span>
                  </a>
                  <a href="mailto:info@rha-advisory.com" className="flex items-center gap-2.5 text-sky-100 hover:text-white">
                    <Mail className="w-4 h-4 text-sky-300" />
                    <span>info@rha-advisory.com</span>
                  </a>
                </div>

                <button
                  onClick={() => navigate('/contact', { state: { preSelectedService: service.title } })}
                  className="w-full py-3.5 rounded-full bg-white text-[#0B4A6F] hover:bg-sky-50 font-bold text-base transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Contact Us</span>
                </button>
              </div>

              <div className="ice-section rounded-3xl border border-slate-200 p-6 space-y-3">
                <h4 className="text-base font-bold text-slate-900">All Practice Areas</h4>
                <div className="space-y-2">
                  {services.map((s) => (
                    <Link
                      key={s.id}
                      to={`/services/${s.id}`}
                      className={`flex items-center justify-between p-3 rounded-xl text-base font-semibold transition ${
                        s.id === service.id
                          ? 'bg-[#0B4A6F] text-white'
                          : 'bg-white text-slate-800 hover:bg-slate-50 border border-slate-200'
                      }`}
                    >
                      <span>{s.title}</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
