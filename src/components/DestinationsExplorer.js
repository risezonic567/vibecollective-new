"use client";
import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { destinations } from "../data/destinations";
import { packages } from "../data/packages";
import { DestinationCard } from "./DestinationCard";
import { Pagination } from "./Pagination";

const pageSize = 12;
const regions = ["North India", "South India", "East & North-East", "West India", "Islands"];
const budgets = [
  ["under-15000", "Under ₹15,000"],
  ["15000-30000", "₹15,000–₹30,000"],
  ["30000-50000", "₹30,000–₹50,000"],
  ["above-50000", "Above ₹50,000"],
];

export function DestinationsExplorer() {
  const searchParams = useSearchParams();
  const searchString = searchParams.toString();
  return <DestinationsExplorerContent key={searchString} searchString={searchString} />;
}

function DestinationsExplorerContent({ searchString }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = new URLSearchParams(searchString);
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [season, setSeason] = useState(searchParams.get("season") ?? "");
  const [budget, setBudget] = useState(searchParams.get("budget") ?? "");
  const packageCounts = useMemo(() => packages.reduce((counts, item) => {
    counts[item.destinationSlug] = (counts[item.destinationSlug] ?? 0) + 1;
    return counts;
  }, {}), []);

  function replaceParams(params) {
    const value = params.toString();
    router.replace(value ? `${pathname}?${value}` : pathname, { scroll: false });
  }

  function applyFilters(event) {
    event.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    query.trim() ? params.set("q", query.trim()) : params.delete("q");
    season ? params.set("season", season) : params.delete("season");
    budget ? params.set("budget", budget) : params.delete("budget");
    params.delete("page");
    replaceParams(params);
  }

  function toggleRegion(region) {
    const params = new URLSearchParams(searchParams.toString());
    const selected = params.getAll("region");
    params.delete("region");
    const next = selected.includes(region) ? selected.filter(value => value !== region) : [...selected, region];
    next.forEach(value => params.append("region", value));
    params.delete("page");
    replaceParams(params);
  }

  function changePage(page) {
    const params = new URLSearchParams(searchParams.toString());
    page > 1 ? params.set("page", String(page)) : params.delete("page");
    replaceParams(params);
  }

  const regionsSelected = searchParams.getAll("region");
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();
  const selectedSeason = searchParams.get("season") ?? "";
  const selectedBudget = searchParams.get("budget") ?? "";
  const filtered = destinations.filter(destination => {
    const budgetMatch = !selectedBudget || (selectedBudget === "under-15000" && destination.startingPrice < 15000)
      || (selectedBudget === "15000-30000" && destination.startingPrice >= 15000 && destination.startingPrice <= 30000)
      || (selectedBudget === "30000-50000" && destination.startingPrice > 30000 && destination.startingPrice <= 50000)
      || (selectedBudget === "above-50000" && destination.startingPrice > 50000);
    const searchable = `${destination.name} ${destination.region} ${destination.about} ${destination.topPlaces.join(" ")}`.toLowerCase();
    return (!q || searchable.includes(q))
      && (!regionsSelected.length || regionsSelected.includes(destination.region))
      && (!selectedSeason || destination.bestSeason === selectedSeason)
      && budgetMatch;
  });
  const totalPages = Math.ceil(filtered.length / pageSize);
  const requestedPage = Number.parseInt(searchParams.get("page") ?? "1", 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? Math.min(requestedPage, Math.max(totalPages, 1)) : 1;
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize).map(destination => ({ ...destination, packageCount: packageCounts[destination.slug] ?? 0 }));

  return <>
    <section className="border-b border-lightblue bg-bgsoft py-10 md:py-14"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><nav className="mb-4 flex items-center gap-2 text-sm text-sky" aria-label="Breadcrumb"><Link className="min-h-11 py-2 text-navy hover:text-sky" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-navy">Destinations</span></nav><h1 className="font-heading text-4xl font-semibold leading-tight text-navy md:text-5xl lg:text-6xl">Explore India destinations</h1><p className="mt-3 max-w-3xl text-lg leading-relaxed text-sky">Find a place that fits the season, your plans and your budget.</p>
      <form onSubmit={applyFilters} className="mt-8 grid gap-4 rounded-2xl border border-lightblue bg-white p-4 shadow-sm md:grid-cols-[minmax(0,1.5fr)_1fr_1fr_auto] md:items-end md:p-5"><label className="block text-sm font-semibold text-navy">Search destinations<input value={query} onChange={event => setQuery(event.target.value)} placeholder="Try Manali or beaches" className="mt-2 min-h-12 w-full rounded-lg border border-lightblue bg-white px-4 text-base font-normal text-navy placeholder:text-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" /></label><label className="block text-sm font-semibold text-navy">Best season<select value={season} onChange={event => setSeason(event.target.value)} className="mt-2 min-h-12 w-full rounded-lg border border-lightblue bg-white px-3 text-base font-normal text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"><option value="">Any season</option><option>Summer</option><option>Monsoon</option><option>Winter</option></select></label><label className="block text-sm font-semibold text-navy">Starting budget<select value={budget} onChange={event => setBudget(event.target.value)} className="mt-2 min-h-12 w-full rounded-lg border border-lightblue bg-white px-3 text-base font-normal text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"><option value="">Any budget</option>{budgets.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label><button className="min-h-12 rounded-lg bg-sky px-6 py-3 text-base font-semibold text-white transition duration-300 hover:bg-skyDark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" type="submit">Search</button></form>
    </div></section>
    <section className="bg-bgsoft py-10 md:py-14"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="mb-7"><h2 className="font-heading text-2xl font-semibold text-navy md:text-3xl">Browse by region</h2><div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={() => { const params = new URLSearchParams(searchParams.toString()); params.delete("region"); params.delete("page"); replaceParams(params); }} className={`min-h-11 rounded-full border px-5 py-2 text-base font-semibold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky ${regionsSelected.length ? "border-navy bg-white text-navy hover:bg-navy hover:text-white" : "border-navy bg-navy text-white"}`}>All India</button>{regions.map(region => <button key={region} type="button" aria-pressed={regionsSelected.includes(region)} onClick={() => toggleRegion(region)} className={`min-h-11 rounded-full border px-5 py-2 text-base font-semibold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky ${regionsSelected.includes(region) ? "border-navy bg-navy text-white" : "border-navy bg-white text-navy hover:bg-navy hover:text-white"}`}>{region}</button>)}</div></div><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><p className="text-lg font-semibold text-navy" aria-live="polite">{filtered.length} {filtered.length === 1 ? "destination" : "destinations"} found</p>{(q || selectedSeason || selectedBudget || regionsSelected.length > 0) && <button type="button" onClick={() => { setQuery(""); setSeason(""); setBudget(""); replaceParams(new URLSearchParams()); }} className="min-h-11 px-2 text-base font-semibold text-navy underline decoration-lightblue underline-offset-4 hover:text-sky">Clear all filters</button>}</div>{visible.length ? <><div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">{visible.map(destination => <DestinationCard destination={destination} key={destination.slug} />)}</div><Pagination page={page} totalPages={totalPages} onPageChange={changePage} /></> : <div className="rounded-2xl border border-lightblue bg-white px-6 py-14 text-center shadow-sm"><h2 className="font-heading text-3xl font-semibold text-navy">No destinations found</h2><p className="mt-3 text-lg text-sky">Try a different search or clear your filters.</p><button onClick={() => { setQuery(""); setSeason(""); setBudget(""); replaceParams(new URLSearchParams()); }} className="mt-5 min-h-12 rounded-lg bg-sky px-6 py-3 font-semibold text-white transition duration-300 hover:bg-skyDark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" type="button">Clear filters</button></div>}</div></section>
  </>;
}




// "use client";
// import { useMemo, useState } from "react";
// import { usePathname, useRouter, useSearchParams } from "next/navigation";
// import Link from "next/link";
// import { Compass, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
// import { destinations } from "../data/destinations";
// import { packages } from "../data/packages";
// import { DestinationCard } from "./DestinationCard";
// import { Pagination } from "./Pagination";

// const pageSize = 12;
// const regions = ["North India", "South India", "East & North-East", "West India", "Islands"];
// const budgets = [
//   ["under-15000", "Under ₹15,000"],
//   ["15000-30000", "₹15,000–₹30,000"],
//   ["30000-50000", "₹30,000–₹50,000"],
//   ["above-50000", "Above ₹50,000"],
// ];

// export function DestinationsExplorer() {
//   const searchParams = useSearchParams();
//   const searchString = searchParams.toString();
//   return <DestinationsExplorerContent key={searchString} searchString={searchString} />;
// }

// function DestinationsExplorerContent({ searchString }) {
//   const router = useRouter();
//   const pathname = usePathname();
//   const searchParams = new URLSearchParams(searchString);
//   const [query, setQuery] = useState(searchParams.get("q") ?? "");
//   const [season, setSeason] = useState(searchParams.get("season") ?? "");
//   const [budget, setBudget] = useState(searchParams.get("budget") ?? "");

//   const packageCounts = useMemo(
//     () =>
//       packages.reduce((counts, item) => {
//         counts[item.destinationSlug] = (counts[item.destinationSlug] ?? 0) + 1;
//         return counts;
//       }, {}),
//     []
//   );

//   function replaceParams(params) {
//     const value = params.toString();
//     router.replace(value ? `${pathname}?${value}` : pathname, { scroll: false });
//   }

//   function applyFilters(event) {
//     event.preventDefault();
//     const params = new URLSearchParams(searchParams.toString());
//     query.trim() ? params.set("q", query.trim()) : params.delete("q");
//     season ? params.set("season", season) : params.delete("season");
//     budget ? params.set("budget", budget) : params.delete("budget");
//     params.delete("page");
//     replaceParams(params);
//   }

//   function toggleRegion(region) {
//     const params = new URLSearchParams(searchParams.toString());
//     const selected = params.getAll("region");
//     params.delete("region");
//     const next = selected.includes(region)
//       ? selected.filter((value) => value !== region)
//       : [...selected, region];
//     next.forEach((value) => params.append("region", value));
//     params.delete("page");
//     replaceParams(params);
//   }

//   function changePage(page) {
//     const params = new URLSearchParams(searchParams.toString());
//     page > 1 ? params.set("page", String(page)) : params.delete("page");
//     replaceParams(params);
//   }

//   function clearAll() {
//     setQuery("");
//     setSeason("");
//     setBudget("");
//     replaceParams(new URLSearchParams());
//   }

//   const regionsSelected = searchParams.getAll("region");
//   const q = (searchParams.get("q") ?? "").trim().toLowerCase();
//   const selectedSeason = searchParams.get("season") ?? "";
//   const selectedBudget = searchParams.get("budget") ?? "";

//   const filtered = destinations.filter((destination) => {
//     const budgetMatch =
//       !selectedBudget ||
//       (selectedBudget === "under-15000" && destination.startingPrice < 15000) ||
//       (selectedBudget === "15000-30000" &&
//         destination.startingPrice >= 15000 &&
//         destination.startingPrice <= 30000) ||
//       (selectedBudget === "30000-50000" &&
//         destination.startingPrice > 30000 &&
//         destination.startingPrice <= 50000) ||
//       (selectedBudget === "above-50000" && destination.startingPrice > 50000);

//     const searchable =
//       `${destination.name} ${destination.region} ${destination.about} ${destination.topPlaces.join(" ")}`.toLowerCase();

//     return (
//       (!q || searchable.includes(q)) &&
//       (!regionsSelected.length || regionsSelected.includes(destination.region)) &&
//       (!selectedSeason || destination.bestSeason === selectedSeason) &&
//       budgetMatch
//     );
//   });

//   const totalPages = Math.ceil(filtered.length / pageSize);
//   const requestedPage = Number.parseInt(searchParams.get("page") ?? "1", 10);
//   const page =
//     Number.isFinite(requestedPage) && requestedPage > 0
//       ? Math.min(requestedPage, Math.max(totalPages, 1))
//       : 1;

//   const visible = filtered
//     .slice((page - 1) * pageSize, page * pageSize)
//     .map((destination) => ({
//       ...destination,
//       packageCount: packageCounts[destination.slug] ?? 0,
//     }));

//   const hasFilters = Boolean(q || selectedSeason || selectedBudget || regionsSelected.length > 0);

//   return (
//     <>
//       {/* TOP HEADER & SEARCH FILTER */}
//       <section className="border-b border-[#E8E2D9] bg-[#FAF8F5] py-12 md:py-16">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <nav
//             className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2942]/55"
//             aria-label="Breadcrumb"
//           >
//             <Link
//               className="transition-colors duration-200 hover:text-[#C86442]"
//               href="/"
//             >
//               Home
//             </Link>
//             <span aria-hidden="true" className="text-[#C86442]/60">
//               /
//             </span>
//             <span aria-current="page" className="text-[#0F2942]">
//               Destinations
//             </span>
//           </nav>

//           <div className="max-w-3xl">
//             <h1 className="font-heading text-4xl font-semibold leading-[1.1] tracking-tight text-[#0F2942] md:text-5xl lg:text-[3.5rem]">
//               Explore India destinations
//             </h1>
//             <p className="mt-3.5 text-base leading-relaxed text-[#0F2942]/70 md:text-lg">
//               Find a place that fits the season, your travel pace, and your budget.
//             </p>
//           </div>

//           <form
//             onSubmit={applyFilters}
//             className="mt-8 grid gap-4 rounded-3xl border border-[#E8E2D9] bg-white p-4 shadow-xl shadow-[#0F2942]/5 md:grid-cols-[minmax(0,1.6fr)_1fr_1fr_auto] md:items-end md:p-5"
//           >
//             <label className="block">
//               <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F2942]/65">
//                 Search destinations
//               </span>
//               <div className="relative mt-2">
//                 <Search
//                   size={17}
//                   className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C86442]"
//                   aria-hidden="true"
//                 />
//                 <input
//                   value={query}
//                   onChange={(event) => setQuery(event.target.value)}
//                   placeholder="Try Manali, Kerala, or beaches"
//                   className="min-h-12 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5]/60 pl-10 pr-4 text-sm font-medium text-[#0F2942] placeholder:text-[#0F2942]/45 transition focus:border-[#C86442] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C86442]/20"
//                 />
//               </div>
//             </label>

//             <label className="block">
//               <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F2942]/65">
//                 Best season
//               </span>
//               <select
//                 value={season}
//                 onChange={(event) => setSeason(event.target.value)}
//                 className="mt-2 min-h-12 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5]/60 px-3.5 text-sm font-medium text-[#0F2942] transition focus:border-[#C86442] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C86442]/20"
//               >
//                 <option value="">Any season</option>
//                 <option>Summer</option>
//                 <option>Monsoon</option>
//                 <option>Winter</option>
//               </select>
//             </label>

//             <label className="block">
//               <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0F2942]/65">
//                 Starting budget
//               </span>
//               <select
//                 value={budget}
//                 onChange={(event) => setBudget(event.target.value)}
//                 className="mt-2 min-h-12 w-full rounded-xl border border-[#E8E2D9] bg-[#FAF8F5]/60 px-3.5 text-sm font-medium text-[#0F2942] transition focus:border-[#C86442] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C86442]/20"
//               >
//                 <option value="">Any budget</option>
//                 {budgets.map(([value, label]) => (
//                   <option key={value} value={value}>
//                     {label}
//                   </option>
//                 ))}
//               </select>
//             </label>

//             <button
//               className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#C86442] px-7 py-3 text-sm font-semibold text-white shadow-md shadow-[#C86442]/25 transition duration-300 hover:bg-[#A84F31] hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86442]"
//               type="submit"
//             >
//               <SlidersHorizontal size={16} aria-hidden="true" />
//               Search
//             </button>
//           </form>
//         </div>
//       </section>

//       {/* REGIONS & RESULTS GRID */}
//       <section className="bg-white py-12 md:py-16">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="mb-8 border-b border-[#E8E2D9] pb-7">
//             <h2 className="font-heading text-2xl font-semibold text-[#0F2942] md:text-3xl">
//               Browse by region
//             </h2>
//             <div className="mt-4 flex flex-wrap gap-2.5">
//               <button
//                 type="button"
//                 onClick={() => {
//                   const params = new URLSearchParams(searchParams.toString());
//                   params.delete("region");
//                   params.delete("page");
//                   replaceParams(params);
//                 }}
//                 className={`min-h-11 rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86442] ${
//                   regionsSelected.length
//                     ? "border-[#E8E2D9] bg-[#FAF8F5] text-[#0F2942] hover:border-[#0F2942] hover:bg-white"
//                     : "border-[#0F2942] bg-[#0F2942] text-white shadow-sm"
//                 }`}
//               >
//                 All India
//               </button>
//               {regions.map((region) => {
//                 const active = regionsSelected.includes(region);
//                 return (
//                   <button
//                     key={region}
//                     type="button"
//                     aria-pressed={active}
//                     onClick={() => toggleRegion(region)}
//                     className={`min-h-11 rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86442] ${
//                       active
//                         ? "border-[#0F2942] bg-[#0F2942] text-white shadow-sm"
//                         : "border-[#E8E2D9] bg-[#FAF8F5] text-[#0F2942] hover:border-[#C86442] hover:bg-white hover:text-[#C86442]"
//                     }`}
//                   >
//                     {region}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
//             <p className="text-base font-semibold text-[#0F2942]" aria-live="polite">
//               {filtered.length}{" "}
//               <span className="font-normal text-[#0F2942]/70">
//                 {filtered.length === 1 ? "destination" : "destinations"} found
//               </span>
//             </p>
//             {hasFilters && (
//               <button
//                 type="button"
//                 onClick={clearAll}
//                 className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#E8E2D9] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#0F2942] transition hover:border-[#C86442] hover:text-[#C86442]"
//               >
//                 <RotateCcw size={13} aria-hidden="true" />
//                 Clear all filters
//               </button>
//             )}
//           </div>

//           {visible.length ? (
//             <>
//               <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//                 {visible.map((destination) => (
//                   <DestinationCard destination={destination} key={destination.slug} />
//                 ))}
//               </div>
//               <div className="mt-10">
//                 <Pagination page={page} totalPages={totalPages} onPageChange={changePage} />
//               </div>
//             </>
//           ) : (
//             <div className="mx-auto max-w-xl rounded-3xl border border-[#E8E2D9] bg-[#FAF8F5] px-6 py-16 text-center">
//               <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white text-[#C86442] shadow-sm ring-1 ring-[#E8E2D9]">
//                 <Compass size={26} aria-hidden="true" />
//               </span>
//               <h2 className="mt-5 font-heading text-3xl font-semibold text-[#0F2942]">
//                 No destinations found
//               </h2>
//               <p className="mt-2.5 text-base text-[#0F2942]/70">
//                 Try a different keyword or clear your filters to explore all regions.
//               </p>
//               <button
//                 onClick={clearAll}
//                 className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#C86442] px-7 py-3 text-sm font-semibold text-white shadow-md shadow-[#C86442]/25 transition duration-300 hover:bg-[#A84F31] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86442]"
//                 type="button"
//               >
//                 <RotateCcw size={15} aria-hidden="true" />
//                 Clear filters
//               </button>
//             </div>
//           )}
//         </div>
//       </section>
//     </>
//   );
// }