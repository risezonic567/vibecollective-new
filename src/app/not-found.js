import { Button } from "../components/Button";

export const metadata = {
  title: "Page not found | [COMPANY NAME]",
  description: "We could not find that page. Explore India holiday packages or return to the home page.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <><div className="grid min-h-[60vh] place-items-center bg-bgsoft px-4 py-16"><div className="max-w-2xl text-center"><p className="text-sm font-bold uppercase tracking-wide text-sky">404 · Page not found</p><h1 className="mt-3 font-heading text-4xl font-semibold leading-tight text-navy md:text-5xl">Looks like this path took a detour.</h1><p className="mt-4 text-lg leading-relaxed text-sky">The page may have moved, or the address may be incomplete. Find a holiday package or head back home to continue exploring.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><Button href="/packages">Explore packages</Button><Button href="/" variant="outline">Go to home</Button></div></div></div></>;
}
