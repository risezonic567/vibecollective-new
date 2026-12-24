"use client";
import { useState } from "react";
import { site } from "../config/site";
import { Button } from "./Button";

function priceText(value) {
  return `₹${Number(value).toLocaleString("en-IN")}`;
}

export function EnquiryForm({ item }) {
  const [sent, setSent] = useState(false);
  function submit(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSent(true);
  }
  const phone = site.phone.replace(/\s+/g, "");
  const whatsapp = site.whatsapp.replace(/\D/g, "");
  const message = encodeURIComponent(`Hi, I'm interested in the ${item.title} holiday package.`);

  return <section className="sticky top-6 rounded-2xl border border-lightblue bg-white p-6 shadow-sm"><p className="text-base font-semibold text-sky">From</p><div className="mt-1 flex flex-wrap items-baseline gap-3">{item.oldPrice && <del className="text-lg text-sky">{priceText(item.oldPrice)}</del>}<p className="font-heading text-4xl font-bold text-navy">{priceText(item.price)}</p><span className="text-base text-sky">per person</span></div>{item.offer && <span className="mt-3 inline-flex rounded-md bg-sand px-3 py-1 text-sm font-semibold text-navy">{item.offer}</span>}{sent ? <div className="mt-6 rounded-xl border border-lightblue bg-bgsoft p-4" role="status"><h2 className="font-heading text-2xl font-semibold text-navy">Enquiry ready!</h2><p className="mt-2 text-base leading-relaxed text-navy">Thanks for your interest in {item.title}. Your details are saved for this demo. Our team will be in touch soon.</p></div> : <form className="mt-6 grid gap-4" onSubmit={submit}><label className="grid gap-1.5 text-base font-semibold text-navy">Your name<input className="min-h-12 rounded-lg border border-lightblue bg-white px-3 font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" name="name" autoComplete="name" required /></label><label className="grid gap-1.5 text-base font-semibold text-navy">Phone number<input className="min-h-12 rounded-lg border border-lightblue bg-white px-3 font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" pattern="[6-9][0-9]{9}" title="Enter a 10-digit Indian mobile number" placeholder="10-digit mobile number" required /></label><label className="grid gap-1.5 text-base font-semibold text-navy">Travel date<input className="min-h-12 rounded-lg border border-lightblue bg-white px-3 font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" name="travelDate" type="date" required /></label><label className="grid gap-1.5 text-base font-semibold text-navy">Travellers<select className="min-h-12 rounded-lg border border-lightblue bg-white px-3 font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" name="travellers" defaultValue="2" required>{[1, 2, 3, 4, 5, 6, "7+"].map(value => <option value={value} key={value}>{value} {value === 1 ? "traveller" : "travellers"}</option>)}</select></label><Button type="submit" className="w-full">Send enquiry</Button></form>}<div className="mt-4 grid gap-3 sm:grid-cols-2"><Button href={`https://wa.me/${whatsapp}?text=${message}`} variant="outline" className="w-full" target="_blank" rel="noreferrer">WhatsApp us</Button><Button href={`tel:${phone}`} variant="secondary" className="w-full">Call us</Button></div></section>;
}
