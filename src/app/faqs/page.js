import Link from "next/link";
import { FaqAccordion } from "../../components/FaqAccordion";
import { Button } from "../../components/Button";
import { faqs } from "../../data/faqs";

export const metadata = {
  title: "Frequently Asked Questions | [COMPANY NAME]",
  description: "Find answers about booking India holiday packages, custom itineraries, pricing, payments and travel support.",
  alternates: { canonical: "/faqs" },
};

const groups = faqs.reduce((result, item) => {
  const category = item.category ?? "General";
  (result[category] ??= []).push(item);
  return result;
}, {});

export default function FAQsPage() {
  return <><div>
    <section className="border-b border-lightblue bg-bgsoft py-12 md:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><nav className="mb-4 flex items-center gap-2 text-sm text-sky" aria-label="Breadcrumb"><Link href="/" className="min-h-11 py-2 text-navy hover:text-sky">Home</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-navy">FAQs</span></nav><h1 className="font-heading text-4xl font-semibold text-navy md:text-5xl lg:text-6xl">Frequently asked questions</h1><p className="mt-3 max-w-3xl text-lg leading-relaxed text-sky">Quick answers to help you plan your India holiday.</p></div></section>
    <section className="bg-white py-10 md:py-14"><div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">{Object.entries(groups).map(([category, items]) => <section className="mb-10 last:mb-0" key={category}><h2 className="font-heading text-2xl font-semibold text-navy md:text-3xl">{category}</h2><FaqAccordion items={items} /></section>)}<div className="mt-12 rounded-2xl border border-lightblue bg-bgsoft p-6 text-center"><h2 className="font-heading text-2xl font-semibold text-navy">Still have a question?</h2><p className="mt-2 text-base leading-relaxed text-sky">Our team can help you work through the details of your trip.</p><Button href="/contact" className="mt-4">Contact us</Button></div></div></section>
  </div></>;
}
