"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export function FilterGroup({ title, options, selected, onChange, limit = 5 }) {
  const [expanded, setExpanded] = useState(false);
  const hiddenSelected = options.slice(limit).some(([value]) => selected.includes(value));
  const isExpanded = expanded || hiddenSelected;
  const visibleOptions = isExpanded ? options : options.slice(0, limit);
  const hiddenCount = Math.max(0, options.length - limit);

  return <fieldset className="border-b border-lightblue pb-4">
    <legend className="mb-2 text-lg font-semibold text-navy">{title}{selected.length > 0 ? ` (${selected.length})` : ""}</legend>
    <div className="grid gap-1">{visibleOptions.map(([value, label]) => <label className="flex min-h-11 min-w-0 cursor-pointer items-center gap-3 rounded-lg px-1 text-base text-navy" key={value}><input className="h-5 w-5 shrink-0 accent-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" type="checkbox" checked={selected.includes(value)} onChange={() => onChange(value)} /><span className="min-w-0 break-words">{label}</span></label>)}</div>
    {hiddenCount > 0 && <button className="inline-flex min-h-11 items-center gap-2 text-base font-semibold text-sky hover:text-skyDark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" type="button" aria-expanded={isExpanded} onClick={() => setExpanded(value => !value)}>{isExpanded ? "Show less" : `Show more (${hiddenCount})`}{isExpanded ? <ChevronUp size={18} aria-hidden="true" /> : <ChevronDown size={18} aria-hidden="true" />}</button>}
  </fieldset>;
}
