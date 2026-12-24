"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, ChevronDown, MapPin, Search, Users, Wallet } from "lucide-react";
import { destinations } from "../data/destinations";

const fields = [
  { name: "destination", label: "Destination", icon: MapPin, placeholder: "Where to?" },
  { name: "month", label: "Travel month", icon: CalendarDays, options: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"] },
  { name: "travellers", label: "Travellers", icon: Users, value: "2 adults", options: ["1 adult", "2 adults", "2 adults, 1 child", "Group"] },
  { name: "budget", label: "Budget", icon: Wallet, options: [
    { label: "Under ₹15,000", value: "under-15000" },
    { label: "₹15,000–₹30,000", value: "15000-30000" },
    { label: "₹30,000–₹50,000", value: "30000-50000" },
    { label: "Above ₹50,000", value: "above-50000" },
  ] },
];

const controlClasses = "h-12 w-full rounded-xl border border-lightblue bg-white px-4 text-base text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky";

export function SearchBar({ months, query, onQueryChange, onMonthChange, onSubmit, selectedMonth = "" }) {
  const router = useRouter();
  const [values, setValues] = useState({ destination: "", month: "", travellers: "2 adults", budget: "" });

  function update(event) {
    setValues(current => ({ ...current, [event.target.name]: event.target.value }));
  }

  function submit(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    const destinationInput = values.destination.trim();
    if (destinationInput) {
      const matchingDestination = destinations.find(destination => destination.name.toLowerCase() === destinationInput.toLowerCase());
      params.set("destination", matchingDestination?.slug ?? destinationInput.toLowerCase().replace(/\s+/g, "-"));
    }
    Object.entries(values).forEach(([key, value]) => {
      if (key !== "destination" && value) {
        params.set(key, value);
      }
    });
    router.push("/packages" + (params.size ? "?" + params.toString() : ""));
  }

  if (onSubmit) {
    return (
      <form className="mt-7 grid gap-4 rounded-3xl border border-lightblue bg-white p-5 shadow-sm sm:grid-cols-[minmax(0,1fr)_16rem_auto] sm:items-end sm:p-6" onSubmit={onSubmit}>
        <label className="flex flex-col gap-2">
          <span className="text-base font-semibold text-navy">Search destination or package</span>
          <span className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-sky" aria-hidden="true" />
            <input className="h-12 w-full rounded-xl border border-lightblue bg-white py-3 pl-11 pr-3 text-base text-navy placeholder:text-sky focus-visible:outline-2 focus-visible:outline-sky" name="q" value={query} onChange={event => onQueryChange(event.target.value)} placeholder="Where would you like to go?" />
          </span>
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-base font-semibold text-navy">Travel month</span>
          <select className={controlClasses} name="month" value={selectedMonth} onChange={event => onMonthChange(event.target.value)}>
            <option value="">Any month</option>
            {months.map(month => <option key={month}>{month}</option>)}
          </select>
        </label>
        <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky to-skyDark px-6 py-3 text-base font-semibold text-white shadow-md transition hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" type="submit">
          <Search className="h-5 w-5" aria-hidden="true" />Search
        </button>
      </form>
    );
  }

  return (
    <form className="relative z-10 -mt-16 mx-4 grid grid-cols-1 items-end gap-4 rounded-3xl border border-white/60 bg-white/90 p-5 shadow-xl backdrop-blur-md sm:mx-8 sm:grid-cols-2 md:p-6 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]" onSubmit={submit}>
      {fields.map(({ name, label, icon: Icon, placeholder, options, value }) => (
        <label className="flex min-w-0 flex-col gap-2" key={name}>
          <span className="flex min-h-6 items-center gap-2 text-sm font-semibold text-navy">
            <Icon className="h-4 w-4 text-sky" aria-hidden="true" />
            {label}
          </span>
          {options ? (
            <span className="relative">
              <select className={controlClasses + " appearance-none pr-10"} name={name} value={values[name] || value || ""} onChange={update}>
                {!value && <option value="">{name === "month" ? "Select month" : "Per person"}</option>}
                {options.map(option => typeof option === "string"
                  ? <option key={option} value={option}>{option}</option>
                  : <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-sky" aria-hidden="true" />
            </span>
          ) : (
            <>
              <input className={controlClasses} name={name} list="home-destinations" value={values[name]} onChange={update} placeholder={placeholder} autoComplete="off" />
              <datalist id="home-destinations">
                {destinations.map(destination => <option key={destination.slug} value={destination.name} />)}
              </datalist>
            </>
          )}
        </label>
      ))}
      <button className="col-span-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky to-skyDark px-6 py-3 text-base font-semibold text-white shadow-md transition hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky sm:col-span-2 lg:col-span-1" type="submit">
        <Search className="h-5 w-5" aria-hidden="true" />
        Search packages
      </button>
    </form>
  );
}

