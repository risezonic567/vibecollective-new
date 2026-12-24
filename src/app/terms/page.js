import { LegalTemplate } from "../../components/LegalTemplate";

export const metadata = {
  title: "Terms and Conditions | [COMPANY NAME]",
  description: "Placeholder terms and conditions template for [COMPANY NAME] holiday planning services. Final legal copy is pending review.",
  alternates: { canonical: "/terms" },
};

const sections = [
  { id: "scope", title: "About these terms", text: "[PLACEHOLDER: Describe the business, the services covered by these terms, and when the terms apply.]" },
  { id: "quotes", title: "Enquiries, quotes and bookings", text: "[PLACEHOLDER: Explain quote validity, booking confirmation, deposits, balances, and when a travel arrangement becomes confirmed.]" },
  { id: "services", title: "Travel services and suppliers", text: "[PLACEHOLDER: Explain which services are arranged, the role of third-party suppliers, and how itineraries may vary.]" },
  { id: "changes", title: "Changes and cancellations", text: "[PLACEHOLDER: Link to and summarize the reviewed cancellation policy, including change requests and any applicable charges.]" },
  { id: "responsibilities", title: "Traveller responsibilities", text: "[PLACEHOLDER: Describe traveller documentation, conduct, health, insurance, and information responsibilities.]" },
  { id: "contact", title: "Contact and governing terms", text: "[PLACEHOLDER: Add the reviewed contact process, applicable law, dispute process, and effective date.]" },
];

export default function TermsPage() {
  return <LegalTemplate title="Terms and conditions" intro="A structured draft page for the terms that apply when travellers enquire about or book a holiday." sections={sections} />;
}
