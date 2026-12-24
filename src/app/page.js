import Image from "next/image";
import Link from "next/link";
import { Compass, CreditCard, Headphones, Sparkles, Tag } from "lucide-react";
import { Button } from "../components/Button";
import { SectionHeading } from "../components/SectionHeading";
import { DestinationCard } from "../components/DestinationCard";
import { TestimonialCard } from "../components/TestimonialCard";
import { FaqAccordion } from "../components/FaqAccordion";
import { SearchBar } from "../components/SearchBar";
import FeaturedPackages from "../components/FeaturedPackages";
import { destinations } from "../data/destinations";
import { themes } from "../data/themes";
import { packages } from "../data/packages";
import { testimonials } from "../data/testimonials";
import { faqs } from "../data/faqs";

export async function generateMetadata() {
  return {
    title: "India Holidays, Made Personal | [COMPANY NAME]",
    description: "Discover thoughtfully planned holiday packages across India. Find your perfect trip with [COMPANY NAME].",
    alternates: { canonical: "/" },
    openGraph: {
      title: "India Holidays, Made Personal | [COMPANY NAME]",
      description: "Discover thoughtfully planned holiday packages across India.",
      type: "website",
    },
  };
}

const reasons = [
  { icon: Compass, title: "Custom itineraries", text: "Every plan is adjusted to your dates, budget and pace." },
  { icon: Tag, title: "Clear pricing", text: "Inclusions and exclusions listed upfront, no surprise costs." },
  { icon: Headphones, title: "24x7 trip support", text: "A real person you can call or WhatsApp during your trip." },
  { icon: CreditCard, title: "Easy payments", text: "Book with a small advance and pay the rest in parts." },
];
const steps = [
  ["Share your plan", "Tell us your destination, dates, travellers and budget."],
  ["Get a custom quote", "We send a clear itinerary and price within a few hours."],
  ["Pack and travel", "Confirm with a small advance and enjoy a hassle-free trip."],
];

