// Plain-language policy written with India's DPDP Act, 2023 in mind.
// Not legal advice. Have it reviewed, and keep it true to what you actually do.
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { DEMO_LINK, EMAIL, PHONE_DISPLAY } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy | ManishAI",
  description: "How ManishAI collects, uses and protects your personal data.",
};

const sections = [
  {
    title: "Who we are",
    body: [
      "ManishAI is run by Manish from Bhopal, Madhya Pradesh. We build websites and AI assistants for businesses. In this policy, \"we\" means ManishAI.",
    ],
  },
  {
    title: "What we collect and why",
    body: [
      "When you message or email us: your name, phone number or email, business details and whatever you write. We use these to reply, give you a demo and provide our service.",
      "When you use the chat on this website: your messages, so the assistant can reply. We use your IP address briefly to stop misuse.",
      "When you visit this website: page visits are counted with Vercel Web Analytics, without advertising cookies. Our hosting provider may keep basic technical logs.",
    ],
  },
  {
    title: "The website chat",
    body: [
      "Your messages are sent to an AI provider (Google, Groq or Anthropic) to write a reply. The chat feature does not save your conversation on our servers. The AI provider may keep it for a limited time under its own terms.",
      "Please don't share OTPs, passwords, bank or card details, Aadhaar or PAN numbers, or health information in the chat.",
    ],
  },
  {
    title: "Websites and assistants we build for businesses",
    body: [
      "The business decides what customer data is collected, such as enquiries, bookings and orders. We handle it for that business, only to run and improve its website or assistant. If you are its customer, contact that business first. You can also contact us.",
      "WhatsApp chats are also subject to Meta's terms and privacy policy.",
    ],
  },
  {
    title: "Who we share it with",
    body: [
      "We never sell your data. It is shared only with services needed to do our work, such as hosting, AI providers and Meta (WhatsApp), or when the law requires it. Some of these services may process data outside India.",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "We keep data only as long as needed for the purpose above or as the law requires. You can ask us to delete it sooner.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "You can ask what personal data we hold about you, ask us to correct, update or delete it, withdraw your consent, and name someone to use these rights for you if you die or cannot act.",
    ],
  },
  {
    title: "Children",
    body: [
      "Our services are meant for businesses and adults. We don't knowingly collect data from anyone under 18 without a parent or guardian's consent.",
    ],
  },
  {
    title: "Security",
    body: [
      "We take reasonable steps to protect your data. No system is completely safe. If a breach affects your data, we will inform you as the law requires.",
    ],
  },
  {
    title: "Complaints",
    body: [
      `Write to Manish at ${EMAIL} or ${PHONE_DISPLAY}. We aim to reply within 7 days. If you are not satisfied, you may approach the Data Protection Board of India, as the law provides.`,
    ],
  },
  {
    title: "Changes",
    body: ["If this policy changes, we will update this page and the date above."],
  },
];

export default function PrivacyPage() {
  return (
    <main>
      {/* <Navbar /> */}
      <article className="container-content pb-12 pt-24 md:pt-32">
        <h1 className="h-hero">Privacy Policy</h1>
        <p className="lead">
          We use your data to answer you and do our work, and we never sell it. Last updated 28 December 2026.
        </p>

        <div className="mt-8 divide-y divide-border border-y border-border">
          {sections.map((section) => (
            <section key={section.title} className="py-6">
              <h2 className="text-xl">{section.title}</h2>
              {section.body.map((text) => (
                <p key={text} className="mt-3 max-w-prose text-secondary">{text}</p>
              ))}
            </section>
          ))}
        </div>

        <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-8">
          Contact us on WhatsApp
        </a>
      </article>
      {/* <Footer /> */}
    </main>
  );
}