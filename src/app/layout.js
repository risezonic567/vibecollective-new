import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "../config/site";
import { siteUrl } from "../config/seo";
import Navbar from "../components/Navbar";
import {Footer} from "../components/Footer";

const playfair = Playfair_Display({ variable: "--playfair", subsets: ["latin"], display: "swap" });
const manrope = Manrope({ variable: "--manrope", subsets: ["latin"], display: "swap" });

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "[COMPANY NAME] | India Holidays",
    template: "%s | [COMPANY NAME]",
  },
  description: "Thoughtfully planned holidays across India.",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: siteUrl,
  telephone: site.phone,
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.address, addressCountry: "IN" },
  contactPoint: { "@type": "ContactPoint", telephone: site.phone, email: site.email, contactType: "customer service", availableLanguage: "English" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}


// import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
// import "./globals.css";
// import { site } from "../config/site";
// import { siteUrl } from "../config/seo";
// import Navbar from "../components/Navbar";
// import { Footer } from "../components/Footer";

// const playfair = Playfair_Display({
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
//   variable: "--font-heading",
//   display: "swap",
// });

// const jakarta = Plus_Jakarta_Sans({
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
//   variable: "--font-body",
//   display: "swap",
// });

// export const metadata = {
//   metadataBase: new URL(siteUrl),
//   title: {
//     default: "[COMPANY NAME] | India Holidays",
//     template: "%s | [COMPANY NAME]",
//   },
//   description: "Thoughtfully planned holidays across India.",
// };

// const organizationJsonLd = {
//   "@context": "https://schema.org",
//   "@type": "Organization",
//   name: site.name,
//   url: siteUrl,
//   telephone: site.phone,
//   email: site.email,
//   address: {
//     "@type": "PostalAddress",
//     streetAddress: site.address,
//     addressCountry: "IN",
//   },
//   contactPoint: {
//     "@type": "ContactPoint",
//     telephone: site.phone,
//     email: site.email,
//     contactType: "customer service",
//     availableLanguage: "English",
//   },
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
//       <body className="flex min-h-screen flex-col overflow-x-clip bg-[#FAF8F5] font-body text-[#0F2942] antialiased selection:bg-[#C86442]/20 selection:text-[#0F2942]">
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{
//             __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
//           }}
//         />
//         <Navbar />
//         <main className="flex-1">{children}</main>
//         <Footer />
//       </body>
//     </html>
//   );
// }