export default function Home() {
  return (
    <div>
      <section className="bg-bgsoft pb-16 pt-8 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="group relative flex min-h-[480px] flex-col justify-end overflow-hidden rounded-3xl  text-white md:min-h-[540px]">
            <Image
              src="/images/hero-india.jpg"
              alt="The Taj Mahal and Kerala tea hills at sunset"
              fill
              preload
              sizes="100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy/40 via-navy/35 to-transparent" aria-hidden="true" />
            <div className="relative z-10 max-w-3xl p-6 pb-20 md:p-12 md:pb-20">
              
              <h1 className="font-heading text-4xl font-bold leading-tight text-white md:text-6xl">
                Escape to your perfect holiday in India.
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90">
                Premium India holiday packages, planned end to end, with a real person on call.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/packages">Explore packages</Button>
                <Button href="/contact" variant="outline" className="border-white/60 bg-white/15 text-white backdrop-blur hover:bg-navy">
                  Get free quote
                </Button>
              </div>
            </div>
          </div>
          <SearchBar />
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Trending destinations"
            action={
              <Link className="inline-flex min-h-11 items-center py-2 text-base font-semibold text-navy transition duration-300 hover:text-sky focus-visible:outline-2 focus-visible:outline-sky" href="/destinations">
                View all destinations
              </Link>
            }
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
            {destinations.slice(0, 4).map(destination => (
              <DestinationCard key={destination.slug} destination={destination} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bgsoft py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Find a holiday that fits you" description="Pick a travel style and we&apos;ll show matching packages." />
          <div className="flex flex-wrap gap-3">
            {themes.map(theme => (
              <Link
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-navy px-5 py-3 text-base font-semibold text-navy transition duration-300 hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"
                href={"/themes/" + theme.slug}
                key={theme.slug}
              >
                {theme.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FeaturedPackages packages={packages} />

      <section className="bg-bgsoft py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Why travel with us" />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
            {reasons.map(({ icon: Icon, title, text }) => (
              <article key={title}>
                <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-sky shadow-sm">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-xl font-semibold text-navy md:text-2xl">{title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-navy/70">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="What our travellers say" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.slice(0, 4).map(item => (
              <TestimonialCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bgsoft py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Plan your holiday in 3 simple steps" />
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map(([title, text], index) => (
              <article className="rounded-3xl border border-lightblue bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" key={title}>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-navy text-base font-bold text-white">{index + 1}</span>
                <h3 className="mt-4 font-heading text-xl font-semibold text-navy md:text-2xl">{title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-navy/70">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24" id="faqs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Frequently asked questions" description="Quick answers before you plan your trip." centered />
          <FaqAccordion items={faqs.slice(0, 5)} />
        </div>
      </section>

      <section className="bg-bgsoft py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-navy p-7 text-white md:flex-row md:items-center md:p-12">
            <div>
              <h2 className="font-heading text-3xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
                Tell us where you want to go. We will plan the rest.
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-white/90">Get a free custom quote within a few hours.</p>
            </div>
            <Button href="/contact">Get free quote</Button>
          </div>
        </div>
      </section>
    </div>
  );
}

// import Image from "next/image";
// import Link from "next/link";
// import { ArrowRight, Compass, CreditCard, Headphones, Tag } from "lucide-react";
// import { Button } from "../components/Button";
// import { SectionHeading } from "../components/SectionHeading";
// import { DestinationCard } from "../components/DestinationCard";
// import { TestimonialCard } from "../components/TestimonialCard";
// import { FaqAccordion } from "../components/FaqAccordion";
// import { SearchBar } from "../components/SearchBar";
// import FeaturedPackages from "../components/FeaturedPackages";
// import { destinations } from "../data/destinations";
// import { themes } from "../data/themes";
// import { packages } from "../data/packages";
// import { testimonials } from "../data/testimonials";
// import { faqs } from "../data/faqs";

// export async function generateMetadata() {
//   return {
//     title: "India Holidays, Made Personal | [COMPANY NAME]",
//     description:
//       "Discover thoughtfully planned holiday packages across India. Find your perfect trip with [COMPANY NAME].",
//     alternates: { canonical: "/" },
//     openGraph: {
//       title: "India Holidays, Made Personal | [COMPANY NAME]",
//       description: "Discover thoughtfully planned holiday packages across India.",
//       type: "website",
//     },
//   };
// }

// const reasons = [
//   {
//     icon: Compass,
//     title: "Custom itineraries",
//     text: "Every plan is adjusted to your dates, budget and pace.",
//   },
//   {
//     icon: Tag,
//     title: "Clear pricing",
//     text: "Inclusions and exclusions listed upfront, no surprise costs.",
//   },
//   {
//     icon: Headphones,
//     title: "24×7 trip support",
//     text: "A real person you can call or WhatsApp during your trip.",
//   },
//   {
//     icon: CreditCard,
//     title: "Easy payments",
//     text: "Book with a small advance and pay the rest in parts.",
//   },
// ];

// const steps = [
//   ["Share your plan", "Tell us your destination, dates, travellers and budget."],
//   ["Get a custom quote", "We send a clear itinerary and price within a few hours."],
//   ["Pack and travel", "Confirm with a small advance and enjoy a hassle-free trip."],
// ];

// export default function Home() {
//   return (
//     <div className="overflow-x-clip bg-[#FAF8F5] text-[#0F2942]">
//       {/* HERO SECTION */}
//       <section className="relative bg-[#FAF8F5] pb-20 pt-6 md:pb-28 md:pt-8">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="group relative flex min-h-[500px] flex-col justify-end overflow-hidden rounded-[2rem] shadow-2xl shadow-[#0F2942]/10 md:min-h-[580px]">
//             <Image
//               src="/images/hero-india.jpg"
//               alt="The Taj Mahal and Kerala tea hills at sunset"
//               fill
//               priority
//               sizes="100vw"
//               className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
//             />
//             <div
//               className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/90 via-[#0F2942]/40 to-transparent"
//               aria-hidden="true"
//             />
//             <div
//               className="absolute inset-0 bg-gradient-to-r from-[#0F2942]/75 via-[#0F2942]/25 to-transparent"
//               aria-hidden="true"
//             />

//             <div className="relative z-10 max-w-3xl p-7 pb-24 md:p-14 md:pb-28">
//               <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white/95 backdrop-blur-md">
//                 Curated India Journeys
//               </span>
//               <h1 className="mt-5 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-white md:text-6xl lg:text-[4.25rem]">
//                 Escape to your perfect holiday in India.
//               </h1>
//               <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
//                 Premium India holiday packages, planned end to end, with a real person on call whenever you need.
//               </p>
//               <div className="mt-8 flex flex-wrap items-center gap-4">
//                 <Button
//                   href="/packages"
//                   className="bg-[#C86442] text-white shadow-lg shadow-[#C86442]/30 hover:bg-[#A84F31]"
//                 >
//                   Explore packages
//                 </Button>
//                 <Button
//                   href="/contact"
//                   variant="outline"
//                   className="border-white/50 bg-white/10 text-white backdrop-blur-md hover:border-white hover:bg-white hover:text-[#0F2942]"
//                 >
//                   Get free quote
//                 </Button>
//               </div>
//             </div>
//           </div>

//           <div className="relative z-20 -mt-12 px-2 sm:px-6 md:-mt-14">
//             <SearchBar />
//           </div>
//         </div>
//       </section>

//       {/* TRENDING DESTINATIONS */}
//       <section className="bg-white py-16 md:py-24">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <SectionHeading
//             title="Trending destinations"
//             description="Most loved regions and handpicked escapes across India."
//             action={
//               <Link
//                 href="/destinations"
//                 className="group inline-flex min-h-11 items-center gap-2 py-2 text-sm font-semibold uppercase tracking-wider text-[#0F2942] transition duration-300 hover:text-[#C86442]"
//               >
//                 View all destinations
//                 <ArrowRight
//                   size={16}
//                   className="transition-transform duration-300 group-hover:translate-x-1"
//                   aria-hidden="true"
//                 />
//               </Link>
//             }
//           />
//           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//             {destinations.slice(0, 4).map((destination) => (
//               <DestinationCard key={destination.slug} destination={destination} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* HOLIDAY STYLES / THEMES */}
//       <section className="border-y border-[#E8E2D9] bg-[#FAF8F5] py-16 md:py-20">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <SectionHeading
//             title="Find a holiday that fits you"
//             description="Pick a travel style and we'll show matching packages."
//           />
//           <div className="flex flex-wrap gap-3">
//             {themes.map((theme) => (
//               <Link
//                 key={theme.slug}
//                 href={"/themes/" + theme.slug}
//                 className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#0F2942]/15 bg-white px-6 py-2.5 text-sm font-semibold text-[#0F2942] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C86442] hover:bg-[#C86442] hover:text-white hover:shadow-md"
//               >
//                 {theme.name}
//               </Link>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FEATURED PACKAGES */}
//       <FeaturedPackages packages={packages} />

//       {/* WHY TRAVEL WITH US */}
//       <section className="border-y border-[#E8E2D9] bg-[#FAF8F5] py-16 md:py-24">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <SectionHeading
//             title="Why travel with us"
//             description="Thoughtful planning and honest pricing on every itinerary."
//           />
//           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//             {reasons.map(({ icon: Icon, title, text }) => (
//               <article
//                 key={title}
//                 className="group rounded-2xl border border-[#E8E2D9]/80 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C86442]/30 hover:shadow-lg hover:shadow-[#0F2942]/5"
//               >
//                 <span className="grid h-13 w-13 place-items-center rounded-2xl bg-[#FAF8F5] text-[#C86442] ring-1 ring-[#E8E2D9] transition-colors duration-300 group-hover:bg-[#C86442] group-hover:text-white group-hover:ring-[#C86442]">
//                   <Icon size={22} aria-hidden="true" />
//                 </span>
//                 <h3 className="mt-5 font-heading text-xl font-semibold text-[#0F2942]">
//                   {title}
//                 </h3>
//                 <p className="mt-2.5 text-sm leading-relaxed text-[#0F2942]/70 md:text-base">
//                   {text}
//                 </p>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* TESTIMONIALS */}
//       <section className="bg-white py-16 md:py-24">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <SectionHeading
//             title="What our travellers say"
//             description="Real stories from guests who explored India with us."
//           />
//           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//             {testimonials.slice(0, 4).map((item) => (
//               <TestimonialCard key={item.slug} item={item} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* 3 SIMPLE STEPS */}
//       <section className="border-y border-[#E8E2D9] bg-[#FAF8F5] py-16 md:py-24">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <SectionHeading
//             title="Plan your holiday in 3 simple steps"
//             description="From first idea to takeoff—without the back-and-forth stress."
//           />
//           <div className="grid gap-6 md:grid-cols-3">
//             {steps.map(([title, text], index) => (
//               <article
//                 key={title}
//                 className="relative overflow-hidden rounded-3xl border border-[#E8E2D9] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0F2942]/5"
//               >
//                 <span className="font-heading text-5xl font-bold text-[#C86442]/15">
//                   0{index + 1}
//                 </span>
//                 <h3 className="mt-3 font-heading text-2xl font-semibold text-[#0F2942]">
//                   {title}
//                 </h3>
//                 <p className="mt-2.5 text-base leading-relaxed text-[#0F2942]/70">
//                   {text}
//                 </p>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FAQS */}
//       <section className="bg-white py-16 md:py-24" id="faqs">
//         <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
//           <SectionHeading
//             title="Frequently asked questions"
//             description="Quick answers before you plan your trip."
//             centered
//           />
//           <div className="mt-10">
//             <FaqAccordion items={faqs.slice(0, 5)} />
//           </div>
//         </div>
//       </section>

//       {/* BOTTOM CTA BANNER */}
//       <section className="bg-[#FAF8F5] pb-20 pt-6 md:pb-28">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="relative flex flex-col items-start justify-between gap-8 overflow-hidden rounded-[2rem] bg-[#0F2942] p-8 text-white shadow-2xl shadow-[#0F2942]/15 md:flex-row md:items-center md:p-14">
//             <div
//               className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#C86442]/25 blur-3xl"
//               aria-hidden="true"
//             />
//             <div className="relative z-10 max-w-2xl">
//               <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6A48A]">
//                 Start Planning
//               </span>
//               <h2 className="mt-3 font-heading text-3xl font-semibold leading-tight text-white md:text-4xl lg:text-5xl">
//                 Tell us where you want to go. We will plan the rest.
//               </h2>
//               <p className="mt-4 text-base leading-relaxed text-white/80 md:text-lg">
//                 Get a personalized, no-obligation quote within a few hours.
//               </p>
//             </div>
//             <div className="relative z-10 shrink-0">
//               <Button
//                 href="/contact"
//                 className="bg-[#C86442] px-8 py-4 text-base text-white shadow-lg shadow-[#C86442]/30 hover:bg-[#A84F31]"
//               >
//                 Get free quote
//               </Button>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }