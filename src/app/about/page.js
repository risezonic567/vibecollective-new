import { Compass, HeartHandshake, Map, ShieldCheck } from "lucide-react";
import { Button } from "../../components/Button";
import { SectionHeading } from "../../components/SectionHeading";

export const metadata = {
  title: "About Us | [COMPANY NAME] India Holidays",
  description: "Learn about [COMPANY NAME], our approach to personal India holidays, and the values behind every trip we plan.",
  alternates: { canonical: "/about" },
};

const values = [
  { icon: HeartHandshake, title: "Personal care", text: "A real person listens to what matters to you and helps shape the trip around it." },
  { icon: Map, title: "Local understanding", text: "We bring practical knowledge of destinations, routes and the details that make travel smoother." },
  { icon: ShieldCheck, title: "Clear and thoughtful", text: "We explain what is included, what is optional and what to expect before you decide." },
  { icon: Compass, title: "Room to explore", text: "A good plan leaves space for discovery, rest and the moments you did not schedule." },
];

const stats = [["XX+", "travellers helped · add verified figure"], ["XX", "India destinations · confirm coverage"], ["XX%", "traveller satisfaction · add verified figure"]];

export default function AboutPage() {
  return <><div>
    <section className="border-b border-lightblue bg-bgsoft py-12 md:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><p className="text-sm font-semibold uppercase tracking-wide text-sky">About [COMPANY NAME]</p><h1 className="mt-3 max-w-4xl font-heading text-4xl font-semibold leading-tight text-navy md:text-5xl lg:text-6xl">Good holidays start with listening.</h1><p className="mt-5 max-w-3xl text-lg leading-relaxed text-sky">We help travellers discover India with thoughtful itineraries, honest advice and support from the first idea to the journey home.</p></div></section>
    <section className="bg-white py-12 md:py-16"><div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 md:items-center lg:px-8"><div><h2 className="font-heading text-3xl font-semibold text-navy md:text-4xl">Our story</h2><div className="mt-4 space-y-4 text-lg leading-relaxed text-sky"><p>[COMPANY NAME] began with a simple idea: planning a holiday should feel as considered as the trip itself. Every traveller has a different pace, a different reason to go and a different picture of a good day.</p><p>We bring those details into one clear plan. From a first conversation to the final transfer, our team helps make the practical parts easier so you can focus on experiencing India.</p></div></div><div className="min-h-72 rounded-2xl border border-lightblue bg-lightblue p-5 text-sm text-sky" role="img" aria-label="Placeholder for a photograph showing the team planning India holidays">Our team planning trips · photo placeholder</div></div></section>
    <section className="bg-bgsoft py-12 md:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeading title="Our mission" description="Make it easier for every traveller to experience India in a way that feels personal, comfortable and true to them." centered /></div></section>
    <section className="bg-white py-12 md:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeading title="What guides us" description="The values we bring to every itinerary and every conversation." centered /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{values.map(({ icon: Icon, title, text }) => <article key={title} className="rounded-2xl border border-lightblue bg-white p-5 shadow-sm"><span className="grid h-12 w-12 place-items-center rounded-lg bg-bgsoft text-sky"><Icon size={22} aria-hidden="true" /></span><h3 className="mt-4 font-heading text-xl font-semibold text-navy">{title}</h3><p className="mt-2 text-base leading-relaxed text-sky">{text}</p></article>)}</div></div></section>
    <section className="bg-bgsoft py-12 md:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><SectionHeading title="Our journeys so far" description="Replace these placeholders with verified company figures before publishing." centered /><div className="grid gap-4 sm:grid-cols-3">{stats.map(([value, label]) => <div key={label} className="rounded-2xl border border-lightblue bg-white p-6 text-center shadow-sm"><p className="font-heading text-4xl font-bold text-navy">{value}</p><p className="mt-2 text-sm leading-relaxed text-sky">{label}</p></div>)}</div></div></section>
    <section className="bg-white py-12 md:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-navy p-7 text-white md:flex-row md:items-center md:p-12"><div><h2 className="font-heading text-3xl leading-tight text-white md:text-4xl">Let&apos;s plan a trip that feels like yours.</h2><p className="mt-3 text-lg leading-relaxed text-white">Tell us what you would love to experience in India.</p></div><Button href="/contact">Get free quote</Button></div></div></section>
  </div></>;
}
