export function SectionHeading({ title, description, action, centered = false }) {
  return <div className={`mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${centered ? "text-center md:block" : ""}`}><div><h2 className="font-heading text-3xl leading-tight text-navy md:text-4xl lg:text-5xl">{title}</h2>{description && <p className="mt-2 text-lg leading-relaxed text-sky">{description}</p>}</div>{action}</div>;
}
