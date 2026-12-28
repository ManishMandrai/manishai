import {
  Zap,
  ListChecks,
  ShoppingCart,
  BellRing,
  UserCheck,
  BarChart3,
  FileText,
  Hammer,
  ClipboardCheck,
  Rocket,
  MessageSquareWarning,
  Users,
  SearchX,
  Store,
  Stethoscope,
  Building2,
} from "lucide-react";

import { offer, plans } from "@/lib/pricing";

export const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
];



// NOTE: `title` + `description` are also read by the website chatbot
// (lib/chatPrompt.ts), so keep them accurate. Only list what you can deliver.
export const services = [
  {
    icon: Zap,
    title: "Replies instantly",
    description: "Prices, timings, offers and FAQs, answered in seconds, any hour.",
  },
  {
    icon: ListChecks,
    title: "Captures every lead",
    description: "Name, need and city, sorted by how serious the customer is.",
  },
  {
    icon: ShoppingCart,
    title: "Takes orders and bookings",
    description: "Collects the details and confirms with the customer.",
  },
  {
    icon: BellRing,
    title: "Follows up",
    description: "Reminds customers who went quiet, so enquiries don't get lost.",
  },
  {
    icon: UserCheck,
    title: "Hands over to you",
    description: "Complex or angry chat? You step in. It never guesses.",
  },
  {
    icon: BarChart3,
    title: "Daily summary",
    description: "Today's leads, orders and pending chats, in one message.",
  },
];

export const problems = [
  {
    icon: MessageSquareWarning,
    text: "A customer messages at 11 pm. The reply comes next morning. He has already bought elsewhere.",
  },
  {
    icon: Users,
    text: "Your team answers \u201crate kya hai?\u201d fifty times a day.",
  },
  {
    icon: SearchX,
    text: "Enquiries get lost in chats. Nobody follows up.",
  },
];

export const examples = [
  {
    icon: Store,
    business: "Shop / Manufacturer",
    customer: "Rate kya hai? Bulk milega?",
    result: "Shares prices, asks quantity and city, alerts your sales team.",
  },
  {
    icon: Stethoscope,
    business: "Clinic / Service",
    customer: "Kal appointment mil sakta hai?",
    result: "Shows slots, books one, sends a reminder.",
  },
  {
    icon: Building2,
    business: "Corporate / B2B",
    customer: "Need a quote for 500 units.",
    result: "Collects company and requirement, sends your team a ready summary.",
  },
];

export const outcomes = [
  { title: "Every message answered", text: "Within seconds, any hour." },
  { title: "More enquiries become sales", text: "Fast replies and follow-ups." },
  { title: "Lower cost", text: "Less than a part-time employee." },
  { title: "Your team's time back", text: "They handle only real work." },
];

export const steps = [
  {
    icon: FileText,
    title: "You share",
    when: "Day 1",
    description: "Your price list, FAQs and timings. A simple WhatsApp message is enough.",
  },
  {
    icon: Hammer,
    title: "We build",
    when: "Days 2–5",
    description: "We set up the assistant, its tone, and the WhatsApp approval from Meta.",
  },
  {
    icon: ClipboardCheck,
    title: "You test",
    when: "Days 5–6",
    description: "You try it. We tweak until you love it.",
  },
  {
    icon: Rocket,
    title: "Go live",
    when: "About 7 working days",
    description: "Your assistant starts answering real customers.",
  },
];

export const needs = [
  "Your price list and FAQs",
  "Your business timings",
  "Your WhatsApp number",
  "A quick approval before go-live",
];

export const afterLaunch = {
  title: "After launch",
  description:
    "You only share information and approve. We handle everything else.",
  bullets: [
    "Monthly report of leads and chats",
    "Content updates within 24 hours",
    "Support Mon–Sat, 10 am–7 pm",
  ],
};

export const whatsappNote =
  "Go-live also depends on Meta's WhatsApp approval, which we handle for you. It can occasionally add a little time.";


  export const faqs = [
  {
    question: "What does it cost?",
    answer: `A website is ${plans[0].price} one time. WhatsApp auto-reply is ${offer.setup} set-up, then ${offer.monthly} a month. Both together are ${plans[2].price} set-up, then ${offer.monthly} a month.`,
  },
  {
    question: "Can I take only the website?",
    answer: "Yes. You can take the website, the auto-reply, or both.",
  },
  {
    question: "Do I need any technical knowledge?",
    answer: "No. You share your details and approve the result. We handle the rest.",
  },
  {
    question: "What is WhatsApp auto-reply?",
    answer: "It answers customers on your WhatsApp number using your prices and timings, in Hindi, English or Hinglish. If it isn't sure, it hands the chat to you.",
  },
  {
    question: "How long does it take?",
    answer: "Auto-reply goes live in about 7 working days, including Meta's WhatsApp approval. That approval can sometimes take longer. For a website, we tell you the date before we start.",
  },
  {
    question: "Are there any other charges?",
    answer: "Domain and hosting for a website are billed separately. For auto-reply, Meta's message charges are paid directly to Meta.",
  },
  {
    question: "Whose data is it?",
    answer: "Yours. We never sell it. You can see every chat and pause the auto-reply at any time.",
  },
  {
    question: "Can I cancel?",
    answer: "Yes. Stop the monthly service with 30 days' notice. Set-up refunds are explained in our Terms.",
  },
];
