import Link from "next/link";
import { site } from "../config/site";
import { destinations } from "../data/destinations";
import { themes } from "../data/themes";
const columns = [
  { title: "Destinations", links: [["Goa", "/destinations"], ["Kashmir", "/destinations"], ["Manali", "/destinations"], ["Kerala", "/destinations"], ["All destinations", "/destinations"]] },
  { title: "Holiday themes", links: themes.map(theme => [theme.name, `/themes/${theme.slug}`]) },
  { title: "Company", links: [["Home", "/"], ["Holiday packages", "/packages"], ["Blog", "/blog"], ["About us", "/about"], ["Contact us", "/contact"], ["FAQs", "/faqs"]] },
  { title: "Legal", links: [["Terms and conditions", "/terms"], ["Privacy policy", "/privacy"], ["Cancellation policy", "/cancellation-policy"]] },
];
export function Footer() {
  return <footer className="bg-navy pt-12 text-white">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-10 pb-10 md:grid-cols-[1fr_2fr]">
        <div className="flex min-w-0 flex-col items-start gap-2 text-base text-lightblue">
          <Link href="/" className="font-heading text-xl font-bold text-white">{site.name}</Link>
          <p>Premium holiday packages across India.</p>
          <a href={`tel:${site.phone}`} className="min-h-11 py-2">{site.phone}</a>
          <a href={`mailto:${site.email}`} className="min-h-11 py-2">{site.email}</a>
          <span className="min-w-0 break-words">{site.address} · {site.workingHours}</span>
        </div>
        <div className="grid min-w-0 grid-cols-2 gap-7 md:grid-cols-4">{columns.map(column => <div className="flex min-w-0 flex-col items-start gap-2" key={column.title}>
          <h3 className="mb-1 font-heading text-base font-semibold text-white">{column.title}</h3>{column.links.map(([label, href]) => <Link className="min-h-11 w-full min-w-0 break-words py-2 text-base text-lightblue transition duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" key={label} href={href}>{label}</Link>)}</div>)}</div>
      </div>
      <div className="border-y border-sky py-6">
        <h3 className="mb-4 font-heading text-base font-semibold text-white">India holiday packages</h3>
        <div className="grid min-w-0 grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">{destinations.map(destination => <Link className="min-h-11 w-full min-w-0 break-words py-2 text-base text-lightblue transition duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" key={destination.slug} href={`/holidays/${destination.slug}-holiday-packages`}>{destination.name} Holiday Packages</Link>)}
        </div>
      </div>
      <div className="flex flex-col gap-2 py-5 text-sm text-lightblue sm:flex-row sm:justify-between">
        <span>© 2026 {site.name}. All rights reserved.</span>
        <span>Made for happy holidays</span>
      </div>
    </div>
  </footer>
}
