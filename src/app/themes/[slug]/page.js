import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { themes } from "../../../data/themes";
import { Button } from "../../../components/Button";
import { PackagesExplorer } from "../../../components/PackagesExplorer";

function findTheme(slug) {
  return themes.find(theme => theme.slug === slug) ?? null;
}

export async function generateStaticParams() {
  return themes.map(theme => ({ slug: theme.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const theme = findTheme(slug);
  if (!theme) return { title: "Holiday theme not found | [COMPANY NAME]", description: "We could not find that holiday theme.", robots: { index: false, follow: true } };
  const title = `${theme.name} Holiday Packages | [COMPANY NAME]`;
  const description = `${theme.description} Explore ${theme.name.toLowerCase()} holiday packages across India.`;
  return { title, description, alternates: { canonical: `/themes/${theme.slug}` }, openGraph: { title, description, type: "website" } };
}

function ExplorerFallback() {
  return <div className="animate-pulse rounded-2xl border border-lightblue bg-white p-8"><div className="h-10 w-full max-w-72 rounded bg-lightblue" /><div className="mt-6 grid gap-5 md:grid-cols-3">{[1, 2, 3].map(item => <div key={item} className="h-72 rounded-2xl bg-lightblue" />)}</div></div>;
}

export default async function ThemeDetailPage({ params }) {
  const { slug } = await params;
  const theme = findTheme(slug);
  if (!theme) notFound();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: theme.faqs.map(faq => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return <><div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
    <section className="border-b border-lightblue bg-bgsoft py-10 md:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><nav className="mb-5 flex flex-wrap items-center gap-2 text-sm text-sky" aria-label="Breadcrumb"><Link className="min-h-11 py-2 text-navy hover:text-sky" href="/">Home</Link><span aria-hidden="true">/</span><Link className="min-h-11 py-2 text-navy hover:text-sky" href="/themes">Holiday themes</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-navy">{theme.name}</span></nav><p className="mb-3 text-sm font-bold uppercase tracking-wide text-sky">{theme.type} holiday · about {theme.avgDuration} days</p><h1 className="font-heading text-4xl font-semibold leading-tight text-navy md:text-5xl lg:text-6xl">{theme.name} Holiday Packages</h1><p className="mt-4 max-w-3xl text-lg leading-relaxed text-sky">{theme.description}</p><Button href="#packages" className="mt-6">Browse {theme.name.toLowerCase()} packages</Button></div></section>

    <section className="scroll-mt-20 bg-bgsoft py-12 md:py-16" id="packages"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><Suspense fallback={<ExplorerFallback />}><PackagesExplorer presetFilters={{ theme: theme.slug }} /></Suspense></div></section>

    <section className="bg-white py-12 md:py-16" id="faqs"><div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8"><h2 className="text-center font-heading text-3xl font-semibold text-navy md:text-4xl">{theme.name} holiday FAQs</h2><div className="mt-7 space-y-3">{theme.faqs.map((faq, index) => <details key={faq.slug} open={index === 0} className="group rounded-xl border border-lightblue bg-white p-5"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky">{faq.question}<span aria-hidden="true" className="text-sky group-open:rotate-45">+</span></summary><p className="pt-3 text-base leading-relaxed text-sky">{faq.answer}</p></details>)}</div></div></section>

    <section className="bg-bgsoft py-12 md:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-navy p-7 text-white md:flex-row md:items-center md:p-12"><div><h2 className="font-heading text-3xl leading-tight text-white md:text-4xl">Let&apos;s plan your {theme.name.toLowerCase()} holiday.</h2><p className="mt-3 text-lg leading-relaxed text-white">Tell us what you have in mind and we will put together a trip that fits.</p></div><Button href="/contact">Get free quote</Button></div></div></section>
  </div></>;
}
