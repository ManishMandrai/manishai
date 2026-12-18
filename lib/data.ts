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

export const navLinks = [
  { label: "What it does", href: "#services" },
  { label: "See it work", href: "#see-it-work" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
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
    question: "What exactly is it?",
    answer:
      "A smart assistant on your existing WhatsApp number. It replies with your prices, your offers and your tone, and hands serious chats to you.",
  },
  {
    question: "Do I need any technical knowledge?",
    answer:
      "No. You share your price list, FAQs and timings, and approve the result. We handle everything else.",
  },
  {
    question: "What if it doesn't know the answer?",
    answer:
      "It never guesses. If it isn't sure, it hands the chat to you.",
  },
  {
    question: "Which languages does it speak?",
    answer:
      "Hindi, English and Hinglish. It replies in the language your customer writes in.",
  },
  {
    question: "How long until it goes live?",
    answer:
      "About 7 working days. Meta's WhatsApp approval is part of that, and we handle it.",
  },
  {
    question: "What does it cost?",
    answer:
      "A one-time setup of ₹15,000 + GST, then ₹1,999 a month + GST (founding price for the first 5 businesses, locked for 12 months; regular ₹3,999). WhatsApp message charges are paid at actual cost directly to Meta. We add nothing.",
  },
  {
    question: "What does Meta charge for messages?",
    answer:
      "Meta gives the first 1,000 service replies each month free, then about ₹0.14 each including GST (December 2026 rate, set by Meta).",
  },
  {
    question: "What does the monthly fee cover?",
    answer:
      "The AI, hosting, support, a monthly report and 5 content updates a month. Fair use: up to 3,000 replies a month.",
  },
  {
    question: "Whose data is it?",
    answer:
      "Yours. It is on your number, and we never sell or share it. You can see every chat and pause the assistant any time. See the Privacy page for details.",
  },
  {
    question: "Am I locked in?",
    answer:
      "No. Cancel any time with 30 days' notice.",
  },
  {
    question: "What support do I get?",
    answer:
      "Real support from Manish directly. Changes are done in 24 hours, Monday to Saturday, 10 am to 7 pm.",
  },
  {
    question: "How do we get started?",
    answer:
      "Send your business details and WhatsApp number on WhatsApp or email. Your assistant starts answering customers in about 7 working days.",
  },
];

export const whatsappMessages = [
  { from: "customer", text: "Rate kya hai? Bulk milega?" },
  { from: "ai", text: "Ji, bilkul! Kitni quantity chahiye aur kis city mein?" },
  { from: "customer", text: "500 pieces, Indore." },
  { from: "ai", text: "Bulk rate ₹42/piece. Aapki details team ko bhej di hain." },
  { from: "customer", text: "Theek hai, call karwa dijiye." },
  { from: "ai", text: "Done! Team aaj 6 baje tak call karegi." },
];
