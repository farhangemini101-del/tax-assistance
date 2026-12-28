import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Mail, User } from 'lucide-react';
import { useInView, MaskReveal } from './MotionReveal';
import ProfileModal from './ProfileModal';

// Layout modelled on rrh.com.bd/about. Sizes are in px because the root font size is 18px.
const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';

const STORY = [
  'RHA Advisory & Co. (Tax Assistance) is an independent professional services firm in Dhaka, built on practical understanding and professional expertise.',
  'Established in 2025, we are an independent member of the Dhaka Taxes Bar Association. We work with businesses, organizations and individuals in Bangladesh, and with companies in the U.S. and UK.',
  'Led by Mehedi Hasan, CPA, ITP, our team delivers tax, VAT, accounting, consulting and business support services, and helps clients obtain statutory audit reports from chartered accountancy firms.',
  'Service, collaboration, leadership and integrity guide our work. Our vision is to become a benchmark for professional services among our clients and peers.'
];

// Zoom each portrait so faces sit at a similar size in the cards.
const PORTRAIT_CROP = {
  'mehedi-hasan': 'scale(1.7)',
  'rahatul-jannat-anni': 'scale(1.35)'
};
const PORTRAIT_ORIGIN = {
  'mehedi-hasan': '47% 50%',
  'rahatul-jannat-anni': '55% 12%'
};

// PLACEHOLDER: dummy cards that fill the five-column row. Replace them with real
// people in server/data/seedData.js; each real member removes one dummy card.
const LEADERSHIP_SLOTS = 5;
const PLACEHOLDER_MEMBER = { name: 'Team Member Name', role: 'Designation' };

// Words rise one after another from behind an invisible edge.
function WordReveal({ text, inView, step = 40, delay = 0 }) {
  return text.split(' ').map((word, idx) => (
    <React.Fragment key={idx}>
      <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
        <span
          className={`inline-block transition duration-700 ${EASE} ${inView ? '' : 'opacity-0 translate-y-[115%]'}`}
          style={{ transitionDelay: `${delay + idx * step}ms` }}
        >
          {word}
        </span>
      </span>{' '}
    </React.Fragment>
  ));
}

function StoryParagraph({ text }) {
  const [ref, inView] = useInView(0.15);
  return (
    <p ref={ref}>
      <WordReveal text={text} inView={inView} step={12} />
    </p>
  );
}

