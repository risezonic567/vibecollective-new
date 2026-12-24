import { Button } from "./Button";

function formatPrice(value) {
  if (typeof value === "number") return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
  return value;
}

export function PackageCard({ item }) {
  const title = item.title ?? item.name;
  const destination = item.destinationName ?? item.destination;
  const themes = item.themes?.map(theme => theme.replaceAll("-", " ").replace(/\b\w/g, letter => letter.toUpperCase())).join(" · ") ?? item.type;
  const duration = item.nights ? item.nights + "N/" + item.days + "D" : item.duration;
  const description = item.shortDescription ?? item.description;
  return (
    <article className="group overflow-hidden rounded-3xl border border-lightblue bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden bg-lightblue md:h-56">
        <div className="h-full w-full bg-lightblue p-3 text-base text-navy/70 transition-transform duration-500 group-hover:scale-105">{destination} photo</div>
        {item.offer && <span className="absolute left-3 top-3 rounded-full bg-sand px-4 py-2 text-base font-semibold text-navy">{item.offer}</span>}
      </div>
      <div className="p-5">
        <p className="mb-2 text-base font-semibold capitalize text-sky">{themes} · {duration}</p>
        <h3 className="font-heading text-xl font-semibold text-navy md:text-2xl">{title}</h3>
        <p className="mt-2 text-lg leading-relaxed text-navy/70">{description}</p>
        {item.highlights && <ul className="mt-3 list-inside list-disc text-base leading-relaxed text-navy">{item.highlights.slice(0, 2).map(highlight => <li key={highlight}>{highlight}</li>)}</ul>}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-base text-navy/70">From <strong className="ml-1 text-2xl font-bold text-navy">{formatPrice(item.price)}</strong>{item.oldPrice && <del className="ml-2 text-base text-navy/60">{formatPrice(item.oldPrice)}</del>}</p>
          <Button href={"/packages/" + item.slug} variant="secondary">View details</Button>
        </div>
      </div>
    </article>
  );
}

