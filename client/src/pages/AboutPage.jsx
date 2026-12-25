import React from 'react';
import PageHeader from '../components/PageHeader';
import AboutSection from '../components/AboutSection';
import { Link } from 'react-router-dom';
import { Award, ArrowRight, Phone, Mail } from 'lucide-react';

export default function AboutPage({ firmInfo }) {
  return (
    <div className="bg-white">
      <PageHeader
        title="About RHA Advisory & Co."
        subtitle="Tax Assistance · Tax & Advisory Services. Independent member of the Dhaka Taxes Bar Association. RHA Advisory & Co. helps clients obtain statutory audit reports from chartered accountancy firms and delivers tax, accounting, and business support services."
        badge="Firm Profile & Principles"
        breadcrumbs={[{ name: 'About Us' }]}
        bgVariant="waves"
      />

      <AboutSection firmInfo={firmInfo} />

      {/* Bottom CTA Banner */}
      <section className="py-16 ice-section border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-12 h-12 rounded-2xl bg-[#0B4A6F] text-white flex items-center justify-center mx-auto mb-4">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Partner with RHA Advisory &amp; Co.
          </h3>
          <p className="text-base sm:text-lg text-slate-700 mt-3 leading-relaxed">
            Experience practical tax and advisory support that understands your business, protects your interests, and provides sustainable solutions.
          </p>
          <div className="mt-6 flex flex-wrap justify-center items-center gap-4 text-base text-slate-700">
            <a href="tel:+8801767690408" className="inline-flex items-center gap-2 font-semibold text-[#0B4A6F] hover:underline">
              <Phone className="w-4 h-4" />
              <span>+880 1767-690408</span>
            </a>
            <a href="mailto:info@rha-advisory.com" className="inline-flex items-center gap-2 font-semibold text-[#0B4A6F] hover:underline">
              <Mail className="w-4 h-4" />
              <span>info@rha-advisory.com</span>
            </a>
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              to="/services"
              className="px-6 py-3 bg-[#0B4A6F] hover:bg-[#083352] text-white font-semibold text-base rounded-full shadow-sm transition inline-flex items-center gap-2"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 bg-white hover:bg-slate-50 text-[#0B4A6F] font-semibold text-base rounded-full border border-[#0B4A6F]/30 shadow-xs transition"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
