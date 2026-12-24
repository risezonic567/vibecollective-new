import { Suspense } from "react";
import Link from "next/link";
import { ContactForm } from "../../components/ContactForm";
import { FaqAccordion } from "../../components/FaqAccordion";
import { SectionHeading } from "../../components/SectionHeading";
import { site } from "../../config/site";
import { faqs } from "../../data/faqs";

export const metadata = {
  title: "Contact Us | [COMPANY NAME]",
  description: "Get in touch to plan your next India holiday. Share your dates, destination and travel preferences with our team.",
  alternates: { canonical: "/contact" },
};

function ContactFormFallback() {
  return <div className="min-h-[38rem] animate-pulse rounded-2xl border border-lightblue bg-white p-8"><div className="h-9 w-full max-w-64 rounded bg-lightblue" /><div className="mt-8 grid grid-cols-2 gap-5">{Array.from({ length: 7 }, (_, index) => <div className={`${index === 6 ? "col-span-2 h-32" : "h-16"} rounded-lg bg-bgsoft`} key={index} />)}</div></div>;
}

function ContactDetails() {
  const phone = site.phone.replace(/[^\d+]/g, "");
  const whatsapp = site.whatsapp.replace(/\D/g, "");
  const whatsappMessage = encodeURIComponent("Hello, I would like to plan an India holiday.");

  return <div className="grid content-start gap-5"><section className="rounded-2xl border border-lightblue bg-white p-6 shadow-sm"><h2 className="font-heading text-2xl font-semibold text-navy">Contact details</h2><dl className="mt-4 grid gap-3 text-base"><div><dt className="font-semibold text-navy">Phone</dt><dd><a className="inline-flex min-h-11 items-center text-sky underline decoration-lightblue underline-offset-4 hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" href={`tel:${phone}`}>{site.phone}</a></dd></div><div><dt className="font-semibold text-navy">WhatsApp</dt><dd><a className="inline-flex min-h-11 items-center text-sky underline decoration-lightblue underline-offset-4 hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" href={`https://wa.me/${whatsapp}?text=${whatsappMessage}`} target="_blank" rel="noreferrer">Chat with us</a></dd></div><div><dt className="font-semibold text-navy">Email</dt><dd><a className="inline-flex min-h-11 items-center text-sky underline decoration-lightblue underline-offset-4 hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" href={`mailto:${site.email}`}>{site.email}</a></dd></div><div><dt className="font-semibold text-navy">Address</dt><dd className="mt-1 leading-relaxed text-sky">{site.address}</dd></div><div><dt className="font-semibold text-navy">Working hours</dt><dd className="mt-1 leading-relaxed text-sky">{site.workingHours}</dd></div></dl></section><div className="flex min-h-64 flex-col justify-end rounded-2xl border border-lightblue bg-lightblue p-5" role="img" aria-label="Map placeholder for company address"><span className="rounded-lg border border-lightblue bg-white px-4 py-3 text-sm font-semibold text-navy shadow-sm">Map placeholder · {site.address}</span></div></div>;
}

export default function ContactPage() {
  return <><div>
    <section className="border-b border-lightblue bg-bgsoft py-10 md:py-14"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><nav className="mb-4 flex items-center gap-2 text-sm text-sky" aria-label="Breadcrumb"><Link className="min-h-11 py-2 text-navy hover:text-sky" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-navy">Contact</span></nav><h1 className="font-heading text-4xl font-semibold leading-tight text-navy md:text-5xl lg:text-6xl">Contact us</h1><p className="mt-3 max-w-3xl text-lg leading-relaxed text-sky">Tell us about your plans and our team will help you take the next step.</p></div></section>
    <section className="bg-white py-10 md:py-16"><div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(19rem,0.75fr)] lg:gap-8 lg:px-8"><Suspense fallback={<ContactFormFallback />}><ContactForm /></Suspense><ContactDetails /></div></section>
    <section className="bg-bgsoft py-12 md:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeading title="A few quick answers" description="A little more information before you get in touch." centered /><FaqAccordion items={faqs.slice(0, 3)} /></div></section>
  </div></>;
}
