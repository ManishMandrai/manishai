import { plans } from "@/lib/pricing";

const [website, reply, bundle] = plans;

// Ready answers. They work without the AI.
export const fallbackAnswers = [
  {
    question: "Website ka price?",
    answer: `Website ${website.price} one time hai. 1 page, WhatsApp aur call button, aur basic Google SEO. Domain aur hosting alag. Aapka business kya hai?`,
  },
  {
    question: "WhatsApp auto-reply ka price?",
    answer: `Setup ${reply.price} one time, phir ${reply.monthly} per month. Ye aapke customers ko WhatsApp par apne aap jawab deta hai. Website ke saath dono ${bundle.price}, phir ${bundle.monthly} per month.`,
  },
  {
    question: "Start kaise karein?",
    answer: "Neeche Continue on WhatsApp dabayein aur apna business name aur city bhejein. Hum aapke liye free demo banayenge.",
  },
];