function Story() {
  const [titleRef, titleInView] = useInView(0.2);
  const [photoRef, photoInView] = useInView(0.25);

  return (
    <section className="bg-ice overflow-hidden">
      <div className="home-container py-[56px] sm:py-[64px] lg:py-[80px] xl:py-[100px]">
        <div className="flex flex-col gap-[24px] sm:gap-[28px] lg:grid lg:grid-cols-[minmax(0,672px)_minmax(0,663px)] lg:items-center lg:justify-between lg:gap-x-[48px] lg:gap-y-0 xl:gap-x-[64px]">
          <MaskReveal from="left" className="lg:col-start-1 lg:row-start-1">
            <p className="home-label">About RHA</p>
          </MaskReveal>

          <h2
            ref={titleRef}
            className="home-title max-w-[562px] lg:col-start-1 lg:row-start-2 lg:mt-[8px]"
          >
            <WordReveal
              text="Professional Solutions, Practical Advice & Trusted Partnership"
              inView={titleInView}
              step={60}
            />
          </h2>

          {/* Photo uncovered by five vertical shutters */}
          <div
            ref={photoRef}
            className="relative w-full max-w-[663px] aspect-[663/554] rounded-[20px] overflow-hidden lg:col-start-2 lg:row-start-1 lg:row-span-3"
          >
            <img
              src="/home/service-audit.webp"
              alt="Two advisors reviewing documents at a desk"
              className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[1600ms] ${EASE} ${
                photoInView ? '' : 'scale-[1.12]'
              }`}
            />
            <span className="absolute inset-0 bg-brand-sky/15" aria-hidden="true"></span>
            {[0, 1, 2, 3, 4].map((idx) => (
              <span
                key={idx}
                aria-hidden="true"
                className={`absolute top-0 h-full bg-ice transition-transform duration-[900ms] ${EASE} ${
                  photoInView ? '-translate-y-full' : ''
                }`}
                style={{ left: `${idx * 20}%`, width: 'calc(20% + 1px)', transitionDelay: `${idx * 90}ms` }}
              ></span>
            ))}
          </div>

          <div className="w-full max-w-[672px] flex flex-col gap-[28px] lg:gap-[32px] lg:col-start-1 lg:row-start-3 lg:mt-[24px]">
            <div className="flex flex-col gap-[16px] text-[18px] leading-[1.5] text-slate-700">
              {STORY.map((text) => (
                <StoryParagraph key={text} text={text} />
              ))}
            </div>
            <Link
              to="/firm-profile"
              className="group self-start inline-flex items-center gap-[8px] h-[54px] px-[28px] rounded-full border border-brand text-[16px] font-medium tracking-[0.03em] text-brand hover:bg-brand hover:text-white transition-colors"
            >
              Explore Our Profile
              <ArrowRight className="w-[16px] h-[16px] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedPhoto() {
  const [ref, inView] = useInView(0.2);

  return (
    <section className="relative bg-brand-dark overflow-hidden">
      <img
        src="/home/sector-banking.webp"
        alt=""
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover scale-110 opacity-40"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,var(--color-brand-dark)_0%,var(--color-navy)_100%)] opacity-75"></div>

      <div className="home-container relative z-10 py-[56px] sm:py-[64px] lg:py-[80px] xl:py-[100px]">
        <div ref={ref} className="relative mx-auto w-full max-w-[1600px] aspect-video [perspective:1400px]">
          <div
            className={`relative w-full h-full overflow-hidden origin-bottom transition-all duration-[1400ms] ${EASE}`}
            style={{
              clipPath: inView ? 'inset(0% 0% 0% 0% round 20px)' : 'inset(58% 5% 0% 5% round 20px)',
              transform: inView ? 'none' : 'translateY(28px) rotateX(8deg)'
            }}
          >
            {/* PLACEHOLDER: replace with a group photo of the RHA team (16:9) */}
            <img
              src="/home/hero-audit.webp"
              alt="Dhaka skyline"
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover transition duration-[1600ms] ${EASE} ${
                inView ? '' : 'scale-[1.14] brightness-75'
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function LeaderCard({ member, index, onOpen }) {
  const [ref, inView] = useInView(0.15);
  const delay = `${index * 110}ms`;

  return (
    <article ref={ref} className="group relative w-full aspect-[307/417] rounded-[20px] overflow-hidden">
      <div
        className={`absolute inset-0 bg-navy transition-[clip-path] duration-[1100ms] ${EASE}`}
        style={{ clipPath: inView ? 'circle(150% at 6% 94%)' : 'circle(0% at 6% 94%)', transitionDelay: delay }}
      >
        <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.04]">
          {member.photo ? (
            <img
              src={member.photo}
              alt={member.name}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-top"
              style={{ transform: PORTRAIT_CROP[member.id], transformOrigin: PORTRAIT_ORIGIN[member.id] }}
            />
          ) : (
            <span className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-brand to-navy">
              <User className="w-[45%] h-auto text-white/30" strokeWidth={1} aria-hidden="true" />
            </span>
          )}
        </div>
        <span className="absolute inset-0 bg-gradient-to-t from-black via-black/10 via-[47%] to-black/10" aria-hidden="true"></span>
        <div
          className={`absolute inset-x-0 bottom-0 px-[20px] pb-[24px] lg:max-xl:px-[14px] transition duration-700 ${EASE} ${
            inView ? '' : 'opacity-0 translate-y-[16px]'
          }`}
          style={{ transitionDelay: `${index * 110 + 400}ms` }}
        >
          <h3 className="font-medium !tracking-normal text-[18px] lg:max-xl:text-[16px] leading-[1.3] text-white">
            {member.name}
          </h3>
          <p className="mt-[2px] text-[15px] italic leading-[20px] text-white">{member.role}</p>
        </div>
      </div>

      {onOpen && (
        <button
          type="button"
          onClick={onOpen}
          aria-label={`View profile of ${member.name}`}
          className="absolute inset-0 z-10 rounded-[20px] cursor-pointer focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-brand-sky"
        ></button>
      )}
    </article>
  );
}

function Leadership({ team }) {
  const [titleRef, titleInView] = useInView(0.3);
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();
  const dummyCount = Math.max(LEADERSHIP_SLOTS - team.length, 0);

  return (
    <section className="bg-white overflow-hidden">
      <div className="home-container py-[56px] sm:py-[64px] lg:py-[80px] xl:py-[100px]">
        <h2 ref={titleRef} className="home-title">
          <WordReveal text="Our leadership" inView={titleInView} step={120} />
        </h2>

        <div className="mt-[40px] sm:mt-[48px] lg:mt-[60px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-[16px]">
          {team.map((member, index) => (
            <LeaderCard
              key={member.id}
              member={member}
              index={index}
              onOpen={() => setSelected(member)}
            />
          ))}
          {Array.from({ length: dummyCount }, (_, idx) => (
            <LeaderCard
              key={`placeholder-${idx}`}
              member={PLACEHOLDER_MEMBER}
              index={team.length + idx}
            />
          ))}
        </div>
      </div>

      {selected && (
        <ProfileModal
          member={selected}
          onClose={() => setSelected(null)}
          onBookConsultation={(note) => navigate('/contact', { state: { preSelectedService: note } })}
        />
      )}
    </section>
  );
}

function ClosingBanner() {
  const [ref, inView] = useInView(0.25);
  const blur = inView ? '' : 'opacity-0 blur-[6px] scale-90';

  return (
    <section className="bg-white overflow-hidden">
      <div className="home-container py-[56px] lg:py-[64px] xl:py-[80px]">
        <div
          ref={ref}
          className="relative flex flex-col items-center justify-center min-h-[360px] sm:min-h-[420px] lg:min-h-[517px] px-[24px] lg:px-[120px] py-[64px] text-center"
        >
          <div
            className={`absolute inset-0 bg-brand-dark transition-all duration-[1200ms] ${EASE} ${inView ? '' : 'opacity-0'}`}
            style={{ clipPath: inView ? 'inset(0% 0% 0% 0% round 20px)' : 'inset(7% 10% 7% 10% round 20px)' }}
          >
            <img src="/home/service-tax.webp" alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,var(--color-brand-green)_0%,var(--color-brand-dark)_100%)] opacity-90"></div>
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <h2 className={`max-w-[784px] font-medium text-white text-[32px] leading-[1.15] sm:text-[40px] lg:text-[48px] lg:leading-[56px] transition duration-[900ms] delay-200 ${EASE} ${blur}`}>
              Work with
              <br />
              RHA Advisory &amp; Co.
            </h2>
            <p className={`mt-[16px] max-w-[560px] text-[18px] leading-[28px] text-white transition duration-[900ms] delay-300 ${EASE} ${blur}`}>
              From Bangladesh, U.S. and UK tax compliance to bookkeeping and business support, our team is ready to
              assist your organization.
            </p>
            <Link
              to="/contact"
              className={`mt-[32px] inline-flex items-center justify-center gap-[8px] h-[60px] px-[32px] rounded-full bg-white text-[18px] font-medium text-brand hover:scale-[1.02] [font-family:Poppins,sans-serif] transition duration-500 ${EASE} ${
                inView ? '' : 'opacity-0 translate-y-[22px] scale-[0.88] -rotate-3'
              }`}
              style={{ transitionDelay: inView ? '0ms' : '400ms' }}
            >
              <Mail className="w-[19px] h-[19px]" />
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutSection({ team = [] }) {
  return (
    <>
      <Story />
      <FeaturedPhoto />
      <Leadership team={team} />
      <ClosingBanner />
    </>
  );
}
