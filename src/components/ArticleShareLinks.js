"use client";
import { useState } from "react";
import { siteUrl } from "../config/seo";

export function ArticleShareLinks({ title, slug }) {
  const [copied, setCopied] = useState(false);
  const url = new URL(`/blog/${slug}`, siteUrl).toString();

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  return <div className="flex flex-wrap items-center gap-2" aria-label="Share this article"><span className="mr-1 text-sm font-semibold text-navy">Share:</span><a className="inline-flex min-h-11 items-center rounded-lg border border-lightblue px-3 text-sm font-semibold text-navy transition duration-300 hover:bg-bgsoft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`} target="_blank" rel="noreferrer">WhatsApp</a><a className="inline-flex min-h-11 items-center rounded-lg border border-lightblue px-3 text-sm font-semibold text-navy transition duration-300 hover:bg-bgsoft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noreferrer">Facebook</a><a className="inline-flex min-h-11 items-center rounded-lg border border-lightblue px-3 text-sm font-semibold text-navy transition duration-300 hover:bg-bgsoft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}>Email</a><button className="inline-flex min-h-11 items-center rounded-lg border border-lightblue px-3 text-sm font-semibold text-navy transition duration-300 hover:bg-bgsoft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" type="button" onClick={async () => { await navigator.clipboard.writeText(url); setCopied(true); }}>{copied ? "Link copied" : "Copy link"}</button></div>;
}
