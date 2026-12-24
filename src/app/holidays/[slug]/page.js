import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { destinations } from "../../../data/destinations";
import { Button } from "../../../components/Button";
import { PackagesExplorer } from "../../../components/PackagesExplorer";

const suffix = "-holiday-packages";
const formatPrice = value => `₹${value.toLocaleString("en-IN")}`;

function findDestination(routeSlug) {
  if (!routeSlug?.endsWith(suffix)) return null;
  return destinations.find(destination => destination.slug === routeSlug.slice(0, -suffix.length)) ?? null;
}

export async function generateStaticParams() {
  return destinations.map(destination => ({ slug: `${destination.slug}${suffix}` }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const destination = findDestination(slug);
  if (!destination) return { title: "Destination not found | [COMPANY NAME]", description: "We could not find that holiday destination.", robots: { index: false, follow: true } };
  const title = `${destination.name} Holiday Packages | Best Deals`;
  const description = `Explore ${destination.name} holiday packages from ${formatPrice(destination.startingPrice)}. Compare trips, discover top places and plan a custom India holiday.`;
  return { title, description, alternates: { canonical: `/holidays/${destination.slug}-holiday-packages` }, openGraph: { title, description, type: "website" } };
}

function ExplorerFallback() {
  return <div className="animate-pulse rounded-2xl border border-lightblue bg-white p-8"><div className="h-10 w-full max-w-72 rounded bg-lightblue" /><div className="mt-6 grid gap-5 md:grid-cols-3">{[1, 2, 3].map(item => <div key={item} className="h-72 rounded-2xl bg-lightblue" />)}</div></div>;
}

export default async function HolidayDestinationPage({ params }) {
  const { slug } = await params;
  const destination = findDestination(slug);
  if (!destination) notFound();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: destination.faqs.map(faq => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return <><div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
    <section className="border-b border-lightblue bg-bgsoft py-10 md:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><nav className="mb-5 flex flex-wrap items-center gap-2 text-sm text-sky" aria-label="Breadcrumb"><Link className="min-h-11 py-2 text-navy hover:text-sky" href="/">Home</Link><span aria-hidden="true">/</span><Link className="min-h-11 py-2 text-navy hover:text-sky" href="/destinations">Destinations</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-navy">{destination.name}</span></nav><div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]"><div><p className="mb-3 text-sm font-bold uppercase tracking-wide text-sky">{destination.region} · Best in {destination.bestSeason}</p><h1 className="font-heading text-4xl font-semibold leading-tight text-navy md:text-5xl lg:text-6xl">{destination.name} Holiday Packages</h1><p className="mt-4 max-w-3xl text-lg leading-relaxed text-sky">Plan your {destination.name} holiday with handpicked stays, thoughtful itineraries and local support.</p></div><div className="rounded-2xl border border-lightblue bg-white p-6 shadow-sm"><p className="text-sm font-semibold text-sky">Packages from</p><p className="mt-1 font-heading text-3xl font-bold text-navy">{formatPrice(destination.startingPrice)} <span className="font-body text-base font-normal">per person</span></p><Button href="#packages" className="mt-4 w-full">Explore packages</Button></div></div></div></section>

    <section className="bg-white py-12 md:py-16"><div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[1.2fr_0.8fr] lg:px-8"><div><h2 className="font-heading text-3xl font-semibold text-navy md:text-4xl">About {destination.name}</h2><p className="mt-4 text-lg leading-relaxed text-sky">{destination.about}</p></div><div className="grid gap-6 sm:grid-cols-2 md:grid-cols-1"><article className="rounded-2xl border border-lightblue bg-bgsoft p-5"><h3 className="font-heading text-xl font-semibold text-navy">Best time to visit</h3><p className="mt-2 text-lg leading-relaxed text-sky">{destination.bestTime}</p></article><article className="rounded-2xl border border-lightblue bg-bgsoft p-5"><h3 className="font-heading text-xl font-semibold text-navy">Top places to visit</h3><ul className="mt-2 flex flex-wrap gap-2">{destination.topPlaces.map(place => <li key={place} className="rounded-full border border-lightblue bg-white px-3 py-2 text-sm font-semibold text-navy">{place}</li>)}</ul></article></div></div></section>

    <section className="scroll-mt-20 bg-bgsoft py-12 md:py-16" id="packages"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><Suspense fallback={<ExplorerFallback />}><PackagesExplorer presetFilters={{ destination: destination.slug }} /></Suspense></div></section>

    <section className="bg-white py-12 md:py-16" id="faqs"><div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8"><h2 className="text-center font-heading text-3xl font-semibold text-navy md:text-4xl">{destination.name} holiday FAQs</h2><div className="mt-7 space-y-3">{destination.faqs.map((faq, index) => <details key={faq.slug} open={index === 0} className="group rounded-xl border border-lightblue bg-white p-5"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky">{faq.question}<span aria-hidden="true" className="text-sky group-open:rotate-45">+</span></summary><p className="pt-3 text-base leading-relaxed text-sky">{faq.answer}</p></details>)}</div></div></section>

    <section className="bg-bgsoft py-12 md:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-navy p-7 text-white md:flex-row md:items-center md:p-12"><div><h2 className="font-heading text-3xl leading-tight text-white md:text-4xl">Ready to plan your {destination.name} holiday?</h2><p className="mt-3 text-lg leading-relaxed text-white">Tell us your dates and we will shape a trip around you.</p></div><Button href="/contact">Get free quote</Button></div></div></section>
  </div></>;
}
