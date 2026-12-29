import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from './MotionReveal';
import { PillSelect } from './FilterControls';

const NOTICES = [
  {
    sroNo: "S.R.O. No. 182-Ain/2025",
    authority: "National Board of Revenue (NBR)",
    category: "Income Tax",
    title: "Statutory Clarification on Withholding Tax Rates under Section 117 and 118",
    date: "August 2025",
    scope: "Mandatory TDS rates on contractual payments, technical fees, and professional services."
  },
  {
    sroNo: "Mushak Circular No. 04/Mushak/2025",
    authority: "Customs & VAT Wing",
    category: "VAT & SD",
    title: "Standard Operational Guideline for Mushak 4.3 Input-Output Coefficient Revision",
    date: "July 2025",
    scope: "Mandatory timelines for re-declaring raw material coefficients upon 7.5% price variance."
  },
  {
    sroNo: "FE Circular No. 12/2025",
    authority: "Bangladesh Bank",
    category: "Foreign Exchange",
    title: "Guidelines for Outward Remittances of Royalty, Franchise, and Technical Assistance Fees",
    date: "May 2025",
    scope: "Procedures for obtaining Bangladesh Investment Development Authority (BIDA) pre-approval."
  },
  {
    sroNo: "Gazette Notification RJSC-2025/08",
    authority: "Registrar of Joint Stock Companies",
    category: "Company Law",
    title: "Statutory Procedures for Electronic Annual Return (Schedule X) Filing & Biometric Signatures",
    date: "April 2025",
    scope: "Mandatory digital filing rules for private and public limited companies in Bangladesh."
  }
];

const NOTICE_TYPES = [...new Set(NOTICES.map((notice) => notice.category))];

export default function SROTrackerWidget() {
  const [type, setType] = useState('All');
  const shown = NOTICES.filter((notice) => type === 'All' || notice.category === type);

  return (
    <section className="bg-ice overflow-hidden">
      <div className="home-container py-[56px] sm:py-[64px] lg:py-[80px] xl:py-[100px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[24px]">
          <SectionHeading label="Notices" title="SRO and circular tracker" />
          <div className="w-full md:w-[260px]">
            <PillSelect
              outlined
              label="Notice type"
              value={type}
              onChange={setType}
              options={[{ value: 'All', label: 'All notices' }, ...NOTICE_TYPES.map((t) => ({ value: t, label: t }))]}
            />
          </div>
        </div>

        <div className="mt-[32px] lg:mt-[48px] grid grid-cols-1 lg:grid-cols-2 gap-[16px] lg:gap-[24px]">
          {shown.map((notice) => (
            <article key={notice.sroNo} className="flex flex-col rounded-[16px] bg-white p-[24px] lg:p-[28px]">
              <p className="text-[16px] leading-[1.5] text-slate-600">
                {notice.sroNo} · {notice.date}
              </p>
              <h3 className="mt-[8px] text-[20px] xl:text-[22px] font-medium leading-[1.35] !tracking-normal text-brand">
                {notice.title}
              </h3>
              <p className="mt-[10px] mb-[20px] text-[18px] leading-[1.5] text-slate-700">{notice.scope}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-[20px] gap-y-[8px] text-[16px]">
                <span className="text-slate-600">{notice.authority}</span>
                <Link
                  to="/contact"
                  state={{ preSelectedService: `Question about ${notice.sroNo}` }}
                  className="group inline-flex items-center gap-[8px] py-[4px] font-medium text-brand"
                >
                  Ask about this
                  <ArrowRight className="w-[16px] h-[16px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
