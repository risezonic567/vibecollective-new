import { LegalTemplate } from "../../components/LegalTemplate";

export const metadata = {
  title: "Privacy Policy | [COMPANY NAME]",
  description: "Placeholder privacy policy template for [COMPANY NAME]. Replace with a reviewed explanation of how personal information is handled.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  { id: "information", title: "Information we collect", text: "[PLACEHOLDER: List the personal information collected through enquiries, bookings, customer support and website use.]" },
  { id: "use", title: "How information is used", text: "[PLACEHOLDER: Explain the purposes and lawful basis for using information, including trip planning, communication and service delivery.]" },
  { id: "sharing", title: "When information is shared", text: "[PLACEHOLDER: Identify relevant travel suppliers, service providers, professional advisers, and any other recipients.]" },
  { id: "retention", title: "Retention and security", text: "[PLACEHOLDER: Describe retention periods and the safeguards used to protect personal information.]" },
  { id: "choices", title: "Your choices and rights", text: "[PLACEHOLDER: Explain applicable access, correction, deletion, consent withdrawal and marketing opt-out processes.]" },
  { id: "cookies", title: "Cookies and contact", text: "[PLACEHOLDER: Document cookies or analytics used on the site and provide the privacy contact details.]" },
];

export default function PrivacyPage() {
  return <LegalTemplate title="Privacy policy" intro="A structured draft page describing how customer and website information may be handled." sections={sections} />;
}
