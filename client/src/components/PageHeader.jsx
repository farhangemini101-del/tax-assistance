import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home, Phone, Mail, ArrowRight } from 'lucide-react';
import VideoMotionBg from './VideoMotionBg';

export default function PageHeader({ title, subtitle, badge, breadcrumbs = [], backgroundMedia = null, bgVariant = 'aurora' }) {
  return (
    <div className="relative pt-36 sm:pt-40 pb-14 md:pt-44 md:pb-18 rrh-hero-gradient text-white overflow-hidden">
      {/* Custom animated video-style canvas backdrop on every page */}
      {backgroundMedia || <VideoMotionBg variant={bgVariant} className="opacity-85" />}

      {/* Subtle atmospheric glow inspired by rrh.com.bd */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-sky-400/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute inset-0 bg-[#061923]/30 pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-sm text-sky-200/80 mb-4">
          <Link to="/" className="hover:text-white transition flex items-center gap-1.5">
            <Home className="w-4 h-4" />
            <span>Home</span>
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <ChevronRight className="w-4 h-4 text-sky-300/60" />
              {crumb.path ? (
                <Link to={crumb.path} className="hover:text-white transition">
                  {crumb.name}
                </Link>
              ) : (
                <span className="text-white font-semibold">{crumb.name}</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Badge & Title */}
        {badge && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-sky-200 text-xs font-bold uppercase tracking-wider mb-4">
            <span>{badge}</span>
          </div>
        )}

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight max-w-4xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 text-slate-200 text-lg leading-relaxed max-w-3xl font-normal">
            {subtitle}
          </p>
        )}

        {/* Clear Contact Button, Phone & Email on Every Page */}
        <div className="mt-7 pt-6 border-t border-white/15 flex flex-wrap items-center gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0B4A6F] hover:bg-sky-50 font-semibold text-base shadow-sm transition"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href="tel:+8801767690408"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-base font-medium transition"
          >
            <Phone className="w-4 h-4 text-sky-300" />
            <span>+880 1767-690408</span>
          </a>

          <a
            href="mailto:info@rha-advisory.com"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white text-base font-medium transition"
          >
            <Mail className="w-4 h-4 text-sky-300" />
            <span>info@rha-advisory.com</span>
          </a>
        </div>
      </div>
    </div>
  );
}
