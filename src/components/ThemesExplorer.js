"use client";
import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { packages } from "../data/packages";
import { themes } from "../data/themes";
import { Pagination } from "./Pagination";
import { ThemeCard } from "./ThemeCard";

const pageSize = 6;
const types = ["Popular", "Romantic", "Outdoor", "Spiritual", "Relaxing"];
const durations = [["2-3", "2–3 days"], ["4-5", "4–5 days"], ["6-7", "6–7 days"], ["8+", "8+ days"]];

export function ThemesExplorer() {
  const searchParams = useSearchParams();
  const searchString = searchParams.toString();
  return <ThemesExplorerContent key={searchString} searchString={searchString} />;
}

function ThemesExplorerContent({ searchString }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = new URLSearchParams(searchString);
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [duration, setDuration] = useState(searchParams.get("duration") ?? "");
  const packageCounts = useMemo(() => packages.reduce((counts, item) => {
    item.themes.forEach(slug => { counts[slug] = (counts[slug] ?? 0) + 1; });
    return counts;
  }, {}), []);

  function replaceParams(params) {
    const queryString = params.toString();
    router.replace(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
  }

  function submitFilters(event) {
    event.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    query.trim() ? params.set("q", query.trim()) : params.delete("q");
    duration ? params.set("duration", duration) : params.delete("duration");
    params.delete("page");
    replaceParams(params);
  }

  function toggleType(type) {
    const params = new URLSearchParams(searchParams.toString());
    const selected = params.getAll("type");
    params.delete("type");
    const next = selected.includes(type) ? selected.filter(item => item !== type) : [...selected, type];
    next.forEach(item => params.append("type", item));
    params.delete("page");
    replaceParams(params);
  }

  function clearFilters() {
    setQuery("");
    setDuration("");
    replaceParams(new URLSearchParams());
  }

  function changePage(page) {
    const params = new URLSearchParams(searchParams.toString());
    page > 1 ? params.set("page", String(page)) : params.delete("page");
    replaceParams(params);
  }

  const queryValue = (searchParams.get("q") ?? "").trim().toLowerCase();
  const durationValue = searchParams.get("duration") ?? "";
  const selectedTypes = searchParams.getAll("type");
  const filtered = themes.filter(theme => {
    const text = `${theme.name} ${theme.type} ${theme.description}`.toLowerCase();
    const days = theme.avgDuration;
    const matchesDuration = !durationValue || (durationValue === "2-3" && days >= 2 && days <= 3)
      || (durationValue === "4-5" && days >= 4 && days <= 5)
      || (durationValue === "6-7" && days >= 6 && days <= 7)
      || (durationValue === "8+" && days >= 8);
    return (!queryValue || text.includes(queryValue))
      && (!selectedTypes.length || selectedTypes.includes(theme.type))
      && matchesDuration;
  });
  const totalPages = Math.ceil(filtered.length / pageSize);
  const requestedPage = Number.parseInt(searchParams.get("page") ?? "1", 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? Math.min(requestedPage, Math.max(totalPages, 1)) : 1;
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize).map(theme => ({ ...theme, packageCount: packageCounts[theme.slug] ?? 0 }));
  const hasFilters = Boolean(queryValue || durationValue || selectedTypes.length);

  return <>
    <section className="border-b border-lightblue bg-bgsoft py-10 md:py-14"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><nav className="mb-4 flex items-center gap-2 text-sm text-sky" aria-label="Breadcrumb"><Link className="min-h-11 py-2 text-navy hover:text-sky" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-navy">Holiday themes</span></nav><h1 className="font-heading text-4xl font-semibold leading-tight text-navy md:text-5xl lg:text-6xl">Find a holiday that fits you</h1><p className="mt-3 max-w-3xl text-lg leading-relaxed text-sky">Browse India trips by travel style and find the kind of break you have in mind.</p>
      <form onSubmit={submitFilters} className="mt-8 grid gap-4 rounded-2xl border border-lightblue bg-white p-4 shadow-sm md:grid-cols-[minmax(0,1fr)_minmax(14rem,0.45fr)_auto] md:items-end md:p-5"><label className="block text-sm font-semibold text-navy">Search themes<input value={query} onChange={event => setQuery(event.target.value)} placeholder="Try relaxing or adventure" className="mt-2 min-h-12 w-full rounded-lg border border-lightblue bg-white px-4 text-base font-normal text-navy placeholder:text-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" /></label><label className="block text-sm font-semibold text-navy">Average duration<select value={duration} onChange={event => setDuration(event.target.value)} className="mt-2 min-h-12 w-full rounded-lg border border-lightblue bg-white px-3 text-base font-normal text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"><option value="">Any duration</option>{durations.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label><button className="min-h-12 rounded-lg bg-sky px-6 py-3 text-base font-semibold text-white transition duration-300 hover:bg-skyDark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" type="submit">Search</button></form>
    </div></section>
    <section className="bg-bgsoft py-10 md:py-14"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="mb-7"><h2 className="font-heading text-2xl font-semibold text-navy md:text-3xl">Browse by type</h2><div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={() => { const params = new URLSearchParams(searchParams.toString()); params.delete("type"); params.delete("page"); replaceParams(params); }} className={`min-h-11 rounded-full border px-5 py-2 text-base font-semibold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky ${selectedTypes.length ? "border-navy bg-white text-navy hover:bg-navy hover:text-white" : "border-navy bg-navy text-white"}`}>All types</button>{types.map(type => <button key={type} type="button" aria-pressed={selectedTypes.includes(type)} onClick={() => toggleType(type)} className={`min-h-11 rounded-full border px-5 py-2 text-base font-semibold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky ${selectedTypes.includes(type) ? "border-navy bg-navy text-white" : "border-navy bg-white text-navy hover:bg-navy hover:text-white"}`}>{type}</button>)}</div></div><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><p className="text-lg font-semibold text-navy" aria-live="polite">{filtered.length} {filtered.length === 1 ? "theme" : "themes"} found</p>{hasFilters && <button type="button" onClick={clearFilters} className="min-h-11 px-2 text-base font-semibold text-navy underline decoration-lightblue underline-offset-4 hover:text-sky">Clear filters</button>}</div>{visible.length ? <><div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{visible.map(theme => <ThemeCard key={theme.slug} theme={theme} />)}</div><Pagination page={page} totalPages={totalPages} onPageChange={changePage} /></> : <div className="rounded-2xl border border-lightblue bg-white px-6 py-14 text-center shadow-sm"><h2 className="font-heading text-3xl font-semibold text-navy">No themes found</h2><p className="mt-3 text-lg text-sky">Try another search or clear your filters.</p><button onClick={clearFilters} className="mt-5 min-h-12 rounded-lg bg-sky px-6 py-3 font-semibold text-white transition duration-300 hover:bg-skyDark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" type="button">Clear filters</button></div>}</div></section>
  </>;
}
