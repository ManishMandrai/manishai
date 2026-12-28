// Not legal advice. Have it reviewed, and keep it true to what you actually do.
import type { Metadata } from "next";
import { EMAIL, PHONE_DISPLAY } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Terms and Conditions | ManishAI",
  description: "Terms for ManishAI websites and AI assistants, including payment, cancellation and refunds.",
};

const sections = [
  { title: "About these terms", text: ["ManishAI is run by Manish from Bhopal, Madhya Pradesh. These terms apply when you use this website or buy our services. A written quote or agreement with you comes first if it differs from this page."] },
  { title: "Our services", text: ["We build websites and set up AI assistants. What is included is listed in the price section and your quote. Anything extra is quoted separately."] },
  { title: "Payment", text: ["For set-up work, 50% is paid in advance and 50% before launch. Monthly fees are paid in advance. Domain, hosting and WhatsApp (Meta) charges are extra where the plan says so."] },
  { title: "What we need from you", text: ["Correct business details, prices, content and timely approvals. You must have the right to use any text, photos and logos you give us. Delays in these can delay delivery."] },
  { title: "Delivery and changes", text: ["Timelines are estimates and also depend on third parties such as Meta. The website plan includes 1 round of changes. Further changes are charged after we agree the price with you."] },
  { title: "AI assistant", text: ["AI can make mistakes. Check important replies and keep your information up to date. It must not be used for medical, legal or financial advice, spam, or anything unlawful."] },
  { title: "Cancellation and refunds", text: [
    "If you cancel before work starts, your advance is refunded in full.",
    "If you cancel after work starts, we keep the value of the work already done and refund the rest of what you paid for set-up.",
    "Completed and delivered set-up work is not refundable. You can stop the monthly service with 30 days' notice. Charges already paid to third parties are not refunded.",
    "Approved refunds are sent within 7 working days.",
  ] },
  { title: "Ownership", text: ["After full payment, the website content and design made for you are yours to use. Third-party tools, and our reusable code and methods, stay with their owners."] },
  { title: "Limits", text: ["We can't promise sales, enquiries or search rankings, or that third-party services will always work. As far as the law allows, our total liability is limited to what you paid us in the last 3 months."] },
  { title: "Law and disputes", text: ["Indian law applies. We will first try to settle any dispute by talking. Courts in Bhopal have jurisdiction."] },
  { title: "Contact", text: [`Email ${EMAIL} or call ${PHONE_DISPLAY}.`] },
];

export default function TermsPage() {
  return (
    <main>
      <article className="container-content pb-12 pt-24 md:pt-32">
        <h1 className="h-hero">Terms and Conditions</h1>
        <p className="lead">Last updated 28 December 2026.</p>
        <div className="mt-8 divide-y divide-border border-y border-border">
          {sections.map((section) => (
            <section key={section.title} className="py-6">
              <h2 className="text-xl">{section.title}</h2>
              {section.text.map((t) => (
                <p key={t} className="mt-3 max-w-prose text-secondary">{t}</p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}