import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from './MotionReveal';
import { EmptyState, PillSelect } from './FilterControls';
import { CATEGORIES, byNewest, formatDate, imageFor, yearsOf } from './insights';

// Layout modelled on rrh.com.bd/insights. Sizes are in px because the root font size is 18px.
const PAGE_SIZE = 12;

function InsightCard({ resource, index }) {
  const [ref, inView] = useInView(0.1);
  return (
    <Link
      ref={ref}
      to={`/library/${resource.id}`}
      className={`group relative flex flex-col justify-end min-h-[260px] sm:min-h-[316px] rounded-[12px] overflow-hidden bg-navy text-white transition duration-700 ease-out motion-reduce:transition-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-sky ${
        inView ? '' : 'opacity-0 translate-y-[28px]'
      }`}
      style={{ transitionDelay: `${(index % 3) * 90}ms` }}
    >
      <img
        src={imageFor(resource)}
        alt=""
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-navy via-navy/75 via-[45%] to-navy/5" aria-hidden="true"></span>
      <span className="relative p-[16px] sm:p-[24px]">
        <span className="inline-flex flex-wrap items-center gap-x-[10px] gap-y-[4px] rounded-[6px] bg-white/15 p-[4px] pr-[10px] text-[15px] leading-[20px]">
          <span className="rounded-[4px] bg-white/25 px-[8px] py-[2px] font-medium">{resource.category}</span>
          <span>{formatDate(resource)}</span>
        </span>
        <h3 className="mt-[10px] text-[20px] sm:text-[22px] font-medium leading-[1.35] !tracking-normal">
          {resource.title}
        </h3>
      </span>
    </Link>
  );
}

export default function LibrarySection({ resources = [], loading = false, initialCategory = 'All' }) {
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState('newest');
  const [year, setYear] = useState('All');
  const [limit, setLimit] = useState(PAGE_SIZE);

  const results = resources
    .filter((r) => (category === 'All' || r.category === category) && (year === 'All' || String(r.year) === year))
    .sort(byNewest);
  if (sort === 'oldest') results.reverse();
  const shown = results.slice(0, limit);

  // Any filter change starts again from the first page
  const update = (setter) => (value) => {
    setter(value);
    setLimit(PAGE_SIZE);
  };

  return (
    <section className="bg-white">
      <div className="home-container py-[56px] sm:py-[64px] lg:py-[80px] xl:py-[100px]">
        <h2 className="home-title">All Insights</h2>

        <div className="mt-[28px] lg:mt-[40px] rounded-[20px] bg-ice p-[12px] pt-[20px] md:p-[13px] md:pl-[24px] flex flex-col md:flex-row md:items-center justify-between gap-[16px]">
          <p className="px-[8px] md:px-0 text-[20px] font-medium text-brand-dark" aria-live="polite">
            {category}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px] lg:gap-[18px] md:w-[540px] lg:w-[620px]">
            <PillSelect
              label="Category"
              value={category}
              onChange={update(setCategory)}
              options={[{ value: 'All', label: 'Category' }, ...CATEGORIES.map((c) => ({ value: c, label: c }))]}
            />
            <PillSelect
              label="Sort order"
              value={sort}
              onChange={update(setSort)}
              options={[
                { value: 'newest', label: 'Newest first' },
                { value: 'oldest', label: 'Oldest first' }
              ]}
            />
            <PillSelect
              label="Year"
              value={year}
              onChange={update(setYear)}
              options={[{ value: 'All', label: 'Year' }, ...yearsOf(resources).map((y) => ({ value: y, label: y }))]}
            />
          </div>
        </div>

        <div className="mt-[32px] lg:mt-[40px]">
          {shown.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[16px] lg:gap-[24px]">
                {shown.map((resource, index) => (
                  <InsightCard key={resource.id} resource={resource} index={index} />
                ))}
              </div>
              <div className="mt-[48px] flex flex-col items-center gap-[16px]">
                {results.length > limit && (
                  <button
                    type="button"
                    onClick={() => setLimit(limit + PAGE_SIZE)}
                    className="h-[54px] px-[30px] rounded-full border border-brand text-[16px] font-medium text-brand hover:bg-brand hover:text-white transition-colors cursor-pointer"
                  >
                    Load More
                  </button>
                )}
                <p className="text-[16px] text-slate-600">
                  Showing {shown.length} of {results.length}
                </p>
              </div>
            </>
          ) : (
            !loading && <EmptyState title="No publications found" text="Try another category or year." />
          )}
        </div>
      </div>
    </section>
  );
}
