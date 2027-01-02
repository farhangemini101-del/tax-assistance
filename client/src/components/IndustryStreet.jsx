import React, { useEffect, useRef } from 'react';

// The Industries hero: a street where every industry is a building and every lit window is a client.
// Each building is drawn in a 150 x 320 box standing on the bottom edge. Colors come from the
// --wall, --shade and --trim variables set by .street-building in index.css.
const wall = { fill: 'var(--wall)' };
const shade = { fill: 'var(--shade)' };
const trim = { fill: 'var(--trim)' };
const line = { stroke: 'var(--trim)', fill: 'none' };

const grid = (x, y, cols, rows, w, h, stepX, stepY) =>
  Array.from({ length: cols * rows }, (_, i) => ({
    x: x + (i % cols) * stepX,
    y: y + Math.floor(i / cols) * stepY,
    w,
    h
  }));

const Tree = ({ x, r = 13 }) => (
  <g className="fill-amber-800">
    <rect x={x - 1.5} y={320 - r * 2} width="3" height={r * 2} className="fill-amber-950" />
    <circle cx={x} cy={320 - r * 2.3} r={r} />
    <circle cx={x + r * 0.6} cy={320 - r * 1.6} r={r * 0.75} />
  </g>
);

const BUILDINGS = {
  banking: {
    windows: grid(45, 74, 4, 7, 9, 13, 17, 21),
    art: (
      <>
        <rect x="34" y="58" width="82" height="262" style={wall} />
        <rect x="100" y="58" width="16" height="262" style={shade} />
        <rect x="29" y="50" width="92" height="8" style={trim} />
        <rect x="58" y="36" width="34" height="14" style={shade} />
        <rect x="16" y="252" width="118" height="68" style={shade} />
        <path d="M8 252 75 222l67 30z" style={trim} />
        {[22, 43, 64, 85, 106, 119].map((x) => (
          <rect key={x} x={x} y="257" width="9" height="51" style={trim} />
        ))}
        <rect x="8" y="308" width="134" height="6" style={trim} />
        <rect x="3" y="314" width="144" height="6" style={trim} />
      </>
    )
  },
  development: {
    windows: grid(23, 164, 6, 5, 11, 14, 18.5, 23),
    art: (
      <>
        {[36, 75, 114].map((x, i) => (
          <g key={x}>
            <rect x={x} y="98" width="2" height="50" style={trim} />
            <path
              d={`M${x + 2} 99q8-5 15 0t15 0v17q-8 5-15 0t-15 0z`}
              className={['fill-brand-sky', 'fill-amber-500', 'fill-blue-200'][i]}
            />
          </g>
        ))}
        <rect x="12" y="152" width="126" height="168" style={wall} />
        <rect x="6" y="145" width="138" height="8" style={trim} />
        <rect x="12" y="282" width="126" height="38" style={shade} />
        {[18, 42, 90, 114].map((x) => (
          <path key={x} d={`M${x} 320v-17a9 9 0 0 1 18 0v17z`} style={trim} />
        ))}
        <path d="M64 320v-18a11 11 0 0 1 22 0v18z" className="fill-amber-200" />
      </>
    )
  },
  consumer: {
    windows: grid(26, 178, 5, 3, 13, 15, 21, 24),
    art: (
      <>
        <rect x="14" y="166" width="122" height="154" style={wall} />
        <rect x="9" y="159" width="132" height="8" style={trim} />
        <rect x="50" y="112" width="50" height="42" rx="3" style={trim} />
        <path d="M65 120v-7a10 10 0 0 1 20 0v7" strokeWidth="4" style={line} />
        <path d="M65 122a10 10 0 0 0 20 0" strokeWidth="3" className="fill-none stroke-amber-200" />
        <rect x="60" y="153" width="3" height="8" style={trim} />
        <rect x="87" y="153" width="3" height="8" style={trim} />
        <rect x="20" y="276" width="70" height="38" className="fill-amber-200" />
        <path d="M28 314v-14h13v14zM46 314v-22h9v22zM62 314v-11h18v11z" style={shade} />
        <rect x="100" y="276" width="26" height="44" style={shade} />
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            d={`M${7 + i * 17} 252h17v20a8.5 8.5 0 0 1-17 0z`}
            className={i % 2 ? 'fill-ice' : 'fill-amber-600'}
          />
        ))}
      </>
    )
  },
  textiles: {
    windows: grid(16, 224, 7, 3, 11, 14, 17.8, 25),
    art: (
      <>
        <rect x="118" y="96" width="15" height="120" style={shade} />
        <rect x="115" y="90" width="21" height="8" style={trim} />
        <path d="M4 320V212l34-34v34l34-34v34l34-34v34l40-34v142z" style={wall} />
        {[38, 72, 106].map((x) => (
          <path key={x} d={`M${x - 5} 190v18h-18z`} style={trim} />
        ))}
        <path d="M141 189v19h-21z" style={trim} />
        <rect x="4" y="212" width="142" height="5" style={trim} />
        <rect x="52" y="298" width="46" height="22" style={shade} />
        <path d="M52 303h46M52 309h46M52 315h46" strokeWidth="1.5" style={line} />
      </>
    )
  },
  services: {
    windows: grid(33, 176, 5, 5, 11, 14, 18, 23),
    art: (
      <>
        <path d="M36 152a39 39 0 0 1 78 0z" style={trim} />
        <path d="M69 114h12v38H69z" style={shade} />
        <rect x="73" y="98" width="4" height="17" style={trim} />
        <rect x="22" y="158" width="106" height="162" style={wall} />
        <rect x="112" y="158" width="16" height="162" style={shade} />
        <rect x="28" y="150" width="94" height="9" style={shade} />
        <rect x="16" y="164" width="118" height="5" style={trim} />
        <rect x="56" y="294" width="38" height="26" className="fill-amber-200" />
        <rect x="74" y="294" width="2" height="26" style={shade} />
        <rect x="48" y="288" width="54" height="6" style={trim} />
      </>
    )
  },
  technology: {
    windows: grid(40, 134, 4, 7, 14, 10, 19, 21),
    art: (
      <>
        <path d="M91 96 97 18l6 78M93 74h8M94 54h6M95 36h4" strokeWidth="2.5" style={line} />
        <circle cx="97" cy="16" r="4" className="fill-brand-sky" />
        {[13, 22].map((r) => (
          <path
            key={r}
            d={`M${97 - r * 0.7} ${16 - r * 0.7}a${r} ${r} 0 0 0 0 ${r * 1.4}M${97 + r * 0.7} ${16 - r * 0.7}a${r} ${r} 0 0 1 0 ${r * 1.4}`}
            strokeWidth="2.5"
            className="fill-none stroke-brand-sky"
          />
        ))}
        <path d="M28 320V122l94-34v232z" style={wall} />
        <path d="M112 91.600l10-3.600v232h-10z" style={shade} />
        <path d="M24 117 126 80v9L24 126z" style={trim} />
        <rect x="28" y="286" width="94" height="6" style={trim} />
        <rect x="58" y="292" width="34" height="28" className="fill-amber-200" />
      </>
    )
  },
  energy: {
    windows: grid(68, 254, 5, 2, 10, 14, 15.5, 24),
    art: (
      <>
        <rect x="88" y="104" width="12" height="140" style={shade} />
        <rect x="112" y="126" width="12" height="120" style={shade} />
        {[112, 132].map((y) => <rect key={y} x="88" y={y} width="12" height="8" style={trim} />)}
        {[134, 154].map((y) => <rect key={y} x="112" y={y} width="12" height="8" style={trim} />)}
        <path d="M2 320C16 262 18 222 11 172h54c-7 50-5 90 9 148z" style={wall} />
        <path d="M50 172h15c-7 50-5 90 9 148H60C48 262 46 222 50 172z" style={shade} />
        <rect x="8" y="168" width="60" height="7" style={trim} />
        <rect x="58" y="240" width="90" height="80" style={wall} />
        <rect x="54" y="234" width="96" height="7" style={trim} />
        <path d="m38 208-14 24h10l-4 20 16-26H36z" className="fill-amber-200" />
      </>
    )
  },
  pharmaceuticals: {
    windows: grid(18, 192, 4, 5, 12, 13, 19, 22),
    art: (
      <>
        <rect x="8" y="132" width="88" height="188" style={wall} />
        <rect x="3" y="125" width="98" height="8" style={trim} />
        <path d="M46 142h12v12h12v12H58v12H46v-12H34v-12h12z" className="fill-amber-400" />
        {[102, 126].map((x, i) => (
          <g key={x}>
            <rect x={x} y={210 - i * 28} width="21" height={110 + i * 28} rx="10" style={shade} />
            <rect x={x} y={240 - i * 28} width="21" height="4" style={trim} />
            <rect x={x} y="286" width="21" height="4" style={trim} />
          </g>
        ))}
        <path d="M96 256h12M96 264h12" strokeWidth="3" style={line} />
        <rect x="38" y="302" width="28" height="18" style={shade} />
      </>
    )
  },
  hospitality: {
    windows: grid(54, 66, 4, 10, 11, 11, 18, 21),
    art: (
      <>
        <path d="M44 320V72a42 42 0 0 1 84 0v248z" style={wall} />
        <path d="M116 48a42 42 0 0 1 12 24v248h-12z" style={shade} />
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x="48" y={79 + i * 21} width="76" height="3" style={trim} />
        ))}
        <rect x="22" y="104" width="19" height="104" rx="3" style={trim} />
        {[...'HOTEL'].map((letter, i) => (
          <text key={letter} x="31.5" y={122 + i * 19} textAnchor="middle" fontSize="15" fontWeight="700" className="fill-amber-200">
            {letter}
          </text>
        ))}
        <path d="M30 292h112l-9-10H39z" style={trim} />
        <rect x="38" y="292" width="4" height="28" style={trim} />
        <rect x="130" y="292" width="4" height="28" style={trim} />
        <rect x="66" y="294" width="40" height="26" className="fill-amber-200" />
      </>
    )
  }
};

