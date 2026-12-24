"use client";
import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { blogs } from "../data/blogs";
import { BlogCard } from "./BlogCard";
import { Pagination } from "./Pagination";

const pageSize = 6;
const categories = ["Travel guide", "Tips", "Honeymoon", "First timers", "Packing"];

export function BlogsExplorer() {
  const searchParams = useSearchParams();
  const searchString = searchParams.toString();
  return <BlogsExplorerContent key={searchString} searchString={searchString} />;
}

function BlogsExplorerContent({ searchString }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = new URLSearchParams(searchString);
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [sort, setSort] = useState(searchParams.get("sort") ?? "latest");

  function replaceParams(params) {
    const value = params.toString();
    router.replace(value ? `${pathname}?${value}` : pathname, { scroll: false });
  }

  function submitSearch(event) {
    event.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    query.trim() ? params.set("q", query.trim()) : params.delete("q");
    params.delete("page");
    replaceParams(params);
  }

  function selectCategory(category) {
    const params = new URLSearchParams(searchParams.toString());
    category ? params.set("category", category) : params.delete("category");
    params.delete("page");
    replaceParams(params);
  }

  function selectSort(value) {
    setSort(value);
    const params = new URLSearchParams(searchParams.toString());
    value === "latest" ? params.delete("sort") : params.set("sort", value);
    params.delete("page");
    replaceParams(params);
  }

  function changePage(page) {
    const params = new URLSearchParams(searchParams.toString());
    page > 1 ? params.set("page", String(page)) : params.delete("page");
    replaceParams(params);
  }

  function clearFilters() {
    setQuery("");
    const params = new URLSearchParams(searchParams.toString());
    params.delete("q");
    params.delete("category");
    params.delete("page");
    replaceParams(params);
  }

  const queryValue = (searchParams.get("q") ?? "").trim().toLowerCase();
  const categoryValue = searchParams.get("category") ?? "";
  const sortValue = searchParams.get("sort") ?? "latest";
  const filtered = blogs.filter(article => {
    const text = `${article.title} ${article.excerpt} ${article.category} ${article.author} ${article.content.map(block => block.text ?? block.items?.join(" ") ?? "").join(" ")}`.toLowerCase();
    return (!queryValue || text.includes(queryValue)) && (!categoryValue || article.category === categoryValue);
  }).sort((a, b) => sortValue === "most-read" ? b.views - a.views : new Date(b.date) - new Date(a.date));
  const featured = filtered.find(article => article.featured);
  const gridArticles = filtered.filter(article => article.slug !== featured?.slug);
  const totalPages = Math.ceil(gridArticles.length / pageSize);
  const requestedPage = Number.parseInt(searchParams.get("page") ?? "1", 10);
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? Math.min(requestedPage, Math.max(totalPages, 1)) : 1;
  const visible = gridArticles.slice((page - 1) * pageSize, page * pageSize);
  const hasFilters = Boolean(queryValue || categoryValue);

  return <>
    <section className="border-b border-lightblue bg-bgsoft py-10 md:py-14"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><nav className="mb-4 flex items-center gap-2 text-sm text-sky" aria-label="Breadcrumb"><Link className="min-h-11 py-2 text-navy hover:text-sky" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-navy">Blog</span></nav><h1 className="font-heading text-4xl font-semibold leading-tight text-navy md:text-5xl lg:text-6xl">India travel stories and guides</h1><p className="mt-3 max-w-3xl text-lg leading-relaxed text-sky">Local ideas, practical tips and inspiration for your next India holiday.</p>
      <form onSubmit={submitSearch} className="mt-8 grid gap-4 rounded-2xl border border-lightblue bg-white p-4 shadow-sm md:grid-cols-[minmax(0,1fr)_minmax(13rem,0.4fr)_auto] md:items-end md:p-5"><label className="block text-sm font-semibold text-navy">Search articles<input value={query} onChange={event => setQuery(event.target.value)} placeholder="Try Kashmir or packing" className="mt-2 min-h-12 w-full rounded-lg border border-lightblue bg-white px-4 text-base font-normal text-navy placeholder:text-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" /></label><label className="block text-sm font-semibold text-navy">Sort articles<select value={sort} onChange={event => selectSort(event.target.value)} className="mt-2 min-h-12 w-full rounded-lg border border-lightblue bg-white px-3 text-base font-normal text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"><option value="latest">Latest</option><option value="most-read">Most read</option></select></label><button className="min-h-12 rounded-lg bg-sky px-6 py-3 text-base font-semibold text-white transition duration-300 hover:bg-skyDark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" type="submit">Search</button></form>
    </div></section>
    <section className="bg-bgsoft py-10 md:py-14"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="mb-8"><h2 className="font-heading text-2xl font-semibold text-navy md:text-3xl">Browse by category</h2><div className="mt-4 flex flex-wrap gap-3"><button type="button" aria-pressed={!categoryValue} onClick={() => selectCategory("")} className={`min-h-11 rounded-full border px-5 py-2 text-base font-semibold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky ${!categoryValue ? "border-navy bg-navy text-white" : "border-navy bg-white text-navy hover:bg-navy hover:text-white"}`}>All articles</button>{categories.map(category => <button type="button" key={category} aria-pressed={categoryValue === category} onClick={() => selectCategory(categoryValue === category ? "" : category)} className={`min-h-11 rounded-full border px-5 py-2 text-base font-semibold transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky ${categoryValue === category ? "border-navy bg-navy text-white" : "border-navy bg-white text-navy hover:bg-navy hover:text-white"}`}>{category}</button>)}</div></div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><p className="text-lg font-semibold text-navy" aria-live="polite">{filtered.length} {filtered.length === 1 ? "article" : "articles"} found</p>{hasFilters && <button type="button" onClick={clearFilters} className="min-h-11 px-2 text-base font-semibold text-navy underline decoration-lightblue underline-offset-4 hover:text-sky">Clear filters</button>}</div>
      {featured && <div className="mb-8"><BlogCard article={featured} featured /></div>}
      {visible.length ? <><div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{visible.map(article => <BlogCard key={article.slug} article={article} />)}</div><Pagination page={page} totalPages={totalPages} onPageChange={changePage} /></> : !featured && <div className="rounded-2xl border border-lightblue bg-white px-6 py-14 text-center shadow-sm"><h2 className="font-heading text-3xl font-semibold text-navy">No articles found</h2><p className="mt-3 text-lg text-sky">Try another search or clear your category filter.</p><button type="button" onClick={clearFilters} className="mt-5 min-h-12 rounded-lg bg-sky px-6 py-3 font-semibold text-white transition duration-300 hover:bg-skyDark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky">Clear filters</button></div>}
    </div></section>
  </>;
}
