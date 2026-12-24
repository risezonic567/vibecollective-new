import { LegalTemplate } from "../../components/LegalTemplate";

export const metadata = {
  title: "Cancellation Policy | [COMPANY NAME]",
  description: "Placeholder cancellation policy template for [COMPANY NAME]. Final cancellation and refund terms are pending legal review.",
  alternates: { canonical: "/cancellation-policy" },
};

const sections = [
  { id: "scope", title: "How this policy applies", text: "[PLACEHOLDER: Explain which bookings and travel services this policy covers and how supplier terms interact with it.]" },
  { id: "traveller-cancellation", title: "Cancellation by the traveller", text: "[PLACEHOLDER: Add the cancellation process, notice requirements, fee schedule, and any non-refundable amounts after review.]" },
  { id: "changes", title: "Changes to a booking", text: "[PLACEHOLDER: Describe how to request date, traveller, accommodation, or itinerary changes and how charges are calculated.]" },
  { id: "supplier-changes", title: "Changes by a travel supplier", text: "[PLACEHOLDER: Explain how supplier cancellations or itinerary changes are communicated and what options are available.]" },
  { id: "refunds", title: "Refunds and timelines", text: "[PLACEHOLDER: State how approved refunds are calculated, payment methods, processing times, and relevant deductions.]" },
  { id: "exceptions", title: "Exceptional circumstances and contact", text: "[PLACEHOLDER: Explain how force majeure or other exceptional circumstances are handled and how travellers should contact the team.]" },
];

export default function CancellationPolicyPage() {
  return <LegalTemplate title="Cancellation policy" intro="A structured draft for explaining how booking changes, cancellations and refunds are handled." sections={sections} />;
}
