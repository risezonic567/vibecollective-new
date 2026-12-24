"use client";

import { useEffect, useRef, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { destinations } from "../data/destinations";
import { themes } from "../data/themes";
import { FilterGroup } from "./FilterGroup";

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const groups = [
  { key: "destination", title: "Destination", options: destinations.map(item => [item.slug, item.name]) },
  { key: "duration", title: "Duration", options: [["2-3", "2–3 nights"], ["4-5", "4–5 nights"], ["6-7", "6–7 nights"], ["8+", "8+ nights"]] },
  { key: "budget", title: "Budget per person", options: [["under-15000", "Under ₹15,000"], ["15000-30000", "₹15,000–₹30,000"], ["30000-50000", "₹30,000–₹50,000"], ["above-50000", "Above ₹50,000"]] },
  { key: "theme", title: "Theme", options: themes.map(item => [item.slug, item.name]) },
];

function SearchField({ query, onCommit }) {
  const [value, setValue] = useState(query);
  const timer = useRef(null);

  useEffect(() => {
    function syncAfterHistoryNavigation() {
      window.clearTimeout(timer.current);
      timer.current = null;
      setValue(new URLSearchParams(window.location.search).get("q") ?? "");
    }
    window.addEventListener("popstate", syncAfterHistoryNavigation);
    return () => {
      window.removeEventListener("popstate", syncAfterHistoryNavigation);
      window.clearTimeout(timer.current);
    };
  }, []);

  function changeValue(next) {
    setValue(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      onCommit(next.trim());
      timer.current = null;
    }, 300);
  }

  function submitValue() {
    window.clearTimeout(timer.current);
    timer.current = null;
    onCommit(value.trim());
  }

  return <input name="q" className="h-12 w-full min-w-0 rounded-xl border border-lightblue bg-white pl-11 pr-4 text-base font-normal text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" type="search" placeholder="Search destination or package" value={value} onChange={event => changeValue(event.target.value)} />;
}

function FilterContent({ selected, onToggle, onClear, hiddenGroups, onClose, query, queryResetKey, onQueryChange, month, onMonthChange, onSearchSubmit, resultCount, isDrawer }) {
  return <div className="flex flex-col gap-5">
    <div className="flex items-center justify-between"><h2 className="font-heading text-2xl font-semibold text-navy">Filters</h2><div className="flex items-center gap-2"><button className="min-h-11 px-2 text-base font-semibold text-sky hover:text-skyDark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" type="button" onClick={onClear}>Clear all</button>{onClose && <button className="grid min-h-11 min-w-11 place-items-center rounded-lg text-navy hover:bg-bgsoft focus-visible:outline-2 focus-visible:outline-sky lg:hidden" type="button" onClick={onClose} aria-label="Close filters"><X /></button>}</div></div>
    <form className="grid gap-4" onSubmit={event => { event.preventDefault(); onSearchSubmit(String(new FormData(event.currentTarget).get("q") ?? "")); }}>
      <label className="grid min-w-0 gap-2 text-sm font-semibold text-navy">Search<span className="relative block"><Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sky" size={20} aria-hidden="true" /><SearchField key={`${query}:${queryResetKey}`} query={query} onCommit={onQueryChange} /></span></label>
      <label className="grid min-w-0 gap-2 text-sm font-semibold text-navy">Travel month<select className="h-12 w-full min-w-0 rounded-xl border border-lightblue bg-white px-4 text-base font-normal text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" value={month} onChange={event => onMonthChange(event.target.value)}><option value="">Any month</option>{months.map(value => <option key={value} value={value}>{value}</option>)}</select></label>
    </form>
    {groups.filter(group => !hiddenGroups.includes(group.key)).map(group => <FilterGroup key={group.key} title={group.title} options={group.options} selected={selected[group.key] ?? []} onChange={value => onToggle(group.key, value)} />)}
    {isDrawer && <button className="min-h-12 w-full rounded-full bg-sky px-6 py-3 text-base font-semibold text-white transition-colors duration-[250ms] hover:bg-skyDark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" type="button" onClick={onClose}>Apply · Show {resultCount} {resultCount === 1 ? "package" : "packages"}</button>}
  </div>;
}

export function PackageFilters({ selected, onToggle, onClear, hiddenGroups = [], query, onQueryChange, month, onMonthChange, onSearchSubmit, resultCount, activeFilterCount = 0 }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [queryResetKey, setQueryResetKey] = useState(0);
  useEffect(() => {
    if (!drawerOpen) return undefined;
    function closeOnEscape(event) { if (event.key === "Escape") setDrawerOpen(false); }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [drawerOpen]);

  function clearAll() {
    setQueryResetKey(value => value + 1);
    onClear();
  }

  const contentProps = { selected, onToggle, onClear: clearAll, hiddenGroups, query, queryResetKey, onQueryChange, month, onMonthChange, onSearchSubmit, resultCount };
  return <><button className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-lg border border-navy px-4 text-base font-semibold text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky lg:hidden" type="button" onClick={() => setDrawerOpen(true)}><SlidersHorizontal size={18} aria-hidden="true" />Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}</button><aside className="sticky top-6 hidden h-fit rounded-2xl border border-lightblue bg-white p-5 shadow-sm lg:block"><FilterContent {...contentProps} /></aside>{drawerOpen && <div className="fixed inset-0 z-50 lg:hidden"><button className="absolute inset-0 h-full w-full bg-navy/60" type="button" aria-label="Close filter drawer" onClick={() => setDrawerOpen(false)} /><aside className="absolute inset-y-0 left-0 w-[min(24rem,90vw)] overflow-y-auto bg-white p-5 shadow-lg" role="dialog" aria-modal="true" aria-label="Package filters"><FilterContent {...contentProps} isDrawer onClose={() => setDrawerOpen(false)} /></aside></div>}</>;
}
