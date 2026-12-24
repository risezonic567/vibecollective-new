"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { destinations } from "../data/destinations";
import { submitEnquiry } from "../lib/enquiry";
import { Button } from "./Button";

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const initialValues = { name: "", phone: "", email: "", destination: "", travelMonth: "", travellers: "", message: "" };
const fieldClass = "mt-1.5 min-h-12 w-full rounded-lg border border-lightblue bg-white px-3 text-base font-normal text-navy placeholder:text-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky";

function validateField(name, value) {
  const text = String(value ?? "").trim();
  if (!text) return "This field is required.";
  if (name === "phone") {
    const digits = text.replace(/\D/g, "");
    if (!/^\+?[\d\s().-]+$/.test(text) || (digits.length !== 10 && !(digits.length === 12 && digits.startsWith("91")))) return "Enter a valid 10-digit phone number, with or without +91.";
  }
  if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text)) return "Enter a valid email address.";
  return "";
}

function validateForm(values) {
  return Object.fromEntries(Object.entries(values).map(([name, value]) => [name, validateField(name, value)]));
}

function FormField({ name, label, error, children }) {
  const errorId = `${name}-error`;
  return <div><label className="block text-sm font-semibold text-navy" htmlFor={name}>{label}</label>{children(error ? { id: name, "aria-invalid": true, "aria-describedby": errorId, "aria-required": true, required: true, className: `${fieldClass} border-navy` } : { id: name, "aria-invalid": false, "aria-required": true, required: true, className: fieldClass })}{error && <p className="mt-1 text-sm font-semibold text-navy" id={errorId}>{error}</p>}</div>;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const requestedDestination = searchParams.get("destination") ?? "";
  const initialDestination = destinations.some(destination => destination.slug === requestedDestination) ? requestedDestination : "";
  return <ContactFormFields key={initialDestination} initialDestination={initialDestination} />;
}

function ContactFormFields({ initialDestination }) {
  const [values, setValues] = useState({ ...initialValues, destination: initialDestination });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (errors[name]) setErrors(current => ({ ...current, [name]: validateField(name, value) }));
    if (status) setStatus("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      setStatus("Please check the highlighted fields and try again.");
      return;
    }
    setStatus("Sending your enquiry…");
    setLoading(true);
    try {
      const result = await submitEnquiry(values);
      if (result.ok) {
        setSuccess(true);
        setStatus("Thanks. Your enquiry is ready, and no information has been sent yet.");
      }
    } finally {
      setLoading(false);
    }
  }

  if (success) return <section className="rounded-2xl border border-lightblue bg-white p-6 shadow-sm md:p-8" aria-labelledby="enquiry-success"><p className="text-sm font-semibold uppercase tracking-wide text-sky">Contact enquiry</p><h2 className="mt-2 font-heading text-3xl font-semibold text-navy" id="enquiry-success">Thank you, {values.name}.</h2><p className="mt-3 text-lg leading-relaxed text-sky">Your request about {destinations.find(item => item.slug === values.destination)?.name ?? "your trip"} is ready in this demo. Our team will be in touch when enquiries are connected.</p><p className="mt-5 rounded-xl border border-lightblue bg-bgsoft p-4 text-base font-semibold text-navy" role="status" aria-live="polite">{status}</p></section>;

  return <section className="rounded-2xl border border-lightblue bg-white p-5 shadow-sm sm:p-6 md:p-8"><div className="mb-6"><p className="text-sm font-semibold uppercase tracking-wide text-sky">Tell us about your trip</p><h2 className="mt-2 font-heading text-2xl font-semibold text-navy md:text-3xl">Send an enquiry</h2><p className="mt-2 text-base leading-relaxed text-sky">Share a few details and we will help shape your holiday plan.</p></div><form className="grid gap-4 sm:grid-cols-2" noValidate onSubmit={handleSubmit}>
    <FormField name="name" label="Your name" error={errors.name}>{props => <input {...props} autoComplete="name" name="name" placeholder="Full name" value={values.name} onChange={updateField} />}</FormField>
    <FormField name="phone" label="Phone number" error={errors.phone}>{props => <input {...props} autoComplete="tel" inputMode="tel" name="phone" placeholder="10-digit mobile number" type="tel" value={values.phone} onChange={updateField} />}</FormField>
    <FormField name="email" label="Email address" error={errors.email}>{props => <input {...props} autoComplete="email" name="email" placeholder="you@example.com" type="email" value={values.email} onChange={updateField} />}</FormField>
    <FormField name="destination" label="Destination" error={errors.destination}>{props => <select {...props} name="destination" value={values.destination} onChange={updateField}><option value="">Choose a destination</option>{destinations.map(destination => <option value={destination.slug} key={destination.slug}>{destination.name}</option>)}</select>}</FormField>
    <FormField name="travelMonth" label="Travel month" error={errors.travelMonth}>{props => <select {...props} name="travelMonth" value={values.travelMonth} onChange={updateField}><option value="">Choose a month</option>{months.map(month => <option key={month} value={month}>{month}</option>)}</select>}</FormField>
    <FormField name="travellers" label="Travellers" error={errors.travellers}>{props => <select {...props} name="travellers" value={values.travellers} onChange={updateField}><option value="">Select group size</option>{[1, 2, 3, 4, 5, 6, "7+"].map(count => <option key={count} value={count}>{count} {count === 1 ? "traveller" : "travellers"}</option>)}</select>}</FormField>
    <div className="sm:col-span-2"><FormField name="message" label="Tell us what you have in mind" error={errors.message}>{props => <textarea {...props} className={`${props.className} min-h-32 py-3`} name="message" placeholder="Dates, places you would like to see, or anything else we should know" value={values.message} onChange={updateField} />}</FormField></div>
    <div className="sm:col-span-2"><p className="min-h-6 text-sm font-semibold text-navy" role="status" aria-live="polite">{status}</p><Button type="submit" className="mt-2 w-full disabled:cursor-wait disabled:opacity-60" disabled={loading}>{loading ? "Sending…" : "Send enquiry"}</Button><p className="mt-3 text-sm leading-relaxed text-sky">This demo form validates your details but does not send or store them.</p></div>
  </form></section>;
}
