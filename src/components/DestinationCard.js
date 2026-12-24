import Link from "next/link";
import { packages } from "../data/packages";

function formatPrice(value) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

export function DestinationCard({ destination }) {
  const samplePackage = packages.find(item => item.destinationSlug === destination.slug);
  const duration = samplePackage ? samplePackage.nights + "N/" + samplePackage.days + "D" : "Flexible duration";
  return (
    <article className="group overflow-hidden rounded-3xl border border-lightblue bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link className="block min-h-11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky" href={"/holidays/" + destination.slug + "-holiday-packages"}>
        <div className="h-48 overflow-hidden bg-lightblue md:h-56">
          <div className="flex h-full w-full items-start bg-lightblue p-3 text-base text-navy/70 transition-transform duration-500 group-hover:scale-105">{destination.name} photo</div>
        </div>
        <div className="p-5">
          <h3 className="font-heading text-xl font-semibold text-navy md:text-2xl">{destination.name}</h3>
          <p className="mt-2 text-base leading-relaxed text-navy/70">From <strong className="text-navy">{formatPrice(destination.startingPrice)}</strong> <span aria-hidden="true">·</span> {duration}</p>
          <span className="mt-3 inline-flex min-h-11 items-center text-base font-semibold text-navy transition duration-300 group-hover:text-sky">View packages <span aria-hidden="true" className="ml-2">→</span></span>
        </div>
      </Link>
    </article>
  );
}

