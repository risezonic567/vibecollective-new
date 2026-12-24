import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronDown, X } from "lucide-react";
import { EnquiryForm } from "../../../components/EnquiryForm";
import { PackageGrid } from "../../../components/PackageGrid";
import { packages } from "../../../data/packages";
import { site } from "../../../config/site";

const themeLabels = {
  honeymoon: "Honeymoon",
  family: "Family",
  adventure: "Adventure",
  "friends-group": "Friends group",
  pilgrimage: "Pilgrimage",
  "beach-holidays": "Beach holidays",
  "weekend-getaways": "Weekend getaways",
};

function priceText(value) {
  return `₹${Number(value).toLocaleString("en-IN")}`;
}

function findPackage(slug) {
  return packages.find(item => item.slug === slug);
}

export function generateStaticParams() {
  return packages.map(item => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = findPackage(slug);
  if (!item) return { title: "Package not found | [COMPANY NAME]", description: "We could not find that holiday package.", robots: { index: false, follow: true } };
  return {
    title: `${item.title} | [COMPANY NAME]`,
    description: item.shortDescription,
    alternates: { canonical: `/packages/${item.slug}` },
    openGraph: { title: item.title, description: item.shortDescription, type: "website" },
  };
}

function DetailSectionHeading({ children }) {
  return <h2 className="font-heading text-3xl font-semibold text-navy md:text-4xl">{children}</h2>;
}

function DetailAccordion({ items, kind }) {
  return <div className="mt-5 grid gap-3">{items.map((item, index) => <details className="group overflow-hidden rounded-xl border border-lightblue bg-white" key={item.slug ?? item.day} open={index === 0}><summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 p-4 text-left text-base font-semibold text-navy focus-visible:outline-2 focus-visible:outline-sky [&::-webkit-details-marker]:hidden">{kind === "itinerary" && <span className="mr-2 shrink-0 rounded-lg bg-bgsoft px-3 py-2 text-sm font-bold text-sky">Day {item.day}</span>}<span className="flex-1">{kind === "itinerary" ? item.title : item.question}</span><ChevronDown className="shrink-0 text-sky transition duration-300 group-open:rotate-180" size={20} /></summary><p className="px-4 pb-5 text-lg leading-relaxed text-sky">{kind === "itinerary" ? item.description : item.answer}</p></details>)}</div>;
}

function Gallery({ item }) {
  return <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2" aria-label={`${item.destinationName} photo gallery`}>{item.gallery.map((photo, index) => <div className={`${index === 0 ? "col-span-2 row-span-2 min-h-72 md:min-h-[32rem]" : "min-h-36 md:min-h-0"} flex items-end rounded-2xl bg-lightblue p-4 text-sm text-sky`} role="img" aria-label={photo.alt} key={photo.slug}><span>{item.destinationName} · {photo.label}</span></div>)}</div>;
}

function PackageDetails({ item }) {
  return <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-10"><div className="order-last min-w-0 space-y-12 lg:order-first"><section id="overview" className="scroll-mt-28"><DetailSectionHeading>Overview</DetailSectionHeading><p className="mt-4 text-lg leading-relaxed text-navy">{item.overview}</p><div className="mt-5 flex flex-wrap gap-3">{item.highlights.map(highlight => <span className="rounded-lg border border-lightblue bg-white px-4 py-2 text-base text-navy" key={highlight}>{highlight}</span>)}</div></section>
    <section id="itinerary" className="scroll-mt-28"><DetailSectionHeading>Day-wise itinerary</DetailSectionHeading><DetailAccordion items={item.itinerary} kind="itinerary" /></section>
    <section id="included" className="scroll-mt-28"><DetailSectionHeading>Inclusions and exclusions</DetailSectionHeading><div className="mt-5 grid gap-5 md:grid-cols-2"><div className="rounded-2xl border border-lightblue bg-white p-5"><h3 className="flex items-center gap-2 font-heading text-2xl font-semibold text-navy"><Check className="text-sky" aria-hidden="true" />Inclusions</h3><ul className="mt-4 grid gap-3">{item.inclusions.map(entry => <li className="flex items-start gap-2 text-base leading-relaxed text-navy" key={entry}><Check className="mt-1 h-5 w-5 shrink-0 text-sky" aria-hidden="true" />{entry}</li>)}</ul></div><div className="rounded-2xl border border-lightblue bg-white p-5"><h3 className="flex items-center gap-2 font-heading text-2xl font-semibold text-navy"><X className="text-sky" aria-hidden="true" />Exclusions</h3><ul className="mt-4 grid gap-3">{item.exclusions.map(entry => <li className="flex items-start gap-2 text-base leading-relaxed text-navy" key={entry}><X className="mt-1 h-5 w-5 shrink-0 text-sky" aria-hidden="true" />{entry}</li>)}</ul></div></div></section>
    <section id="faqs" className="scroll-mt-28"><DetailSectionHeading>Frequently asked questions</DetailSectionHeading><DetailAccordion items={item.faqs} kind="faq" /></section>
    <section id="policies" className="scroll-mt-28"><DetailSectionHeading>Policies</DetailSectionHeading><div className="mt-5 grid gap-4">{item.policies.map(policy => <article className="rounded-xl border border-lightblue bg-white p-5" key={policy.title}><h3 className="font-heading text-xl font-semibold text-navy">{policy.title}</h3><p className="mt-2 text-lg leading-relaxed text-sky">{policy.description}</p></article>)}</div></section>
    {item.hotels?.length > 0 && <section id="hotels" className="scroll-mt-28"><DetailSectionHeading>Sample hotels</DetailSectionHeading><div className="mt-5 grid gap-4 sm:grid-cols-2">{item.hotels.map(hotel => <article className="rounded-xl border border-lightblue bg-white p-5" key={hotel.name}><h3 className="font-heading text-xl font-semibold text-navy">{hotel.name}</h3><p className="mt-2 text-base text-sky">{hotel.category} · {hotel.area}</p><p className="mt-2 text-base leading-relaxed text-sky">{hotel.note}</p></article>)}</div></section>}</div><aside className="order-first lg:sticky lg:top-6 lg:order-last"><EnquiryForm item={item} /></aside></div>;
}

export default async function PackageDetailPage({ params }) {
  const { slug } = await params;
  const item = findPackage(slug);
  if (!item) notFound();

  const related = packages.filter(candidate => candidate.slug !== item.slug && (candidate.destinationSlug === item.destinationSlug || candidate.themes.some(theme => item.themes.includes(theme)))).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: item.title,
    description: item.overview,
    touristType: item.themes.map(theme => themeLabels[theme] ?? theme),
    itinerary: { "@type": "ItemList", itemListElement: item.itinerary.map(day => ({ "@type": "ListItem", position: day.day, name: day.title, description: day.description })) },
    offers: { "@type": "Offer", price: String(item.price), priceCurrency: "INR", availability: "https://schema.org/InStock" },
    provider: { "@type": "Organization", name: site.name },
    url: `https://example.com/packages/${item.slug}`,
  };

  return <><div><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} /><div className="bg-bgsoft py-8 md:py-12"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><nav className="flex flex-wrap items-center gap-2 text-sm text-sky" aria-label="Breadcrumb"><Link href="/" className="min-h-11 py-2 text-navy hover:text-sky">Home</Link><span aria-hidden="true">/</span><Link href="/packages" className="min-h-11 py-2 text-navy hover:text-sky">Holiday packages</Link><span aria-hidden="true">/</span><span className="text-navy" aria-current="page">{item.title}</span></nav><div className="mt-3 flex flex-wrap items-start justify-between gap-4"><div><h1 className="font-heading text-4xl font-semibold leading-tight text-navy md:text-5xl lg:text-6xl">{item.title}</h1><div className="mt-4 flex flex-wrap gap-2"><span className="rounded-lg border border-lightblue bg-white px-4 py-2 text-base text-navy">{item.nights} nights · {item.days} days</span><Link className="rounded-lg border border-lightblue bg-white px-4 py-2 text-base text-navy hover:text-sky" href={`/holidays/${item.destinationSlug}-holiday-packages`}>{item.destinationName}</Link>{item.themes.map(theme => <Link className="rounded-lg border border-lightblue bg-white px-4 py-2 text-base text-navy hover:text-sky" href={`/themes/${theme}`} key={theme}>{themeLabels[theme] ?? theme}</Link>)}</div></div>{item.offer && <span className="rounded-md bg-sand px-4 py-2 text-base font-semibold text-navy">{item.offer}</span>}</div><Gallery item={item} /><nav className="sticky top-2 z-20 mt-6 flex gap-1 overflow-x-auto rounded-xl border border-lightblue bg-white p-2 shadow-sm" aria-label="Package sections">{[["Overview", "#overview"], ["Itinerary", "#itinerary"], ["Inclusions and Exclusions", "#included"], ["FAQs", "#faqs"], ["Policies", "#policies"], ...(item.hotels?.length ? [["Hotels", "#hotels"]] : [])].map(([label, href]) => <a className="flex min-h-11 shrink-0 items-center rounded-lg px-3 text-sm font-semibold text-navy transition duration-300 hover:bg-bgsoft hover:text-sky focus-visible:outline-2 focus-visible:outline-sky" href={href} key={href}>{label}</a>)}</nav><div className="mt-8"><PackageDetails item={item} /></div></div></div><section className="bg-white py-16 md:py-24"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="mb-8 flex items-end justify-between gap-4"><div><p className="text-base font-semibold text-sky">You might also like</p><h2 className="mt-2 font-heading text-3xl font-semibold text-navy md:text-4xl">Similar packages</h2></div><Link className="min-h-11 py-2 text-base font-semibold text-navy hover:text-sky" href="/packages">View all packages</Link></div><PackageGrid items={related} /></div></section></div></>;
}
