import { Suspense } from "react";
import { ThemesExplorer } from "../../components/ThemesExplorer";

export const metadata = {
  title: "Holiday Themes for Every Kind of Traveller | [COMPANY NAME]",
  description: "Explore India holiday packages by travel style, from romantic escapes and family trips to adventure and pilgrimage holidays.",
  alternates: { canonical: "/themes" },
};

function ThemesFallback() {
  return <div className="min-h-screen animate-pulse bg-bgsoft"><div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"><div className="h-12 w-full max-w-80 rounded-lg bg-lightblue" /><div className="mt-8 h-28 rounded-2xl bg-lightblue" /><div className="mt-10 grid gap-5 md:grid-cols-3">{[1, 2, 3, 4, 5, 6].map(item => <div key={item} className="h-72 rounded-2xl bg-lightblue" />)}</div></div></div>;
}

export default function ThemesPage() {
  return <><div><Suspense fallback={<ThemesFallback />}><ThemesExplorer /></Suspense></div></>;
}