// Used for industries added later from the admin panel
const OFFICE = {
  windows: grid(37, 124, 4, 7, 12, 13, 21, 22),
  art: (
    <>
      <rect x="26" y="108" width="98" height="212" style={wall} />
      <rect x="110" y="108" width="14" height="212" style={shade} />
      <rect x="21" y="101" width="108" height="8" style={trim} />
      <rect x="58" y="86" width="26" height="15" style={shade} />
      <rect x="60" y="288" width="30" height="32" className="fill-amber-200" />
    </>
  )
};

// Scatters the lit windows, the same way on every visit
const lightingOrder = (windows) => windows.map((_, i) => i).sort((a, b) => ((a * 37 + 11) % 101) - ((b * 37 + 11) % 101));

function Building({ industry, clientCount, index }) {
  const { windows, art } = BUILDINGS[industry.id] || OFFICE;
  const lit = new Set(lightingOrder(windows).slice(0, clientCount));

  return (
    <svg viewBox="0 0 150 320" className="street-rise block w-full overflow-visible" style={{ animationDelay: `${index * 70}ms` }} aria-hidden="true">
      {index % 3 === 2 && <Tree x={3} r={11} />}
      {art}
      {windows.map(({ x, y, w, h }, i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width={w}
          height={h}
          className={lit.has(i) ? 'street-lit fill-amber-200' : 'fill-night/55'}
          style={lit.has(i) ? { animationDelay: `${900 + ((i * 53) % 900)}ms` } : undefined}
        />
      ))}
      {index % 3 === 0 && <Tree x={144} />}
    </svg>
  );
}

