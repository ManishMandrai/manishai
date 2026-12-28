/* The website AND the chatbot both read from this file. */

export const foundingSlots = 5;

export const offer = {
  setup: "₹13,999",
  setupNote: "One time.",
  monthly: "₹1,999",
  monthlyNote: `Founding price for the first ${foundingSlots} businesses, locked for 12 months.`,
  regularMonthly: "₹3,999",
  whatsapp: "At actual cost",
  whatsappNote: "Paid directly to Meta. We add nothing.",
};

export const plans = [
  {
    name: "Website",
    tagline: "Get found online and get calls",
    price: "₹5,999",
    monthly: "",
    items: ["1 page, up to 5 sections", "WhatsApp and call buttons", "Basic Google SEO", "1 round of changes", "Domain and hosting billed separately"],
  },
  {
    name: "WhatsApp auto-reply",
    tagline: "Reply to customers, even at night",
    price: offer.setup,
    monthly: offer.monthly,
    items: ["Set-up on your WhatsApp number", "Answers from your prices and FAQs", "Saves leads, with a monthly report", "Up to 3,000 replies a month"],
  },
  {
    name: "Website + auto-reply",
    tagline: "Get enquiries and answer them",
    price: "₹17,999",
    monthly: offer.monthly,
    items: ["Everything in Website", "Everything in WhatsApp auto-reply", "You save ₹1,999 on set-up"],
  },
];

export const monthlyIncludes = [
  "The auto-reply, hosting and support",
  "A monthly report of leads and chats",
  "5 content updates a month (prices, offers, FAQs)",
  "Up to 3,000 replies a month (fair use)",
];

export const pricingFinePrint =
  "Meta gives the first 1,000 service replies each month free, then about ₹0.14 each including GST (December 2026 rate, set by Meta). No hidden charges.";

export const promises = [
  { title: "Never guesses", text: "Not sure? It hands the chat to you." },
  { title: "Your number, your data", text: "Never sold, never shared." },
  { title: "Full control", text: "See every chat. Pause any time." },
  { title: "Real support", text: "Changes in 24 hours. Mon–Sat, 10 am–7 pm." },
  { title: "No lock-in", text: "Cancel with 30 days' notice." },
]