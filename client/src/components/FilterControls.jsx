import React from 'react';
import { ChevronDown, FileText, Search } from 'lucide-react';

// Rounded dropdown. `outlined` is the sidebar version, plain white is the filter bar version.
export function PillSelect({ label, value, onChange, options, outlined = false }) {
  return (
    <div className="relative w-full">
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`appearance-none w-full rounded-full bg-white pl-[20px] pr-[44px] text-[16px] font-medium text-brand-dark cursor-pointer truncate focus-visible:outline-2 focus-visible:outline-brand-sky ${
          outlined ? 'h-[54px] border border-brand' : 'h-[46px]'
        }`}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-[18px] top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-brand-dark" aria-hidden="true" />
    </div>
  );
}

export function PillSearch({ value, onChange }) {
  return (
    <div className="relative w-full">
      <input
        type="search"
        aria-label="Search publications"
        placeholder="Search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-[54px] rounded-full border border-brand bg-white pl-[20px] pr-[48px] text-[16px] text-ink placeholder:text-slate-600 focus-visible:outline-2 focus-visible:outline-brand-sky"
      />
      <Search className="pointer-events-none absolute right-[18px] top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-brand-dark" aria-hidden="true" />
    </div>
  );
}

export function EmptyState({ title, text }) {
  return (
    <div className="mx-auto w-full max-w-[480px] rounded-[20px] border border-ice-strong bg-ice px-[32px] py-[56px] text-center">
      <span className="mx-auto flex w-[64px] h-[64px] items-center justify-center rounded-full bg-white shadow-sm">
        <FileText className="w-[26px] h-[26px] text-brand" strokeWidth={1.5} aria-hidden="true" />
      </span>
      <h3 className="mt-[20px] text-[24px] font-medium text-brand">{title}</h3>
      <p className="mt-[8px] text-[18px] leading-[1.5] text-slate-600">{text}</p>
    </div>
  );
}