// Dhaka's green CNG auto-rickshaw, facing right
function Cng({ flipped }) {
  return (
    <svg
      viewBox="0 0 56 50"
      className={`block w-[50px] transition-transform duration-300 motion-reduce:transition-none ${flipped ? '-scale-x-100' : ''}`}
      aria-hidden="true"
    >
      <path d="M4 40V15Q4 4 15 4h17q8 0 11 8l5 15q5 2 5 8v5z" className="fill-amber-500" />
      <path d="M4 16v-1Q4 4 15 4h17q8 0 11 8l1.5 4z" className="fill-amber-700" />
      <path d="M11 17h17v16H11zM33 17h9l4 12H33z" className="fill-night" />
      <path d="M11 27h9v6h-9z" className="fill-amber-300" />
      <path d="M4 34h49v2.5H4z" className="fill-amber-200" />
      <circle cx="51" cy="32" r="2.5" className="fill-white" />
      {[14, 44].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="42" r="7" className="fill-night" />
          <circle cx={cx} cy="42" r="3" className="fill-blue-200" />
        </g>
      ))}
    </svg>
  );
}

export default function IndustryStreet({ rows, active, movedLeft, onChoose, panelId, tabId, streetRef }) {
  const scrollerRef = useRef(null);
  const tabRefs = useRef([]);

  // On narrow screens the street scrolls inside its own strip; keep the chosen building in view
  useEffect(() => {
    const scroller = scrollerRef.current;
    const tab = tabRefs.current[active];
    if (!scroller || !tab) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scroller.scrollTo({
      left: tab.offsetLeft - (scroller.clientWidth - tab.offsetWidth) / 2,
      behavior: calm ? 'auto' : 'smooth'
    });
  }, [active]);

  const handleKeyDown = (event) => {
    const last = rows.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    onChoose(next);
    tabRefs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <section className="street-sky relative overflow-hidden text-white">
      <div className="home-container relative z-10 pt-[120px] lg:pt-[136px] grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] gap-x-[64px] gap-y-[14px] lg:items-end">
        <h1 className="home-hero-rise font-medium text-[36px] leading-[1.12] sm:text-[48px] xl:text-[64px]">Industries we serve</h1>
        <p className="home-hero-rise text-[18px] leading-[1.55] text-white/90 lg:pb-[6px]">
          Every lit window on this street is a client of ours. Choose a building to see what we do there.
        </p>
      </div>

      <div ref={scrollerRef} className="street-scroller relative mt-[28px] lg:mt-[12px] overflow-x-auto overflow-y-hidden">
        <div ref={streetRef} className="relative scroll-mt-[90px]" style={{ minWidth: rows.length * 136 }}>
          <div role="tablist" aria-label="Industries" className="flex" onKeyDown={handleKeyDown}>
            {rows.map(({ industry, clients }, index) => {
              const isActive = index === active;
              return (
                <button
                  key={industry.id}
                  ref={(el) => { tabRefs.current[index] = el; }}
                  type="button"
                  role="tab"
                  id={tabId(industry)}
                  aria-selected={isActive}
                  aria-controls={panelId}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => onChoose(index)}
                  className={`street-building group flex min-w-0 flex-1 basis-0 flex-col cursor-pointer focus-visible:outline-none ${isActive ? 'is-active' : ''}`}
                >
                  <span className="street-plot block w-full">
                    <Building industry={industry} clientCount={clients.length} index={index} />
                  </span>
                  <span className="street-road block h-[52px] w-full"></span>
                  <span className="flex w-full flex-1 bg-night pt-[8px]">
                    <span
                      className={`flex w-full min-h-[64px] items-center justify-center rounded-t-[12px] px-[6px] py-[8px] text-center text-[16px] xl:text-[17px] leading-[1.25] font-medium transition-colors duration-300 group-focus-visible:outline-2 group-focus-visible:-outline-offset-4 group-focus-visible:outline-brand-sky ${
                        isActive ? 'bg-white text-brand' : 'text-white/85 group-hover:text-white group-hover:bg-white/10'
                      }`}
                    >
                      {industry.name}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Overlay the height of the buildings and road, so the CNG sits on the road at any width */}
          <div className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden" aria-hidden="true">
            <div style={{ aspectRatio: `${rows.length * 150} / 320` }}></div>
            <div className="relative h-[52px]">
              <div
                className="absolute inset-0 transition-transform duration-[1100ms] ease-in-out motion-reduce:transition-none"
                style={{ transform: `translateX(${((active + 0.5) / rows.length) * 100}%)` }}
              >
                <div className="street-arrive absolute bottom-[8px] -left-[25px]">
                  <Cng flipped={movedLeft} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
