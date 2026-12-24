import { Minus, Plus } from "lucide-react";

export function FaqAccordion({ items }) {
  return (
    <div className="mx-auto mt-8 grid max-w-3xl gap-4">
      {items.map((item, index) => (
        <details className="group overflow-hidden rounded-3xl border border-lightblue bg-white shadow-sm" key={item.slug} open={index === 0}>
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 p-5 text-left text-base font-semibold text-navy focus-visible:outline-2 focus-visible:outline-sky [&::-webkit-details-marker]:hidden">
            {item.question}
            <span className="shrink-0 text-sky" aria-hidden="true">
              <Plus className="group-open:hidden" size={20} />
              <Minus className="hidden group-open:block" size={20} />
            </span>
          </summary>
          <p className="px-5 pb-5 text-lg leading-relaxed text-navy/70">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

