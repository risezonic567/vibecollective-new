import { Suspense } from "react";
import { PackagesExplorer } from "../../components/PackagesExplorer";

export const metadata = {
  title: "Holiday Packages Across India | [COMPANY NAME]",
  description: "Search and compare India holiday packages by destination, duration, budget, theme and travel month.",
  alternates: { canonical: "/packages" },
};

function PackagesFallback() {
  return <div className="min-h-screen animate-pulse bg-bgsoft"><div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"><div className="h-12 w-full max-w-72 rounded-lg bg-lightblue" /><div className="mt-6 h-24 rounded-2xl bg-lightblue" /><div className="mt-12 grid gap-6 lg:grid-cols-[17rem_1fr]"><div className="h-96 rounded-2xl bg-lightblue" /><div className="h-[38rem] rounded-2xl bg-lightblue" /></div></div></div>;
}

export default function PackagesPage() {
  return <div><Suspense fallback={<PackagesFallback />}><PackagesExplorer /></Suspense></div>;
}
