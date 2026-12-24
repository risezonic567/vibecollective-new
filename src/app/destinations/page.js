import { Suspense } from "react";
import { DestinationsExplorer } from "../../components/DestinationsExplorer";

export const metadata = {
  title: "Explore India Destinations | [COMPANY NAME]",
  description: "Explore India's best holiday destinations by region, season and budget. Find your next trip with [COMPANY NAME].",
  alternates: { canonical: "/destinations" },
};

function DestinationsFallback() {
  return <div className="min-h-screen animate-pulse bg-bgsoft"><div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"><div className="h-12 w-full max-w-80 rounded-lg bg-lightblue" /><div className="mt-8 h-32 rounded-2xl bg-lightblue" /><div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">{Array.from({ length: 8 }, (_, index) => <div className="h-72 rounded-2xl bg-lightblue" key={index} />)}</div></div></div>;
}

export default function DestinationsPage() {
  return <><div><Suspense fallback={<DestinationsFallback />}><DestinationsExplorer /></Suspense></div></>;
}
