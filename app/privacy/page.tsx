import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { EMAIL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy | ManishAI",
  description: "How ManishAI collects, uses and protects your personal data.",
  alternates: { canonical: "/privacy" },
};

const summary = ["We never sell your data.", "No advertising or tracking cookies.", "You can ask us to delete your data."];

const sections = [
  {
    title: "Who we are",
    text: [
      "ManishAI is run by Manish, working remotely from Madhya Pradesh, India. We build websites and AI assistants for businesses. In this policy, \"we\" means ManishAI.",
    ],
  },
  {
    title: "What we collect and why",
    text: [
      "When you message or email us: your name, phone number or email, business details and whatever you write. We use these to reply, give you a demo and provide our service.",
      "When you use the chat on this website: your messages, so the assistant can reply. We use your IP address briefly to stop misuse.",
      "When you send a resume: the details in it, only to consider you for work with us.",
      "When you visit this website: page visits are counted with Vercel Web Analytics. Our hosting provider may keep basic technical logs.",
    ],
  },
  {
    title: "Cookies",
    text: [
      "We do not use advertising or tracking cookies.",
    ],
  },
  {
    title: "The website chat",
    text: [
      "Your messages are sent to an AI provider (Google, Groq or Anthropic) to write a reply. The chat feature does not save your conversation on our servers. The AI provider may keep it for a limited time under its own terms.",
      "Please don't share OTPs, passwords, bank or card details, Aadhaar or PAN numbers, or health information in the chat.",
    ],
  },
  {
    title: "Data in what we build",
    text: [
      "The business decides what customer data is collected, such as enquiries, bookings and orders. We handle it for that business, only to run and improve its website or assistant. If you are its customer, contact that business first. You can also contact us.",
      "WhatsApp chats are also subject to Meta's terms and privacy policy.",
    ],
  },
  {
    title: "Who we share it with",
    text: [
      "We never sell your data. It is shared only with services needed to do our work, such as hosting, AI providers and Meta (WhatsApp), or when the law requires it. Some of these services may process data outside India.",
    ],
  },
  {
    title: "How long we keep it",
    text: [
      "We keep data only as long as needed for the purpose above or as the law requires. You can ask us to delete it sooner.",
    ],
  },
  {
    title: "Your rights",
    text: [
      "You can ask what personal data we hold about you, ask us to correct, update or delete it, withdraw your consent, and name someone to use these rights for you if you die or cannot act.",
    ],
  },
  {
    title: "Children",
    text: [
      "Our services are meant for businesses and adults. We don't knowingly collect data from anyone under 18 without a parent or guardian's consent.",
    ],
  },
  {
    title: "Security",
    text: [
      "We take reasonable steps to protect your data. No system is completely safe. If a breach affects your data, we will inform you as the law requires.",
    ],
  },
  {
    title: "Complaints",
    text: [
      `Write to Manish at ${EMAIL}. We aim to reply within 7 days. If you are not satisfied, you may approach the Data Protection Board of India, as the law provides.`,
    ],
  },
  {
    title: "Changes",
    text: [
      "If this policy changes, we will update this page and the date above.",
    ],
  },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" intro="What we collect, why we use it and the choices you have." summary={summary} sections={sections} />;
}