import { PackageCard } from "./PackageCard";

export function PackageGrid({ items }) {
  return <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map(item => <PackageCard key={item.slug} item={item} />)}</div>;
}
