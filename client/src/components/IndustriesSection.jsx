import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Check, Plus } from 'lucide-react';
import { useInView } from './MotionReveal';
import { EmptyState } from './FilterControls';

// RHA's own layout: an index of industries as the hero, then a page of rows ruled like
// an account ledger, closed by a double-ruled total. Sizes are in px because the root font size is 18px.
const FALLBACK_IMAGE = '/home/hero-audit.webp';

const PERSONAL_SERVICES = [
  'Annual income tax returns and wealth statements (IT-10B)',
  'Foreign asset and global income disclosure',
  'Tax clearance certificates for banking or travel',
  'Assessment support and refund claims'
];

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;
const rowId = (industry) => `industry-${industry.id}`;

function IndustryIndex({ industries, onChoose }) {
  const [active, setActive] = useState(0);

  return (
    <section className="relative bg-night text-white overflow-hidden lg:min-h-[min(100svh,860px)] flex flex-col justify-end">
      {industries.map((industry, index) => (
        <img
          key={industry.id}
          src={industry.image || FALLBACK_IMAGE}
          alt=""
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${
            index === active ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-night/65 lg:bg-night/10"></div>
      <div className="absolute inset-0 max-lg:hidden bg-gradient-to-l from-night via-night/85 via-[45%] to-night/10"></div>
      <div className="absolute inset-x-0 top-0 h-[220px] bg-gradient-to-b from-night to-transparent"></div>

      <div className="home-container relative z-10 pt-[128px] pb-[40px] lg:pt-[140px] lg:pb-[56px] grid grid-cols-1 lg:grid-cols-2 gap-[32px] lg:gap-[64px] lg:items-end">
        <div className="home-hero-rise max-w-[560px] lg:pb-[8px]">
          <h1 className="font-medium text-[36px] leading-[1.15] sm:text-[48px] xl:text-[64px]">Industries we serve</h1>
          <p className="mt-[16px] text-[18px] leading-[1.5] lg:text-[20px] xl:text-[24px]">
            Every industry has its own tax rules, deadlines and paperwork. Choose yours to see how we help.
          </p>
        </div>

        <ul className="border-t border-white/30">
          {industries.map((industry, index) => {
            const isActive = index === active;
            return (
              <li key={industry.id} className="border-b border-white/30">
                <button
                  type="button"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => onChoose(industry)}
                  className="group w-full flex items-center justify-between gap-[16px] py-[10px] lg:py-[9px] xl:py-[11px] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-sky"
                >
                  <span
                    className={`text-[20px] lg:text-[24px] xl:text-[28px] leading-[1.35] font-medium [font-family:Poppins,sans-serif] transition duration-300 motion-reduce:transition-none ${
                      isActive ? 'lg:text-brand-sky lg:translate-x-[12px]' : ''
                    }`}
                  >
                    {industry.name}
                  </span>
                  <ArrowDown
                    className={`shrink-0 w-[20px] h-[20px] transition-opacity duration-300 ${isActive ? 'lg:text-brand-sky' : 'lg:opacity-0'}`}
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function ClientTile({ client }) {
  return (
    <li className="flex h-[92px] items-center justify-center rounded-[10px] border border-ice-strong bg-white px-[14px] py-[10px] text-center">
      {client.logo ? (
        <img src={client.logo} alt={client.name} title={client.name} loading="lazy" className="max-h-full max-w-full object-contain" />
      ) : (
        <span className="line-clamp-3 text-[15px] leading-[1.35] font-medium text-ink" title={client.name}>
          {client.name}
        </span>
      )}
    </li>
  );
}

function LedgerRow({ industry, clients, isOpen, onToggle }) {
  const [ref, inView] = useInView(0.05);
  const panelId = `${rowId(industry)}-details`;

  return (
    <article id={rowId(industry)} ref={ref} className="scroll-mt-[90px] border-b border-brand/30">
      <h3 className="!tracking-normal">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className={`group w-full grid grid-cols-[minmax(0,1fr)_auto] lg:grid-cols-[minmax(0,379px)_minmax(0,1fr)_130px_44px] items-center gap-x-[20px] lg:gap-x-[32px] gap-y-[4px] py-[22px] lg:py-[28px] text-left cursor-pointer transition duration-700 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-brand-sky ${
            inView ? '' : 'opacity-0 translate-y-[16px]'
          }`}
        >
          <span className="text-[22px] lg:text-[26px] xl:text-[28px] font-medium leading-[1.3] text-brand group-hover:text-brand-dark">
            {industry.name}
          </span>
          <span className="max-lg:row-start-2 max-lg:col-span-2 text-[18px] leading-[1.5] font-normal text-slate-700 [font-family:Inter,sans-serif]">
            {industry.description}
          </span>
          <span className="max-lg:hidden text-right text-[18px] font-normal tabular-nums text-ink [font-family:Inter,sans-serif]">
            {clients.length ? plural(clients.length, 'client') : ''}
          </span>
          <span className="max-lg:row-start-1 max-lg:col-start-2 justify-self-end flex w-[40px] h-[40px] items-center justify-center rounded-full border border-brand text-brand transition-colors group-hover:bg-brand group-hover:text-white">
            <Plus className={`w-[20px] h-[20px] transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true" />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,379px)_minmax(0,1fr)] gap-[28px] lg:gap-[32px] items-start pb-[40px] lg:pb-[56px]">
            <img
              src={industry.image || FALLBACK_IMAGE}
              alt=""
              loading="lazy"
              className="w-full aspect-[16/10] lg:aspect-[4/3] rounded-[12px] object-cover"
            />
            <div>
              <ul className="grid grid-cols-1 xl:grid-cols-2 gap-x-[32px] gap-y-[12px]">
                {industry.services.map((service) => (
                  <li key={service} className="flex items-start gap-[12px] text-[18px] leading-[1.5] text-ink">
                    <Check className="shrink-0 mt-[5px] w-[18px] h-[18px] text-brand-green" aria-hidden="true" />
                    {service}
                  </li>
                ))}
              </ul>

              {clients.length > 0 && (
                <>
                  <h4 className="mt-[32px] text-[18px] font-medium !tracking-normal text-brand-green">Clients in this industry</h4>
                  <ul className="mt-[14px] grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-[10px]">
                    {clients.map((client) => (
                      <ClientTile key={client.id} client={client} />
                    ))}
                  </ul>
                </>
              )}

              <Link
                to="/contact"
                state={{ preSelectedService: `Industry: ${industry.name}` }}
                className="group mt-[28px] inline-flex items-center gap-[8px] text-[18px] font-medium text-brand hover:underline underline-offset-4"
              >
                Talk to us about {industry.name}
                <ArrowRight className="shrink-0 w-[17px] h-[17px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function PersonalTax() {
  return (
    <section className="bg-navy text-white">
      <div className="home-container py-[56px] sm:py-[64px] lg:py-[80px] xl:py-[100px] grid grid-cols-1 lg:grid-cols-2 gap-[36px] lg:gap-[64px]">
        <div className="max-w-[600px]">
          <h2 className="home-title text-white!">We also handle personal tax for 250+ individuals</h2>
          <p className="mt-[20px] text-[18px] leading-[1.6] text-white/85">
            Company directors, expatriates, consultants and lawyers trust us with their own returns, kept separate from
            their company&rsquo;s work and fully confidential.
          </p>
          <Link
            to="/contact"
            state={{ preSelectedService: 'Direct Tax - Personal' }}
            className="mt-[28px] inline-flex items-center h-[54px] px-[30px] rounded-full bg-white text-[17px] font-medium text-brand hover:bg-ice-strong transition-colors"
          >
            Ask about personal tax
          </Link>
        </div>
        <ul className="self-center border-t border-white/25">
          {PERSONAL_SERVICES.map((service) => (
            <li key={service} className="border-b border-white/25 py-[18px] text-[18px] lg:text-[20px] leading-[1.45]">
              {service}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function IndustriesSection({ industries = [], clients = [], loading = false }) {
  const [openIds, setOpenIds] = useState(null); // null until the visitor opens or closes a row
  const rows = [...industries]
    .sort((a, b) => a.position - b.position)
    .map((industry) => ({
      industry,
      // Logos first, so the tiles read as one block
      clients: clients
        .filter((client) => industry.categories.includes(client.category))
        .sort((a, b) => Boolean(b.logo) - Boolean(a.logo))
    }));
  const open = openIds ?? rows.slice(0, 1).map(({ industry }) => industry.id);
  const clientTotal = rows.reduce((sum, row) => sum + row.clients.length, 0);

  const toggle = (id) => setOpenIds(open.includes(id) ? open.filter((openId) => openId !== id) : [...open, id]);

  const showIndustry = (industry) => {
    if (!open.includes(industry.id)) setOpenIds([...open, industry.id]);
    document.getElementById(rowId(industry))?.scrollIntoView({ block: 'start' });
  };

  if (!rows.length) {
    return (
      <div className="min-h-screen bg-night pt-[180px] px-[16px]">
        {!loading && <EmptyState title="Industries are not available" text="Please try again in a little while." />}
      </div>
    );
  }

  return (
    <>
      <IndustryIndex industries={rows.map((row) => row.industry)} onChoose={showIndustry} />

      <section className="bg-white">
        <div className="home-container py-[56px] sm:py-[64px] lg:py-[80px] xl:py-[100px]">
          <h2 className="home-title">What we do in each industry</h2>
          <div className="mt-[28px] lg:mt-[40px] border-t-2 border-brand">
            {rows.map((row) => (
              <LedgerRow
                key={row.industry.id}
                {...row}
                isOpen={open.includes(row.industry.id)}
                onToggle={() => toggle(row.industry.id)}
              />
            ))}
          </div>
          {/* Closed like a ledger, with a double rule under the total */}
          <p className="flex flex-wrap justify-between gap-x-[32px] gap-y-[4px] border-b-[6px] border-double border-brand py-[22px] text-[20px] lg:text-[24px] font-medium text-ink [font-family:Poppins,sans-serif]">
            <span>Total</span>
            <span className="tabular-nums">
              {plural(clientTotal, 'client')} in {rows.length} {rows.length === 1 ? 'industry' : 'industries'}
            </span>
          </p>
          <p className="mt-[24px] max-w-[760px] text-[18px] leading-[1.6] text-slate-600">
            We name our clients, but never discuss their figures or files. That stays between them and us.
          </p>
        </div>
      </section>

      <PersonalTax />
    </>
  );
}
