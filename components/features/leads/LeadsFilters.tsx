"use client";

import type { ChangeEvent } from "react";

type LeadsFiltersProps = {
  search: string;
  stage: string;
  source: string;
  onSearchChange: (value: string) => void;
  onStageChange: (value: string) => void;
  onSourceChange: (value: string) => void;
};

export function LeadsFilters({
  search,
  stage,
  source,
  onSearchChange,
  onStageChange,
  onSourceChange
}: LeadsFiltersProps) {
  const handleInput = (event: ChangeEvent<HTMLInputElement>) => onSearchChange(event.target.value);

  return (
    <div className="grid gap-3 rounded-xl bg-brand-surface p-4 shadow-ambient ring-1 ring-slate-200/50 md:grid-cols-3">
      <input
        value={search}
        onChange={handleInput}
        placeholder="Search by name or email"
        className="rounded-lg bg-brand-high px-3 py-2 text-sm outline-none ring-2 ring-transparent focus:ring-brand-primary/20"
      />
      <select
        value={stage}
        onChange={(event) => onStageChange(event.target.value)}
        className="rounded-lg bg-brand-high px-3 py-2 text-sm outline-none ring-2 ring-transparent focus:ring-brand-primary/20"
      >
        <option value="All">All Stages</option>
        <option value="New">New</option>
        <option value="Qualified">Qualified</option>
        <option value="Negotiation">Negotiation</option>
        <option value="Won">Won</option>
        <option value="Lost">Lost</option>
      </select>
      <select
        value={source}
        onChange={(event) => onSourceChange(event.target.value)}
        className="rounded-lg bg-brand-high px-3 py-2 text-sm outline-none ring-2 ring-transparent focus:ring-brand-primary/20"
      >
        <option value="All">All Sources</option>
        <option value="Google Ads">Google Ads</option>
        <option value="Referral">Referral</option>
        <option value="Organic">Organic</option>
        <option value="Zillow">Zillow</option>
      </select>
    </div>
  );
}
