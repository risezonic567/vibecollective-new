"use client";

import { useState } from "react";
import Link from "next/link";
import { SectionHeading } from "./SectionHeading";
import { PackageCard } from "./PackageCard";

const INITIAL_COUNT = 6;
const STEP = 6;
const MAX_EXPANDS = 2;

export default function FeaturedPackages({ packages }) {
  const [expands, setExpands] = useState(0);
  const visibleCount = INITIAL_COUNT + expands * STEP;
  
  const visible = packages.slice(0, visibleCount);
  const canExpand = expands < MAX_EXPANDS && visibleCount < packages.length;

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Featured holiday packages" />
        <div aria-live="polite" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map(item => <PackageCard key={item.slug} item={item} />)}
        </div>
        <div className="mt-10 flex justify-center">
          {canExpand ? (
            <button
              type="button"
              onClick={() => setExpands(count => count + 1)}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-navy px-6 py-3 text-base font-semibold text-navy transition duration-300 hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"
            >
              Show more packages
            </button>
          ) : (
            <Link
              href="/packages"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-r from-sky to-skyDark px-6 py-3 text-base font-semibold text-white shadow-md transition hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"
            >
              View all packages
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

