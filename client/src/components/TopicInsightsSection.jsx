import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from './MotionReveal';
import { EmptyState, PillSearch, PillSelect } from './FilterControls';
import { byNewest, formatDate, imageFor, matchesSearch, yearsOf } from './insights';

// Layout modelled on rrh.com.bd/tax-insights. Sizes are in px because the root font size is 18px.
function TopicCard({ resource, index }) {
  const [ref, inView] = useInView(0.1);
  return (
    <Link
      ref={ref}
      to={`/library/${resource.id}`}
      className={`group block rounded-[12px] transition duration-700 ease-out motion-reduce:transition-none focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand-sky ${
        inView ? '' : 'opacity-0 translate-y-[28px]'
      }`}
      style={{ transitionDelay: `${(index % 3) * 90}ms` }}
    >
      <span className="relative block aspect-[275/234] max-sm:aspect-[346/202] rounded-[12px] overflow-hidden bg-ice">
        <img
          src={imageFor(resource)}
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
        />
      </span>
      <span className="mt-[18px] block text-[18px] leading-[28px] text-ink">{formatDate(resource)}</span>
      <h3 className="mt-[6px] text-[20px] xl:text-[22px] font-medium leading-[1.35] !tracking-normal text-brand group-hover:text-brand-dark group-hover:underline underline-offset-4 decoration-1">
        {resource.title}
      </h3>
    </Link>
  );
}

export default function TopicInsightsSection({ topic, resources = [], loading = false }) {
  const [year, setYear] = useState('All');
  const [search, setSearch] = useState('');

  const topicResources = resources.filter((r) => topic.categories.includes(r.category));
  const results = topicResources
    .filter((r) => (year === 'All' || String(r.year) === year) && matchesSearch(r, search))
    .sort(byNewest);

  return (
    <section className="bg-white">
      <div className="home-container py-[56px] sm:py-[64px] lg:py-[80px] xl:py-[100px]">
        <div className="flex flex-wrap items-center justify-between gap-[20px]">
          <h2 className="home-title">{topic.heading}</h2>
          <Link
            to="/library"
            className="inline-flex items-center h-[50px] px-[28px] rounded-full border border-brand text-[16px] font-medium text-brand hover:bg-brand hover:text-white transition-colors"
          >
            See more
          </Link>
        </div>

        <div className="mt-[32px] lg:mt-[52px] grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[379px_minmax(0,1fr)] gap-[32px] items-start">
          <div className="rounded-[20px] bg-ice p-[18px] pb-[24px] lg:sticky lg:top-[110px]">
            <h3 className="px-[4px] pt-[2px] text-[20px] font-medium !tracking-normal text-ink">Filter publications</h3>
            <div className="mt-[24px] flex flex-col gap-[24px]">
              <PillSelect
                outlined
                label="Year"
                value={year}
                onChange={setYear}
                options={[{ value: 'All', label: 'All Years' }, ...yearsOf(topicResources).map((y) => ({ value: y, label: y }))]}
              />
              <PillSearch value={search} onChange={setSearch} />
            </div>
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-[32px] gap-y-[40px] xl:gap-y-[56px]">
              {results.map((resource, index) => (
                <TopicCard key={resource.id} resource={resource} index={index} />
              ))}
            </div>
          ) : (
            !loading && <EmptyState title="No publications found" text="Try another year or search word." />
          )}
        </div>
      </div>
    </section>
  );
}
