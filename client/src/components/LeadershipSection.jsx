import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { useInView, LightSweep, SectionHeading, ZoomImage } from './MotionReveal';
import ProfileModal from './ProfileModal';

// Short homepage versions of the bios in server/data/seedData.js
const LEADERS = {
  'abu-hanif': {
    summary: 'Provides leadership grounded in discipline, integrity and sound administration.',
    email: 'info@rha-advisory.com'
  },
  'mehedi-hasan': {
    summary:
      'Leads corporate tax, audit support, IFRS compliance and financial advisory for multinational and local businesses.',
    email: 'mehedi@rha-advisory.com'
  },
  'rahatul-jannat-anni': {
    summary: 'Manages corporate secretarial work, client communication, governance and daily administration.',
    email: 'info@rha-advisory.com'
  }
};

function LeaderCard({ member, index, onOpen }) {
  const [ref, inView] = useInView(0.15);
  const { summary, email } = LEADERS[member.id];

  return (
    <article
      ref={ref}
      className={`group relative flex flex-col sm:flex-row xl:flex-col rounded-[20px] overflow-hidden bg-white shadow-[0_10px_40px_rgba(8,47,73,0.12)] transition duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        inView ? '' : 'opacity-0 translate-y-[56px]'
      }`}
      style={{ transitionDelay: inView ? `${index * 120}ms` : '0ms' }}
    >
      <span className="logo-gradient absolute inset-x-0 top-0 z-10 h-[5px]" aria-hidden="true"></span>

      <button
        type="button"
        onClick={onOpen}
        aria-label={`View profile of ${member.name}`}
        className="relative shrink-0 w-full aspect-[4/5] sm:aspect-auto sm:w-[42%] sm:min-h-[460px] xl:w-full xl:min-h-0 xl:aspect-square overflow-hidden bg-navy cursor-pointer"
      >
        <ZoomImage src={member.photo} alt={member.name} inView={inView} className="object-top" />
        <LightSweep inView={inView} />
      </button>

      <div className="flex-1 min-w-0 flex flex-col p-[24px] xl:p-[28px]">
        <p className="text-[14px] font-semibold uppercase tracking-[0.06em] text-brand-green">{member.role}</p>
        <h3 className="mt-[6px] font-medium !tracking-normal text-[24px] xl:text-[26px] leading-[1.25] text-brand">
          {member.name}
        </h3>
        <p className="mt-[14px] text-[18px] leading-[28px] text-slate-700">{summary}</p>

        <ul className="mt-[18px] space-y-[8px]">
          {member.credentials.map((credential) => (
            <li key={credential} className="flex items-start gap-[10px] text-[16px] leading-[23px] text-ink">
              <CheckCircle2 className="w-[18px] h-[18px] mt-[3px] shrink-0 text-brand-green" />
              {credential}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-[24px] flex flex-wrap items-center gap-x-[18px] gap-y-[12px]">
          <button
            type="button"
            onClick={onOpen}
            className="brand-gradient inline-flex items-center gap-[8px] h-[46px] px-[22px] rounded-full text-[16px] font-medium text-white cursor-pointer"
          >
            View profile
            <ArrowRight className="w-[18px] h-[18px] transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <a
            href={`mailto:${email}`}
            aria-label={`Email ${member.name}`}
            className="inline-flex items-center gap-[8px] py-[10px] text-[16px] font-medium text-brand hover:underline underline-offset-4"
          >
            <Mail className="w-[18px] h-[18px]" />
            Email
          </a>
        </div>
      </div>
    </article>
  );
}

export default function LeadershipSection({ team = [] }) {
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();
  const leaders = team.filter((member) => LEADERS[member.id]);

  if (leaders.length === 0) return null;

  return (
    <section className="bg-white overflow-hidden">
      <div className="home-container py-[56px] sm:py-[64px] lg:py-[80px] xl:py-[100px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[24px]">
          <div className="max-w-[820px]">
            <SectionHeading from="left" label="Our leadership" title="Meet Our Leadership Team" />
            <p className="mt-[14px] text-[18px] leading-[30px] text-slate-700">
              <strong className="font-semibold text-ink">Abu Hanif</strong>,{' '}
              <strong className="font-semibold text-ink">Mehedi Hasan</strong> and{' '}
              <strong className="font-semibold text-ink">Rahatul Jannat Anni</strong> guide RHA Advisory &amp; Co. (Tax
              Assistance) with technical rigor, ethical discipline, and dedicated client partnership.
            </p>
          </div>
          <Link
            to="/team"
            className="self-start md:self-auto shrink-0 inline-flex items-center h-[50px] px-[28px] rounded-full border border-brand text-[16px] font-medium text-brand hover:bg-brand hover:text-white transition-colors"
          >
            See full team
          </Link>
        </div>

        <div className="mt-[40px] grid grid-cols-1 xl:grid-cols-3 gap-[24px]">
          {leaders.map((member, index) => (
            <LeaderCard key={member.id} member={member} index={index} onOpen={() => setSelected(member)} />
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
