export function TestimonialCard({ item }) {
  return (
    <article className="flex min-h-60 flex-col items-start overflow-hidden rounded-3xl border border-lightblue bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="text-xl tracking-wide text-sand" aria-label="5 out of 5 stars">★★★★★</div>
      <p className="my-3 flex-1 text-lg leading-relaxed text-navy/75">{item.review}</p>
      <strong className="text-base font-semibold text-navy">{item.name}</strong>
      <span className="mt-1 text-base text-navy/70">{item.trip}</span>
    </article>
  );
}

