import React from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  ArrowUp,
  Globe,
  Lock,
  ArrowRight
} from 'lucide-react';
import VideoMotionBg from './VideoMotionBg';
import RevealOnScroll from './RevealOnScroll';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Our Team', path: '/team' },
    { name: 'Contact Us', path: '/contact' }
  ];

  const servicesLinks = [
    'Statutory Audit Report Coordination',
    'Corporate & Personal Income Tax',
    'Indirect Tax & Monthly VAT Return',
    'U.S. Corporation Income Tax Return',
    'U.S. Based Bookkeeping',
    'UK-based accounting and bookkeeping',
    'Corporation Tax Returns - CT 600 Return',
    'RJSC Incorporations & BIDA Permits'
  ];

  return (
    <footer className="relative z-10 navy-gradient text-slate-200 border-t border-white/10 overflow-hidden">
      <VideoMotionBg variant="footer" className="opacity-70" />
      <div className="absolute inset-0 bg-[#020618]/45 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <RevealOnScroll mode="blur">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Firm Overview */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden bg-white p-1 shrink-0">
                <img
                  src="/logo.webp"
                  alt="RHA Advisory & Co. Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  RHA Advisory &amp; Co.
                </h3>
                <p className="text-sm text-sky-300 font-semibold">
                  Tax Assistance · Tax &amp; Advisory Services
                </p>
                <p className="text-xs text-slate-300 flex items-center gap-1 mt-0.5">
                  <Globe className="w-3.5 h-3.5 text-sky-400" />
                  <span>rha-advisory.com</span>
                </p>
              </div>
            </div>

            <p className="text-slate-300 text-base leading-relaxed">
              RHA Advisory &amp; Co. helps clients obtain statutory audit reports from chartered accountancy firms, and delivers integrated local and international tax, accounting, and business support services.
            </p>

            <div className="pt-1">
              <span className="inline-flex items-center gap-2 text-sm bg-white/10 border border-white/15 text-white px-4 py-2 rounded-full">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Dhaka Taxes Bar Association Member</span>
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    onClick={scrollToTop}
                    className="hover:text-white transition text-base text-slate-300 block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Key Services */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Key Services
            </h4>
            <ul className="space-y-2">
              {servicesLinks.map((svc, idx) => (
                <li key={idx}>
                  <Link
                    to="/services"
                    onClick={scrollToTop}
                    className="hover:text-white transition text-sm text-slate-300 block text-left"
                  >
                    {svc}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Office */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider pl-3 border-l-2 border-[#19648F]">
              Contact &amp; Address
            </h4>
            <div className="space-y-3 text-base text-slate-200">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-sky-400 shrink-0 mt-1" />
                <span className="text-sm leading-relaxed">
                  Level 3, Ventura Iconia, Holding 37, Road No. 11, Dhaka 1213, Bangladesh
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-5 h-5 text-sky-400 shrink-0" />
                <a href="tel:+8801767690408" className="hover:text-white transition font-medium">
                  +880 1767-690408
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-sky-400 shrink-0" />
                <a href="mailto:info@rha-advisory.com" className="hover:text-white transition break-all text-sm">
                  info@rha-advisory.com
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-sky-400 shrink-0" />
                <a href="mailto:mehedi@rha-advisory.com" className="hover:text-white transition break-all text-sm">
                  mehedi@rha-advisory.com
                </a>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0B4A6F] hover:bg-sky-50 font-semibold text-sm transition"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          </div>
        </RevealOnScroll>
      </div>

      {/* Sub-Footer */}
      <div className="relative z-10 bg-[#04101c]/90 border-t border-white/10 pt-6 pb-24 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400 text-center sm:text-left">
            Copyright © 2026 RHA Advisory &amp; Co. (Tax Assistance). All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 text-sm text-slate-400">
            <a href="https://rha-advisory.com" className="hover:text-white transition">
              rha-advisory.com
            </a>
            <span>•</span>
            <Link
              to="/admin"
              className="opacity-30 hover:opacity-100 hover:text-sky-300 transition-opacity p-1 inline-flex items-center"
              title="Staff Login"
            >
              <Lock className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
