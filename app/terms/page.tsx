import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Terms and Conditions | ManishAI",
  description: "Terms for ManishAI websites and AI assistants, including payment, cancellation and refunds.",
  alternates: { canonical: "/terms" },
};

const summary = ["50% to start, 50% before launch.", "Full refund if you cancel before work starts.", "Stop the monthly service with 30 days' notice."];

const sections = [
  {
    title: "About these terms",
    text: [
      "ManishAI is run by Manish, working remotely from Madhya Pradesh, India. These terms apply when you use this website or buy our services. A written quote or agreement with you comes first if it differs from this page.",
    ],
  },
  {
    title: "Our services",
    text: [
      "We build websites and set up AI assistants. What is included is listed in the price section and your quote. Anything extra is quoted separately.",
    ],
  },
  {
    title: "Payment",
    text: [
      "For set-up work, 50% is paid in advance and 50% before launch. Monthly fees are paid in advance. Domain, hosting and WhatsApp (Meta) charges are extra where the plan says so.",
    ],
  },
  {
    title: "What we need from you",
    text: [
      "Correct business details, prices, content and timely approvals. You must have the right to use any text, photos and logos you give us. Delays in these can delay delivery.",
    ],
  },
  {
    title: "Delivery and changes",
    text: [
      "Timelines are estimates and also depend on third parties such as Meta. The website plan includes 1 round of changes. Further changes are charged after we agree the price with you.",
    ],
  },
  {
    title: "AI assistant",
    text: [
      "AI can make mistakes. Check important replies and keep your information up to date. It must not be used for medical, legal or financial advice, spam, or anything unlawful.",
    ],
  },
  {
    title: "Cancellation and refunds",
    text: [
      "If you cancel before work starts, your advance is refunded in full.",
      "If you cancel after work starts, we keep the value of the work already done and refund the rest of what you paid for set-up.",
      "Completed and delivered set-up work is not refundable. You can stop the monthly service with 30 days' notice. Charges already paid to third parties are not refunded.",
      "Approved refunds are sent within 7 working days.",
    ],
  },
  {
    title: "Ownership",
    text: [
      "After full payment, the website content and design made for you are yours to use. Third-party tools, and our reusable code and methods, stay with their owners.",
    ],
  },
  {
    title: "Limits",
    text: [
      "We can't promise sales, enquiries or search rankings, or that third-party services will always work. As far as the law allows, our total liability is limited to what you paid us in the last 3 months.",
    ],
  },
  {
    title: "Law and disputes",
    text: [
      "Indian law applies. We will first try to settle any dispute by talking. Courts in Madhya Pradesh have jurisdiction.",
    ],
  },
  {
    title: "Contact",
    text: [
      `Email ${EMAIL}.`,
    ],
  },
];

export default function TermsPage() {
  return <LegalPage title="Terms and Conditions" intro="Payment, delivery, cancellation and refunds in plain language." summary={summary} sections={sections} />;
}