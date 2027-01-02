import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useInView } from './MotionReveal';
import { EmptyState } from './FilterControls';
import IndustryStreet from './IndustryStreet';

// RHA's own layout: a street of buildings as the hero (IndustryStreet), the chosen industry below it,
// then an apartment block for personal tax. Sizes are in px because the root font size is 18px.
const FALLBACK_IMAGE = '/home/hero-audit.webp';
const PANEL_ID = 'industry-panel';

const PERSONAL_SERVICES = [
  'Annual income tax returns and wealth statements (IT-10B)',
  'Foreign asset and global income disclosure',
  'Tax clearance certificates for banking or travel',
  'Assessment support and refund claims'
];

const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;
const tabId = (industry) => `industry-tab-${industry.id}`;

function ClientTile({ client }) {
  return (
    <li className="flex h-[104px] items-center justify-center bg-white shadow-[0_0_0_1px_var(--color-ice-strong)] px-[16px] py-[14px] text-center">
      {client.logo ? (
        <img src={client.logo} alt={client.name} title={client.name} loading="lazy" className="max-h-full max-w-full object-contain" />
      ) : (
        <span className="line-clamp-3 text-[16px] leading-[1.35] font-medium text-ink" title={client.name}>
          {client.name}
        </span>
      )}
    </li>
  );
}

