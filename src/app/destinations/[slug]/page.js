import { permanentRedirect } from "next/navigation";
import { destinations } from "../../../data/destinations";

export async function generateStaticParams() {
  return destinations.map(destination => ({ slug: destination.slug }));
}

export default async function LegacyDestinationPage({ params }) {
  const { slug } = await params;
  permanentRedirect(`/holidays/${slug}-holiday-packages`);
}
