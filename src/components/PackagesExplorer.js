"use client";
import { useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { PackageFilters } from "./PackageFilters";
import { PackageGrid } from "./PackageGrid";
import { Pagination } from "./Pagination";
import { Button } from "./Button";
import { packages } from "../data/packages";
import { filterPackages, sortPackages } from "../lib/packages";

const pageSize = 9;
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const multiKeys = ["destination", "duration", "budget", "theme"];

function applyPresets(params, presetFilters) {
  const result = new URLSearchParams(params.toString());
  for (const [key, rawValue] of Object.entries(presetFilters ?? {})) {
    if (rawValue == null || rawValue === "") continue;
    result.delete(key);
    for (const value of Array.isArray(rawValue) ? rawValue : [rawValue]) result.append(key, String(value));
  }
  return result;
}

function updateMultiValue(params, key, value) {
  const values = params.getAll(key);
  params.delete(key);
  const next = values.includes(value) ? values.filter(item => item !== value) : [...values, value];
  for (const item of next) params.append(key, item);
}

export function PackagesExplorer({ presetFilters = {} }) {
  const searchParams = useSearchParams();
  const searchString = searchParams.toString();
  return <PackagesExplorerContent presetFilters={presetFilters} searchString={searchString} />;
}

function PackagesExplorerContent({ presetFilters, searchString }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useMemo(() => new URLSearchParams(searchString), [searchString]);
  const params = useMemo(() => applyPresets(searchParams, presetFilters), [searchParams, presetFilters]);
  const hiddenGroups = Object.keys(presetFilters).filter(key => multiKeys.includes(key));
  const selected = Object.fromEntries(multiKeys.map(key => [key, params.getAll(key)]));
  const activeFilterCount = (searchParams.get("q")?.trim() ? 1 : 0) + (searchParams.get("month") ? 1 : 0) + multiKeys.filter(key => !hiddenGroups.includes(key)).reduce((count, key) => count + searchParams.getAll(key).length, 0);
  const filtered = filterPackages(packages, params);
  const sorted = sortPackages(filtered, params.get("sort") ?? "popularity");
  const totalPages = Math.ceil(sorted.length / pageSize);
  const requestedPage = Number.parseInt(params.get("page") ?? "1", 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? Math.min(requestedPage, Math.max(totalPages, 1)) : 1;
  const visibleItems = sorted.slice((page - 1) * pageSize, page * pageSize);

  function replaceParams(next) {
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  function selectFilter(key, value) {
    if (hiddenGroups.includes(key)) return;
    const next = new URLSearchParams(searchParams.toString());
    updateMultiValue(next, key, value);
    next.delete("page");
    replaceParams(next);
  }

  function clearFilters() {
    const next = new URLSearchParams();
    for (const [key, value] of Object.entries(presetFilters)) {
      if (value == null || value === "") continue;
      for (const item of Array.isArray(value) ? value : [value]) next.append(key, String(item));
    }
    replaceParams(next);
  }

  function submitSearch(query) {
    const next = new URLSearchParams(window.location.search);
    query ? next.set("q", query.trim()) : next.delete("q");
    next.delete("page");
    replaceParams(next);
  }

  function updateParam(key, value) {
    const next = new URLSearchParams(window.location.search);
    value ? next.set(key, value) : next.delete(key);
    if (key !== "page") next.delete("page");
    replaceParams(next);
  }

  return <>
    <section className="border-b border-lightblue bg-bgsoft py-10 md:py-14"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><nav className="mb-4 flex items-center gap-2 text-sm text-sky" aria-label="Breadcrumb"><Link className="min-h-11 py-2 text-navy hover:text-sky" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-navy">Holiday packages</span></nav><h1 className="font-heading text-4xl font-semibold leading-tight text-navy md:text-5xl lg:text-6xl">Holiday packages</h1><p className="mt-3 max-w-3xl text-lg leading-relaxed text-sky">Find a trip that fits your dates, travel style and budget.</p></div></section>
    <section className="bg-bgsoft py-10 md:py-14"><div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[17rem_minmax(0,1fr)] lg:px-8"><PackageFilters selected={selected} onToggle={selectFilter} onClear={clearFilters} hiddenGroups={hiddenGroups} query={searchParams.get("q") ?? ""} onQueryChange={submitSearch} month={searchParams.get("month") ?? ""} onMonthChange={value => updateParam("month", value)} onSearchSubmit={submitSearch} resultCount={filtered.length} activeFilterCount={activeFilterCount} /><div><div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"><p className="text-lg font-semibold text-navy"><span aria-live="polite">{filtered.length}</span> {filtered.length === 1 ? "package" : "packages"} found</p><label className="flex min-h-11 items-center gap-3 text-base font-semibold text-navy">Sort by<select className="min-h-11 rounded-lg border border-lightblue bg-white px-3 text-base font-normal text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" value={searchParams.get("sort") ?? "popularity"} onChange={event => updateParam("sort", event.target.value === "popularity" ? "" : event.target.value)}><option value="popularity">Popularity</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="duration">Duration</option></select></label></div>{visibleItems.length ? <><PackageGrid items={visibleItems} /><Pagination page={page} totalPages={totalPages} onPageChange={number => updateParam("page", String(number))} /></> : <div className="rounded-2xl border border-lightblue bg-white px-6 py-14 text-center shadow-sm"><h2 className="font-heading text-3xl font-semibold text-navy md:text-4xl">No packages found</h2><p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-sky">Try another search or clear the filters to see all our India holiday packages.</p><Button className="mt-6" type="button" onClick={clearFilters}>Clear filters</Button></div>}</div></div></section>
  </>;
}

