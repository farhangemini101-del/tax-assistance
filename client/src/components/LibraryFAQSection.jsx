import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { SectionHeading } from './MotionReveal';

const FAQS = [
  {
    q: "Who is required to file a corporate tax return under Section 177 of the Income Tax Act 2023?",
    a: "Every company incorporated in Bangladesh, foreign branch/liaison office, cooperative society, and trust is required to file an annual income tax return under Section 177. The return must be accompanied by audited financial statements certified by a Chartered Accountant, detailed withholding tax statements, and relevant depreciation schedules."
  },
  {
    q: "What is the consequence of missing the 15th-of-the-month Mushak 9.1 VAT filing deadline?",
    a: "Under the Value Added Tax & Supplementary Duty Act 2012, failure to submit the monthly VAT return (Mushak 9.1) by the 15th day of the following month attracts a mandatory non-negotiable monetary penalty, interest on unpaid VAT, and potential suspension of input tax credits until regularized."
  },
  {
    q: "When is Transfer Pricing documentation (Statement of International Transactions) mandatory?",
    a: "Under Chapter XI of the Income Tax Act, any Bangladeshi enterprise that enters into international transactions with an associated enterprise exceeding BDT 30 Million (3 Crore) within an income year must prepare and submit a Statement of International Transactions (Form) and maintain a comprehensive Transfer Pricing Study Report verified by a Chartered Accountant."
  },
  {
    q: "What documents are required for BIDA work permit renewals and expatriate tax clearance?",
    a: "Work permit renewals require company board resolution, updated tax clearance certificate of the expat, salary breakdown, proof of inward remittances, audited accounts of the sponsor company, and clearance from the Ministry of Home Affairs. Prior to departure from Bangladesh, expatriates must secure a formal Final Tax Clearance Certificate from the DCT."
  },
  {
    q: "How does Tax Assistance (TA) assist in Taxes Appellate Tribunal and ADR hearings?",
    a: "Our authorized advocates and ITP practitioners prepare technical grounds of appeal, re-compute disputed assessment disallowances, represent before the Commissioner (Appeals), and present defense arguments before the Taxes Appellate Tribunal. We also negotiate settlements through Alternative Dispute Resolution (ADR) under statutory frameworks."
  },
  {
    q: "Can Tax Assistance help setup QuickBooks and AI-powered accounting automation?",
    a: "Yes. We configure multi-currency QuickBooks setups, integrate automated VAT Mushak 9.1 ledger mapping, establish digital expense approval matrices, and formulate tailored Finance & Accounts Standard Operating Procedures (SOPs)."
  }
];

export default function LibraryFAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-ice overflow-hidden">
      <div className="home-container py-[56px] sm:py-[64px] lg:py-[80px] xl:py-[100px] grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[379px_minmax(0,1fr)] gap-[32px] items-start">
        <div>
          <SectionHeading label="FAQs" title="Common tax questions" />
          <Link
            to="/contact"
            state={{ preSelectedService: 'Question from Insights FAQs' }}
            className="mt-[24px] inline-flex items-center h-[50px] px-[28px] rounded-full border border-brand text-[16px] font-medium text-brand hover:bg-brand hover:text-white transition-colors"
          >
            Ask a question
          </Link>
        </div>

        <div className="border-b border-ice-strong">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.q} className="border-t border-ice-strong">
                <h3 className="!tracking-normal">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="w-full flex items-start justify-between gap-[20px] py-[22px] text-left text-[18px] xl:text-[20px] font-medium leading-[1.4] text-brand hover:text-brand-dark cursor-pointer"
                  >
                    {faq.q}
                    <ChevronDown
                      className={`shrink-0 mt-[3px] w-[20px] h-[20px] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && <p className="pb-[26px] max-w-[860px] text-[18px] leading-[1.6] text-slate-700">{faq.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
