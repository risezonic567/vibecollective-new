"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { site } from "../config/site";
import { Button } from "./Button";

const links = [
  ["Destinations", "/destinations"],
  ["Holiday Packages", "/packages"],
  ["Themes", "/themes"],
  ["Blog", "/blog"],
  ["Contact", "/contact"],
];

function isActive(pathname, href) {
  return pathname === href || pathname.startsWith(href + "/");
}

function NavbarContent({ pathname }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    function closeOnEscape(event) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-lightblue bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 flex-1 items-center gap-2 lg:flex-initial" aria-label={site.name + " home"}>
          <svg className="h-9 w-9 shrink-0 text-sky" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <path d="M20 2.5 24 8l6.8-1.3-.6 6.9 5.8 3.9-5.8 3.9.6 6.9L24 27l-4 5.5L16 27l-6.8 1.3.6-6.9L4 17.5l5.8-3.9-.6-6.9L16 8l4-5.5Z" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="20" cy="17.5" r="7.2" stroke="currentColor" strokeWidth="1.6" />
            <path d="m20 12.7 2.3 4.8-4.7 2.3 2.4-7.1Z" fill="currentColor" />
          </svg>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="block truncate text-lg font-bold text-navy sm:text-xl">{site.name}</span>
            <span className="hidden truncate text-sm text-navy/70 sm:block">{site.tagline}</span>
          </span>
        </Link>

        <nav className="hidden shrink-0 items-center gap-8 lg:flex" aria-label="Main navigation">
          {links.map(([text, href]) => (
            <Link
              href={href}
              key={href}
              className={`whitespace-nowrap text-base font-medium transition-colors duration-300 hover:text-sky focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky ${isActive(pathname, href) ? "text-sky" : "text-navy"}`}
              aria-current={pathname === href ? "page" : undefined}
            >
              {text}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <Button href="/contact" className="min-h-12 px-6 py-3 shadow-md hover:shadow-lg">Plan my trip</Button>
          <Link
            href="/packages"
            aria-label="Search packages"
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-navy transition-colors duration-300 hover:bg-bgsoft hover:text-sky focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>

        <button
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-navy transition-colors duration-300 hover:bg-bgsoft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky lg:hidden"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(current => !current)}
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-lightblue bg-white transition-[max-height,opacity] duration-300 lg:hidden ${open ? "visible max-h-[32rem] opacity-100" : "invisible max-h-0 border-t-0 opacity-0"}`}
        aria-hidden={!open}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6" aria-label="Mobile navigation">
          {links.map(([text, href]) => (
            <Link
              href={href}
              key={href}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className={`flex min-h-12 w-full items-center rounded-xl px-4 text-base font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky ${isActive(pathname, href) ? "bg-bgsoft text-sky" : "text-navy hover:bg-bgsoft hover:text-sky"}`}
              aria-current={pathname === href ? "page" : undefined}
            >
              {text}
            </Link>
          ))}
          <Button href="/contact" onClick={() => setOpen(false)} className="mt-2 min-h-12 w-full px-6 py-3 shadow-md hover:shadow-lg">
            Plan my trip
          </Button>
        </nav>
      </div>
    </header>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  return <NavbarContent key={pathname} pathname={pathname} />;
}



// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { Menu, Search, X } from "lucide-react";
// import { site } from "../config/site";
// import { Button } from "./Button";

// const links = [
//   ["Destinations", "/destinations"],
//   ["Holiday Packages", "/packages"],
//   ["Themes", "/themes"],
//   ["Blog", "/blog"],
//   ["Contact", "/contact"],
// ];

// function isActive(pathname, href) {
//   return pathname === href || pathname.startsWith(href + "/");
// }

// function NavbarContent({ pathname }) {
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     if (!open) return undefined;
//     function closeOnEscape(event) {
//       if (event.key === "Escape") setOpen(false);
//     }
//     window.addEventListener("keydown", closeOnEscape);
//     return () => window.removeEventListener("keydown", closeOnEscape);
//   }, [open]);

//   return (
//     <header className="sticky top-0 z-50 border-b border-[#E8E2D9]/90 bg-[#FAF8F5]/90 shadow-sm shadow-[#0F2942]/5 backdrop-blur-md">
//       <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
//         <Link
//           href="/"
//           className="group flex min-w-0 flex-1 items-center gap-3 lg:flex-initial"
//           aria-label={site.name + " home"}
//         >
//           <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#0F2942] text-[#E6A48A] shadow-sm transition-transform duration-300 group-hover:scale-105">
//             <svg className="h-6 w-6" viewBox="0 0 40 40" fill="none" aria-hidden="true">
//               <path
//                 d="M20 2.5 24 8l6.8-1.3-.6 6.9 5.8 3.9-5.8 3.9.6 6.9L24 27l-4 5.5L16 27l-6.8 1.3.6-6.9L4 17.5l5.8-3.9-.6-6.9L16 8l4-5.5Z"
//                 stroke="currentColor"
//                 strokeWidth="1.7"
//               />
//               <circle cx="20" cy="17.5" r="7.2" stroke="currentColor" strokeWidth="1.7" />
//               <path d="m20 12.7 2.3 4.8-4.7 2.3 2.4-7.1Z" fill="currentColor" />
//             </svg>
//           </span>
//           <span className="flex min-w-0 flex-1 flex-col">
//             <span className="block truncate font-heading text-lg font-bold tracking-tight text-[#0F2942] sm:text-xl">
//               {site.name}
//             </span>
//             <span className="hidden truncate text-xs font-medium tracking-wide text-[#0F2942]/65 sm:block">
//               {site.tagline}
//             </span>
//           </span>
//         </Link>

//         <nav className="hidden shrink-0 items-center gap-7 lg:flex" aria-label="Main navigation">
//           {links.map(([text, href]) => {
//             const active = isActive(pathname, href);
//             return (
//               <Link
//                 href={href}
//                 key={href}
//                 className={`relative whitespace-nowrap py-1 text-sm font-semibold tracking-wide transition-colors duration-300 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C86442] ${
//                   active
//                     ? "text-[#C86442]"
//                     : "text-[#0F2942]/85 hover:text-[#C86442]"
//                 }`}
//                 aria-current={pathname === href ? "page" : undefined}
//               >
//                 {text}
//                 {active && (
//                   <span
//                     className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#C86442]"
//                     aria-hidden="true"
//                   />
//                 )}
//               </Link>
//             );
//           })}
//         </nav>

//         <div className="hidden shrink-0 items-center gap-3 lg:flex">
//           <Button
//             href="/contact"
//             className="min-h-11 rounded-full bg-[#C86442] px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#C86442]/25 transition hover:bg-[#A84F31] hover:shadow-lg"
//           >
//             Plan my trip
//           </Button>
//           <Link
//             href="/packages"
//             aria-label="Search packages"
//             className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#E8E2D9] bg-white text-[#0F2942] transition-all duration-300 hover:border-[#C86442] hover:bg-[#C86442] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86442]"
//           >
//             <Search className="h-4 w-4" aria-hidden="true" />
//           </Link>
//         </div>

//         <button
//           className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#E8E2D9] bg-white text-[#0F2942] transition-colors duration-300 hover:border-[#C86442] hover:text-[#C86442] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86442] lg:hidden"
//           type="button"
//           aria-label={open ? "Close menu" : "Open menu"}
//           aria-expanded={open}
//           aria-controls="mobile-navigation"
//           onClick={() => setOpen((current) => !current)}
//         >
//           {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
//         </button>
//       </div>

//       <div
//         id="mobile-navigation"
//         className={`overflow-hidden border-t border-[#E8E2D9] bg-[#FAF8F5] transition-[max-height,opacity] duration-300 lg:hidden ${
//           open ? "visible max-h-[32rem] opacity-100" : "invisible max-h-0 border-t-0 opacity-0"
//         }`}
//         aria-hidden={!open}
//       >
//         <nav className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 py-4 sm:px-6" aria-label="Mobile navigation">
//           {links.map(([text, href]) => {
//             const active = isActive(pathname, href);
//             return (
//               <Link
//                 href={href}
//                 key={href}
//                 onClick={() => setOpen(false)}
//                 tabIndex={open ? 0 : -1}
//                 className={`flex min-h-12 w-full items-center rounded-xl px-4 text-base font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C86442] ${
//                   active
//                     ? "bg-white font-semibold text-[#C86442] shadow-xs"
//                     : "text-[#0F2942] hover:bg-white hover:text-[#C86442]"
//                 }`}
//                 aria-current={pathname === href ? "page" : undefined}
//               >
//                 {text}
//               </Link>
//             );
//           })}
//           <Button
//             href="/contact"
//             onClick={() => setOpen(false)}
//             className="mt-2 min-h-12 w-full rounded-full bg-[#C86442] px-6 py-3 text-white shadow-md hover:bg-[#A84F31]"
//           >
//             Plan my trip
//           </Button>
//         </nav>
//       </div>
//     </header>
//   );
// }

// export default function Navbar() {
//   const pathname = usePathname();
//   return <NavbarContent key={pathname} pathname={pathname} />;
// }