function IndustryPanel({ industry, clients, next, onNext }) {
  return (
    <section id={PANEL_ID} role="tabpanel" aria-labelledby={tabId(industry)} className="bg-white">
      <div key={industry.id} className="home-fade-in home-container pt-[40px] pb-[56px] lg:pt-[64px] lg:pb-[88px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[32px] lg:gap-[64px] lg:items-center">
          <div>
            <h2 className="text-[32px] sm:text-[40px] xl:text-[52px] leading-[1.12] font-medium text-brand">{industry.name}</h2>
            <p className="mt-[18px] max-w-[560px] text-[18px] lg:text-[21px] leading-[1.55] text-slate-700">{industry.description}</p>
            <Link
              to="/contact"
              state={{ preSelectedService: `Industry: ${industry.name}` }}
              className="mt-[28px] inline-flex min-h-[54px] items-center rounded-full bg-brand px-[30px] py-[10px] text-[17px] leading-[1.3] font-medium text-white transition-colors hover:bg-brand-dark"
            >
              Talk to us about your business
            </Link>
          </div>
          <img
            src={industry.image || FALLBACK_IMAGE}
            alt=""
            className="w-full aspect-[16/10] lg:aspect-[16/9] rounded-[16px] object-cover"
          />
        </div>

        <div className={`mt-[44px] lg:mt-[72px] grid grid-cols-1 gap-[44px] lg:gap-[64px] ${clients.length ? 'lg:grid-cols-2' : ''}`}>
          <div>
            <h3 className="text-[22px] lg:text-[26px] font-medium text-ink">What we handle</h3>
            <ul className="mt-[16px] border-t border-ice-strong">
              {industry.services.map((service) => (
                <li key={service} className="border-b border-ice-strong py-[15px] text-[18px] leading-[1.5] text-slate-700">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {clients.length > 0 && (
            <div>
              <h3 className="text-[22px] lg:text-[26px] font-medium text-ink">
                {clients.length === 1 ? 'Our client here' : `Our ${plural(clients.length, 'client')} here`}
              </h3>
              {/* Panes of one large window. Each pane draws its own frame, so an unfilled last row stays white. */}
              <ul
                className={`mt-[16px] grid gap-px overflow-hidden rounded-[12px] border border-ice-strong ${
                  clients.length === 1 ? 'grid-cols-1' : clients.length > 4 ? 'grid-cols-2 xl:grid-cols-3' : 'grid-cols-2'
                }`}
              >
                {clients.map((client) => (
                  <ClientTile key={client.id} client={client} />
                ))}
              </ul>
              <p className="mt-[16px] text-[18px] leading-[1.6] text-slate-600">
                We name our clients, but never discuss their figures or files.
              </p>
            </div>
          )}
        </div>

        {next && (
          <button
            type="button"
            onClick={onNext}
            className="group mt-[44px] lg:mt-[64px] inline-flex items-center gap-[10px] text-left text-[20px] lg:text-[24px] font-medium text-brand cursor-pointer [font-family:Poppins,sans-serif] hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-sky"
          >
            Next: {next.name}
            <ArrowRight className="shrink-0 w-[22px] h-[22px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}

// 25 x 10 windows, one for each of the 250 personal tax clients
function ApartmentBlock() {
  const [ref, inView] = useInView(0.25);
  return (
    <svg ref={ref} viewBox="0 0 560 490" className="block w-full self-end" aria-hidden="true">
      <path d="M70 34h52v26H70zM78 60h5v12h-5zM109 60h5v12h-5zM404 44h72v28h-72z" className="fill-blue-900" />
      <path d="M300 72V22M286 30h28M290 40h20" strokeWidth="3" className="fill-none stroke-blue-800" />
      <rect x="18" y="72" width="524" height="418" className="fill-blue-900" />
      <rect x="8" y="66" width="544" height="9" className="fill-blue-800" />
      {Array.from({ length: 250 }, (_, i) => (
        <rect
          key={i}
          x={32 + (i % 25) * 20}
          y={88 + Math.floor(i / 25) * 36}
          width="12"
          height="22"
          className={`transition-[fill] duration-500 motion-reduce:transition-none ${
            inView ? ['fill-amber-200', 'fill-amber-100', 'fill-amber-300'][(i * 7) % 11 % 3] : 'fill-night'
          }`}
          style={{ transitionDelay: `${(i * 97) % 1400}ms` }}
        />
      ))}
      <rect x="18" y="450" width="524" height="4" className="fill-blue-800" />
      <rect x="256" y="456" width="48" height="34" className="fill-amber-200" />
      <rect x="279" y="456" width="2" height="34" className="fill-blue-900" />
    </svg>
  );
}

function PersonalTax() {
  return (
    <section className="bg-navy text-white overflow-hidden">
      <div className="home-container pt-[56px] sm:pt-[64px] lg:pt-[88px] grid grid-cols-1 lg:grid-cols-2 gap-[44px] lg:gap-[64px]">
        <div className="lg:pb-[88px]">
          <h2 className="home-title text-white!">And 250+ people, one return at a time</h2>
          <p className="mt-[20px] max-w-[560px] text-[18px] leading-[1.6] text-white/85">
            Company directors, expatriates, consultants and lawyers trust us with their own tax, kept separate from
            their company&rsquo;s work and fully confidential.
          </p>
          <ul className="mt-[24px] border-t border-white/20">
            {PERSONAL_SERVICES.map((service) => (
              <li key={service} className="border-b border-white/20 py-[14px] text-[18px] leading-[1.45]">
                {service}
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            state={{ preSelectedService: 'Direct Tax - Personal' }}
            className="mt-[32px] inline-flex items-center h-[54px] px-[30px] rounded-full bg-white text-[17px] font-medium text-brand hover:bg-ice-strong transition-colors"
          >
            Ask about personal tax
          </Link>
        </div>
        <ApartmentBlock />
      </div>
    </section>
  );
}

export default function IndustriesSection({ industries = [], clients = [], loading = false }) {
  const [{ active, movedLeft }, setPosition] = useState({ active: 0, movedLeft: false });
  const streetRef = useRef(null);
  const rows = [...industries]
    .sort((a, b) => a.position - b.position)
    .map((industry) => ({
      industry,
      // Logos first, so the tiles read as one block
      clients: clients
        .filter((client) => industry.categories.includes(client.category))
        .sort((a, b) => Boolean(b.logo) - Boolean(a.logo))
    }));

  if (!rows.length) {
    return (
      <div className="min-h-screen bg-night pt-[180px] px-[16px]">
        {!loading && <EmptyState title="Industries are not available" text="Please try again in a little while." />}
      </div>
    );
  }

  const choose = (index) => setPosition((now) => (index === now.active ? now : { active: index, movedLeft: index < now.active }));
  const nextIndex = (active + 1) % rows.length;

  const goToNext = () => {
    choose(nextIndex);
    const top = streetRef.current.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top });
    document.getElementById(tabId(rows[nextIndex].industry))?.focus({ preventScroll: true });
  };

  return (
    <>
      <IndustryStreet
        rows={rows}
        active={active}
        movedLeft={movedLeft}
        onChoose={choose}
        panelId={PANEL_ID}
        tabId={tabId}
        streetRef={streetRef}
      />
      <IndustryPanel {...rows[active]} next={rows.length > 1 ? rows[nextIndex].industry : null} onNext={goToNext} />
      <PersonalTax />
    </>
  );
}
