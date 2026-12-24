import { Suspense } from "react";
import { BlogsExplorer } from "../../components/BlogsExplorer";

export const metadata = {
  title: "India Travel Blog | Guides, Tips and Inspiration | [COMPANY NAME]",
  description: "Read India travel guides, practical holiday tips and inspiration for your next trip.",
  alternates: { canonical: "/blog" },
};

function BlogFallback() {
  return <div className="min-h-screen animate-pulse bg-bgsoft"><div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"><div className="h-12 w-full max-w-80 rounded-lg bg-lightblue" /><div className="mt-8 h-32 rounded-2xl bg-lightblue" /><div className="mt-10 h-72 rounded-2xl bg-lightblue" /><div className="mt-8 grid gap-5 md:grid-cols-3">{[1, 2, 3].map(item => <div key={item} className="h-72 rounded-2xl bg-lightblue" />)}</div></div></div>;
}

export default function BlogPage() {
  return <><div><Suspense fallback={<BlogFallback />}><BlogsExplorer /></Suspense></div></>;
}
