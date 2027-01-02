import {
  Award,
  BookOpen,
  Boxes,
  Briefcase,
  Building2,
  Calculator,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  Globe,
  Landmark,
  Plane,
  Scale,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserRound,
  Users
} from 'lucide-react';

// Every service page on the site: the menu, the category pages and one page per sub-service.
// Facts come from server/data/seedData.js. Never say RHA itself provides statutory audits.
//
// pages: { slug, title, icon, image (hero and card), summary (hero card), short (category card),
//          heading (above the tiles), offers: [title, image, text], more: [plain list] }
// `image` values are file names in client/public/service-photos or client/public/home (see photo()).
// `ref` lists a page that lives in another category.
export const photo = (name) => (name.includes('/') ? `/${name}.webp` : `/service-photos/${name}.webp`);

export const SERVICE_CATEGORIES = [
  {
    id: 'audit-assurance',
    label: 'Audit and Assurance',
    heading: 'Audit & Assurance',
    title: 'Audit Support & Assurance',
    shortName: 'audit support',
    image: 'home/service-audit',
    hero: 'documents',
    caption: 'We help clients obtain statutory audit reports from chartered accountancy firms.',
    subtitle: 'We get your books ready, your controls in order and your audit report issued by a chartered accountancy firm.',
    introTitle: 'A smoother audit starts long before the auditor arrives',
    intro: [
      'RHA Advisory & Co. helps clients obtain statutory audit reports from chartered accountancy firms. We prepare the accounts, working papers and supporting documents, and stay with you until the questions are answered.',
      'Alongside the audit, we strengthen financial reporting, internal controls, governance and compliance, so each year is easier than the last.'
    ],
    gridTitle: 'Our audit support & assurance services',
    ctaTitle: 'Preparing for an audit?',
    pages: [
      {
        slug: 'statutory-audit-report-support',
        title: 'Statutory Audit Report Support',
        icon: ShieldCheck,
        image: 'signing',
        short: 'Preparation and coordination, so a chartered accountancy firm can issue your report.',
        summary:
          'We help you obtain a statutory audit report from a chartered accountancy firm. We prepare what the auditor needs and coordinate the work from start to finish. The report itself is issued by that independent firm.',
        heading: 'How we support your statutory audit',
        offers: [
          ['Coordination with chartered accountancy firms', 'handshake', 'One point of contact between your team and the audit firm.'],
          ['External audit preparation', 'folders', 'Schedules, reconciliations and documents ready before fieldwork.'],
          ['Group reporting & corporate governance', 'meeting-room', 'Reporting that suits your parent company and your board.'],
          ['Internal control & financial review', 'home/focus-us-books', 'Weak points found and fixed before the auditor sees them.'],
          ['IFRS compliance preparation', 'books', 'Accounts and disclosures prepared to follow IFRS.']
        ]
      },
      {
        slug: 'certification-support',
        title: 'Certification Support',
        icon: Award,
        image: 'contract',
        short: 'The certificates that banks, authorities and partners ask for.',
        summary:
          'Banks, tax offices, embassies and buyers often ask for certified figures. We prepare the supporting papers and arrange the certificate you need.',
        heading: 'Certificates we help you obtain',
        offers: [
          ["Chartered Accountant's certificate", 'signing', 'Supporting papers prepared and the certificate arranged.'],
          ['Income tax clearance certificate', 'calculator', 'Applications for companies and individuals.'],
          ['VAT compliance certificate', 'receipts', 'Your VAT record put in order, then the application made.'],
          ['NBR certification', 'library', 'Certificates relating to tax treaties (DTAA), non-DTAA cases and SRO clarifications.'],
          ['Cost certification & price verification', 'home/focus-uk-books', 'Costs and prices checked against your records.'],
          ['Legalization & notarization support', 'passport', 'Documents made ready for use at home and abroad.']
        ]
      },
      {
        slug: 'internal-control-compliance-review',
        title: 'Internal Control & Compliance Review',
        icon: CheckCircle2,
        image: 'home/service-audit',
        short: 'Find the gaps in your controls and close them.',
        summary:
          'We look at how money, approvals and records move through your organization, show you where the risks are, and help you put stronger controls in place.',
        heading: 'What the review covers',
        offers: [
          ['Risk and deficiency assessment', 'documents', 'Risks and weak points in your existing control systems.'],
          ['Control framework redesign', 'planning', 'Controls reviewed and redesigned to fit your business strategy.'],
          ['Recommended safeguards', 'office', 'Practical steps that reduce the risks we identify.'],
          ['Internal control assessment & financial review', 'home/focus-us-books', 'Controls and figures reviewed together, not in isolation.']
        ]
      },
      {
        slug: 'special-audit-support',
        title: 'Special Audit Support',
        icon: FileText,
        image: 'home/sector-ngo',
        short: 'Project, NGO and employee fund audits, prepared properly.',
        summary:
          'Donor projects, NGOs and employee funds each have their own audit requirements. We prepare the records and assist you through the audit.',
        heading: 'Audits we help you prepare for',
        offers: [
          ['Project audit', 'planning', 'Project accounts and supporting papers for donors and partners.'],
          ['NGO and NGO Affairs Bureau audit', 'documents', 'Working papers prepared for NGO Affairs Bureau reporting.'],
          ['Partner NGO (PNGO) audit', 'team', 'Support for local organizations working under a larger program.'],
          ['Provident Fund (PF) audit', 'coins', 'Fund accounts and member balances ready for audit.'],
          ['Gratuity Fund (GF) audit', 'calculator', 'Fund records and calculations ready for audit.'],
          ['WPPF audit', 'home/sector-rmg', "Workers' Profit Participation Fund accounts ready for audit."]
        ]
      },
      {
        slug: 'review-engagement',
        title: 'Review Engagement',
        icon: BookOpen,
        image: 'home/service-tax',
        short: 'A careful second look at your financial information.',
        summary:
          'Sometimes you need a clear outside view of the numbers without a full audit. We review your financial information and tell you plainly what we find.',
        heading: 'What we look at',
        offers: [
          ['Financial statement review', 'home/focus-us-books', 'Figures checked for consistency and unexplained movements.'],
          ['Internal control assessment', 'home/service-audit', 'How reliably your systems produce those figures.'],
          ['Readiness for external audit', 'folders', 'What to fix before the audit firm begins its work.']
        ]
      },
      {
        slug: 'asset-inventory-verification',
        title: 'Asset & Inventory Verification',
        icon: Landmark,
        image: 'home/sector-rmg',
        short: 'Physical checks that match your books to what is really there.',
        summary:
          'We count, tag and record what you own, then compare it with your books, so your balance sheet reflects what is really on the floor.',
        heading: 'Our verification services',
        offers: [
          ['Fixed asset verification', 'home/sector-energy', 'Physical checks of machinery, equipment and furniture.'],
          ['Physical inventory verification', 'home/sector-retail', 'Stock counted on site and compared with your records.'],
          ['Asset tagging & register preparation', 'home/service-audit', 'Every asset labelled and listed in one register.'],
          ['Periodic cash counting', 'money', 'Regular cash counts, matched to the cash book.']
        ]
      }
    ]
  },
  {
    id: 'taxation',
    label: 'Tax',
    heading: 'Tax',
    title: 'Tax Services',
    shortName: 'tax services',
    image: 'home/service-tax',
    hero: 'calculator',
    caption: 'Bangladesh, U.S. and UK tax returns, planning and VAT filing.',
    subtitle: 'Returns, planning, VAT and disputes for companies and individuals in Bangladesh, the U.S. and the UK.',
    introTitle: 'Tax handled on time, and explained in plain words',
    intro: [
      'We help you find legitimate tax-planning opportunities, meet every statutory requirement and deal with difficult tax questions before they become expensive.',
      'If the tax office disagrees with you, we represent you at assessment, on appeal, at the Taxes Appellate Tribunal and in Alternative Dispute Resolution (ADR).'
    ],
    gridTitle: 'How we can help with your tax',
    ctaTitle: 'Have a tax question?',
    pages: [
      {
        slug: 'corporate-tax-services',
        title: 'Corporate Tax Services',
        icon: Calculator,
        image: 'home/sector-banking',
        short: 'Registration, returns, assessments and appeals for companies.',
        summary:
          'From e-TIN registration to the annual return, and from assessment to appeal, we handle corporate income tax so your team can get on with the business.',
        heading: 'Our core corporate tax services',
        offers: [
          ['Tax & e-TIN registration', 'typing', 'New registrations and amendments to existing ones.'],
          ['Return under Section 177', 'documents', 'Reviewed, prepared and submitted for you.'],
          ['Corporate tax return', 'calculator', 'Computation, preparation and filing.'],
          ['Quarterly advance income tax', 'receipts', 'AIT computed and submitted each quarter.'],
          ['Tax clearance certificate', 'contract', 'Applications prepared and followed up.'],
          ['Assessment support', 'home/service-tax', 'Assessments at DCT level, including revised assessments.'],
          ['Appeals and tribunal', 'library', 'Appeals against DCT and Commissioner (Appeals) orders, and before the Taxes Appellate Tribunal.'],
          ['Alternative Dispute Resolution', 'handshake', 'Representation in ADR to settle disputes sooner.']
        ],
        more: [
          'Income year maintenance',
          "Issuance of Chartered Accountant's certificate",
          'Defending departmental appeals and High Court applications',
          'Provident Fund, Gratuity Fund and WPPF approval'
        ]
      },
      {
        slug: 'personal-tax-services',
        title: 'Personal Tax Services',
        icon: UserRound,
        image: 'businessman',
        short: 'Returns, planning and refunds for local and expatriate individuals.',
        summary:
          'More than 250 individuals trust us with their own tax: directors, professionals, business owners and expatriates. We keep it accurate, timely and confidential.',
        heading: 'Personal tax, handled for you',
        offers: [
          ['Tax planning & computation', 'calculator', 'Know what you owe, and plan for it early.'],
          ['Return preparation & submission', 'typing', 'Your annual income tax return prepared and submitted.'],
          ['Tax for expatriates', 'passport', 'Services for foreign nationals as well as local residents.'],
          ['Tax clearance certificate', 'contract', 'Applications prepared and followed up.'],
          ['Refund adjustment', 'coins', 'Tax refunds claimed and adjusted.'],
          ['Assessments, appeals & ADR', 'library', 'Corrections, DCT assessments, appeals and dispute resolution.']
        ]
      },
      {
        slug: 'tax-advisory',
        title: 'Tax Advisory',
        icon: Users,
        image: 'team',
        short: 'Clear answers before you sign, invest or restructure.',
        summary:
          'The best time to think about tax is before the decision. We explain the options, the risks and the paperwork, so you can move ahead with confidence.',
        heading: 'Where our advice helps',
        offers: [
          ['Tax treaties & SRO clarifications', 'home/hero-global', 'NBR certification for DTAA and non-DTAA cases, and SRO clarifications.'],
          ['Taxation due diligence', 'documents', 'Tax exposure checked before you buy, sell or invest.'],
          ['Salary restructuring', 'home/service-tax', 'Salary components arranged to be tax efficient.'],
          ['Outward remittance', 'money', 'Approval support for royalty, technical know-how and franchise fees.'],
          ['Tax process development', 'planning', 'Clear internal steps for direct and indirect tax.']
        ]
      },
      {
        slug: 'transfer-pricing-services',
        title: 'Transfer Pricing Services',
        icon: Scale,
        image: 'home/sector-global',
        short: 'Documentation for transactions with related companies abroad.',
        summary:
          'If your company trades with related companies abroad, the tax office will want to see how prices were set. We prepare the statements and the study behind them.',
        heading: 'Transfer pricing support',
        offers: [
          ['Statement of International Transactions', 'documents', 'The statement prepared to accompany your tax return.'],
          ['Transfer pricing study report', 'home/focus-us-books', 'Analysis that supports the prices you have used.'],
          ['Transfer pricing documentation', 'folders', 'Agreements, records and workings kept in one place.']
        ]
      },
      {
        slug: 'vat-services',
        title: 'VAT Services',
        icon: FileSpreadsheet,
        image: 'receipts',
        short: 'BIN, monthly returns, coefficients, audits and appeals.',
        summary:
          'VAT comes round every month. We take care of registration, returns, challans and coefficients, and stand with you when the VAT office has questions.',
        heading: 'Our VAT services',
        offers: [
          ['BIN registration & amendment', 'typing', 'New VAT registrations and changes to existing ones.'],
          ['Monthly VAT return', 'calculator', 'Mushak 9.1 reviewed, prepared and submitted.'],
          ['VAT challan', 'money', 'Prepared, attested and deposited.'],
          ['Input-output coefficient', 'home/sector-rmg', 'Mushak 4.3 reviewed, prepared and submitted.'],
          ['VAT compliance certificate', 'contract', 'Applications prepared and followed up.'],
          ['VAT software implementation', 'home/focus-us-books', 'Software set up to suit your invoicing and reporting.'],
          ['VAT audit findings', 'documents', 'Assistance with audit findings and High Court references.'],
          ['VAT appeals & ADR', 'library', 'Assistance before the VAT authorities, the VAT Tribunal and in ADR.']
        ]
      },
      {
        slug: 'us-corporation-income-tax-return',
        title: 'U.S. Corporation Income Tax Return',
        icon: Globe,
        image: 'home/focus-us-tax',
        short: 'Return preparation for U.S. corporations, supported from Dhaka.',
        summary:
          'We prepare income tax returns for U.S. corporations, with the schedules and bookkeeping to support them, so deadlines are met without last-minute stress.',
        heading: 'Support for your U.S. return',
        offers: [
          ['Return preparation', 'home/sector-global', 'The corporation income tax return prepared from your books.'],
          ['Supporting schedules', 'documents', 'Schedules prepared and matched to your accounts.'],
          ['Year-end books', 'home/focus-us-books', 'Bookkeeping brought up to date before the return is prepared.']
        ]
      },
      {
        slug: 'uk-ct600-return',
        title: 'Corporation Tax Returns - CT 600 Return',
        icon: Globe,
        image: 'home/hero-global',
        short: 'UK corporation tax computations and CT 600 returns.',
        summary:
          'We prepare corporation tax computations and CT 600 returns for UK companies, together with the bookkeeping behind them.',
        heading: 'Support for your UK return',
        offers: [
          ['Corporation tax computation', 'calculator', 'Taxable profit worked out from your accounts.'],
          ['CT 600 return', 'home/focus-uk-tax', 'The company tax return prepared for filing.'],
          ['Accounts and bookkeeping', 'home/focus-uk-books', 'Records completed so the return rests on solid numbers.']
        ]
      }
    ]
  },
  {
    id: 'consulting',
    label: 'Advisory',
    heading: 'Advisory Services',
    title: 'Advisory Services',
    shortName: 'advisory services',
    image: 'home/service-consulting',
    hero: 'team',
    caption: 'Practical advice for better controlled, better run businesses.',
    subtitle: 'Practical help with risk, deals, systems and procedures, for businesses that want to run better.',
    introTitle: 'Advice you can put to work on Monday morning',
    intro: [
      'Growing businesses become complicated. We help you simplify: clearer procedures, better controls, useful reports and less manual work.',
      'When a bigger decision comes along, such as an investment, a loan or a sale, we check the numbers and tell you what they mean.'
    ],
    gridTitle: 'Our advisory services',
    ctaTitle: 'Want your business to run better?',
    pages: [
      {
        slug: 'risk-consulting',
        title: 'Risk Consulting',
        icon: ShieldCheck,
        image: 'meeting-room',
        short: 'See your risks clearly and decide what to do about them.',
        summary:
          'We help owners and managers understand their financial, tax and operational risks, and choose practical safeguards that match the size of the business.',
        heading: 'Risk consulting services',
        offers: [
          ['Risk assessment', 'documents', 'Risks and deficiencies in existing control systems.'],
          ['Control framework design', 'planning', 'Controls aligned with your business strategy.'],
          ['Safeguards', 'office', 'Recommendations that reduce the risks we identify.'],
          ['Corporate governance', 'handshake', 'Clearer roles, approvals and reporting to the board.']
        ]
      },
      {
        slug: 'due-diligence-valuation',
        title: 'Due Diligence & Valuation',
        icon: Scale,
        image: 'handshake',
        short: 'Know what you are buying, selling or borrowing against.',
        summary:
          'Before you invest, sell or borrow, you need to know what the numbers really say. We examine the finances and the tax position, and help you put a value on the business.',
        heading: 'Support for important decisions',
        offers: [
          ['Financial due diligence', 'home/focus-us-books', 'Earnings, debts and cash examined before you commit.'],
          ['Taxation due diligence', 'calculator', 'Past filings and open tax matters checked.'],
          ['Company valuation', 'home/sector-banking', 'A reasoned value for the business or its shares.'],
          ['Bank loan approvals', 'money', 'Assistance with the papers a bank needs to approve a loan.']
        ]
      },
      { ref: 'audit-assurance/internal-control-compliance-review' },
      {
        slug: 'it-ai-automation',
        title: 'IT & AI Automation',
        icon: Sparkles,
        image: 'home/service-consulting',
        short: 'Less typing and chasing, more time for the business.',
        summary:
          'We use AI and modern software to take repetitive work off your team: bookkeeping, reporting, payroll, compliance and approvals.',
        heading: 'What we can automate',
        offers: [
          ['Accounting & bookkeeping', 'typing', 'Routine entries and reconciliations automated.'],
          ['Reports & dashboards', 'home/focus-us-books', 'Financial reports and real-time dashboards.'],
          ['VAT & tax compliance', 'receipts', 'Calculations and reminders built into the process.'],
          ['Payroll & HR', 'team', 'Payroll and HR steps that run themselves.'],
          ['Document & data processing', 'folders', 'AI reads and sorts documents, so people do not have to.'],
          ['Financial & business analysis', 'home/service-tax', 'AI-powered analysis of your own figures.'],
          ['Approvals & expenses', 'home/service-audit', 'Digital workflows for approvals and expense claims.']
        ]
      },
      {
        slug: 'sop-policy-development',
        title: 'SOP & Policy Development',
        icon: BookOpen,
        image: 'planning',
        short: 'Written procedures that people actually follow.',
        summary:
          'Good procedures keep work consistent when people change. We write manuals and SOPs that fit the way your organization really works.',
        heading: 'Manuals and SOPs we develop',
        offers: [
          ['Financial manual & policy', 'books', 'Rules for recording, approving and reporting money.'],
          ['Procurement manual', 'contract', 'Fair, documented steps for buying goods and services.'],
          ['Finance & accounts SOPs', 'calculator', 'Day-to-day accounting tasks, step by step.'],
          ['Corporate finance & sales SOPs', 'home/focus-us-books', 'Consistent handling of finance and sales management.'],
          ['VAT & supply chain SOPs', 'home/sector-rmg', 'VAT built into purchasing, storage and delivery.'],
          ['Inventory & fixed asset SOPs', 'home/sector-retail', 'How stock and assets are received, tracked and counted.'],
          ['Direct & indirect tax process', 'receipts', 'Who does what, and by when, for every tax filing.']
        ]
      },
      {
        slug: 'management-consultancy',
        title: 'Management Consultancy',
        icon: TrendingUp,
        image: 'home/focus-us-books',
        short: 'Better processes, better information, better decisions.',
        summary:
          'We work beside your managers to improve how things get done, from everyday processes to the systems and information behind them.',
        heading: 'How we work with management',
        offers: [
          ['Process improvement', 'planning', 'Slow and repeated steps found and removed.'],
          ['ERP implementation & integration', 'home/service-consulting', 'Systems set up to work together.'],
          ['Accounting advisory', 'home/service-tax', 'Guidance on accounting questions and old backlogs.'],
          ['Cost certification & price verification', 'home/focus-uk-books', 'Costs and prices checked against your records.']
        ]
      }
    ]
  },
  {
    id: 'business-support',
    label: 'Business Services & Outsourcing (BSO)',
    heading: 'Business Services & Outsourcing (BSO)',
    title: 'Business Services & Outsourcing (BSO)',
    shortName: 'business services',
    image: 'home/service-business',
    hero: 'home/sector-banking',
    caption: 'Company set-up, bookkeeping, payroll and compliance support.',
    subtitle: 'Company set-up, bookkeeping, payroll, permits and filings, for businesses starting or growing in Bangladesh.',
    introTitle: 'The paperwork behind your business, taken care of',
    intro: [
      'Starting and running a company in Bangladesh means dealing with RJSC, BIDA, licensing offices and monthly filings. We handle them for you, from the first name clearance to the annual return.',
      'We also keep the books and run the payroll, for businesses here and for clients in the U.S. and the UK.'
    ],
    gridTitle: 'Our business services & outsourcing',
    ctaTitle: 'Starting or growing in Bangladesh?',
    pages: [
      {
        slug: 'accounting-bookkeeping',
        title: 'Accounting and Book-keeping Services',
        icon: Calculator,
        image: 'typing',
        short: 'Accurate monthly books and reports you can rely on.',
        summary:
          'We keep your books accurate and up to date, prepare your monthly, quarterly and annual accounts, and clear old backlogs.',
        heading: 'Our accounting services',
        offers: [
          ['Monthly, quarterly & annual accounts', 'calculator', 'Accounts prepared on a schedule you can plan around.'],
          ['QuickBooks', 'home/focus-us-books', 'Bookkeeping, automation and reporting in QuickBooks.'],
          ['Accounting advisory & backlogs', 'folders', 'Old, unfinished books brought up to date.'],
          ['Withholding tax & VAT', 'receipts', 'Deductions calculated and deposited.'],
          ['FDI reporting', 'home/hero-global', 'Reporting for companies with foreign investment.'],
          ['ERP implementation & integration', 'home/service-consulting', 'Accounting connected with the rest of the business.'],
          ['Fund accounts', 'coins', 'Accounts for Provident Fund, Gratuity Fund and WPPF.']
        ]
      },
      {
        slug: 'business-set-up-services',
        title: 'Business Set-up Services',
        icon: Building2,
        image: 'home/sector-banking',
        short: 'From name clearance to a company that is ready to trade.',
        summary:
          'We take a new business from name clearance to registration and licences, whether you are a local founder or a foreign investor.',
        heading: 'Setting up, step by step',
        offers: [
          ['Company name clearance', 'typing', 'Name clearance for new companies, and name changes.'],
          ['Company incorporation', 'signing', 'Private and public companies registered with RJSC.'],
          ['MoA & AoA drafting', 'contract', 'Memorandum and Articles of Association drafted for you.'],
          ['Partnership & society registration', 'handshake', 'Registration for partnerships and societies.'],
          ['Liaison, branch & representative offices', 'home/hero-audit', 'BIDA registration and renewal for foreign companies.'],
          ['Trade licence', 'office', 'New licences, renewals and amendments.']
        ]
      },
      {
        slug: 'global-mobility-services',
        title: 'Global Mobility Services',
        icon: Plane,
        image: 'home/hero-bookkeeping',
        short: 'Visas, work permits and tax for people coming to Bangladesh.',
        summary:
          'Bringing people to work in Bangladesh takes visas, permits and tax filings, in the right order. We guide your company and your staff through each step.',
        heading: 'Support for your international staff',
        offers: [
          ['E-visa application', 'passport', 'Applications prepared and submitted.'],
          ['Work permits', 'documents', 'New applications, amendments and cancellations through BIDA.'],
          ['Expatriate tax', 'calculator', 'Personal tax services for foreign nationals.'],
          ['Embassy attestation', 'signing', 'Documents attested for use abroad.']
        ]
      },
      {
        slug: 'licenses-registrations',
        title: 'Licenses & Registrations',
        icon: Award,
        image: 'home/hero-audit',
        short: 'Trade, import, export and factory licences, and renewals.',
        summary:
          'Every business needs licences, and every licence needs renewing. We prepare the applications, follow them up and keep track of what comes next.',
        heading: 'Licences and registrations we handle',
        offers: [
          ['Trade licence', 'office', 'New licences, renewals and amendments.'],
          ['Import & export registration', 'home/sector-rmg', 'Import (IRC) and Export (ERC) Registration Certificates.'],
          ['Factory & other licences', 'home/sector-energy', 'Factory and other government licences.'],
          ['Chamber membership', 'meeting-room', 'Chamber of Commerce certificates: new, renewal and amendment.'],
          ['Trademark & copyright', 'books', 'Services to protect your name and your work.'],
          ['Ministry of Commerce registration', 'library', 'Registration and amendment.'],
          ['Attestation & foreign exchange', 'money', 'Embassy attestation and foreign exchange advice.']
        ]
      },
      {
        slug: 'payroll-fund-management',
        title: 'Payroll & Fund Management',
        icon: Briefcase,
        image: 'team',
        short: 'Salaries, payslips, payroll tax and employee funds.',
        summary:
          'We process salaries, payroll tax and employee funds accurately and confidentially, so your people are paid correctly, every month.',
        heading: 'Payroll and employee fund services',
        offers: [
          ['Monthly payroll processing', 'typing', 'Salaries processed, with software if you need it.'],
          ['Payroll tax', 'calculator', 'Computed, deducted and deposited.'],
          ['Salary advice & payslips', 'documents', 'Bank advice and individual online payslips.'],
          ['Final settlement', 'handshake', 'What is owed when someone leaves, worked out properly.'],
          ['Salary certificates & tax statements', 'contract', 'Annual certificates, investment notices, and monthly and annual tax statements.'],
          ['Salary restructuring', 'home/focus-us-books', 'Salary components arranged to be tax efficient.'],
          ['PF, GF & WPPF management', 'coins', 'Employee funds managed and accounted for.']
        ]
      },
      {
        slug: 'secretarial-compliances',
        title: 'Secretarial Compliances',
        icon: FileText,
        image: 'folders',
        short: 'RJSC filings, meetings and company records kept up to date.',
        summary:
          'Companies must record their decisions and report changes to RJSC. We prepare the papers, file the returns and keep your statutory records in order.',
        heading: 'Company secretarial services',
        offers: [
          ['Annual return filing', 'documents', 'Annual returns, and returns for any changes.'],
          ['AGM & EGM documentation', 'meeting-room', 'Notices, minutes and resolutions prepared.'],
          ['Share transfer & director change', 'signing', 'Papers prepared and filed with RJSC.'],
          ['Share capital changes', 'coins', 'Increases and decreases of share capital.'],
          ['Registered address change', 'office', 'New address recorded with RJSC.'],
          ['Share certificates & register', 'books', 'Certificates prepared and the share register updated.']
        ]
      },
      {
        slug: 'us-uk-bookkeeping',
        title: 'U.S. & UK Bookkeeping',
        icon: Boxes,
        image: 'home/focus-us-books',
        short: 'Bookkeeping for American and British businesses.',
        summary:
          'We keep the books for businesses in the United States and the United Kingdom, ready for reporting and for the tax return at year end.',
        heading: 'Bookkeeping across borders',
        offers: [
          ['U.S. based bookkeeping', 'home/sector-global', 'Monthly reconciliations, ledgers and reports for U.S. businesses.'],
          ['UK-based accounting & bookkeeping', 'home/focus-uk-tax', 'Day-to-day bookkeeping and accounts for UK companies.'],
          ['QuickBooks automation & reporting', 'home/service-consulting', 'Cloud books that you can check at any time.'],
          ['Ready for the tax return', 'calculator', 'Books that lead straight into your U.S. or CT 600 return.']
        ]
      }
    ]
  }
].map((category) => ({ ...category, path: `/services/${category.id}` }));

// Give each page its path and category, then replace `ref` entries with the page they point to
const ownPages = SERVICE_CATEGORIES.flatMap((category) =>
  category.pages
    .filter((page) => !page.ref)
    .map((page) => ({ ...page, path: `${category.path}/${page.slug}`, categoryId: category.id }))
);
SERVICE_CATEGORIES.forEach((category) => {
  category.pages = category.pages.map(({ ref, slug }) =>
    ownPages.find((page) => page.path === (ref ? `/services/${ref}` : `${category.path}/${slug}`))
  );
});

export const SERVICE_PAGES = ownPages;
